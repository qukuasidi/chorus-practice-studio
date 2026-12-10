'use strict';
// Rehearsal changes belong to the per-song session. A note mask also records its
// pitch spelling so that a revised chord cannot inherit an unrelated mute.
function rehearsalOverlay(id, revision) {
  let state=practiceFiles.get(id)?.deskV2;
  try {state=JSON.parse(localStorage.getItem('choir.v2.session:'+id)) || state;} catch {}
  const sound=state?.sound;
  if(!sound || state.revision!==revision) return {masks:{}};
  return {performance:sound.performance,masks:Object.assign(Object.create(null),sound.masks)};
}
function maskSignature(n) {
  return n.pitches.map(p=>p.step+':'+p.alter+':'+p.octave).join('/');
}
function applyRehearsalSound(score, overlay) {
  if(overlay.performance) {
    const original=score.performance;
    try {
      score.performance=structuredClone(overlay.performance);
      studioValidate(score);
    } catch {
      if(original===undefined) delete score.performance;
      else score.performance=original;
    }
  }
  if(!Object.keys(overlay.masks).length) return;
  for(const bar of score.bars) for(const notes of Object.values(bar.notes)) for(const n of notes) {
    const edit=overlay.masks[n.id];
    if(!edit || edit.signature!==maskSignature(n) || !Array.isArray(edit.heads)) continue;
    n.muted=Boolean(edit.whole);
    n.pitches.forEach((pitch,j)=>{pitch.muted=Boolean(edit.heads[j]);});
  }
}

