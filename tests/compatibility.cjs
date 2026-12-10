'use strict';
// Run with Node 22+ and Chromium/Edge on Windows. Set CHOIR_BROWSER to override.
// Uses a temporary browser profile and loopback port, never the user's music database.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const os=require('node:os');
const path=require('node:path');
const {spawn}=require('node:child_process');
const patch=require('../src/compat-patches.cjs');
const source=process.argv[2] || path.resolve(__dirname,'../src/upstream.html');
const app=patch(fs.readFileSync(source,'utf8'));
const slice=(a,b)=>{let i=app.indexOf(a);if(i<0)i=app.indexOf(a.replaceAll('\n','\r\n'));assert(i>=0,a);const j=app.indexOf(b,i+a.length);assert(j>i,b);return app.slice(i,j);};
const storage=slice("const STUDIO_DRAFT=",'</script>');
const recovery=slice('function studioRecovery(project)','</script>');
const gestures=slice('  let tap=null, rejectClick=false;','  function pickHead');
const click=slice("  renderRegion.addEventListener('click',e=>{\n    if(xmlPreview", "  paper.addEventListener('wheel'".trimEnd());
async function scenario() {
  const ok=(value,msg)=>{if(!value)throw Error(msg);checks.push(msg);};
  const id='mine-'+'a'.repeat(32);
  const A={title:'第一版',parts:[{tone:'piano'}]},B={title:'修订版',parts:[]};
  const payload={version:2,songs:{[id]:{deskV2:{rate:.75}},missing:{future:1}},scores:{[id]:A,future:{unknown:true}},active:id};
  const catalog=[];
  const deps={catalog,current:()=>true,fileKey:'file-A',validateSongEdits:async()=>{throw Error('个人工程不应读取内置轨');},migrateScores:()=>{}};
  const r=await importPracticeArchive(payload,deps);
  ok((await studioReadPersonal(id)).title==='第一版'&&r.active===id,'新库导入个人曲并还原 active');
  ok(r.mapped.get(id).deskV2.rate===.75&&JSON.parse(localStorage.getItem('choir.v2.session:'+id)).rate===.75,'新个人曲保留 deskV2 与镜像');
  ok(r.mapped.get('missing').future&&archiveUnknownScores.future.unknown,'未知曲设置和未知曲谱可再次导出');
  catalog.push(...await studioReadLibrary());
  const duplicate=await importPracticeArchive(payload,deps);
  ok(duplicate.conflicts===0&&(await studioReadLibrary()).length===1,'重复读取同档幂等');
  const conflict={...payload,scores:{[id]:B},songs:{[id]:{deskV2:{rate:1.5}}}};
  const imported=await importPracticeArchive(conflict,{...deps,fileKey:'file-B'});
  ok(imported.conflicts===1&&imported.active!==id&&(await studioReadPersonal(id)).title==='第一版'&&(await studioReadPersonal(imported.active)).title==='修订版','异版本自动另存并重映射活动曲');
  ok(imported.mapped.has(imported.active)&&JSON.parse(localStorage.getItem('choir.v2.session:'+imported.active)).rate===1.5,'冲突副本关联自己的练习设置');
  const entry=(await studioReadLibrary()).find(e=>e.id===id);
  const saved=await studioSavePersonal({...A,title:'更新一'},entry);
  const parallel=await studioSavePersonal({...A,title:'更新二'},entry);
  ok(saved.id===id && parallel.id!==id && (await studioReadPersonal(saved.id)).title==='更新一','两个页面持有过期版号时保留两个工程');
  const v1={version:1,songs:{river:{speed:.75}},active:'river'};
  const legacyDeps={catalog:[{id:'river'}],fileKey:'v1-river',current:()=>true,validateSongEdits:async()=>({pitches:[],order:null}),
    migrateScores:async()=>({river:{title:'旧版河',parts:[{id:studioId(),tone:'piano'}]}})};
  const migrated=await importPracticeArchive(v1,legacyDeps);
  ok(migrated.mapped.get('river').speed===.75 && (await studioReadSaved('river')).title==='旧版河','V1 设置被传给迁移链，生成内置曲的可编辑稿');
  const again=await importPracticeArchive(v1,legacyDeps);
  ok(again.conflicts===0,'V1 转换产生新内部 ID 后仍能识别相同音乐内容');
  const before=JSON.stringify(await archiveDurableSession());
  let aborted=false;
  try {await archiveWriteBatch([
    {id:'verifier-new',project:B,time:Date.now(),existed:false,observedAt:Date.now()},
    {id,project:B,time:Date.now(),existed:false,observedAt:0}
  ],{time:1,songs:{}},()=>true);} catch{aborted=true;}
  ok(aborted&&!await studioReadSaved('verifier-new')&&JSON.stringify(await archiveDurableSession())===before,'真实 IndexedDB 中途冲突整批回滚（含会话）');
  const readDb=studioOpenDatabase;
  studioOpenDatabase=async()=>{throw Error('受限存储测试');};
  const fallbackId='mine-'+'d'.repeat(32);
  const fallbackPayload={version:2,songs:{[fallbackId]:{}},scores:{[fallbackId]:A},active:fallbackId};
  const fallback=await importPracticeArchive(fallbackPayload,{...deps,fileKey:'fallback'});
  ok((await studioReadPersonal(fallback.active)).title==='第一版' && (await studioReadLibrary()).some(e=>e.id===fallback.active),'数据库不可用时从单键持久回退读回工程及目录');
  const str=localStorage.getItem(ARCHIVE_FALLBACK);
  const write=Storage.prototype.setItem;
  Storage.prototype.setItem=function(key,value){if(key===ARCHIVE_FALLBACK)throw Error('模拟配额不足');return write.call(this,key,value);};
  let full=false;
  try {await importPracticeArchive({...fallbackPayload,scores:{[fallbackId]:B}},deps);}catch{full=true;}
  Storage.prototype.setItem=write;
  ok(full&&localStorage.getItem(ARCHIVE_FALLBACK)===str,'回退空间不足保持上次完整快照');
  studioOpenDatabase=readDb;
  const fresh='mine-'+'5'.repeat(32), edited='mine-'+'6'.repeat(32);
  const savedPref='mine-'+'7'.repeat(32), baseKey='river';
  const more={version:2,name:'撤回回归',scores:{[fresh]:A,[edited]:A,[savedPref]:A},songs:{[fresh]:{},[edited]:{},[savedPref]:{deskV2:{rate:1}},[baseKey]:{deskV2:{rate:1.5}}},active:fresh};
  const undoDeps={...deps,fileKey:'undo-1',catalog:[...catalog,{id:baseKey}],validateSongEdits:async()=>({}),
    restore:(settings)=>{practiceFiles.clear();for(const item of settings)practiceFiles.set(...item);
      localStorage.setItem('choir.v2.session:'+baseKey, JSON.stringify({rate:3}));}};
  practiceFiles.set(baseKey,{deskV2:{rate:.5}});
  const no=await importPracticeArchive(more,{...undoDeps,preview:async()=>false});
  ok(no.cancelled&&!await studioReadPersonal(fresh),'取消预览不会写入任何工程');
  let preview;
  await importPracticeArchive(more,{...undoDeps,preview:async totals=>{preview=totals;return true;}});
  ok(preview.added===3&&preview.settings===4,'预览显示准确的新谱与设定数量');
  ok(JSON.parse(localStorage.getItem('choir.v2.session:'+baseKey)).rate===1.5,'旧页面释放后再恢复导入偏好');
  const token=(await archiveDurableSession()).undo.batchId;
  const changedEntry=(await studioReadLibrary()).find(x=>x.id===edited);
  await studioSavePersonal({...A,title:'导入后修改'},changedEntry);
  localStorage.setItem('choir.v2.session:'+savedPref, JSON.stringify({rate:.75}));
  const reversed=await undoArchiveImport(token,{restore:settings=>{practiceFiles.clear();for(const item of settings)practiceFiles.set(...item);}});
  ok(reversed.removed===1&&!await studioReadPersonal(fresh),'撤回整批只移除批次中新建、未改的谱');
  ok((await studioReadPersonal(edited)).title==='导入后修改'&&(await studioReadPersonal(savedPref)).title==='第一版','后来编辑或已练习的工程保留');
  ok(practiceFiles.get(baseKey).deskV2.rate===.5&&JSON.parse(localStorage.getItem('choir.v2.session:'+savedPref)).rate===.75,'旧练习设置恢复且不会覆盖后来调整');
  let expired=false;try{await undoArchiveImport(token);}catch{expired=true;}ok(expired,'过期的撤回操作不再写入');
  studioOpenDatabase=async()=>{throw Error('回退撤回测试');};
  const fo='mine-'+'b'.repeat(32);
  await importPracticeArchive({version:2,scores:{[fo]:B},songs:{}},{...deps,fileKey:'fo'});
  const fallbackToken=(await archiveDurableSession()).undo.batchId;
  await undoArchiveImport(fallbackToken);
  ok(!await studioReadPersonal(fo)&&!(await studioReadLibrary()).some(e=>e.id===fo),'单键回退可同时撤销目录和工程');
  studioOpenDatabase=readDb;
  const painted=previewArchiveImport('test.json',{count:3,added:1,conflicts:1,settings:2});
  const dialog=document.querySelector('dialog[open]');
  ok(dialog?.textContent.includes('1 份同编号异内容')&&dialog.querySelectorAll('button').length===2,'原生预览框同时呈现冲突数、确认与取消');
  dialog.close('cancel');ok(!await painted,'关闭预览返回安全的取消结果');
  const rec=studioRecovery('test-recovery');
  ok(rec.flush(B)&&await rec.find()&&(await rec.restore()).title==='修订版','页面隐藏时同步抢救草稿可恢复');
  await rec.clear();
  ok(!await rec.find(),'恢复并保存后清除已处理的草稿');
  const measure=document.querySelector('.measure'),note=document.querySelector('.note');
  const fire=(type,target,x,y,pointerId=1)=>target.dispatchEvent(new PointerEvent(type,{pointerId,pointerType:'touch',clientX:x,clientY:y,bubbles:true}));
  const choose=()=>note.dispatchEvent(new MouseEvent('click',{detail:1,bubbles:true}));
  fire('pointerdown',paper,10,10);fire('pointerup',paper,11,10);choose();
  ok(selections===1 && lastPass===2 && location.hash==='','读谱点音头只选小节且保留演奏遍次');
  fire('pointerdown',paper,10,10);fire('pointermove',paper,40,10);fire('pointerup',paper,10,10);choose();
  ok(selections===1,'滑动返回起点不触发选中');
  fire('pointerdown',paper,10,10);fire('pointerdown',paper,40,10,2);fire('pointerup',paper,40,10,2);fire('pointerup',paper,10,10);choose();
  ok(selections===1,'双指松开不触发点选');
  fire('pointerdown',paper,10,10);fire('pointercancel',paper,10,10);choose();
  ok(selections===1,'取消的触摸不触发点选');
  fire('pointerdown',paper,10,10);fire('pointerup',paper,10,10);choose();
  ok(selections===2,'取消后下一次独立点按正常');
}
const setup=`const checks=[],practiceFiles=new Map(), studioValidate=x=>x, studioCompile=()=>({song:{length:1}}),studioId=()=>crypto.randomUUID().replaceAll('-','');
const readObject=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},readSavedInstruments=x=>x||{},studioAddCatalogEntry=()=>{},studioFail=m=>{throw Error(m)};
const signal=new AbortController().signal,renderRegion=document.getElementById('region'),paper=document.getElementById('paper'),practice=true,xmlPreview=false,$=()=>({getAttribute:()=>false}),score={bars:[{id:'abc'}]};
let selections=0,lastPass=0;
function selectBar(i,pass){selections++;lastPass=pass}
function studioNotationBar(id){return id.match(/^m(.*?)p/)[1]}`;
const html='<!doctype html><meta charset="utf-8"><div id="paper"><div id="region"><div class="measure" id="mabcp0-pass2"><i class="note"></i></div></div></div><script>'
  +[setup,storage,recovery,gestures,click,scenario.toString(),`scenario().then(()=>checks).catch(e=>({error:e.stack,checks})).then(result=>fetch('/result',{method:'POST',body:JSON.stringify(result)}));`].join('\n')+'</script>';
const browser=process.env.CHOIR_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'choir-v2-compat-'));
let child,timer;
const server=http.createServer((req,res)=>{
  if(req.url==='/result'){
    let body='';req.on('data',chunk=>{body+=chunk});req.on('end',()=>{
      res.end('ok');
      const result=JSON.parse(body);console.log(JSON.stringify(result,null,2));
      finish(Array.isArray(result)?0:1);
    });
  } else {res.writeHead(200,{'content-type':'text/html;charset=utf-8'});res.end(html);}
});
function finish(code){
  clearTimeout(timer);process.exitCode=code;server.close();server.closeAllConnections();if(child)child.kill();
}
server.listen(0,'127.0.0.1',()=>{
  child=spawn(browser,['--headless','--disable-gpu','--disable-background-networking','--no-first-run','--user-data-dir='+profile,
    'http://127.0.0.1:'+server.address().port],{windowsHide:true,stdio:'ignore'});
  child.on('error',e=>{console.error(e);finish(1);});
  child.once('exit',()=>{try{fs.rmSync(profile,{recursive:true,force:true,maxRetries:3});}catch{}});
  timer=setTimeout(()=>{console.error('回归运行超时');finish(1);},35000);
});
