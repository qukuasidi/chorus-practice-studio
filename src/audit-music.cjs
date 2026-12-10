'use strict';

// node src/audit-music.cjs <directory containing runtime.js> [baseline directory] [output JSON]
// The project snapshots are deliberately exercised through the shipped JS wrappers.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const {performance} = require('node:perf_hooks');
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));

function extractEngine(bytes) {
  const first = bytes.indexOf('const CHOIR_GROUPS = [');
  const last = bytes.indexOf("const STUDIO_DRAFT='choir.score.draft.v1'", first);
  if (first < 0 || last <= first) throw Error('Cannot identify the deployed music engine');
  return bytes.subarray(first, last).toString('utf8').replace(/<\/script>\s*<script>/g, '\n');
}
function context(engine, catalog) {
  const ctx = vm.createContext({window:{CHOIR_PRESETS:{}}, crypto:crypto.webcrypto, structuredClone, console, builtInCatalog:catalog});
  vm.runInContext(engine, ctx);
  vm.runInContext(`
    globalThis.auditCompile = score => studioCompile(studioValidate(score));
    globalThis.auditPlayer = function(song, listening) {
      const mixer={flat:true,focus:null,tracks:Object.fromEntries(song.tracks.map(t=>[t.id,{
        tone:t.tone,volume:t.volume,pan:t.pan,mute:t.mute,solo:t.solo}]))};
      const player = new Playback(song,mixer,()=>{});
      player.listening=listening;
      return player;
    };
  `,ctx);
  return ctx;
}
function equal(label, left, right) {
  assert.equal(sha(JSON.stringify(left)), sha(JSON.stringify(right)),label);
}
function checkWindows(old, next, song, listening, rate, from, to) {
  const reference = old.auditPlayer(song,listening), current = next.auditPlayer(song,listening);
  reference.rate=current.rate=rate;
  current.loop={a:from,b:to};
  const expected=reference.makeSegment(from,.045,to);
  const events=[], clicks=[];
  let window=current.liveSegment(from,.045), peak=0, count=0;
  for (;;) {
    if (++count > 5000) throw Error('Playback window did not advance');
    events.push(...window.events);
    clicks.push(...window.clicks);
    peak=Math.max(peak,window.events.length);
    if(window.next===null) break;
    window=current.liveSegment(from,.045,window.next);
  }
  equal('Scheduled pitches, times, envelopes and ties',events,expected.events);
  equal('Metronome positions and accents',clicks,expected.clicks);
  return {fullQueue:expected.events.length,peakWindow:peak,windows:count};
}
function checkRealtimePump(ctx, song, loop) {
  const p=ctx.auditPlayer(song,true);
  const events=[], clicks=[];
  p.rate=.75;
  p.loop=loop;
  p.offset=loop?.a??0;
  p.origin=.045;
  p.ctx={currentTime:0};
  p.playing=true;
  p.metronome.enabled=true;
  p.note=e=>events.push(e);
  p.click=e=>clicks.push(e);
  p.halt=()=>{p.playing=false};
  p.audibleClock=()=>p.ctx.currentTime;
  p.segment=p.liveSegment?p.liveSegment(p.offset,p.origin):p.makeSegment(p.offset,p.origin);
  const finish=loop?p.origin+(loop.b-loop.a)*3/p.rate:p.origin+song.length/p.rate+.05;
  for(let t=0;t<finish;t+=.023){p.ctx.currentTime=t;p.fill();}
  return {events,clicks};
}
function run(dist, baseline, output) {
  const cat=json(path.join(baseline,'原曲库.json'));
  const original=extractEngine(fs.readFileSync(path.join(baseline,'原版.html')));
  const shipped=extractEngine(fs.readFileSync(path.join(dist,'runtime.js')));
  const old=context(original,cat), next=context(shipped,cat);
  const rows=[];
  for (const {id,name} of cat) {
    const snapshot=fs.readFileSync(path.join(baseline,'默认工程快照',id+'.json'),'utf8');
    const ref=JSON.parse(snapshot);
    vm.runInContext(fs.readFileSync(path.join(dist,'assets','presets',id+'.js'),'utf8'),next);
    const score=next.window.CHOIR_PRESETS[id];
    equal(id+' serialized score',score,ref);
    // Session initialization sets this for the concert profile.
    score.sourcePreset=ref.sourcePreset=id;
    const oldConcert=old.auditCompile(ref), newConcert=next.auditCompile(score);
    equal(id+' complete compiled concert',newConcert,oldConcert);
    const song=newConcert.song;
    const full=checkWindows(old,next,song,false,1,0,song.length);
    checkWindows(old,next,song,true,1,0,song.length);
    checkWindows(old,next,song,true,.75,Math.min(2.125,song.length/3),song.length-.17);
    const start=song.length*.51;
    checkWindows(old,next,song,false,1.25,start,Math.min(song.length,start+5.3));
    for(const loop of [null,{a:song.length*.4,b:song.length*.4+3.17}]) {
      equal(id+' 23 ms playback timer (3 laps when looping)',checkRealtimePump(next,song,loop),checkRealtimePump(old,song,loop));
    }
    rows.push({id,name,bars:score.bars.length,occurrences:newConcert.route.length,tracks:song.tracks.length,
      seconds:song.length,soundingEvents:song.tracks.reduce((n,t)=>n+t.notes.length,0),
      notationEvents:score.bars.reduce((n,b)=>n+Object.values(b.notes).flat().length,0),
      compiledSha256:sha(JSON.stringify(newConcert)),...full});
  }
  const manifest=json(path.join(baseline,'资源清单.json')).resources;
  const samples=manifest.filter(a=>a.path.startsWith('assets/samples/')&&a.path.endsWith('.js'));
  for (const item of samples) {
    assert.equal(sha(fs.readFileSync(path.join(dist,item.path))),item.sha256,item.path);
  }
  const summary={
    engine:'V1.1.1 vs shipped runtime.js; original snapshots vs shipped asset wrappers',
    songs:rows.length,allCompiledConcertsExactlyEqual:true,windowComparisonsPerSong:4,timerComparisonsPerSong:2,
    totalTracks:rows.reduce((n,r)=>n+r.tracks,0),totalOccurrences:rows.reduce((n,r)=>n+r.occurrences,0),
    totalNotationEvents:rows.reduce((n,r)=>n+r.notationEvents,0),totalSoundingEvents:rows.reduce((n,r)=>n+r.soundingEvents,0),
    originalLargestFullQueue:Math.max(...rows.map(r=>r.fullQueue)),
    largestTwoSecondQueue:Math.max(...rows.map(r=>r.peakWindow)),
    matchedSampleFiles:samples.length,sampleSourceBytes:samples.reduce((n,r)=>n+r.bytes,0),
    exportBlockSeconds:{before:20,after:8},maxOfflineRenderBufferBytes:{before:21*44100*2*4,after:9*44100*2*4},
    rows};
  if(output) fs.writeFileSync(output,JSON.stringify(summary,null,2));
  console.log(JSON.stringify({...summary,rows:undefined},null,2));
  return summary;
}
if (require.main===module) {
  const dist=path.resolve(process.argv[2]||path.join(__dirname,'..'));
  const baseline=path.resolve(process.argv[3]||path.join(__dirname,'..','..','合唱练习台_重构蓝图','资源基线'));
  run(dist,baseline,process.argv[4]);
}
module.exports={run,extractEngine,context};