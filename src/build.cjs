'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
let source=read('upstream.html').replaceAll('\r\n','\n');
source=require('./compat-patches.cjs')(source);
source=require('./audio-patches.cjs')(source);
function change(old,value) {
  const start=source.indexOf(old);
  if(start<0 || source.indexOf(old,start+old.length)!==-1) throw Error('无法唯一匹配 '+old);
  source=source.slice(0,start)+value+source.slice(start+old.length);
}
change('content="1.1.1"','content="2.0.0"');
change('  const resource=leaseAsset(reference);\n  const url=new URL(resource.url,document.baseURI);',`  let resource;
  if(window.CHOIR_GZIP?.[reference]) {
    if(typeof DecompressionStream!=='function') throw Error('此浏览器无法解压单文件资源。请使用目录版 index.html，或用支持 gzip 解压的浏览器打开。');
    const [type,id]=embeddedAssets[reference];
    const stream=new Blob([decodeAsset(id)]).stream().pipeThrough(new DecompressionStream('gzip'));
    const blob=new Blob([await new Response(stream).arrayBuffer()],{type});
    const url=URL.createObjectURL(blob);
    resource={url,release:()=>URL.revokeObjectURL(url)};
  } else resource=leaseAsset(reference);
  const url=new URL(resource.url,document.baseURI);`);
change('  function drawTime(details) {','  let playheadGeometry=null;\n  function drawTime(details) {');
const cursorFrom=source.indexOf('    const box=measure.getBoundingClientRect(),[start,end]=details.cue;');
const cursorTo=source.indexOf('\n\n  }\n\n  player=attachStudioTransport',cursorFrom);
if(cursorFrom<0 || cursorTo<cursorFrom) throw Error('播放光标定位未匹配');
change(source.slice(cursorFrom,cursorTo),read('playhead.jsfrag').trimEnd());
change("  const resumePath='choir-position:'+key;",`  const overlay=practice?rehearsalOverlay(key,score.presetRevision || null):null;
  if(overlay) applyRehearsalSound(score,overlay);
  const resumePath='choir-position:'+key;`);
const oldSaver=source.slice(source.indexOf('  let practiceWrite=Promise.resolve();'),source.indexOf('  function mute(head=null)'));
change(oldSaver,`  function savePracticeSettings() {
    if (overlay) overlay.performance=score.performance;
  }
`);
change('    if(practice) savePracticeSettings();\n  }\n  on(\'mute-note\'',`    if(practice) {
      const updated=selected();
      if(updated) overlay.masks[updated.id]={signature:maskSignature(updated),whole:!!updated.muted,heads:updated.pitches.map(p=>!!p.muted)};
      savePracticeSettings();
    }
  }
  on('mute-note'`);
change('    score=saved;\n    const nextBar=', '    score=saved;\n    if(overlay) applyRehearsalSound(score,overlay);\n    const nextBar=');
change("    const id=personalEntry?.id??key;\n    $('switch-mode').hidden=false;", "    const id=personalEntry?.id??key;\n    if(preset) $('copy-preset').href='#studio/'+key+'/copy/'+index;\n    $('switch-mode').hidden=false;");
change("  on('view-score','click',()=>{if(practice&&!showPdf&&entry) location.hash=$('switch-mode').hash;else selectSheet(false);});","  on('view-score','click',()=>selectSheet(false));");
change('  return {load,stop,setBar,restartBar,block(enabled){','  return {load,stop,setBar,restartBar,'+read('transport-v2-methods.jsfrag')+'\nblock(enabled){');
change('  return {refreshShared,confirmLeave,dispose(){',`  const desk=mountStudioV2({root,practice,key,entry,score,signal,player,overlay});
  if(practice && entry) setLastPracticed(entry.id);
  if(location.hash==='#studio/import') {
    const opener=document.createElement('button');
    opener.textContent='选择工程、MusicXML 或 MXL 文件';
    opener.className='hub-button primary';
    opener.onclick=()=>$('file').click();
    root.prepend(opener);
    $('file').addEventListener('change',()=>opener.remove(),{once:true,signal});
  }
  return {snapshot:()=>desk?.snapshot?.(),refreshShared,confirmLeave,dispose(){
    desk?.snapshot?.();`);
change("fresh:id==='studio'&&view==='new'","fresh:id==='studio'&&['new','import'].includes(view)");
change("async function route(moveFocus=false) {",`async function route(moveFocus=false) {
  const archivePanel=byId('practice-archive');
  if(archivePanel && archivePanel.parentElement!==document.body) document.body.insertBefore(archivePanel,app);`);
change("const greeting=!id||['welcome','guide','letter','editing-guide'].includes(id);","const greeting=['letter','editing-guide'].includes(id);");
change("    if(id!=='studio'&&!entry) {\n      home();","    if(id!=='studio'&&!entry) {\n      showLibrary(id==='personal'?'personal':['resources','welcome','guide'].includes(id)?'resources':'library');");
change("    byId('practice-archive').hidden=id==='studio'||Boolean(panel);","    byId('practice-archive').hidden=true;");
change("      const source=entry&&!entry.personal&&!existing?await loadSong(key):null;\n      const score=existing??(source?studioFromPractice(source,original||asCopy?{}:undefined):studioNew());",
       "      const score=existing??(builtIn?await loadFrozenScore(key):studioNew());");
change("const original=studioFromPractice(await loadSong(key),{});","const original=await loadFrozenScore(key);");
change("    catalog=[...builtInCatalog,...entries];\n    attachArchive();","    catalog=[...builtInCatalog,...entries];\n    hydrateDeskSessions();\n    attachArchive();");
change("snapshot:() => currentPlayer?.snapshot?.(),","snapshot:() => {hydrateDeskSessions();currentPlayer?.snapshot?.();},");
const marker='<script>\nwindow.CHOIR_CATALOG=';
const bodyStart=source.indexOf(marker);
if(bodyStart<0) throw Error('没有找到曲库启动点');
let shell=source.slice(0,bodyStart);
const blocks=[...source.slice(bodyStart).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const runtime=blocks.join('\n;\n').replace("window.addEventListener('hashchange',()=>route(true));",()=>read('library.js')+'\n'+read('session-overlay.js')+'\n'+read('studio-ui-v2.js')+"\nwindow.addEventListener('hashchange',()=>route(true));");
const js='window.CHOIR_SUMMARY='+read('catalog-summary.json')+';\n'+runtime;
new vm.Script(js);
const sm=shell.match(/<style>([\s\S]*?)<\/style>/);
const css=sm[1]+'\n'+read('library.css')+'\n'+read('studio-v2.css');
shell=shell.replace(sm[0],'<link rel="stylesheet" href="interface.css">');
const build=shell+'<script src="runtime.js"></script>\n</body></html>';
fs.writeFileSync(path.join(root,'runtime.js'),js);
fs.writeFileSync(path.join(root,'interface.css'),css);
fs.writeFileSync(path.join(root,'index.html'),build);
if(process.argv.includes('--single')){
  const catalog=JSON.parse(read('resource-manifest.json')).resources;
  const records=[...catalog,...Object.keys(JSON.parse(read('catalog-summary.json'))).map((key,i)=>({path:'assets/presets/'+key+'.js',type:'text/javascript',id:'choir-preset-'+i}))];
  const map=Object.fromEntries(records.map(r=>[r.path,[r.type,r.id]]));
  const packed=Object.create(null);
  const f=fs.openSync(path.join(root,'..','合唱练习台_2.0_单文件.html'),'w');
  try {
    fs.writeSync(f,shell.replace('<link rel="stylesheet" href="interface.css">',()=>'<style>'+css+'</style>'));
    for(const r of records){
      let bytes=fs.readFileSync(path.join(root,r.path));
      // Only compress internal executable payloads. Document and PDF links can
      // continue to resolve synchronously, including within source audit pages.
      if(r.path.startsWith('assets/presets/') || r.path.endsWith('/song.js') || r.path==='assets/studio/verovio.js'){
        bytes=require('node:zlib').gzipSync(bytes,{level:6});
        packed[r.path]=true;
      }
      fs.writeSync(f,'<script type="application/octet-stream" id="'+r.id+'">'+bytes.toString('base64')+'</script>\n');
    }
    fs.writeSync(f,'<script>window.CHOIR_EMBEDDED='+JSON.stringify(map)+';window.CHOIR_GZIP='+JSON.stringify(packed)+';</script><script>'+js.replace(/<\/script/gi,'<\\/script')+'</script></body></html>');
  } finally {fs.closeSync(f);}
}
console.log('Built index.html, runtime.js and interface.css'+(process.argv.includes('--single')?' + single-file release':''));

