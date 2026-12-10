'use strict';
const fs = require('node:fs');
const path = require('node:path');

// Applies exclusively to the audited V1.1.1 source. Every anchor must be unique.
// Slice untouched bytes, including the large embedded resource bodies, verbatim.
module.exports = function patchCompatibility(html) {
  // Embedded PDFs and sample data precede the runtime and may occupy hundreds of MB.
  const runtimeAt=html.indexOf('const CHOIR_GROUPS =');
  if (runtimeAt<0) throw Error('未找到 V1.1.1 练习运行时。');
  const prefix=html.slice(0,runtimeAt);
  html=html.slice(runtimeAt);
  function index(mark, from=0) {
    let at = html.indexOf(mark,from);
    if(at<0 && mark.includes('\n')) at=html.indexOf(mark.replaceAll('\n','\r\n'),from);
    if (at < 0) throw Error('兼容补丁缺少定位标记 '+mark.slice(0,100));
    return at;
  }
  function replace(start,end,value) {
    const at = index(start), next = index(end,at+start.length);
    if (html.includes(start,at+start.length)) throw Error('兼容补丁定位重复 '+start);
    html = html.slice(0,at)+value+'\n'+html.slice(next);
  }
  function line(start,value) {
    const at = index(start), end = index('\n',at);
    if (html.includes(start,at+start.length)) throw Error('兼容补丁定位重复 '+start);
    html = html.slice(0,at)+value+html.slice(end);
  }
  const storage = ['storage-v2.js','undo-v2.js'].map(file=>fs.readFileSync(path.join(__dirname,file),'utf8')).join('\n');
  line('async function studioSavePersonal(score,entry=null) {', storage+'\n\nasync function studioSavePersonal(score,entry=null) {');
  replace('  for(const {entry} of Object.values(studioFallbackLibrary())) {','  return [...entries.values()]',`  const fallbackEntries = [
    ...Object.values(studioFallbackLibrary()).map(row => row.entry),
    ...Object.values(archiveFallback().entries || {})
  ];
  for (const entry of fallbackEntries) {
    if (!entries.has(entry.id) || entry.updated > entries.get(entry.id).updated) entries.set(entry.id,entry);
  }`);
  replace('  const record=(fallback?.entry.updated','  return record?studioValidate(record):null;',`  const imported = archiveFallback().projects?.[id];
  const latest = newestRecord([primary, legacy && {time:legacy.entry?.updated,project:legacy.score},
    fallback && {time:fallback.entry.updated,project:fallback.score},imported], row => row.time || 0);
  const record = latest?.project;`);
  line('  const newest=fallback&&fallback.time',`  const newest=newestRecord([primary,fallback,archiveFallback().projects?.[key]],row=>row.time||0);`);
  replace('  const now=Date.now(),id=entry?.id','  studioDraftChannel?.postMessage(id);',`  const fallback = studioFallbackLibrary(), imports = archiveFallback().entries || {};
  let id=entry?.id ?? 'mine-'+studioId();
  let updated;
  const now=Math.max(Date.now(),(entry?.updated ?? 0)+1);
  const duration=studioCompile(score).song.length;
  function prepare(latest) {
    const stale=entry?.updated && latest && latest.updated>entry.updated;
    if(stale) id='mine-'+studioId();
    updated={id,name:score.title,created:stale?now:entry?.created??now,updated:now,personal:true,studioPreset:true,
      piano:score.parts.some(p=>p.tone==='piano')?'ready':'no-source',duration};
    if(stale) updated.name += '（并行修改副本）';
  }
  let db;
  try { db=await studioOpenDatabase(); } catch {}
  if(db) {
    await new Promise((resolve,reject)=>{
      const tx=db.transaction(['scores','library'],'readwrite');
      const library=tx.objectStore('library'),request=library.get(id);
      request.onsuccess=()=>{
        prepare(newestRecord([request.result?.entry??request.result, fallback[id]?.entry, imports[id]],row=>row.updated||0));
        library.put(updated,id);
        tx.objectStore('scores').put({time:now,project:score},id);
      };
      tx.oncomplete=resolve;
      tx.onabort=()=>reject(tx.error||Error('保存事务已取消。'));
    });
  } else {
    prepare(newestRecord([fallback[id]?.entry,imports[id]],row=>row.updated||0));
    fallback[id]={entry:updated,score};
    localStorage.setItem(STUDIO_LIBRARY,JSON.stringify(fallback));
  }`);
  line('    const snapshot=score,entryToSave=personalEntry;', '    const snapshot=score;');
  line('      const updated=await studioSavePersonal(snapshot,entryToSave);','      const updated=await studioSavePersonal(snapshot,personalEntry);');
  line('      songs:Object.fromEntries(practiceFiles),scores:await studioSaveProjects(getCatalog())};',
    '      songs:Object.fromEntries(practiceFiles),scores:{...archiveUnknownScores,...await studioSaveProjects(getCatalog())}};');
  line("  byId('archive-open').addEventListener('click',() => file.click());",`  byId('archive-open').addEventListener('click',() => file.click());
  const undoButton=document.createElement('button');
  undoButton.type='button';undoButton.id='archive-undo';undoButton.textContent='撤回上次导入';
  undoButton.addEventListener('click',requestArchiveUndo);
  byId('archive-open').after(undoButton);`);
  line('      const value = JSON.parse(await selected.text());',`      const inputText = await selected.text();
      let value = JSON.parse(inputText);
      const fileKey = await archiveConflictId('archive',inputText);`);
  replace('        const id=preset??active();','      if (value?.schema !== ARCHIVE_SCHEMA',`        const requested=preset??active();
        const id=catalog.some(entry=>entry.id===requested)?requested:'mine-'+studioId();
        value={schema:ARCHIVE_SCHEMA,version:2,name:project.title,active:id,
          songs:Object.fromEntries(practiceFiles),scores:{[id]:project}};
      }`);
  replace('      let retired = 0;','    } catch (error) {\n      if (revision',`      const result=await importPracticeArchive(value,{catalog,validateSongEdits,migrateScores,fileKey,snapshot,previousActive:active(),
        preview:counts=>previewArchiveImport(selected.name,counts),current:()=>revision===loadRevision,
        restore:(settings,target)=>restore(settings,getCatalog().some(entry=>entry.id===target)?target:'')});
      if(result.cancelled){status('已取消导入。');return;}
      name.value=title||'跟唱练习';
      const outcome='已读取 '+name.value+' · '+result.count+' 份曲谱。'+
        (result.conflicts?'已将 '+result.conflicts+' 份内容冲突的谱另存为个人曲。':'')+
        (result.retired?'有 '+result.retired+' 项旧音高修改无法匹配；请保留原档供核对。':'')+
        (result.unknown?'有 '+result.unknown+' 份未知编号曲谱随备份保留。':'')+
        (result.preferenceFailures?'部分界面偏好无法写入本地缓存，已保留在练习存档。':'');
      status(outcome);
      await archiveDialog('导入完成',[outcome,'在「资料与备份」中可以撤回本次导入。'],'完成');
`);
  line('    const entries=await studioReadLibrary();','    await recallImportedPractice();\n    const entries=await studioReadLibrary();');
  replace('      if(entry&&!entry.personal&&existing&&!existing.bars.some','      if(!previous&&existing&&entry?.assetVersion', '');
  replace('  let touchStart=null,tap=null;','  function pickHead(choice,muting)',`  let tap=null, rejectClick=false;
  const pointers=new Map();
  const cancelTap=()=>{tap=null;rejectClick=true;};
  paper.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'){tap=null;rejectClick=false;return;}
    if(!pointers.size){tap=null;rejectClick=false;}
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pointers.size>1) cancelTap();
  },{signal,passive:true});
  const checkTravel=e=>{
    const start=pointers.get(e.pointerId);
    if(start&&Math.hypot(start.x-e.clientX,start.y-e.clientY)>8) cancelTap();
  };
  window.addEventListener('pointermove',checkTravel,{signal,passive:true});
  window.addEventListener('pointerup',e=>{
    if(!pointers.has(e.pointerId)) return;
    checkTravel(e); pointers.delete(e.pointerId);
    if(!rejectClick&&!pointers.size) tap={x:e.clientX,y:e.clientY,time:e.timeStamp};
  },{signal,passive:true});
  window.addEventListener('pointercancel',e=>{if(pointers.delete(e.pointerId)) cancelTap();},{signal,passive:true});
  window.addEventListener('blur',()=>{pointers.clear();cancelTap();},{signal});
`);
  replace('    } else if(practice&&entry) {\n      const index=score.bars.findIndex', '    } else {\n      const target=notationTargets.get(element);','');
  replace('    const point=tap;tap=null;', '    if(muting) {\n      const element=e.target.closest',`    const point=tap;tap=null;
    if(e.detail&&rejectClick) return;
    if(practice&&!muting) {
      const measure=e.target.closest('.measure');
      const index=measure?score.bars.findIndex(b=>b.id===studioNotationBar(measure.id)):-1;
      if(index>=0) selectBar(index,Number(measure.id.match(/-pass(\\d+)$/)?.[1])||1);
      return;
    }
    if(point&&e.detail&&e.timeStamp-point.time<700&&touchNotes(e,point,muting)) return;`);
  replace("    if(practice&&entry&&$('play').textContent==='播放') {", '    const symbol=symbolElement(e),mapped=notationTargets.get(symbol);', '');
  line("  paper.addEventListener('touchend',()=>{pinch=null;},{signal});",`  paper.addEventListener('touchend',()=>{pinch=null;},{signal});
  paper.addEventListener('touchcancel',()=>{pinch=null;cancelTap();},{signal});`);
  line('  let previous=null,restored=null,sequence=', '  let previous=null,restored=null,restoredTime=0,sequence=Promise.resolve(),changed=false;');
  line('    async restore(){const row=await read(previous);', `    async restore(){const row=await read(previous);if(!row)studioFail('未找到上次的草稿。');changed=true;restored=previous;restoredTime=row.time;return studioValidate(row.score,{draft:true});},`);
  replace('    clear(){if(!changed)return;const keys=', '  };\n}\n', `    flush(score) {
      changed=true;
      try {localStorage.setItem(own,JSON.stringify({time:Date.now(),score}));} catch {return false;}
      return true;
    },
    clear(){if(!changed)return;const keys=new Set([own,restored].filter(Boolean));previous=null;restored=null;changed=false;
      return enqueue(async()=>{for(const key of keys){
        try {await studioScoreTransaction('readwrite',store=>{
          const get=store.get(key);
          get.onsuccess=()=>{if(key===own || (get.result?.time??0)<=restoredTime) store.delete(key);};
          return get;
        });}catch{}
        try{const row=JSON.parse(localStorage.getItem(key));if(key===own || (row?.time??0)<=restoredTime)localStorage.removeItem(key);}catch{}
      }});
    }`);
  line("  window.addEventListener('beforeunload',event=>{", `  const flushOnExit=()=>{if(!practice && dirty) recovery.flush(score);};
  window.addEventListener('pagehide',flushOnExit,{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden) flushOnExit();},{signal});
  window.addEventListener('beforeunload',event=>{`);
  return prefix + html;
};
