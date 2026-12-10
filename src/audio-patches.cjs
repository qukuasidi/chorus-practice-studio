'use strict';

// Apply to an unminified V1.1.1 runtime or the original HTML, before bundling.
module.exports = function patchAudio(input) {
  let code = input;
  const newline = code.includes('  makeSegment(from, clock, to=this.loop?.b ?? this.song.length) {\r\n') ? '\r\n' : '\n';
  function change(before, after, expected = 1) {
    const anchor = before.replaceAll('\n', newline);
    const count = code.split(anchor).length - 1;
    if (count !== expected) throw new Error('Audio source mismatch (' + count + '): ' + before.slice(0, 95));
    code = code.replaceAll(anchor, () => after.replaceAll('\n', newline));
  }
  change('  makeSegment(from, clock, to=this.loop?.b ?? this.song.length) {',
`  liveSegment(from, clock, windowFrom=from) {
    const to = this.loop?.b ?? this.song.length;
    const windowTo = Math.min(to, windowFrom + 2 * this.rate);
    return this.makeSegment(from, clock, to, {from:windowFrom, to:windowTo});
  }

  makeSegment(from, clock, to=this.loop?.b ?? this.song.length, window=null) {
    const nextFrom = window?.from ?? from;
    const nextTo = window?.to ?? to;`);
  change('      for (let i=audioFirstAfter(ends,from);i<track.notes.length;i++) {',
`      const first = audioFirstAfter(ends, nextFrom);
      for (let i=first;i<track.notes.length;i++) {`);
  change('        if (start >= to) break;',
`        if (start >= nextTo) break;
        if (nextFrom !== from && start < nextFrom) continue;`);
  change('      if (cue[1] <= from || cue[0] >= to) return [];',
         '      if (cue[1] <= nextFrom || cue[0] >= nextTo) return [];');
  change('        time >= from-1e-7 && time < to-1e-7 ?',
         '        time >= from-1e-7 && time < to-1e-7 && (nextFrom===from || time>=nextFrom) && (nextTo===to || time<nextTo) ?');
  change('    return {end:clock+(to-from)/this.rate,events,index:0,clicks,clickIndex:0};',
`    return {end:clock+(to-from)/this.rate,events,index:0,clicks,clickIndex:0,
      from,clock,next:nextTo<to ? nextTo : null,windowEnd:clock+(nextTo-from)/this.rate};`);
  change('this.segment = this.makeSegment(this.offset, this.origin);', 'this.segment = this.liveSegment(this.offset, this.origin);');
  change('this.segment=this.makeSegment(this.loop.a,segment.end+skipped*period);', 'this.segment=this.liveSegment(this.loop.a,segment.end+skipped*period);');
  change('this.segment = this.makeSegment(this.loop.a, segment.end);', 'this.segment = this.liveSegment(this.loop.a, segment.end);');
  change('segment=this.makeSegment(offset,at);', 'segment=this.liveSegment(offset,at);', 2);
  change('      if (segment.end > horizon || segment.index < segment.events.length) break;',
`      if (segment.next !== null && segment.windowEnd <= horizon) {
        this.segment = this.liveSegment(segment.from, segment.clock, segment.next);
        continue;
      }
      if (segment.end > horizon || segment.index < segment.events.length) break;`);
  change('const block=20*sampleRate,warmup=sampleRate;', 'const block=8*sampleRate,warmup=sampleRate;');
  // Export-only optimization. Live mixing stays responsive when an operator unmutes a track.
  change('if(listening) await grandPrepare(song,mixer);', 'if(listening) await grandPrepare({...song,tracks:song.tracks.filter(t=>audible(t.id))},mixer);');
  change('return [t.id,{tone,volume,pan,mute:t.id!==listenId,solo:t.id===listenId}];',
         'return [t.id,{tone,volume,pan,manualPan:custom?.manualPan??(custom?.pan!=null),mute:t.id!==listenId,solo:t.id===listenId}];');
  change('      return [t.id,{tone,volume,pan,\n', '      return [t.id,{tone,volume,pan,manualPan:custom?.manualPan??(custom?.pan!=null),\n');
  change("track.pan || (this.listening&&!prominent?spread*this.profile[3]:track.pan??(prominent?0:spread))",
         "track.manualPan ? track.pan : (track.pan || (this.listening&&!prominent?spread*this.profile[3]:track.pan??(prominent?0:spread)))");
  change('      let appliedTone=track.tone;', '      let appliedTone=track.tone;\n      let manualPan=cfg.tracks[track.id]?.manualPan??(cfg.tracks[track.id]?.pan!=null);');
  change('tone:appliedTone,volume:Number(volume.value),pan:Number(pan.value)/100,mute:mute.checked,solo:solo.checked',
         'tone:appliedTone,volume:Number(volume.value),pan:Number(pan.value)/100,manualPan,mute:mute.checked,solo:solo.checked');
  change("input.addEventListener('input',()=>apply({},false,false));",
         "input.addEventListener('input',()=>{if(input===pan) manualPan=true;apply({},false,false);});");
  return code;
};
