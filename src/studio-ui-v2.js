/* The score editor keeps ownership of every original control and its handlers. */
function mountStudioV2({root, practice, key, entry, score, signal, player, overlay}) {
  if (root.classList.contains('desk-v2')) return;
  root.classList.add('desk-v2');
  const find = id => root.querySelector('#st-' + id);
  const make = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  const button = (text, fn, cls) => {
    const b = make('button', text, cls);
    b.type = 'button';
    b.addEventListener('click', fn, {signal});
    return b;
  };
  const labeled = (name, control) => {
    const label = make('label', name, 'v2-field');
    label.append(control);
    return label;
  };
  const row = (...children) => {
    const group = make('div', '', 'v2-row');
    group.append(...children);
    return group;
  };
  const section = (name, ...children) => {
    const s = make('section', '', 'v2-group');
    const h = make('h3', name);
    s.append(h, ...children);
    return s;
  };
  const dock = root.querySelector('.studio-audition');
  const sheetTop = root.querySelector('.studio-sheet-top');
  const dialog = make('dialog', '', 'v2-sheet');
  dialog.id = 'v2-studio-sheet';
  const title = make('h2');
  title.id = 'v2-panel-title';
  dialog.setAttribute('aria-labelledby', title.id);
  const close = () => { if (dialog.open) dialog.close(); };
  const closeButton = button('完成', close);
  const panelHead = make('header', '', 'v2-panel-head');
  panelHead.append(title, closeButton);
  const content = make('div', '', 'v2-panel-content');
  dialog.append(panelHead, content);
  dock.append(dialog);
  const panels = new Map();
  let opener;
  function pane(label) {
    const p = make('div', '', 'v2-pane');
    p.hidden = true;
    content.append(p);
    panels.set(label, p);
    return p;
  }
  function trigger(label, caption = label, cls = '') {
    const control = button(caption, () => {
      for (const [name, p] of panels) p.hidden = name !== label;
      title.textContent = label;
      if (label === '片段练习') refreshRange();
      if (label === '我的声部') syncVoice();
      opener = control;
      dialog.showModal();
      content.scrollTop = 0;
      closeButton.focus({preventScroll:true});
    }, cls);
    control.setAttribute('aria-haspopup', 'dialog');
    control.setAttribute('aria-controls', dialog.id);
    return control;
  }
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  }, {signal});
  dialog.addEventListener('close', () => {
    if (opener?.isConnected) opener.focus({preventScroll:true});
  }, {signal});
  signal?.addEventListener('abort', close, {once:true});

  const voices = pane('我的声部');
  const parts = find('listen-part');
  const mix = find('mix');
  mix.removeAttribute('name');
  mix.querySelector('summary').textContent = '逐轨混音';
  const picker = make('select');
  const choose = make('div', '', 'v2-voice-modes');
  const voiceMessage = make('p', '', 'v2-panel-message');
  voiceMessage.setAttribute('role', 'status');
  const soloChoice = button('只听这部', () => applyVoice('solo'));
  const focusChoice = button('突出这部', () => applyVoice('focus'));
  const backToMix = button('返回合听', () => applyVoice('mix'));
  choose.append(soloChoice, focusChoice, backToMix);
  voices.append(section('选择声部', labeled('声部', picker), choose, voiceMessage));
  const perf = root.querySelector('.desk-play-options');
  const soloLabel = find('solo').closest('label');
  voices.append(section('声音细调', mix, row(soloLabel,find('listening'))));
  find('listening').textContent = '柔和听曲';
  const voiceTrigger = trigger('我的声部','我的声部','v2-voice-button');
  const cacheKey = 'choir.v2.session:' + key;
  function focusControl() { return mix.querySelector('[data-focus][aria-pressed="true"]'); }
  function only(id) {
    parts.value = id;
    parts.dispatchEvent(new Event('change', {bubbles:true}));
  }
  function syncVoice() {
    const selected = picker.value;
    const opts = Array.from(parts.options).filter(o => o.value);
    picker.replaceChildren(...opts.map(o => new Option(o.text, o.value)));
    const active = parts.value || focusControl()?.dataset.focus;
    picker.value = opts.some(o=>o.value===active) ? active :
      opts.some(o=>o.value===selected) ? selected : opts[0]?.value || '';
    const name = opts.find(o=>o.value===active)?.text;
    voiceTrigger.textContent = name ? (parts.value ? '独听 · ' : '突出 · ') + name : '我的声部';
    voiceMessage.textContent = name ? (parts.value ? '只听 ' : '随合唱突出 ') + name : 
      (find('solo').checked ? '当前只听所选谱表。' : '按当前混音合听；可在逐轨混音中调整各声部。');
    soloChoice.setAttribute('aria-pressed', String(Boolean(parts.value && picker.value===parts.value)));
    focusChoice.setAttribute('aria-pressed', String(Boolean(!parts.value && picker.value && picker.value===focusControl()?.dataset.focus)));
    soloChoice.disabled = focusChoice.disabled = parts.disabled || !picker.value;
  }
  function applyVoice(mode) {
    const id = picker.value;
    if (parts.disabled || (!id && mode!=='mix')) return;
    if (mode==='solo') only(id);
    else {
      if (find('solo').checked) find('solo').click();
      only('');
      const target = mode==='focus' ? Array.from(mix.querySelectorAll('[data-focus]')).find(b=>b.dataset.focus===id) : focusControl();
      if (target && (mode==='mix' || target.getAttribute('aria-pressed')!=='true')) target.click();
    }

    syncVoice();
  }
  picker.addEventListener('change', () => {
    soloChoice.setAttribute('aria-pressed',String(parts.value===picker.value));
    focusChoice.setAttribute('aria-pressed',String(!parts.value && focusControl()?.dataset.focus===picker.value));
  }, {signal});
  mix.addEventListener('click', () => queueMicrotask(syncVoice), {signal});
  mix.addEventListener('change', () => queueMicrotask(syncVoice), {signal});
  find('solo').addEventListener('change', syncVoice, {signal});
  syncVoice();

  const updates = new MutationObserver(syncVoice);
  updates.observe(parts,{childList:true,attributes:true,attributeFilter:['disabled']});
  signal?.addEventListener('abort',()=>updates.disconnect(),{once:true});
  // The original select remains the transport's single source for the solo track.
  parts.closest('label').hidden = true;

  const practicePane = pane('片段练习');
  const from = make('select'), to = make('select');
  const loopMsg = make('p','','v2-panel-message');
  loopMsg.setAttribute('role','status');
  const rangeButton = button('应用小节循环', () => {
    if (!player.setRehearsalRange(Number(from.value), Number(to.value))) {
      loopMsg.textContent='请选择按演奏顺序排列的起点和终点。'; return;
    }
    loopMsg.textContent='已设定循环；按播放即可从起点练习。';
    close();
  },'v2-primary');
  function refreshRange() {
    const state = player.rehearsalRange();
    rangeButton.disabled = !state;
    if (!state) {loopMsg.textContent='请先修正节奏或返回可演奏的谱面。';return;}
    const labels = state.cues.map(c=>'第 '+c.bar+' 小节'+(c.pass>1?' · 第 '+c.pass+' 遍':''));
    const opts = () => labels.map((name,i)=>new Option(name,String(i)));
    from.replaceChildren(...opts());
    to.replaceChildren(...opts());
    const a=state.a===null?-1:state.cues.findIndex(c=>Math.abs(c.start-state.a)<.00001);
    const b=state.b===null?-1:state.cues.findIndex(c=>Math.abs(c.end-state.b)<.00001);
    from.selectedIndex=a>=0?a:state.current;
    to.selectedIndex=b>=from.selectedIndex?b:Math.min(from.selectedIndex+1,labels.length-1);
    loopMsg.textContent=state.enabled?'循环已开启。':'起止小节按实际演奏顺序排列。';
  }
  from.addEventListener('change',()=>{if(to.selectedIndex<from.selectedIndex)to.selectedIndex=from.selectedIndex;},{signal});
  const rangeControls = root.querySelector('.concert-controls');
  rangeControls.removeAttribute('name');
  rangeControls.querySelector('summary').textContent='按时间设置 A / B';
  const endLoop = button('退出循环',()=>{
    if(find('loop').getAttribute('aria-pressed')==='true') find('loop').click();
    loopMsg.textContent='循环已关闭，起点与终点已保留。';
  });
  practicePane.append(section('小节循环',row(labeled('从',from),labeled('到',to)),row(rangeButton,endLoop),loopMsg),
    section('定位',root.querySelector('.studio-restart'),row(find('first-sound'),find('divisi-bar')),rangeControls));
  for(const id of ['restart','first-sound','divisi-bar']) find(id).addEventListener('click',close,{signal});

  const reading = pane('读谱设置');
  const sizeMenu = root.querySelector('.studio-size-menu');
  const sizes = sizeMenu.querySelector('.studio-size-presets');
  reading.append(section('谱面',root.querySelector('.studio-zoom-tools'),row(find('continuous')),sizes),
    section('歌词与音头',row(find('find-lyric'),find('pick-mute'),labeled('歌词声部',find('lyrics-part')))));
  // The original editor locates this element by class when switching to PDF.
  sizeMenu.hidden=true;
  find('find-lyric').addEventListener('click',close,{signal});
  find('pick-mute').addEventListener('click',close,{signal});
  const sound = pane('播放设置');
  const rate = find('rate').closest('label');
  const stop = find('stop');
  sound.append(section('播放',row(stop,find('current-mode')),row(find('click').closest('label'),find('click-volume-label'))));
  if (!practice) find('current-mode').addEventListener('click',close,{signal});
  perf.hidden=true;
  const tools = make('div','','v2-sheet-actions');
  const sheetTabs=find('sheet-tabs');
  find('view-score').textContent='练习谱';
  if(!practice)find('view-score').textContent='编辑谱';
  tools.append(trigger('读谱设置'),find('editor-jump'));
  sheetTop.replaceChildren(sheetTabs,tools);
  if(!root.contains(sizeMenu)) root.querySelector('.studio-size-row').append(sizeMenu);
  find('lyrics-panel').querySelector('.studio-lyrics-head label')?.remove();
  const pageNav=root.querySelector('.studio-page-nav');
  sheetTop.append(pageNav);
  const readingNav=section('谱面与翻页');
  reading.prepend(readingNav);
  const smallScreen=matchMedia('(max-width:700px)');
  const arrangeNav=()=>{
    if(smallScreen.matches) readingNav.append(sheetTabs,pageNav);
    else {sheetTop.prepend(sheetTabs); sheetTop.append(pageNav);}
    readingNav.hidden=!smallScreen.matches;
  };
  smallScreen.addEventListener('change',arrangeNav,{signal});
  arrangeNav();
  find('view-score').addEventListener('click',close,{signal});
  find('view-pdf').addEventListener('click',close,{signal});
  find('prev').addEventListener('click',close,{signal});
  find('next').addEventListener('click',close,{signal});
  const oldView=find('score-controls');
  oldView.classList.add('v2-old-view');
  const mainBar = make('div','','v2-mainbar');
  const practiceTrigger=trigger('片段练习','片段练习');
  const settings=trigger('播放设置');
  const timeline=make('div','','v2-timeline');
  timeline.append(find('clock'),find('seek'));
  // On small screens playback settings sit alongside the score's own controls.
  const compactSettings=trigger('播放设置','播放设置','v2-compact-settings');
  tools.append(compactSettings);
  const clockFields=root.querySelector('.studio-timeline');
  const syncPrecision=()=>{
    if(dialog.open && !practicePane.hidden && rangeControls.open) clockFields.prepend(find('clock'),find('seek'));
    else timeline.append(find('clock'),find('seek'));
  };
  rangeControls.addEventListener('toggle',syncPrecision,{signal});
  dialog.addEventListener('close',()=>{rangeControls.open=false;syncPrecision();},{signal});
  mainBar.append(find('play'),voiceTrigger,rate,practiceTrigger,settings);
  dock.prepend(timeline,mainBar);
  const strip=root.querySelector('.studio-strip');
  strip.hidden=true;
  function reflectLoop() {
    const active=find('loop').getAttribute('aria-pressed')==='true';
    practiceTrigger.classList.toggle('v2-active',active);
    practiceTrigger.textContent=active?'循环中':'片段练习';
  }
  const loopChanges=new MutationObserver(reflectLoop);
  loopChanges.observe(find('loop'),{attributes:true,attributeFilter:['aria-pressed']});
  signal?.addEventListener('abort',()=>loopChanges.disconnect(),{once:true});
  reflectLoop();
  const playControl=find('play');
  function reflectPlay() {
    playControl.dataset.playState=playControl.textContent==='暂停'?'playing':playControl.textContent==='播放'?'ready':'loading';
  }
  const playChanges=new MutationObserver(reflectPlay);
  playChanges.observe(playControl,{childList:true,characterData:true,subtree:true});
  signal?.addEventListener('abort',()=>playChanges.disconnect(),{once:true});
  reflectPlay();

  const header = root.querySelector('.studio-header');
  const titleWrap = make('div','','v2-title');
  const nav=header.querySelector('nav');
  const home=nav.querySelector('a');
  home.textContent='曲库';
  const help=nav.querySelector('a[data-resource]');
  const tune=find('heading');
  titleWrap.append(make('span',practice?'跟唱练习':'制谱编辑','v2-eyebrow'),tune,find('count'));
  const headerActions=make('div','','v2-header-actions');
  const project=find('project');
  const docs=pane(practice?'曲目资料':'工程文件');
  if(!practice) {
    project.hidden=false;
    project.open=true;
    docs.append(project);
    docs.append(section('版本与帮助',row(find('previous'),find('latest-preset'),help)));
  } else {
    docs.append(section('原曲',row(find('preset-audit'),help)),section('版本',row(find('previous'),find('latest-preset'))));
  }
  const modeSwitch=find('switch-mode');
  if(practice && entry && !entry.personal) {
    const copy=find('copy-preset');
    copy.textContent='编辑副本';
    headerActions.append(copy);
    modeSwitch.hidden=true;
  } else {
    modeSwitch.textContent=practice?'编辑曲目':'返回练习';
    headerActions.append(modeSwitch);
  }
  headerActions.prepend(trigger(practice?'曲目资料':'工程文件'));
  headerActions.append(find('save-shared'));
  header.replaceChildren(home,titleWrap,headerActions);
  if(practice) {project.hidden=true;} // Keep form fields connected for shared rendering.
  // A few mode toggles are consulted by the legacy session after initialization.
  for (const control of [modeSwitch,parts]) {
    if(!root.contains(control)) {const keeper=make('div');keeper.hidden=true;keeper.append(control);root.append(keeper);}
  }
  if(practice && entry && !entry.personal) modeSwitch.parentElement.hidden=true;
  if(!practice && !find('editor-jump').hidden && find('inspector').hidden && matchMedia('(min-width: 1001px)').matches)
    find('editor-jump').click();

  let lastRecord='';
  let timer;
  const isPractice=practice && Boolean(entry);
  const pressed=id=>find(id).getAttribute('aria-pressed')==='true';
  function captureState() {
    if(!isPractice || !root.isConnected) return null;
    const state=player.snapshotSession();
    if(!state) return null;
    Object.assign(state,{sound:overlay,revision:score.presetRevision || null, zoom:Number(find('zoom').value),
      lyrics:pressed('show-lyrics'),lyricLane:find('lyrics-part').value, continuous:pressed('continuous'),
      follow:find('follow').checked,listening:pressed('listening')});
    return state;
  }
  let warnedAboutStorage=false;
  function snapshot() {
    const state=captureState();
    if(!state) return;
    const serialized=JSON.stringify(state);
    if(serialized===lastRecord) return;
    practiceFiles.set(key,{...practiceFiles.get(key),deskV2:state});
    try {localStorage.setItem(cacheKey,serialized);} catch {
      if(!warnedAboutStorage) {
        find('status').textContent='练习设置仅保存在本次会话。请到「资料与备份」导出存档。';
        warnedAboutStorage=true;
      }
    }
    lastRecord=serialized;
  }
  if(isPractice) {
    let state=practiceFiles.get(key)?.deskV2;
    try {state=JSON.parse(localStorage.getItem(cacheKey)) || state;} catch {}
    if(state && typeof state==='object') {
      const deep=location.hash.split('/')[1]==='bar';
      const sameRevision=!state.revision || state.revision===score.presetRevision;
      player.restoreSession(sameRevision?state:{...state,a:null,b:null,loop:false},!deep && sameRevision);
      const change=(id,prop,value,type='change')=>{
        if(find(id)[prop]!==value){find(id)[prop]=value;find(id).dispatchEvent(new Event(type,{bubbles:true}));}
      };
      if(Number.isFinite(state.zoom) && state.zoom>=65 && state.zoom<=300)
        change('zoom','value',String(state.zoom),'input');
      if(typeof state.continuous==='boolean' && state.continuous!==pressed('continuous')) find('continuous').click();
      if(typeof state.follow==='boolean') change('follow','checked',state.follow);
      if(typeof state.lyrics==='boolean' && state.lyrics!==pressed('show-lyrics')) find('show-lyrics').click();
      if(Array.from(find('lyrics-part').options).some(o=>o.value===state.lyricLane))
        change('lyrics-part','value',state.lyricLane);
      if(typeof state.listening==='boolean' && state.listening!==pressed('listening')) find('listening').click();
      syncVoice();
    }
    // Simply opening and leaving an imported score must remain eligible for undo.
    lastRecord=JSON.stringify(captureState());
    const queueSave=()=>{clearTimeout(timer);timer=setTimeout(snapshot,180);};
    root.addEventListener('click',queueSave,{signal});
    root.addEventListener('change',queueSave,{signal});
    window.addEventListener('pagehide',snapshot,{signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden) snapshot();},{signal});
    const interval=setInterval(()=>{if(find('play').textContent==='暂停')snapshot();},5000);
    signal?.addEventListener('abort',()=>{clearTimeout(timer);clearInterval(interval);},{once:true});
  }
  return {snapshot};
}
