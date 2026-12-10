// Archive records are staged before a transaction. The localStorage fallback uses
// a single value so an out-of-quota error leaves the previous batch intact.
const ARCHIVE_FALLBACK = 'choir.v2.archive.batch';
const ARCHIVE_SESSION = '\u0000choir.v2.archive.session';
let archiveFallbackCache;

function archiveFallback() {
  if (archiveFallbackCache) return archiveFallbackCache;
  try {
    archiveFallbackCache = JSON.parse(localStorage.getItem(ARCHIVE_FALLBACK)) || {};
  } catch { archiveFallbackCache = {}; }
  return archiveFallbackCache;
}
window.addEventListener('storage', event => {
  if (event.key === ARCHIVE_FALLBACK || event.key === null) archiveFallbackCache = null;
});

function newestRecord(records, time) {
  return records.filter(Boolean).reduce((best, next) =>
    !best || time(next) > time(best) ? next : best, null);
}

function archivePersonalEntry(project, id, time, earlier) {
  return {
    id, name: project.title, personal: true, studioPreset: true,
    created: earlier?.created ?? time, updated: time,
    piano: project.parts.some(part => part.tone === 'piano') ? 'ready' : 'no-source',
    duration: studioCompile(project).song.length
  };
}

async function archiveDurableSession() {
  let durable;
  try {
    durable = await studioScoreTransaction('readonly', store => store.get(ARCHIVE_SESSION));
  } catch {}
  return newestRecord([durable,archiveFallback().session], row => row.time);
}

async function archiveWriteBatch(rows, session, current) {
  let db;
  try { db = await studioOpenDatabase(); } catch {}
  if (!current()) throw Error('已取消较早的导入。');
  if (!db) {
    const fallback = archiveFallback();
    const entries = {...fallback.entries}, projects = {...fallback.projects};
    for (const row of rows) {
      if (row.entry) entries[row.id] = row.entry;
      projects[row.id] = {time:row.time, project:row.project,archiveBatch:session.undo?.batchId};
    }
    const next = {entries, projects, session};
    localStorage.setItem(ARCHIVE_FALLBACK, JSON.stringify(next));
    archiveFallbackCache = next;
    return;
  }
  await new Promise((resolve,reject) => {
    const tx = db.transaction(['scores','library'],'readwrite');
    const scores = tx.objectStore('scores'), library = tx.objectStore('library');
    let problem;
    tx.oncomplete = resolve;
    tx.onabort = () => reject(problem || tx.error || Error('导入已取消。'));
    // Read each destination in the same write transaction. An edit committed
    // by another tab during staging must not be overwritten.
    for (const row of rows) {
      const request = scores.get(row.id);
      request.onsuccess = () => {
        if (!current() || (request.result?.time ?? 0) > row.observedAt ||
            (!row.existed && request.result)) {
          problem = Error('曲库在导入期间发生变化，已取消整批写入。请重试。');
          tx.abort();
          return;
        }
        scores.put({time:row.time,project:row.project,archiveBatch:session.undo?.batchId},row.id);
        if (row.entry) library.put(row.entry,row.id);
      };
    }
    scores.put(session,ARCHIVE_SESSION);
  });
}

function archivePersonalId(id) {
  return /^mine-[0-9a-f]{32}$/.test(id);
}

function archiveComparable(project, migrated) {
  const json = JSON.stringify(project);
  if (!migrated) return json;
  const ids=new Map();
  return json.replace(/[0-9a-f]{32}/g, id=>{
    if (!ids.has(id)) ids.set(id, 'ref'+ids.size);
    return ids.get(id);
  });
}

async function importPracticeArchive(value, deps) {
  const {catalog, validateSongEdits, migrateScores, current, fileKey} = deps;
  const entriesById = new Map(catalog.map(entry => [entry.id,entry]));
  const supplied = value.version === 2 ? value.scores : {};
  if (readObject(supplied) !== supplied) throw Error('存档中的曲谱列表无效。');
  const known = id => entriesById.has(id) || archivePersonalId(id) && Object.hasOwn(supplied,id);
  const restored = new Map(), unrecognized = {};
  let retired = 0;
  for (const [id, data] of Object.entries(value.songs)) {
    if (!known(id)) {
      // Preserve unknown songs on re-export. They have no visible library entry.
      restored.set(id,data);
      continue;
    }
    const settings = readObject(data);
    const edits = archivePersonalId(id) ? {} :
      await validateSongEdits(id,settings,() => {retired++;});
    restored.set(id,{...settings,tracks:readSavedInstruments(settings.tracks),...edits});
  }
  const prior = await archiveDurableSession();
  const remembered = fileKey && prior?.fileKey === fileKey ? prior.mapping || {} : {};
  let incoming;
  if (value.version === 1) {
    const legacy = new Map([...restored].filter(([id]) => entriesById.has(id) && !archivePersonalId(id)));
    incoming = await migrateScores(legacy);
  } else {
    incoming = Object.create(null);
    for (const [id,score] of Object.entries(supplied)) {
      if (!known(id)) {
        Object.defineProperty(unrecognized,id,{value:score,enumerable:true,configurable:true});
      } else incoming[id] = studioValidate(score);
    }
  }
  const mapping = Object.create(null), rows = [], personal = [], addedIds = new Set();
  let conflicts = 0;
  for (const [oldId,project] of Object.entries(incoming)) {
    if (!current()) throw Error('已取消较早的导入。');
    let id = remembered[oldId] || oldId;
    const observedAt = Date.now();
    await studioDraftWrites.get(id)?.done;
    const existing = archivePersonalId(id) ? await studioReadPersonal(id) : await studioReadSaved(id);
    if (existing) {
      if (archiveComparable(existing,value.version===1) === archiveComparable(project,value.version===1)) {
        mapping[oldId] = id;
        continue;
      }
      // A deterministic candidate lets the same import be retried after other
      // imports. If a user has since edited it, preserve that version too.
      const candidate = await archiveConflictId(oldId, value.version === 1 ? fileKey : JSON.stringify(project));
      const copy = candidate && await studioReadPersonal(candidate);
      if (copy && archiveComparable(copy,value.version===1) === archiveComparable(project,value.version===1)) {
        mapping[oldId] = candidate;
        continue;
      }
      id = candidate && !copy && !addedIds.has(candidate) ? candidate : 'mine-'+studioId();
      conflicts++;
    }
    mapping[oldId] = id;
    addedIds.add(id);
    const time = Date.now()+1;
    const row = {id,project,time,observedAt,existed:false};
    if (archivePersonalId(id)) {
      row.entry = archivePersonalEntry(project,id,time,null);
      personal.push(row.entry);
    }
    rows.push(row);
  }
  const mapped = new Map([...restored].map(([id,settings]) => [mapping[id] || id,settings]));
  const counts = {count:Object.keys(incoming).length, added:rows.length,conflicts,retired,
    unknown:Object.keys(unrecognized).length,settings:mapped.size,
    revisionWarnings:[...mapped.values()].filter(item=>item?.revisionNotice).length};
  if (deps.preview && !await deps.preview(counts)) return {cancelled:true};
  deps.snapshot?.();
  const before = {songs:Object.fromEntries(practiceFiles),unknownScores:archiveUnknownScores,active:deps.previousActive || ''};
  const changedKeys = [...mapped.keys()];
  if (fileKey && prior?.fileKey===fileKey && !rows.length && prior.undo &&
      changedKeys.every(id=>JSON.stringify(mapped.get(id))===JSON.stringify(practiceFiles.get(id)))) {
    for (const [id,settings] of practiceFiles) if (!mapped.has(id)) mapped.set(id,settings);
    const active=mapping[value.active] || value.active || '';
    deps.restore?.(mapped,active);
    return {mapped,active,...counts,preferenceFailures:archiveMirror(mapped,changedKeys)};
  }
  for (const [id,settings] of practiceFiles) if (!mapped.has(id)) mapped.set(id,settings);
  const batchId=studioId();
  const session = {
    time:Math.max(Date.now(),(prior?.time||0)+1),fileKey,mapping,songs:Object.fromEntries(mapped),
    undo:{batchId,before,changedKeys,rows:rows.map(row=>({id:row.id,time:row.time,personal:!!row.entry}))},
    unknownScores:unrecognized,active:mapping[value.active] || value.active || ''
  };
  await archiveLock(async()=>{
    if ((await archiveDurableSession())?.time !== prior?.time) throw Error('其他页面已变更练习存档，请重新选择文件。');
    await archiveWriteBatch(rows,session,current);
  });
  for (const row of rows) {
    studioVolatile.delete(row.id);
    studioDrafts.delete(row.id);
    studioDraftChannel?.postMessage(row.id);
  }
  for (const entry of personal) studioAddCatalogEntry(entry);
  archiveUnknownScores = unrecognized;
  deps.restore?.(mapped,session.active);
  const preferenceFailures=archiveMirror(mapped,changedKeys);
  return {mapped,active:session.active,...counts,preferenceFailures};
}

function archiveMirror(settings, keys) {
  let failures=0;
  for(const id of keys) {
    try {
      const key='choir.v2.session:'+id;
      const desk=settings.get(id)?.deskV2;
      if(desk!=null) localStorage.setItem(key,JSON.stringify(desk));
      else localStorage.removeItem(key);
    }catch{failures++;}
  }
  return failures;
}

async function archiveConflictId(source, content) {
  if (!globalThis.crypto?.subtle || !content) return '';
  const data = new TextEncoder().encode(source+'\n'+content);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',data));
  return 'mine-'+Array.from(digest.slice(0,16), byte => byte.toString(16).padStart(2,'0')).join('');
}

let archiveUnknownScores = {};
async function recallImportedPractice() {
  const session = await archiveDurableSession();
  if (!session) return;
  archiveUnknownScores = session.unknownScores || {};
  for (const [id,settings] of Object.entries(session.songs || {})) {
    if (!practiceFiles.has(id)) practiceFiles.set(id,settings);
  }
}