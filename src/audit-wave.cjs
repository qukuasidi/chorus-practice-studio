'use strict';

// Optional Chromium Web Audio regression. No browser automation library is needed.
// node src/audit-wave.cjs <distribution> <baseline> <output.json> [chrome-or-edge.exe]
const fs=require('node:fs'), path=require('node:path');
const http=require('node:http'), withBrowser=require('./check-browser.cjs');
const assert=require('node:assert/strict');
const {extractEngine}=require('./audit-music.cjs');
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const cases=[
  {id:'wind',a:26,b:49,rate:1,click:false,listening:false},
  {id:'zigu',a:31,b:52.6,rate:.75,click:true,listening:true},
  {id:'world',a:60,b:71.5,rate:1.25,click:false,listening:false}
];

async function main() {
  const dist=path.resolve(process.argv[2]), baseline=path.resolve(process.argv[3]);
  const executable=process.argv[5]||process.env.CHOIR_CHROMIUM||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
  const core={old:extractEngine(fs.readFileSync(path.join(baseline,'原版.html'))),next:extractEngine(fs.readFileSync(path.join(dist,'runtime.js')))};
  const harness=`
    async function loadAppScript(url, options) {
      await new Promise((resolve,reject)=>{const tag=document.createElement('script');
        tag.src=url;tag.onload=resolve;tag.onerror=()=>reject(Error('Could not load '+url));document.head.append(tag)});
      if(!options.ready()) throw Error('Audio asset failed: '+url);
    }
    window.renderCase=async function(test){
      const ref=await(await fetch('score/'+test.id)).json();
      ref.sourcePreset=test.id;
      const song=studioCompile(studioValidate(ref)).song;
      const tracks=Object.fromEntries(song.tracks.map(t=>[t.id,{tone:t.tone,volume:t.volume,pan:t.pan,solo:t.solo,mute:t.mute}]));
      const wave=await studioRenderWav(song,{flat:true,focus:null,tracks},test.rate,test.click,55,test,null,test.listening);
      return await new Promise((res,rej)=>{const f=new FileReader();f.onload=()=>res(f.result.split(',')[1]);f.onerror=rej;f.readAsDataURL(wave);});
    }
  `;
  const server=http.createServer((req,res)=>{
    const m=/^\/(old|next)\/(.*)$/.exec(req.url);
    if(!m){res.writeHead(404).end();return;}
    const [,mode,resource]=m;
    if(!resource){res.setHeader('Content-Type','text/html; charset=utf-8');res.end('<!doctype html><meta charset=utf-8><script src="engine.js"></script>');return;}
    if(resource==='engine.js'){res.setHeader('Content-Type','text/javascript; charset=utf-8');res.end(core[mode]+harness);return;}
    if(/^score\/[a-z]+$/.test(resource)){
      const id=resource.split('/')[1];
      const score=mode==='old'?fs.readFileSync(path.join(baseline,'默认工程快照',id+'.json'),'utf8'):
        (()=>{const ctx={window:{CHOIR_PRESETS:{}}};require('node:vm').runInNewContext(fs.readFileSync(path.join(dist,'assets','presets',id+'.js'),'utf8'),ctx);return JSON.stringify(ctx.window.CHOIR_PRESETS[id]);})();
      res.setHeader('Content-Type','application/json');res.end(score);return;
    }
    if(/^assets\/samples\/(grand\/)?[a-z\d-]+\.js$/.test(resource)){
      res.setHeader('Content-Type','text/javascript');fs.createReadStream(path.join(mode==='old'?path.join(baseline,'原始资源'):dist,resource)).pipe(res);return;
    }
    res.writeHead(404).end();
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  try { await withBrowser(executable,async ({browser,send,evaluate})=>{
    const samples={old:[],next:[]};
    for(const mode of ['old','next']){
      const url='http://127.0.0.1:'+server.address().port+'/'+mode+'/';
      await send('Page.navigate',{url});
      for(let n=0;n<300;n++){
        await delay(100);
        if(await evaluate('location.href==='+JSON.stringify(url)+' && typeof renderCase==="function"'))break;
        if(n===299)throw Error('Timed out loading '+mode+' harness');
      }
      for(const test of cases){
        const result=await evaluate('renderCase('+JSON.stringify(test)+')');
        samples[mode].push(Buffer.from(result,'base64'));
      }
    }
    const clips=cases.map((test,index)=>{
      const original=samples.old[index], updated=samples.next[index];
      assert.equal(original.length,updated.length);assert.equal(updated.toString('ascii',0,4),'RIFF');
      assert.equal(updated.readUInt16LE(22),2);assert.equal(updated.readUInt32LE(24),44100);assert.equal(updated.readUInt16LE(34),16);
      let peak=0,energy=0,diffEnergy=0,clip=0,count=0,changed=0,peakDiff=0;
      for(let off=44;off<updated.length;off+=2){
        const a=original.readInt16LE(off),b=updated.readInt16LE(off),d=b-a;
        peak=Math.max(peak,Math.abs(b));peakDiff=Math.max(peakDiff,Math.abs(d));if(b===-32768||b===32767)clip++;
        count++;energy+=a*a;diffEnergy+=d*d;if(d!==0)changed++;
      }
      const rms=Math.sqrt(energy/count)/32768;
      assert.ok(rms>.0001,'Silent export: '+test.id);
      assert.equal(clip,0,'Full-scale PCM samples: '+test.id);
      assert.ok(diffEnergy/energy<1e-4,'Relative RMS difference exceeded 1%: '+test.id);
      return {...test,frames:count/2,peakDbFS:20*Math.log10(peak/32768),rmsDbFS:20*Math.log10(rms),fullScaleSamples:clip,
        samePcmSamples:count-changed,changedPcmSamples:changed,peakDifferenceLsb:peakDiff,
        relativeRmsError:Math.sqrt(diffEnergy/energy)};
    });
    const result={browser,format:'PCM 16-bit stereo 44100 Hz',clips};
    fs.writeFileSync(process.argv[4],JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
  }); } finally { await new Promise(resolve=>server.close(resolve)); }

}
main().catch(e=>{console.error(e);process.exitCode=1;});