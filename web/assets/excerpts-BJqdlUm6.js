const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./workbench-Czqw2Hou.js","./workbenchSinging-T9bzhWAu.js","./tempo-DCx-vBG7.js","./validate-C9ViX75W.js","./index-C8mTCuXC.js","./index-1vynsA3x.css","./layout-wAc8wSbb.js","./source-C27WTr_T.js","./panorama-BulaTYA9.js","./geometry-CdVPWv8-.js","./geometry-BmKEPdCt.js","./samples-CRPpyT9Q.js","./realtime-BonhMhIt.js","./graph-CLCQXm9S.js","./voices-BUCURvF2.js","./melody-DAxbyF_0.js","./compile-BD2_1IVh.js","./transport-YvnGDrT8.js","./concert-B90_dckG.js","./piano-JidU7rSF.js","./piano-NTJ__75b.js","./workbenchVoice-BFpb9sfX.js","./homework-DdLn3L2O.js","./capture-kSmqYmKa.js"])))=>i.map(i=>d[i]);
import{i as R,f as W,e as j,r as Q,c as N,g as U,_ as B,l as oe}from"./index-C8mTCuXC.js";import{bundled as ne}from"./samples-CRPpyT9Q.js";import{realtime as re}from"./realtime-BonhMhIt.js";import{m as ie}from"./melody-DAxbyF_0.js";import{p as ae}from"./tempo-DCx-vBG7.js";import{initial as se}from"./transport-YvnGDrT8.js";const O=(d,u)=>({barId:d.barId,occurrence:d.occurrence,second:u}),de=d=>d.split(" ").at(-1);function Y(d,u){const m=f=>f.toLowerCase().replaceAll("赠与","赠予");return m(d).includes(m(u.trim()))}function ce(d,u){const{score:m,plan:f}=u,{spans:r,byBar:p}=f.map,g=f.tracks.filter(e=>!e.hand).map(e=>{const s=m.parts.find(x=>x.staffId===e.staffId),i=Array.from({length:s.voices},(x,c)=>c+1).filter(x=>f.map.notes.some(c=>c.event.staffId===e.staffId&&c.event.voice===x&&c.event.heads.length&&!c.event.grace));return{...e,code:de(e.label),voices:i}}),n=f.tracks.filter(e=>e.hand),A=new Map(r.map(e=>[e.playIndex,0])),a=new Map;function k(e,s){const i=e+"/"+s;return a.has(i)||a.set(i,ie(m,f,e,s,"highest",A).notes),a.get(i)}const S=e=>p.get(e.barId)?.find(s=>s.occurrence===e.occurrence);function v(e){if(!e||d.id!==e.songId||d.assetVersion!==e.assetVersion||!e.from||!e.to)return!1;const s=S(e.from),i=S(e.to);return!!s&&!!i&&Number.isFinite(e.from.second)&&Number.isFinite(e.to.second)&&s.start<=e.from.second&&e.from.second<s.end&&i.start<e.to.second&&e.to.second<=i.end&&e.from.second<e.to.second&&g.some(x=>x.id===e.part&&x.staffId===e.staffId&&x.voices.includes(e.voice))&&Number.isFinite(e.rate)&&e.rate>=.5&&e.rate<=1.5&&typeof e.goal=="string"&&e.goal.length<=64&&typeof e.piano=="boolean"&&(!e.piano||n.length>0)&&typeof e.choir=="boolean"}function I(e,s,i){const x=r[s],c=r[i];return{...e,from:O(x,x.start),to:O(c,c.end)}}function y(e){const s=k(e.staffId,e.voice),i=s[0]?.playIndex??0;let x=i;for(;x<i+3&&r[x+1]&&r[x+1].barIndex===r[x].barIndex+1&&s.some(c=>c.start<r[x+1].end&&c.end>r[x].end);)x++;return I(e,i,x)}function L(e){const s=g.find(t=>t.id===e?.part)??g[0],i=e?.enabled?e.loop:null,x=ae(f.map,i?.a??e?.second??0).span,c=i?r.find(t=>t.end>=i.b):r[Math.min(x.playIndex+3,r.length-1)],_={songId:d.id,assetVersion:d.assetVersion,part:s.id,staffId:s.staffId,voice:s.voices[0],from:O(x,i?.a??x.start),to:O(c,i?.b??c.end),rate:e?.rate??1,goal:"唱准音高",piano:!1,choir:!1};return e?_:y(_)}const b=e=>p.get(e.barId).length>1?" · 第 "+e.occurrence+" 遍":"",E=e=>"第 "+(e.barIndex+1)+" 小节"+b(e);function l(e){if(!v(e))throw Error("曲谱或声部已变更，请重新核对选段");const s=S(e.from),i=S(e.to),x=e.from.second,c=e.to.second,_=k(e.staffId,e.voice).filter(M=>M.start<c&&M.end>x),t=g.find(M=>M.id===e.part),o=t.code+(t.voices.length>1?" 分部 "+e.voice:""),w=x!==s.start||c!==i.end,$=s===i?E(s):b(s)||b(i)||i.barIndex-s.barIndex!==i.playIndex-s.playIndex?E(s)+" → "+E(i):"第 "+(s.barIndex+1)+"–"+(i.barIndex+1)+" 小节",h=[d.name,o,$+(w?" · 精细区间":"")].join(" · "),P=Math.max(0,(_[0]?.start??c)-x)/e.rate;return{start:s,end:i,notes:_,part:t,code:o,precise:w,bars:$,name:h,rest:P,duration:(c-x)/e.rate}}function T(e,s){const{notes:i}=l(e);if(!i.length)throw Error("这段没有发声音符，请改选区间");const x={...se(u),second:e.from.second,rate:e.rate,part:e.part,lyric:e.staffId},c=s/.65,_=f.mix.tracks.map(h=>h.id===e.part?{...h,tone:"piano",pan:0,gain:c}:{...h,gain:c*(h.hand?e.piano?.33:0:e.choir?.25:0)}),t=new Map(f.byTrack),o=new Set(i.map(h=>h.start+"/"+h.midi));if(e.choir)for(const h of g)h.id!==e.part&&t.set(h.id,f.byTrack.get(h.id).filter(P=>!P.shared||!o.has(P.start+"/"+P.midi)));return t.set(e.part,i.map(h=>({trackId:e.part,midi:h.midi,start:h.start,end:h.end,envelope:[[h.start,1]],sources:h.sources,lane:e.staffId+"/"+e.voice,group:0,shared:"",shadowOf:null,articulation:[],slur:[],writtenEnd:h.end,phraseEnd:!1,incoming:!1,outgoing:!1,ornament:!1}))),{clip:{...u,plan:{...f,byTrack:t,map:{...f.map,duration:e.to.second}}},settings:{tracks:_,state:x}}}return{parts:g,hands:n,spans:r,label:E,begin:L,suggest:y,range:I,valid:v,describe:l,preview:T}}function le(d,u,m,f,r){let p,g=0;function n(){cancelAnimationFrame(g),p?.dispose(),p=void 0,d.innerHTML=R("play")+"播放示范",m()}async function A(a,k,S){if(p)return n();if(!S){f("钢琴音量为零，请调高音量。",!0);return}const v=a.describe(k),{clip:I,settings:y}=a.preview(k,S),L=l=>{p===b&&(n(),f("试听失败，请重试。"+String(l),!0))},b=p=u(I,L);d.innerHTML='<span class="xStop" aria-hidden="true"></span>停止示范',f("正在准备音色…",!1);function E(){if(p!==b)return;const l=b.read();if(!l||l.ended){n();return}const T=Math.max(0,(l.second-k.from.second)/k.rate);l.waiting||r(T/v.duration,l.second);const e=a.spans.find(i=>i.end>l.second)??v.end,s=T<v.rest?"起唱前休止 · "+(v.rest-T).toFixed(1)+" 秒":v.code+" · "+a.label(e);f(s+"　"+W(T)+" / "+W(v.duration),!1),g=requestAnimationFrame(E)}try{if(await b.unlock(),p!==b)return;await b.prepare(y,!0,!1),E()}catch(l){L(l)}}return{stop:n,toggle:A,get active(){return!!p}}}function pe({notes:d,duration:u},m){const f=d.map(a=>a.midi),r=Math.max(...f),p=Math.min(...f),g=Math.max(9,r-p),n=a=>640*Math.max(0,Math.min(1,(a-m.from.second)/(u*m.rate)));return`<svg viewBox="0 0 640 68" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 10H640M0 22H640M0 34H640M0 46H640M0 58H640" fill="none" stroke="#b9e8ff" opacity=".16"/>
    <g fill="#85e6ef">${d.map(a=>{const k=n(a.start),S=Math.max(1,n(a.end)-k-1.6);return`<rect x="${k}" y="${31+(r+p-2*a.midi)*26/g}" width="${S}" height="5" rx="2.5"/>`}).join("")}</g></svg>`}function xe(d,u,m,f,r,p,g){let n=f,A=r==="推荐起唱句";const a=t=>d.querySelector("#"+t),k=t=>a(t),S=t=>a(t),v=t=>a(t),I=m.spans.map(t=>`<option value="${t.playIndex}">${m.label(t)}</option>`).join("");d.innerHTML=`<div class="xForm">
    <div class="xKicker">${R("note")}<span id="xSource">${r}</span></div>
    <h2>${j(u.name)}</h2>
    <div class="xLegend"><strong>练习声部</strong><span id="xPartName"></span></div>
    <div class="xPills" id="xParts">${m.parts.map((t,o)=>`<button data-voice="${o}" title="${j(t.label)}">${j(t.code)}</button>`).join("")}</div>
    <div id="xLanes" class="xPills"></div>
    <div class="xLegend"><strong>小节范围</strong><button id="xSuggest">推荐一句</button></div>
    <div class="xRange"><select aria-label="起始小节" id="xFrom">${I}</select>至<select aria-label="结束小节" id="xTo">${I}</select></div>
    <div id="xExact" hidden></div>
    <div class="xTwo"><div><div class="xLegend"><strong>速度</strong><output id="xRateText" for="xRate"></output></div>
      <input type="range" id="xRate" aria-label="选段速度" min=".5" max="1.5" step=".01" value="${n.rate}"></div>
      <div><div class="xLegend"><strong>练习目标</strong></div>
      <input type="text" id="xGoal" aria-label="练习目标" maxlength="64" value="${j(n.goal)}" placeholder="例如，唱稳起拍"></div></div>
    <div class="xLegend"><strong>伴奏</strong><span>${m.hands.length?"可选原谱轨道":"原曲无钢琴伴奏"}</span></div>
    <div class="xPills" id="xMix">${m.hands.length?`<button id="xPiano">${R("piano")}原谱钢琴</button>`:""}
      <button id="xChoir">${R("voices")}其他声部</button></div>
    </div>
    <div class="xDock"><div class="xLegend"><strong>声部示范 · 钢琴</strong><span id="xDuration"></span></div>
      <div class="xChart"><div id="xContour"></div><i id="xNeedle" hidden></i></div>
      <div id="xHint" role="status"></div>
      <div class="xActions"><button id="xPlay"></button><button id="xSave">保存选段</button><button id="xEnter">进入练习${R("right")}</button></div>
    </div>`;const y=v("xPlay"),L=v("xSave"),b=a("xHint"),E=a("xNeedle");let l=m.describe(n),T="";function e(t,o=!1){b.textContent=t,b.classList.toggle("xWarn",o)}const s=le(y,p,()=>{E.hidden=!0,e(T,!l.notes.length)},(t,o)=>{b.textContent!==t&&e(t,o)},t=>{E.hidden=!1,E.style.left=t*100+"%"}),i=s.stop;function x(){l=m.describe(n);const{part:t,start:o,end:w,precise:$,notes:h,duration:P,rest:M}=l;a("xPartName").textContent=t.label;for(const H of d.querySelectorAll("[data-voice]"))H.setAttribute("aria-pressed",String(m.parts[+H.dataset.voice]===t));a("xLanes").innerHTML=t.voices.length<2?"":t.voices.map(H=>`<button data-lane="${H}" aria-pressed="${n.voice===H}">分部 ${H}</button>`).join(""),k("xFrom").value=String(o.playIndex),k("xTo").value=String(w.playIndex),a("xExact").hidden=!$,a("xExact").textContent="精细区间 "+n.from.second.toFixed(3)+" – "+n.to.second.toFixed(3)+" 秒，改选小节可恢复整小节。",a("xRateText").textContent=n.rate.toFixed(2)+"×",a("xPiano")?.setAttribute("aria-pressed",String(n.piano)),a("xChoir").setAttribute("aria-pressed",String(n.choir)),a("xDuration").textContent=w.playIndex-o.playIndex+1+" 小节 · "+P.toFixed(1)+" 秒",a("xContour").innerHTML=pe(l,n),T=h.length?l.code+" · "+h.length+" 个音"+(M>.01?" · 起拍休止 "+M.toFixed(2)+" 秒":" · 直接起唱"):"这段没有发声音符，请改选区间或声部。",y.disabled=L.disabled=v("xEnter").disabled=!h.length,i()}function c(t,o="自选练习"){n=t,a("xSource").textContent=o,L.textContent="保存选段",x(),g.remember(n)}function _(t){A?c(m.suggest(t),"推荐起唱句"):c(t)}d.querySelectorAll("[data-voice]").forEach(t=>t.onclick=()=>{const o=m.parts[+t.dataset.voice];_({...n,staffId:o.staffId,part:o.id,voice:o.voices[0]})}),a("xLanes").onclick=t=>{const o=t.target.closest("[data-lane]");o&&(_({...n,voice:+o.dataset.lane}),d.querySelector("[data-lane][aria-pressed=true]")?.focus())},v("xSuggest").onclick=()=>{A=!0,c(m.suggest(n),"推荐起唱句")};for(const t of["xFrom","xTo"])k(t).onchange=()=>{A=!1;let o=+k("xFrom").value,w=+k("xTo").value;o>w&&(t==="xFrom"?w=o:o=w),c(m.range(n,o,w))};return S("xRate").oninput=()=>c({...n,rate:S("xRate").valueAsNumber}),S("xGoal").oninput=()=>{n={...n,goal:S("xGoal").value},s.active||e(T,!l.notes.length),L.textContent="保存选段",g.remember(n)},m.hands.length&&(v("xPiano").onclick=()=>c({...n,piano:!n.piano})),v("xChoir").onclick=()=>c({...n,choir:!n.choir}),L.onclick=()=>{if(i(),!n.goal.trim()){e("请先写下这句的练习目标。",!0),S("xGoal").focus();return}g.save(n,l.name)?(L.textContent="已保存",e("已保存到「我的选段」 · "+l.code+" · "+l.bars)):e("未能保存，请检查本机存储。",!0)},y.onclick=()=>s.toggle(m,n,g.level()),v("xEnter").onclick=async()=>{i();try{await g.enter(n)}catch(t){e("练习台打开失败，请重试。"+String(t),!0)}},x(),i}const ue=`
body:has(#excerpts[open]){overflow:hidden}
#excerpts{--ink:#12304a;--dim:#526f86;--edgeX:#dbe7ee;--ocean:#066685;--aquaX:#a1edf0;
 color:var(--ink);background:#fff;border:none;border-radius:24px;overflow:hidden;padding:0;margin:auto;
 width:min(1060px,95vw);height:min(830px,94dvh);max-width:100vw;max-height:100dvh;
 box-shadow:0 22px 96px #00152b88;font-size:15px;color-scheme:light}
#excerpts[open]{display:flex;flex-direction:column}
#excerpts::backdrop{background:#00162cb0;backdrop-filter:blur(9px)}
#excerpts :is(button,input,select){min-height:41px;min-width:0;line-height:1.4;box-shadow:none;touch-action:manipulation;border:0;color:inherit;background:none;font:inherit;letter-spacing:0}
#excerpts button{padding:0 14px;justify-content:center;border-radius:11px;font-weight:600;white-space:nowrap;gap:7px}
#excerpts button:not(:disabled):hover{background:#1385a515}
#excerpts button:disabled{opacity:.5;cursor:default}
#excerpts :focus-visible{outline:3px solid #27a9cd;outline-offset:-3px}
#excerpts button svg,.xQuery svg,.xKicker svg{width:18px;height:18px;flex:none}
#excerpts .xHead{display:flex;align-items:center;gap:14px;flex:none;padding:10px 19px;background:linear-gradient(115deg,#09203f,#0a4663);color:white}
#excerpts .xHead button{font-size:14px;color:#e3f5ff;background:#bfe6ff12;border-radius:22px}
#excerpts .xHead button:hover{background:#e0fbff24}
#excerpts .xHead strong{font-size:18px;letter-spacing:1.5px}
#excerpts :is(#xSwitch,#xProjects){display:none}
#excerpts #xSwitch{margin-left:auto}
.xBody{display:grid;grid-template-columns:34% 1fr;flex:1;min-height:0}
.xLibrary{display:flex;flex-direction:column;background:#f3f8fb;min-height:0;min-width:0;border-right:1px solid var(--edgeX)}
.xTabs{display:flex;margin:19px 18px 14px;gap:4px;padding:4px;border-radius:14px;background:#e3edf4}
#excerpts .xTabs button{flex:1;color:var(--dim);font-size:14px;padding:0 4px;min-height:38px}
#excerpts .xTabs button[aria-pressed=true]{background:white;color:var(--ocean);box-shadow:0 2px 6px #11445c16}
.xQuery{margin:0 18px 10px;display:flex;align-items:center;padding:0 12px;gap:8px;border:1px solid var(--edgeX);background:white;border-radius:12px;color:var(--dim)}
.xQuery:focus-within{border-color:var(--ocean)}
#excerpts #xSearch{width:100%;outline:none;font-size:14px}
#xList{min-height:0;flex:1;overflow:auto;overscroll-behavior:contain;padding:0 10px 15px;scrollbar-width:thin;scrollbar-color:#b3cbd8 transparent}
#xList :is(b,small){display:block;white-space:normal;text-align:left;overflow-wrap:anywhere}
#xList b{font-size:15px;line-height:1.5;font-weight:600}
#xList small{font-size:12px;color:var(--dim);margin-top:5px;font-weight:400;line-height:1.4}
#excerpts #xList :is([data-piece],[data-project]){width:100%;padding:13px 11px;gap:11px;justify-content:start;min-height:74px;white-space:normal}
#xList em{font:italic 17px Georgia;color:#618199;flex:none}
#excerpts #xList button[aria-pressed=true]{background:#dcf0f4;color:#065875}
#xList [data-piece] svg{margin-left:auto;color:var(--ocean);opacity:0}
#xList [data-piece]:is([aria-pressed=true],:hover) svg{opacity:1}
.xProject{display:flex;align-items:center;border-bottom:1px solid var(--edgeX)}
#excerpts #xList [data-project]{flex-direction:column;align-items:start;gap:0}
#excerpts .xProject [data-delete]{flex:none;color:var(--dim);padding:0 10px}
#excerpts .xRemove{color:#ad3628}
.xEmpty{padding:35px 24px;line-height:1.8;color:var(--dim);overflow-wrap:anywhere}
#excerpts .xEmpty button{color:var(--ocean);margin-top:12px;border:1px solid}
#xEditor{min-width:0;min-height:0;display:flex;flex-direction:column;overflow:auto;overscroll-behavior:contain}
.xForm{padding:clamp(15px,3.2dvh,30px) clamp(20px,3.3vw,42px) 22px;flex:1 0 auto}
.xKicker,.xLegend{display:flex;align-items:center;color:var(--dim);gap:7px;font-size:14px}
.xKicker{color:var(--ocean);font-size:13px;letter-spacing:1px;font-weight:600}
#excerpts h2{color:var(--ink);font-size:clamp(20px,2vw,27px);font-weight:700;margin:6px 0 0;line-height:1.35}
.xLegend{justify-content:space-between;margin:clamp(11px,2.2dvh,23px) 0 9px;min-height:23px}
.xLegend strong{font-size:15px;color:var(--ink)}
#excerpts #xSuggest{color:var(--ocean);padding:0 7px;min-height:32px;margin:-5px -7px}
.xPills{display:flex;flex-wrap:wrap;gap:7px}
#excerpts .xPills button{border:1px solid var(--edgeX);background:#f6f9fb;min-width:49px;font-size:14px;color:#324f68}
#excerpts .xPills button:hover{border-color:#74b7c8}
#excerpts .xPills button[aria-pressed=true]{background:var(--ocean);border-color:var(--ocean);color:white}
#xLanes:not(:empty){margin-top:8px}
.xRange,.xTwo{display:grid;gap:16px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.xRange{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;color:var(--dim)}
#excerpts :is(.xRange select,#xGoal){border:1px solid #c9dbe5;padding:0 11px;background:#f9fcfd;border-radius:10px;width:100%;color:var(--ink)}
#excerpts #xRate{width:100%;margin:0;display:block;accent-color:var(--ocean)}
#xRateText{color:var(--ocean);font-weight:600}
#xExact{margin-top:8px;font-size:13px;color:var(--dim)}
.xDock{margin:0 clamp(15px,2.3vw,28px) 22px;padding:18px 21px 19px;flex:none;color:#f0fcff;border-radius:20px;
 background:radial-gradient(ellipse at 80% 115%,#0a6580,transparent 70%),linear-gradient(120deg,#0c2342,#0e3b57)}
.xDock .xLegend{margin:0;color:var(--aquaX)}
.xDock strong{color:#fff}
.xChart{position:relative;margin:8px 0 5px}
#xContour svg{display:block;width:100%;height:clamp(37px,6dvh,64px)}
#xNeedle{display:block;position:absolute;top:0;bottom:0;width:2px;background:#ffdc95;box-shadow:0 0 9px #ffd367}
#xNeedle[hidden]{display:none}
#xHint{font-size:13px;min-height:22px;line-height:1.6;color:#d5e7f5;overflow-wrap:anywhere}
#xHint.xWarn{color:#ffd594}
.xActions{display:flex;gap:12px;margin-top:12px}
#excerpts .xActions button{flex:1;min-height:46px;border-radius:13px}
#excerpts #xPlay{background:#b0e8ee;color:#152e44}
#excerpts #xEnter{background:#ffdf9d;color:#152e44}
.xStop{display:block;width:12px;height:12px;background:currentColor;border-radius:2px}
#excerpts #xSave{border:1px solid #b7effc7a;color:#f3fdff;background:#ccfaff12}
#excerpts .xActions button:hover{filter:brightness(1.1)}
@media(max-width:740px){
 #excerpts{width:100%;height:100dvh;border-radius:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
 .xBody{grid-template-columns:100%}
 #excerpts .xHead{padding:8px 13px;gap:11px}
 #excerpts .xHead strong{font-size:16px}
 #excerpts .xHead button{padding:0 10px;gap:4px;font-size:13px}
 #excerpts[data-page=editor] :is(#xSwitch,#xProjects){display:flex}
 #excerpts[data-page=editor] .xLibrary,#excerpts[data-page=list] #xEditor{display:none}
 .xForm{padding:18px;flex-grow:0}
 .xForm .xLegend{margin-top:clamp(14px,2.5dvh,24px)}
 .xPills{gap:6px}
 #excerpts .xPills button{min-width:43px;padding:0 11px}
 .xLegend{margin-top:15px}
 .xRange,.xTwo{gap:9px}
 #excerpts .xRange select{padding:0 4px;font-size:13px}
 .xDock{padding:14px;margin:0 12px 14px;border-radius:16px}
 #excerpts .xActions button{font-size:14px;padding:0 5px}
}
@media(max-width:460px){
 #excerpts .xActions{gap:6px}
 #excerpts .xActions button{font-size:13px;padding:0 2px;gap:4px}
 #excerpts #xEnter svg{display:none}
 #excerpts[data-page=editor] .xHead strong{display:none}
 #excerpts .xHead{padding-inline:9px;gap:6px}
 #excerpts #xParts:has(:nth-child(6)){display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
 #excerpts #xParts:has(:nth-child(9)){grid-template-columns:repeat(5,minmax(0,1fr))}
 #excerpts #xParts button{padding:0 5px}
}
@media(max-height:730px),(min-width:741px) and (max-height:864px){
 .xForm{padding-top:13px;padding-bottom:13px}
 .xForm .xLegend{margin:9px 0 6px}
 .xDock{margin-bottom:10px;padding:12px 16px}
 .xChart{margin:3px 0}
 .xActions{margin-top:6px}
}
@media(min-width:741px) and (max-height:800px){
 #excerpts h2{font-size:21px}
 #xContour svg{height:36px}
 #excerpts .xPills button{padding:0 10px;min-width:42px}
}
`,X="excerpts.03",G=d=>X+"."+d.id+"."+d.assetVersion,Z=(d,u)=>JSON.stringify(d)===JSON.stringify(u);function K(){const d=Q(X);return Array.isArray(d)?d.filter(u=>typeof u?.name=="string"&&typeof u.choice?.songId=="string"&&typeof u.choice.goal=="string"&&typeof u.choice.assetVersion=="string"&&Number.isFinite(u.choice.rate)):[]}function fe(d,u,m,f){const r=document.createElement("dialog");r.id="excerpts",r.setAttribute("aria-label","曲库选段"),r.innerHTML=`<style>${ue}</style>
    <div class="xHead"><button id="xBack">${R("back")}返回${u?"原曲":"钢琴"}</button>
      <strong>曲库选段</strong><button id="xSwitch">${R("book")}换曲</button>
      <button id="xProjects">${R("history")}我的选段</button></div>
    <div class="xBody"><div class="xLibrary">
      <div class="xTabs"><button id="xSongs">全部曲目</button><button id="xSaved"></button></div>
      <div class="xQuery">${R("search")}<input id="xSearch" type="search" placeholder="搜索曲名或声部" aria-label="搜索曲名或声部"></div>
      <div id="xList"></div></div><div id="xEditor"></div></div>`;const p=t=>r.querySelector("#"+t),g=p("xList"),n=p("xEditor"),A=p("xSearch");let a="",k=0,S=!1,v=K(),I=()=>{},y;const L="workbench.04.last";function b(){if(!y)return m();k++,I(),r.close(),document.querySelector("#wSelect")?.focus({preventScroll:!0})}function E(){!y||r.open||(i(!1),r.showModal(),c(y.song,y.choice),g.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"}))}const l=matchMedia("(max-width:740px)"),T=new Map,e=t=>d.find(o=>o.id===t);function s(){p("xSongs").textContent="曲库 · "+d.length,p("xSaved").textContent="我的选段 · "+v.length,p("xSaved").setAttribute("aria-pressed",String(S)),p("xSongs").setAttribute("aria-pressed",String(!S)),A.placeholder=S?"搜索选段或练习目标":"搜索曲名或声部";const t=A.value;g.innerHTML=S?v.map(({choice:o,name:w},$)=>{if(!Y(w+" "+o.goal,t))return"";const h=e(o.songId),P=h?.assetVersion!==o.assetVersion;return`<div class="xProject"><button data-project="${$}" ${h?"":"disabled"}>
        <b>${j(w)}</b><small>${P?"版本已变更 · 需重新核对":j(o.goal)+" · "+o.rate+"×"}</small>
        </button><button aria-label="删除选段" data-delete="${$}">${R("close")}</button></div>`}).join(""):d.map((o,w)=>[o.name,...o.parts].some($=>Y($,t))?`<button data-piece="${o.id}" aria-pressed="${a===o.id}">
        <em>${String(w+1).padStart(2,"0")}</em><span><b>${j(o.name)}</b>
        <small>${o.parts.length} 声部　·　${o.bars} 小节　·　${o.piano?"钢琴伴奏":"无钢琴"}</small></span>${R("right")}</button>`:"").join(""),g.childElementCount||(g.innerHTML=`<div class="xEmpty">${S&&!v.length?"还没有保存的选段。选好声部与小节后，点「保存选段」。":"没有找到匹配项，试试其他关键词。"}</div>`)}function i(t){S=t,A.value="",g.scrollTop=0,s()}function x(t,o){const w=v[t],$=o.parentElement;$.innerHTML='<button class="xRemove">确认删除这条选段</button><button>取消</button>',$.querySelector("button").onclick=()=>{const h=K().filter(P=>!Z(P.choice,w.choice));N(X,h)?(v=h,s()):$.textContent="未能删除，请检查本机存储。"},$.querySelectorAll("button")[1].onclick=s}g.onclick=t=>{const o=t.target.closest("button");if(!o)return;const w=o.dataset;if(w.delete!==void 0)return x(+w.delete,o);if(w.piece&&c(e(w.piece)),w.project){const $=v[+w.project];c(e($.choice.songId),$.choice)}};async function c(t,o,w=!1,$=!1,h=!1){I(),I=()=>{};const P=++k;a=t.id,r.dataset.page="editor";for(const M of g.querySelectorAll("[data-piece]"))M.setAttribute("aria-pressed",String(M.dataset.piece===a));n.innerHTML='<div class="xEmpty" role="status">正在读取曲谱…</div>';try{const M=await f.load(t);if(k!==P)return;const H=ce(t,M),D=w?u?.state:void 0,F=$||D?void 0:o??T.get(t.id)??Q(G(t));if(F&&!H.valid(F)){n.innerHTML=`<div class="xEmpty">《${j(t.name)}》的曲谱版本或声部已变化。原选段仍保留，请在当前版本重新选择。
          <button id="xReset">重新选段</button></div>`,p("xReset").onclick=()=>void c(t,void 0,!1,!0);return}let z=F??H.begin(D);if(h&&!F&&t.id==="bruin"){const C=H.parts.find(q=>q.code==="S2");C&&H.spans.length>=20&&(z=H.range({...z,part:C.id,staffId:C.staffId,voice:1},16,19))}async function J(C){I(),r.inert=!0;try{const q=await f.prepare();if(k!==P)return;const V={piece:M,model:H,song:t,choice:C};q(V,E),y=V,N(L,C),p("xBack").innerHTML=R("back")+"返回练习",r.close(),history.replaceState(history.state,"","#workbench")}finally{r.inert=!1}}const ee=D?D.enabled?"来自原曲循环":"来自原曲当前位置":o===y?.choice&&y?"正在练习的选段":o?"已保存的选段":F?"上次选段":"推荐起唱句";I=xe(n,t,H,z,ee,f.player,{enter:J,level:()=>Number(document.querySelector("#pLevel")?.value??65)/100,remember(C){T.set(t.id,C),u||N(G(t),C)},save(C,q){const V=[{choice:C,name:q},...K().filter(te=>!Z(C,te.choice))];return N(X,V)?(v=V,T.set(t.id,C),N(G(t),C),s(),!0):!1}}),n.scrollTop=0,h&&H.describe(z).notes.length&&await J(z),l.matches&&r.dataset.page==="editor"&&p("xSwitch").focus({preventScroll:!0})}catch(M){if(k!==P)return;n.innerHTML=`<div class="xEmpty">曲谱载入失败。${j(String(M))}<button id="xRetry">重试</button></div>`,p("xRetry").onclick=()=>void c(t,o,w,$)}}function _(t){S!==t&&i(t),I(),r.dataset.page="list",p(S?"xSaved":"xSongs").focus({preventScroll:!0}),g.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}if(p("xSongs").onclick=()=>i(!1),p("xSaved").onclick=()=>i(!0),p("xSwitch").onclick=()=>_(!1),p("xProjects").onclick=()=>_(!0),p("xBack").onclick=b,A.oninput=()=>{g.scrollTop=0,s()},A.onkeydown=t=>{t.key==="Enter"&&!t.isComposing&&g.querySelector("button")?.click()},r.onkeydown=r.onkeyup=t=>t.stopPropagation(),r.oncancel=t=>{t.preventDefault(),b()},document.body.append(r),s(),r.showModal(),location.hash==="#workbench"){const t=Q(L),o=e(t?.songId??"bruin");c(o??d[0],t,!1,!1,!0)}else u?c(u.song,void 0,!0):l.matches?r.dataset.page="list":c(d[0]);return!l.matches&&u&&g.querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"}),l.onchange=()=>{!l.matches&&!a&&c(d[0])},{stop:()=>I(),dispose(){k++,l.onchange=null,I(),r.close(),r.remove()}}}function ge(d,u,m,f,r,p){const g=U(),n=new AbortController,A=(I,y)=>{const L=new AbortController,b=re(u,I,ne(u,m,L.signal),y);return{...b,dispose(){L.abort(),b.dispose()}}};let a,k=()=>{};async function S(){if(a)return a.show;const{workbench:I}=await B(async()=>{const{workbench:y}=await import("./workbench-Czqw2Hou.js");return{workbench:y}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]),import.meta.url);if(n.signal.throwIfAborted(),f){const[{pianoRoom:y},{pianoSound:L}]=await Promise.all([B(()=>import("./piano-JidU7rSF.js"),__vite__mapDeps([19,4,5]),import.meta.url),B(()=>import("./piano-NTJ__75b.js"),__vite__mapDeps([20,11,4,5]),import.meta.url)]),b=await L(u,m,n.signal);n.signal.aborted&&(b.dispose(),n.signal.throwIfAborted());const E=document.querySelector(".studio"),l=document.createElement("div");l.id="wMount",document.body.append(l),E.inert=!0;const T=y(b,r,l);p=T,k=()=>{T.dispose(),b.dispose(),l.remove(),E.inert=!1}}return a=I(oe(),A,p,r,!!f,async y=>{const{voiceTools:L}=await B(async()=>{const{voiceTools:b}=await import("./workbenchVoice-BFpb9sfX.js");return{voiceTools:b}},__vite__mapDeps([21,11,4,5,22,13,2,3,14,23,16,15,1,12,17,18]),import.meta.url);return y.signal.throwIfAborted(),L(y,u,m)},async(y,L)=>{const b=d.find(T=>T.id===y);if(!b)throw Error(y==="river"?"当前曲库中没有《河》，请切换到当前选段。":"曲库中没有 Bruin 版《世界赠予我的》。");L.throwIfAborted();const E=U(),l=()=>E.release();L.addEventListener("abort",l,{once:!0});try{return{song:b,piece:await E.load(b)}}finally{L.removeEventListener("abort",l),l()}}),a.show}const v=fe(d,f,r,{player:A,prepare:S,async load(I){return g.release(),f?.song.id===I.id?f.piece:g.load(I)}});return{stop(){v.stop(),a?.stop()},dispose(){n.abort(),v.dispose(),a?.dispose(),k(),g.release()}}}const ke=Object.freeze(Object.defineProperty({__proto__:null,openExcerpts:ge},Symbol.toStringTag,{value:"Module"}));export{ke as a,ce as e};
