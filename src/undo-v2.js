function archiveLock(work) {
  const latest=()=>{archiveFallbackCache=undefined;return work();};
  return navigator.locks?.request ? navigator.locks.request('choir.v2.import',latest) : latest();
}

function archiveDialog(title, paragraphs, primary, cancel='') {
  const dialog=document.createElement('dialog');
  dialog.style.cssText='width:min(92vw,32rem);max-height:85dvh;padding:1.35rem;border:1px solid #c4d0cd;border-radius:16px;box-shadow:0 18px 70px #172b3140;background:#fff;color:#183333';
  const heading=document.createElement('h2');
  const name='archive-dialog-'+studioId();
  heading.id=name; heading.textContent=title;
  dialog.setAttribute('aria-labelledby',name);dialog.append(heading);
  for(const text of paragraphs.filter(Boolean)){
    const p=document.createElement('p');p.textContent=text;dialog.append(p);
  }
  const form=document.createElement('form');
  form.method='dialog';form.style.cssText='display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap';
  for(const [label,value] of [[cancel,'cancel'],[primary,'yes']]){
    if(!label)continue;
    const button=document.createElement('button');
    button.textContent=label;button.value=value;button.className='hub-button';
    button.style.minHeight='48px';
    if(value==='yes')button.classList.add('primary');
    form.append(button);
  }
  dialog.append(form);document.body.append(dialog);
  return new Promise(resolve=>{
    dialog.addEventListener('close',()=>{const accepted=dialog.returnValue==='yes';dialog.remove();resolve(accepted);},{once:true});
    dialog.showModal();
  });
}

function previewArchiveImport(file,counts) {
  const same=counts.count-counts.added;
  return archiveDialog('导入预览',[
    file,
    '读取到 '+counts.count+' 份曲谱与 '+counts.settings+' 条练习设置。',
    '将写入 '+counts.added+' 份曲谱，其中 '+counts.conflicts+' 份同编号异内容曲谱将另存为个人副本；已有相同内容 '+same+' 份。',
    counts.unknown?'另有 '+counts.unknown+' 份未知曲谱随下一次备份保留。':'',
    counts.retired?'有 '+counts.retired+' 项旧音高修改无法自动匹配，请保留原档核对。':'',
    counts.revisionWarnings?'《河》的原谱已换版，旧小节修改需按新谱核对。':'',
    '确认后可在「资料与备份」撤回本次导入。'
  ],'确认导入','取消');
}

async function undoArchiveImport(expectedBatch, options={}) {
  return archiveLock(async()=>{
    const session=await archiveDurableSession(), undo=session?.undo;
    if(!undo || undo.batchId!==expectedBatch) throw Error('可撤回的导入已改变，请重新查看。');
    const merged=new Map(Object.entries(session.songs || {}));
    const keepSettings=new Set(),retained=new Set(),removed=new Set();
    for(const [id,settings] of practiceFiles) merged.set(id,settings);
    for(const id of undo.changedKeys){
      // Other windows can change preferences without updating our in-memory map.
      try {
        const text=localStorage.getItem('choir.v2.session:'+id);
        if(text!==null) merged.set(id,{...merged.get(id),deskV2:JSON.parse(text)});
      } catch {}
      if(JSON.stringify(merged.get(id))!==JSON.stringify(session.songs[id])) keepSettings.add(id);
    }
    function eligible(row,record,elsewhere=0) {
      const owned=record?.archiveBatch===undo.batchId && record.time===row.time;
      return owned && !keepSettings.has(row.id) && !studioVolatile.has(row.id) && elsewhere<=row.time;
    }
    function otherStoreTime(row) {
      if(row.personal) return studioFallbackLibrary()[row.id]?.entry?.updated || 0;
      try {return JSON.parse(localStorage.getItem(STUDIO_FALLBACK+'.'+row.id))?.time || 0;} catch {return 0;}
    }
    function previousSession(){
      const before=undo.before;
      for(const id of undo.changedKeys){
        if(keepSettings.has(id)||retained.has(id)) continue;
        if(Object.hasOwn(before.songs,id)) merged.set(id,before.songs[id]);
        else merged.delete(id);
      }
      for(const id of removed) if(!Object.hasOwn(before.songs,id)) merged.delete(id);
      return {time:Math.max(Date.now(),session.time+1),songs:Object.fromEntries(merged),
        active:before.active || '',unknownScores:before.unknownScores || {},mapping:{}};
    }
    let previous;
    if(archiveFallback().session?.undo?.batchId===undo.batchId){
      const fallback=archiveFallback(),projects={...fallback.projects},entries={...fallback.entries};
      for(const row of undo.rows){
        let separate;
        try {separate=await studioScoreTransaction('readonly',store=>store.get(row.id));} catch {}
        const newer=Math.max(otherStoreTime(row),separate?.time || 0);
        if(eligible(row,projects[row.id],newer)){
          delete projects[row.id];delete entries[row.id];removed.add(row.id);
        } else retained.add(row.id);
      }
      previous=previousSession();
      const next={entries,projects,session:previous};
      localStorage.setItem(ARCHIVE_FALLBACK,JSON.stringify(next));archiveFallbackCache=next;
    } else {
      const db=await studioOpenDatabase();
      await new Promise((resolve,reject)=>{
        const tx=db.transaction(['scores','library'],'readwrite'),scores=tx.objectStore('scores'),library=tx.objectStore('library');
        let issue;
        tx.oncomplete=resolve;
        tx.onabort=()=>reject(issue||tx.error||Error('撤回事务已取消。'));
        const current=scores.get(ARCHIVE_SESSION);
        current.onsuccess=()=>{
          if(current.result?.undo?.batchId!==undo.batchId){issue=Error('其他页面已变更存档。');tx.abort();return;}
          let remaining=undo.rows.length;
          function finish(){previous=previousSession();scores.put(previous,ARCHIVE_SESSION);}
          if(!remaining) finish();
          for(const row of undo.rows) {
            const get=scores.get(row.id);
            get.onsuccess=()=>{
              const newer=Math.max(otherStoreTime(row),archiveFallback().projects?.[row.id]?.time || 0);
              if(eligible(row,get.result,newer)){
                scores.delete(row.id);if(row.personal)library.delete(row.id);removed.add(row.id);
              } else retained.add(row.id);
              if(!--remaining) finish();
            };
          }
        };
      });
    }
    archiveUnknownScores=previous.unknownScores;
    for(const id of removed){studioDrafts.delete(id);studioVolatile.delete(id);studioDraftChannel?.postMessage(id);}
    await options.restore?.(merged,previous.active);
    const failures=archiveMirror(merged,undo.changedKeys);
    return {removed:removed.size,retained:retained.size,changed:keepSettings.size,failures};
  });
}

async function requestArchiveUndo(){
  try {
    const session=await archiveDurableSession();
    if(!session?.undo){await archiveDialog('暂无可撤回的导入',['本设备最近没有可撤回的练习存档导入。'],'知道了');return;}
    const undo=session.undo;
    if(!await archiveDialog('撤回上次导入',[
      '该批次写入 '+undo.rows.length+' 份曲谱，涉及 '+undo.changedKeys.length+' 条练习设置。',
      '将移除本批新增且仍保持原样的曲谱，恢复原有练习设置。导入后编辑过的工程或调整过的设置会保留。'
    ],'撤回此次导入','取消')) return;
    currentPlayer?.snapshot?.();
    const result=await undoArchiveImport(undo.batchId,{restore:async(settings,active)=>{
      currentPlayer?.dispose();currentPlayer=null;
      practiceFiles=settings;catalog=[...builtInCatalog,...await studioReadLibrary()];
      const hash='#'+(catalog.some(entry=>entry.id===active)?active:'resources');
      if(location.hash===hash) route();else location.hash=hash;
    }});
    await archiveDialog('已撤回上次导入',[
      '移除 '+result.removed+' 份本批新增曲谱，保留 '+result.retained+' 份后续变更或已由其他来源保存的工程。',
      result.changed?'保留 '+result.changed+' 条导入后修改的练习设置。':'',
      result.failures?'部分界面偏好暂时无法写入本地缓存。':''
    ],'完成');
  } catch(error){await archiveDialog('撤回未完成',[error.message||'曲库写入失败，可重新尝试。'],'关闭');}
}