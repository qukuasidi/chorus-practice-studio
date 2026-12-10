'use strict';

// node src/audit-startup.cjs <distribution> <baseline> <output.json> [Edge/Chromium executable]
const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {pathToFileURL,fileURLToPath}=require('node:url');
const withBrowser=require('./check-browser.cjs');
const dist=path.resolve(process.argv[2]),baseline=path.resolve(process.argv[3]),output=process.argv[4];
const executable=process.argv[5]||process.env.CHOIR_CHROMIUM||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const files={old:path.join(baseline,'原版.html'),next:path.join(dist,'index.html'),single:path.join(dist,'..','合唱练习台_2.0_单文件.html')};
const scenario='Open file:// #library, render 16 catalog links, open #zigu until first engraved measure, play and collect 3 s of requestAnimationFrame callbacks. New Edge profile per sample, OS file caches retained; 1024x768, DPR 1, headless software compositing, system-default audio, automatic playback permission.';
function artifacts(){
  const crypto=require('node:crypto');
  return [files.old,files.next,path.join(dist,'runtime.js'),path.join(dist,'interface.css'),files.single].map(f=>{
    const stat=fs.statSync(f);
    return {name:path.basename(f),bytes:stat.size,modifiedUtc:stat.mtime.toISOString(),sha256:crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')};
  });
}
async function sample(mode) {
  return withBrowser(executable,async ({browser,send,evaluate,on})=>{
    const file=files[mode],url=pathToFileURL(file).href+'#library';
    await send('Emulation.setDeviceMetricsOverride',{width:1024,height:768,deviceScaleFactor:1,mobile:false});
    await send('Page.enable');
    const resources=new Set([file]), errors=[];
    on('Network.responseReceived',e=>{if(e.response.url.startsWith('file:'))resources.add(fileURLToPath(e.response.url));});
    on('Runtime.exceptionThrown',e=>errors.push(e.exceptionDetails.exception?.description??e.exceptionDetails.text));
    await send('Network.enable');await send('Runtime.enable');
    const selector=mode==='old'?'#songs [data-title]':'.hub-listzone a';
    const paintedFn=`function watchPaint(predicate,key) {
      let observer,found=false;
      const check=()=>{
        if(found||!predicate())return;
        found=true;observer?.disconnect();
        requestAnimationFrame(()=>requestAnimationFrame(()=>window[key]=performance.now()));
      };
      observer=new MutationObserver(check);
      observer.observe(document.body,{childList:true,attributes:true,characterData:true,subtree:true});check();
    }`;
    await send('Page.addScriptToEvaluateOnNewDocument',{source:paintedFn+`\ndocument.addEventListener('DOMContentLoaded',()=>watchPaint(()=>document.querySelectorAll(${JSON.stringify(selector)}).length>=16,'catalogPaint'));`});
    async function waitFor(expression,stage) {
      for(let j=0;j<500;j++){await delay(50);if(await evaluate(expression))return;}
      const text=await evaluate('document.body.innerText.slice(-1000)');
      throw Error(mode+' '+stage+' timed out. '+text+' '+errors.join(';'));
    }
    async function retained() {
      await send('HeapProfiler.collectGarbage');
      const heap=await send('Runtime.getHeapUsage'),dom=await send('Memory.getDOMCounters');
      return {jsUsedBytes:heap.usedSize,externalBackingBytes:heap.backingStorageSize,domNodes:dom.nodes};
    }
    await send('Page.navigate',{url});await waitFor('Boolean(window.catalogPaint)','catalog');
    const catalogPaintMs=Math.round(await evaluate('catalogPaint'));
    const libraryFiles=[...resources],libraryMemory=await retained();
    await evaluate(`window.songRequest=performance.now();watchPaint(()=>document.querySelector('#st-render .measure')&&!document.querySelector('#st-play')?.disabled,'songPaint');location.hash='zigu';`);
    await waitFor('Boolean(window.songPaint)','score');
    const songPaintMs=Math.round(await evaluate('songPaint-songRequest'));
    const scoreMemory=await retained();
    await evaluate(`window.playRequest=performance.now();watchPaint(()=>document.getElementById('st-play')?.textContent.trim()==='暂停','playPaint');document.getElementById('st-play').click();`);
    await waitFor('Boolean(window.playPaint)','audio');
    const playReadyMs=Math.round(await evaluate('playPaint-playRequest'));
    const frame=await evaluate(`new Promise(resolve=>{
      let start,previous;const gaps=[];
      function collect(t){
        start??=t;if(previous!==undefined)gaps.push(t-previous);previous=t;
        if(t-start<3000){requestAnimationFrame(collect);return;}
        const elapsed=t-start;gaps.sort((a,b)=>a-b);
        resolve({frames:gaps.length,measuredMs:elapsed,p50Ms:gaps[Math.floor(gaps.length*.5)],
          p95Ms:gaps[Math.floor(gaps.length*.95)],maxMs:gaps.at(-1),
          framesOver33_4ms:gaps.filter(dt=>dt>33.4).length});
      }
      requestAnimationFrame(collect);
    })`);
    if(!await evaluate("document.getElementById('st-play')?.textContent.trim()==='暂停'"))throw Error('Playback ended during frame capture');
    const playbackMemory=await retained();
    const librarySourceBytes=libraryFiles.reduce((total,f)=>total+fs.statSync(f).size,0);
    return {browser,mode,catalogPaintMs,songPaintMs,playReadyMs,librarySourceBytes,libraryFiles:libraryFiles.map(f=>path.basename(f)),
      libraryMemory,scoreMemory,playbackMemory,playbackFrameIntervals:frame,errors};
  });
}
async function main() {
  const modes=process.env.CHOIR_BENCH_MODES?.split(',')||['old','next','single'];
  const runs=Number(process.env.CHOIR_BENCH_RUNS||3),samples=[];
  for(let round=0;round<runs;round++){
    for(let i=0;i<modes.length;i++){
      const mode=modes[(i+round)%modes.length];if(!fs.existsSync(files[mode]))throw Error('Missing '+files[mode]);
      samples.push(await sample(mode));console.log(mode,JSON.stringify(samples.at(-1)));
    }
  }
  function median(mode,metric){const values=samples.filter(s=>s.mode===mode).map(s=>metric.split('.').reduce((v,key)=>v[key],s)).sort((a,b)=>a-b);return values[Math.floor(values.length/2)];}
  const metrics=['catalogPaintMs','songPaintMs','playReadyMs','librarySourceBytes','libraryMemory.jsUsedBytes','libraryMemory.externalBackingBytes',
    'scoreMemory.jsUsedBytes','playbackMemory.jsUsedBytes','playbackFrameIntervals.p50Ms','playbackFrameIntervals.p95Ms','playbackFrameIntervals.maxMs','playbackFrameIntervals.framesOver33_4ms'];
  const medians=Object.fromEntries(modes.map(mode=>[mode,Object.fromEntries(metrics.map(metric=>[metric,median(mode,metric)]))]));
  const result={scenario,artifacts:artifacts(),cpu:os.cpus()[0]?.model,os:os.version()+' '+os.release(),ramBytes:os.totalmem(),browser:samples[0].browser,medians,samples};
  fs.writeFileSync(output,JSON.stringify(result,null,2));console.log(medians);
}
main().catch(e=>{console.error(e);process.exitCode=1;});