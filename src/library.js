'use strict';

const libraryState = { query: '', filter: 'all' };
const hubTabs = new Map([['library','练习曲库'], ['personal','我的曲谱'], ['resources','资料与备份']]);
const libraryIcons = {
  library:'<path d="M3 5h4v15H3zM10 4h4v16h-4zM16 6l3-1 3 14-3 1z"/>',
  personal:'<path d="M4 4h10l4 4v4M4 4v16h6M13 4v5h5M13 17l6-6 2 2-6 6-3 1z"/>',
  resources:'<path d="M3 7h7l2 2h9v10H3zM4 7V4h6l2 2h6v3"/>',
  search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  play:'<path d="m8 5 11 7-11 7z"/>',
  music:'<path d="M9 16V6l10-2v10M9 9l10-2"/><ellipse cx="6" cy="17" rx="3" ry="2"/><ellipse cx="16" cy="15" rx="3" ry="2"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7v6l3 2"/>'
};
function hubIcon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+libraryIcons[name]+'</svg>';
}
function hubEl(tag, cls, content) {
  const el=document.createElement(tag);
  if(cls) el.className=cls;
  if(content!==undefined) el.textContent=content;
  return el;
}
function hubLink(text, href, cls) {
  const a=hubEl('a',cls,text); a.href=href; return a;
}
function hubDescribe(entry) {
  const data=window.CHOIR_SUMMARY[entry.id];
  return (data ? data.parts+' 个谱表 · '+data.bars+' 小节' : '个人工程')+
    (entry.piano==='ready'?' · 钢琴伴奏':'');
}
function lastPracticed() {
  try { return catalog.find(p=>p.id===localStorage.getItem('choir.v2.recent')); } catch { return null; }
}
function setLastPracticed(id) {
  try { localStorage.setItem('choir.v2.recent',id); } catch {}
}
function hydrateDeskSessions() {
  try {
    for(const id of catalog.map(p=>p.id)) {
      const value=localStorage.getItem('choir.v2.session:'+id);
      if(!value) continue;
      try { practiceFiles.set(id,{...practiceFiles.get(id),deskV2:JSON.parse(value)}); } catch {}
    }
  } catch {}
}

const pendingPresets=new Map();
async function loadFrozenScore(id) {
  window.CHOIR_PRESETS ||= {};
  if(!pendingPresets.has(id)) {
    const read=loadAppScript('assets/presets/'+id+'.js',{
      ready:()=>Boolean(window.CHOIR_PRESETS[id]),problem:'本曲的曲谱未能读取，请重试。'
    }).then(()=>{
      const score=window.CHOIR_PRESETS[id];
      delete window.CHOIR_PRESETS[id];
      return score;
    }).finally(()=>pendingPresets.delete(id));
    pendingPresets.set(id,read);
  }
  return studioValidate(structuredClone(await pendingPresets.get(id)));
}

function showLibrary(tab='library') {
  const archive=byId('practice-archive');
  if(!document.body.contains(archive)) throw Error('备份面板不可用');
  if(archive.parentElement!==document.body) document.body.insertBefore(archive,app);
  archive.open=false;
  archive.hidden=true;
  const hub=hubEl('div','hub');
  const rail=hubEl('aside','hub-rail');
  const brand=hubLink('','#library','hub-brand');
  brand.innerHTML='<span class="hub-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>蓝海合唱团<small>合唱练习台</small></span>';
  const nav=hubEl('nav','hub-nav'); nav.setAttribute('aria-label','工作台导航');
  for(const [id,label] of hubTabs) {
    const a=hubLink('','#'+id,'hub-navlink'); a.innerHTML=hubIcon(id)+'<span>'+label+'</span>';
    if(id===tab) a.setAttribute('aria-current','page');
    nav.append(a);
  }
  const foot=hubEl('div','hub-edition','合唱练习台　2.0');
  rail.append(brand,nav,foot);
  const canvas=hubEl('section','hub-canvas');
  const top=hubEl('header','hub-top');
  top.append(hubEl('h1','',hubTabs.get(tab)));
  if(tab==='library') {
    const find=hubEl('label','hub-find'); find.innerHTML=hubIcon('search');
    const input=hubEl('input');input.type='search'; input.placeholder='查找曲名或声部';input.setAttribute('aria-label','查找曲名或声部');input.value=libraryState.query;
    find.append(input);top.append(find);
    input.oninput=()=>{ libraryState.query=input.value; renderList(); };
  } else if(tab==='personal') top.append(hubLink('新建曲谱','#studio/new','hub-button primary'));
  canvas.append(top);
  const listZone=hubEl('section','hub-listzone');
  const filters=[];
  function renderList() {
    const filterText=libraryState.query.toLocaleLowerCase().trim();
    const results=catalog.filter(c=>{
      if(tab==='personal') return Boolean(c.personal);
      if(c.personal) return false;
      if(libraryState.filter==='piano' && c.piano!=='ready') return false;
      if(libraryState.filter==='vocal' && c.piano==='ready') return false;
      return (c.name+' '+(window.CHOIR_SUMMARY[c.id]?.voices??'')).toLocaleLowerCase().includes(filterText);
    });
    listZone.replaceChildren();
    const title=hubEl('div','hub-listhead');
    title.append(hubEl('h2','',tab==='personal'?'个人工程':'曲目列表'),hubEl('span','hub-count',results.length+' 首'));
    listZone.append(title);
    const list=hubEl('div','hub-list');
    for(const [i,c] of results.entries()) {
      const a=hubLink('','#'+c.id,'hub-song');
      const mark=hubEl('span','hub-tile tone-'+(i%5));
      mark.setAttribute('aria-hidden','true');mark.innerHTML=hubIcon('music');
      const labels=hubEl('span','hub-song-label');labels.append(hubEl('strong','',c.name),hubEl('small','',hubDescribe(c)));
      const duration=hubEl('span','hub-duration',timeLabel(c.duration,false));
      const action=hubEl('span','hub-play');action.innerHTML=hubIcon('play');action.setAttribute('aria-hidden','true');
      a.append(mark,labels,duration,action);
      const row=hubEl('div','hub-songrow');row.append(a);
      if(tab==='personal') row.append(hubLink('编辑','#studio/'+c.id,'hub-edit'));
      list.append(row);
    }
    if(!results.length) {
      const empty=hubEl('div','hub-empty');empty.append(hubEl('strong','',tab==='personal'?'还没有个人曲谱':'没有找到匹配的曲目'),hubEl('p','',tab==='personal'?'新建空白谱，或导入已有工程、MusicXML 或 MXL。':'可以用部分曲名或 S1、T2 等声部名查找。'));
      if(tab==='personal') empty.append(hubLink('导入乐谱','#studio/import','hub-button'));
      else {const clear=hubEl('button','hub-button','清除筛选');clear.onclick=()=>{libraryState.query='';libraryState.filter='all';showLibrary('library');};empty.append(clear);}
      list.append(empty);
    }
    listZone.append(list);
  }
  if(tab==='library') {
    const last=lastPracticed();const featured=last??catalog.find(p=>p.id==='wind')??catalog[0];
    if(featured) {
      const hero=hubEl('article','hub-hero');
      const art=hubEl('div','hub-wave');art.setAttribute('aria-hidden','true');
      const copy=hubEl('div','hub-hero-copy');copy.append(hubEl('span','hub-overline',last?'上次练习':'本期选曲'),hubEl('h2','',featured.name),hubEl('p','',hubDescribe(featured)));
      const launch=hubLink('','#'+featured.id,'hub-launch');launch.innerHTML=hubIcon('play')+(last?'继续练习':'开始练习');copy.append(launch);hero.append(art,copy);canvas.append(hero);
    }
    const toolbar=hubEl('div','hub-filters');toolbar.setAttribute('role','group');toolbar.setAttribute('aria-label','按伴奏筛选');
    for(const [key,name] of [['all','全部曲目'],['piano','有钢琴伴奏'],['vocal','无独立钢琴']]) {
      const b=hubEl('button','',name);b.setAttribute('aria-pressed',String(libraryState.filter===key));
      b.onclick=()=>{libraryState.filter=key;for(const control of filters)control.setAttribute('aria-pressed',String(control===b));renderList();};
      filters.push(b);toolbar.append(b);
    }
    canvas.append(toolbar,listZone);renderList();
  } else if(tab==='personal') {
    const imp=hubLink('导入工程或 MusicXML','#studio/import','hub-button');canvas.append(imp,listZone);renderList();
  } else {
    const info=hubEl('div','hub-infogrid');
    const group=(title)=>{const g=hubEl('section','hub-infocard');g.append(hubEl('h2','',title));info.append(g);return g;};
    const backup=group('练习备份');backup.append(hubEl('p','','将曲谱、个人工程与练习设置保存到文件，或从旧设备的 JSON 存档恢复。'));
    archive.hidden=false;archive.open=true;backup.append(archive);
    const help=group('使用指南');
    help.append(hubEl('p','','选曲进入跟唱。在「我的声部」选择声部，使用播放栏控制速度、定位与循环。原谱和编辑入口位于曲目工具中。'),hubLink('制谱与记谱说明','#editing-guide','hub-textlink'),hubLink('给蓝海合唱团的成员的话','#letter','hub-textlink'));
    const verify=group('曲谱与音源');
    for(const [name,path] of [['歌词与谱面核验','assets/lyrics-review.html'],['分声部核验','assets/studio/part-audit.html'],['乐器采样来源','assets/samples/credits.html']]){
      const a=hubLink(name,path,'hub-textlink');documentHref(a,path);a.target='_blank';a.rel='noopener';verify.append(a);
    }
    canvas.append(info);
  }
  hub.append(rail,canvas);app.replaceChildren(hub);
  setPageTitle(hubTabs.get(tab));
}

