const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./workbenchEar-DWge5ByO.js","./index-C8mTCuXC.js","./index-1vynsA3x.css","./excerpts-BJqdlUm6.js","./samples-CRPpyT9Q.js","./realtime-BonhMhIt.js","./graph-CLCQXm9S.js","./tempo-DCx-vBG7.js","./validate-C9ViX75W.js","./voices-BUCURvF2.js","./melody-DAxbyF_0.js","./compile-BD2_1IVh.js","./transport-YvnGDrT8.js","./concert-B90_dckG.js"])))=>i.map(i=>d[i]);
import{s as Oe,b as _e,a as Fe,g as Qe,m as Pe,r as Je,c as me,d as We,e as et}from"./workbenchSinging-T9bzhWAu.js";import{i as q,e as ke,$ as a,r as De,c as Ne,_ as tt,f as je}from"./index-C8mTCuXC.js";import{p as ot,d as Me,f as nt,t as it}from"./tempo-DCx-vBG7.js";import{s as at}from"./layout-wAc8wSbb.js";import{p as rt}from"./panorama-BulaTYA9.js";import{a as Ae}from"./geometry-BmKEPdCt.js";import"./excerpts-BJqdlUm6.js";import"./samples-CRPpyT9Q.js";import"./realtime-BonhMhIt.js";import"./graph-CLCQXm9S.js";import"./voices-BUCURvF2.js";import"./validate-C9ViX75W.js";import"./melody-DAxbyF_0.js";import"./compile-BD2_1IVh.js";import"./transport-YvnGDrT8.js";import"./concert-B90_dckG.js";import"./source-C27WTr_T.js";import"./geometry-CdVPWv8-.js";const ze=(y,x)=>"w"+y+"-"+x;function st({piece:y,model:x,choice:w}){const{score:o}=y,{staffId:R,voice:P}=w,{start:E,end:b}=x.describe(w),M=x.spans.slice(E.playIndex,b.playIndex+1),h=o.parts.findIndex(t=>t.staffId===R),p=o.source;let m=p.parts[h].clef;const c=p.bars.map(t=>m=t.clefs?.[R]??m),v=new Map,z=ze,A=M.map(({barIndex:t,playIndex:k})=>{const d=o.bars[t],I=z(k,d.barId),$=d.events.filter(O=>O.staffId===R&&O.voice===P).map(O=>(v.set(O.noteId,t),{...O,barId:I,noteId:z(k,O.noteId)})),{beats:r,unit:u,capacity:e,bpm:D,key:T,tempoEnd:n,grouping:j,timing:W}=d;return{barId:I,beats:r,unit:u,capacity:e,bpm:D,key:T,tempoEnd:n,grouping:j,timing:W,events:$,start:!1,end:0,ending:0}}),C=[];for(const t of o.links){const k=v.get(t.from),d=v.get(t.to);if(!(k===void 0||d===void 0))for(const[I,$]of M.entries()){if($.barIndex!==k)continue;const r=M[I+d-k];r?.barIndex===d&&C.push({...t,linkId:z($.playIndex,t.linkId),from:z($.playIndex,t.from),to:z(r.playIndex,t.to)})}}return{score:{...o,parts:[o.parts[h]],bars:A,links:C,source:{parts:[p.parts[h]],bars:M.map(({barIndex:t})=>{const{words:k,rehearsal:d}=p.bars[t];return{words:k,rehearsal:d,clefs:{[R]:c[t]}}})}},visits:M,numbers:M.map(t=>t.barIndex+1)}}function dt(y,x){const w=Math.min(x?100:152,Math.floor(y*.36)),o=x?142:310,R=Math.max(w,Math.min(Math.round(y*.68),y-o));return{low:w,high:R,at:P=>Math.max(w,Math.min(R,Math.round(y*P)))}}function pt({model:y,piece:x,choice:w}){const{notes:o,start:R}=y.describe(w),{map:P}=x.plan,E=w.from.second,b=w.to.second,M=new Map;for(const p of P.notes){const{event:m,span:c}=p;m.staffId===w.staffId&&m.voice===w.voice&&M.set(ze(c.playIndex,m.noteId),p)}const h=[];for(const[p,{sources:m,midi:c}]of o.entries()){let v="";for(const{noteId:z,headId:A,playIndex:C}of m){const f=ze(C,z),t=M.get(f);v=t.event.lyric||v,!(t.end<=E||t.start>=b)&&h.push({attack:p,midi:c,noteId:f,headId:A,lyric:v,start:Math.max(E,t.start),end:Math.min(b,t.end)})}}return p=>{if(p<E||p>=b)return;const{span:m,at:c}=ot(P,p),v=h[Me(h,A=>A.start<=p)],z=v&&p<v.end?v:void 0;return{second:p,bar:m.playIndex-R.playIndex,playIndex:m.playIndex,q:Number(c.n)/Number(c.d),cue:z}}}function ct({model:y,choice:x},w){const{notes:o}=y.describe(x),R=x.from.second,P=x.to.second;let E="waiting",b=0,M=R,h=1,p="",m=!1;function c(C){const f=Math.max(R,Math.min(C,P));b=Math.min(o.length-1,Me(o,k=>k.end<=f)+1);const t=o[b];M=Math.max(R,t.start,f<t.end?f:t.start),E==="done"&&(E="waiting"),h=1,p="",m=!1}c(w>=P?R:w);function v(){if(E==="done")return c(R);E=E==="hold"?"waiting":"hold",p="",m=!1}function z(C,f){if(E!=="waiting")return!1;const t=C-o[b].midi;if(m=t!==0,m){const d=t>0?"高":"低",I=Math.abs(t)/12;return p=d+(I===1?"了一个八度":Number.isInteger(I)?"了"+I+"个八度":"了，再试"),!0}if(b+1===o.length){if(!f)return E="done",M=P,p="练习完成",!0;h++,b=0}else b++;const k=o[b];return M=Math.max(R,k.start),p=C===k.midi?"再弹一次":"弹对了",!0}function A(C){const f=b+1===o.length&&C?0:b+1,t=o[f],k=E==="waiting"&&t?{attack:f,midi:t.midi,power:.62,ready:!1}:void 0;return{status:E,second:M,preview:k,round:h,message:E==="hold"?"已暂停":p,miss:m,number:b+1,total:o.length}}return{locate:c,toggle:v,strike:z,view:A,get second(){return M}}}function lt(y){const{model:x,choice:w,piece:o}=y,{notes:R,start:P,end:E}=x.describe(w),b=w.from.second,M=w.to.second,h=M-b>=.1,p=x.hands.length>0,m=pt(y),c=new Map;for(const{event:k,span:d,start:I}of o.plan.map.notes)d.playIndex<P.playIndex||d.playIndex>E.playIndex||k.staffId===w.staffId&&k.voice===w.voice&&c.set(ze(d.playIndex,k.noteId),I);function v(k,d,I){const $=x.spans[P.playIndex+k],r=nt(Math.round(Math.max(0,d)*1e7),1e7),e=(I?c.get(I):void 0)??(d>=Number($.capacity.n)/Number($.capacity.d)-1e-7?$.end:it($,r));return Math.min(M,Math.max(b,e))}function z(k,{rate:d,loop:I}){if(k<b||k>=M)return;const $=Me(R,j=>j.start<=k),r=$+1===R.length;if(r&&!I)return;const u=r?0:$+1,e=R[u],D=Math.max(b,e.start)+(r?M-b:0),T=Math.min(.85,(D-Math.max(b,R[$]?.start??b))/d),n=(D-k)/d;if(!(n>T||T<=0))return{attack:u,midi:e.midi,power:Math.max(0,Math.min(1,1-n/T)),ready:!1}}const{clip:A,settings:C}=x.preview({...w,choir:!0,piano:p},.65);function f(k,d,I){const{rate:$,loop:r,click:u,piano:e,choir:D}=I,T=h&&r,n=C.tracks.map(W=>{const O=W.id===w.part||(W.hand?e:D);return{...W,gain:O?W.gain*d/.65:0}});return{state:{...C.state,rate:$,click:u,level:C.state.level*d/.65,second:k,enabled:T,loop:T?{a:b,b:M}:null},tracks:n}}function t(k,d,I,$){const r=x.spans[k],u=Me(r.beats,D=>Number(D.at.n)/Number(D.at.d)<=d+1e-8)+1,e=(R[0].start-I)/$;return e>0?"起唱前休止 · "+e.toFixed(1)+" 秒":x.label(r)+" · 第 "+u+" 拍"}return{a:b,b:M,clip:A,canLoop:h,hasPiano:p,settings:f,follow:m,next:z,locate:v,location:t}}function wt(y,x,w){const o=lt(y),{a:R,b:P}=o,{rate:E,piano:b,choir:M}=y.choice,h={rate:E,piano:b,choir:M,loop:!1,click:!1};let p=R,m=1,c="ready",v,z=0,A=.65,C=!1,f,t=!1,k=!1,d=!1,I=0,$=0,r,u,e,D=!1,T,n;const j={...o.clip,counts:y.model.spans.map(i=>{const N=240/y.piece.score.bars[i.barIndex].unit/i.beats[0].bpm;return[N,-N]})};function W(){t&&(h.click=k),t=!1,r=void 0,u=void 0}function O(){T=void 0,e?.clear(),e=void 0,D=!1}function le(i,N,G){F(),O(),W(),f=void 0;const te=h.click;c="paused",p=R,m=1,e=Oe("follow",R,h,y,o.clip,x,w),Object.assign(e.state,{keys:!1,next:!1}),h.click=te,T={...i},n??=_e(y,j),G&&Y(N)}function l(i,N){T&&(T={...i},ie({},N))}function L(i,N,G=!1){if(i!=="free"&&i!=="wait"&&!N){w("请先调高钢琴音量。");return}if(F(),O(),W(),f=void 0,(G||p>=P)&&(p=R),i==="wait")return U();if(i==="rhythm")return g(N);if(m=1,c="paused",i==="free"){D=!0;return}i!=="demo"&&(e=Oe(i,p,h,y,o.clip,x,w)),Y(N)}function Z(i,N){if(e){if(!N){w("请先调高钢琴音量。");return}H(),i?(F(),p=e.example(p),Y(N)):e.opening||e.pitch(p>=P?e.state.from:p,o.settings(p,N,h))}}function g(i){if(t){F(),W();return}if(!i){w("请先调高钢琴音量。");return}F(),O(),f=void 0,t=!0,m=1,k=h.click,h.click=!0,Y(i)}function B(){e?.silence(),z++;const i=v;v=void 0,C=!1,I=$=0,i?.dispose()}function s(){B(),W(),f=void 0,p=R,m=1,T?(e?.reset(R),c="paused"):(O(),c="ready")}function H(){e&&(e.tickTone(),c==="playing"&&!v&&!e.opening&&X(!1));const i=v?.read();if(i){if(i.ended){if(e){const N=e.finish(h.loop);B(),p=N.at,c="paused",m=e.state.attempt,N.play&&Y(A);return}if(!t)return s();u=r?.finish(),r=void 0,B(),p=P,c="paused";return}C=!!i.waiting,I=i.count,$=i.leadIn??0,e&&!C&&(e.state.started=!0),h.loop&&i.second<p-.03&&(m++,r&&(u=r.finish(),r=Fe(y,R,h.rate,m))),p=i.second,C||r?.advance(p)}}function F(){if(c!=="playing"){e?.silence();return}H(),c==="playing"&&(r?.interrupt(),B(),c="paused")}function U(){if(f){f=void 0;return}F(),O(),W(),c="paused",m=1,f=ct(y,p),p=f.second}function _(i,N=!0){if(e&&N){const G=e.state;if(G.check==="off"||(H(),C||!G.correction&&c!=="playing"||G.phase==="listen"||G.phase==="example"))return!1;const te=o.follow(p)?.cue;if(!te)return!1;const ne=i-te.midi;if(G.kind==="solo"&&(G.assisted=!0),!ne&&G.correction)return G.correction=0,Y(A),!0;const se=Math.abs(ne)/12;return G.feedback=ne?ne%12===0?(ne>0?"高":"低")+(se===1?"":se)+"八度":ne>0?"偏高":"偏低":"弹对了",G.until=Math.min(te.end,p+.8*h.rate),ne&&G.check==="retry"&&(B(),c="paused",G.correction=te.midi),!0}if(t&&v){if(H(),!r||!v||C&&(!I||$>.28))return!1;const G=p-$*h.rate;return N?r.press(i,G):r.release(i,G),!0}return!N||!f?.strike(i,h.loop)?!1:(p=f.second,!0)}function Q(i){r?.interrupt(),B(),c="paused",w("播放失败，请重试。"+String(i))}async function X(i){const N=++z;try{if(!v){const ne=x(T?n:t||e?j:o.clip,se=>{v===ne&&Q(se)});if(v=ne,await ne.unlock(),z!==N)return}const G=o.settings(p,A,h);if(t){G.state.count=!i;const ne=G.tracks.find(se=>se.id===y.choice.part);ne.gain*=d?.55:0}const te=e?e.mix(G):t;T&&(G.tracks=Qe(y,T,A)),e&&(G.state.count=te&&!i),await v.prepare(G,!0,te&&!i,i)}catch(G){N===z&&Q(G)}}function Y(i){if(f){f.toggle(),p=f.second;return}if(!i){w("请先调高钢琴音量。");return}c!=="playing"&&(D=!1,e&&(e.state.phase==="done"||p>=P)&&(p=e.state.phase==="done"?e.state.from:R,e.reset(p,!0),m=e.state.attempt),p>=P&&(p=u?.from??R,m=1),t&&!r&&(u=void 0,r=Fe(y,p,h.rate,m)),c="playing",C=!0,A=i,!(e&&(e.state.correction=0,e.state.feedback="",e.silence(),e.state.reference&&e.state.phase==="sing"&&(e.state.reference=!1,e.pitch(p,o.settings(p,A,h),!0))))&&X(!1))}function we(i){if(f){f.locate(i),p=f.second;return}const N=c==="playing";B(),r=void 0,u=void 0,m=1,p=Math.min(P,Math.max(R,i)),e?.reset(p<P?p:R),c="paused",N&&(p<P||h.loop)&&Y(A)}function ie(i,N=A){H();const G=i.rate!==void 0&&i.rate!==h.rate,te=(t||e?.state.kind==="echo")&&G;if(i.loop!==void 0&&(m=1),Object.assign(h,i),h.rate=Math.max(.5,Math.min(1.5,h.rate)),h.loop&&=o.canLoop,h.piano&&=o.hasPiano,A=N,e?.refresh(),te&&e&&(p=e.state.from,e.reset(p)),te&&(r=void 0,u=void 0,m=1),!A){F();return}e?.opening||c==="playing"&&(C||te?(B(),c="paused",Y(A)):X(!0))}function V(){const i=c==="ready"||D||C&&!t&&!e?void 0:o.follow(p),N=f?.view(h.loop),G=i?.cue,te=(c==="paused"||C)&&G?{midi:G.midi,attack:G.attack,power:1,ready:!0}:i?o.next(p,h):void 0,ne=i?o.location(i.playIndex,i.q,p,h.rate):"",se=!!(t&&u&&!r),he=t?{report:u,finished:se,count:I,miss:!!r?.miss,message:se?"本轮完成":c==="paused"?"已暂停":C?I?"预备 "+I:"准备中":r?.message||"跟拍弹"}:void 0,S=e&&{...e.state,count:I,opening:e.opening,referenceMidi:e.reference,sounding:e.sounding};return{frame:i,preview:N?N.preview:te,mode:c,second:p,waiting:C,round:N?.round??m,location:ne,step:N,beat:he,singing:S}}return{plan:o,options:h,tick:H,play:Y,stop:s,pause:F,seek:we,change:ie,view:V,strike:_,toggleWait:U,toggleRhythm:g,select:L,help:Z,protect:le,blendGuard:l,exitGuard(){T&&(B(),O(),p=R,m=1,c="ready")},get guard(){return T},get ensemble(){return n},toggleGuide(i){if(!e)return;const N=e.listening?i==="keys"?"listenKeys":"listenNext":i;e.state[N]=!e.state[N],e.refresh()},checkKeys(i){e&&(Object.assign(e.state,{check:i,correction:0,feedback:""}),e.refresh())},toggleMelody(){e?e.state.melody=!e.state.melody:d=!d,ie({})},get method(){return e?.state.kind??(D?"free":f?"wait":t?"rhythm":"demo")},get listening(){return!!e?.listening},get singing(){return e?.state},get melody(){return e?.state.melody??d},get rhythm(){return t},get waitingForKeys(){return!!f},get playing(){return c==="playing"}}}const gt=`
#wRail .note,#wRail .syl,#wRail .rest{cursor:pointer}
#workbench .wSheet #wWait{flex:none;gap:6px;min-height:31px;padding:0 12px;font-size:14px;color:#075960;border:1px solid #87caca;background:#e4f6f3;box-shadow:none}
#workbench .wSheet #wWait[aria-pressed=true]{color:white;background:#076e74;border-color:#076e74}
#workbench .wSheet #wWait:hover{filter:brightness(.96)}
#wFeedback{color:#94f2d7;font-size:14px;font-weight:600;white-space:nowrap}
#wFeedback:empty{display:none}
#wFeedback.wMiss{color:#ffc699}
#wDock.wManual #wInfo{color:#adf7ec}
#workbench #wDock.wManual #wPlay{background:#91efda}
#workbench #wDock.wManual :is(#wClick,#wRate){display:none}
.wRoom:has(.wManual) .pPitch:has(#wNow){color:#ffe39d}
@media(max-width:760px){
 #workbench .wSheet #wWait{padding:0 9px;min-height:29px;font-size:13px}
 #wFeedback{font-size:12px}
}
@media(max-width:550px){
 #workbench .wSheet #wWait svg{display:none}
 #wFeedback.wHit{display:none}
 #wDock.wManual .wRight #wInfo{display:block}
 #wDock.wManual #wFeedback:not(:empty,.wHit)+#wInfo{display:none}
}
@media(max-width:390px){
 #workbench .wSheet #wWait{padding:0 6px;font-size:12px}
}
@media(max-height:610px) and (max-width:415px){
 #wDock.wManual #wHandle{width:46px}
 #wFeedback{white-space:normal;width:46px;line-height:1.2;font-size:11px;text-align:center}
 #wDock.wManual .wRight #wInfo{font-size:10px}
}
@media(max-width:345px){
 .wRoom #workbench .wMeta{padding-inline:6px;gap:5px}
 #workbench .wMeta #wBars{font-size:12px}
}
#wGoal[data-now]:not([data-now=""]):after{content:attr(data-now);margin-left:14px;color:#166087;font-variant-numeric:tabular-nums}
#workbench #wLoop{position:relative;overflow:visible}
#wLoop:before{display:none}
#workbench #wLoop[data-pass]:not([data-pass=""]):before{content:attr(data-pass);position:absolute;inset:-4px -3px auto auto;display:block;transform:none;opacity:1;animation:none;transition:none;
 background:#91e9ff;color:#11334a;min-width:16px;padding:1px 4px;border-radius:10px;font-size:11px;line-height:14px}
#wDock{display:flex;align-items:center;justify-content:space-between;position:relative;height:66px;padding-top:12px;color:#d9ebf5;font-size:14px}
#wDock :is(.wLeft,.wRight){display:flex;align-items:center;gap:7px}
#workbench #wDock button{padding:0 12px;min-width:38px;background:#90ccf510;border:1px solid #abdaf631;color:#e4f3ff;font-weight:550}
#workbench #wDock button:not(:disabled):hover{background-color:#8ddaff28}
#workbench #wDock button:disabled{opacity:.46;cursor:default}
#workbench #wDock button[aria-pressed=true]{background:#4dcaff1c;border-color:#6ad9ff8f;color:#88e8ff}
#workbench #wDock button[data-switch=hint][aria-pressed=true]{color:#e6d2ff;border-color:#c39aff8a;background:#b174ff29}
#workbench #wDock #wPlay{background:var(--gold);color:#102941;min-width:113px;font-weight:650;border:0}
#workbench #wDock #wPlay.wLoading{opacity:.74}
#workbench #wDock #wStop{padding:0}
#wStop i{width:11px;height:11px;border-radius:2px;background:currentColor}
#workbench #wDock #wRate{font:600 15px Georgia,serif;min-width:62px;color:var(--gold)}
#workbench #wDock .wMixOn{border-color:#85e3ffb5;color:var(--aqua)}
#wInfo{margin-right:7px;font-size:14px;white-space:nowrap;color:#cee3f4;font-variant-numeric:tabular-nums}
#wDock #wHandle{height:calc(100% - 16px);top:calc(50% + 7px)}
#workbench #wSeek{position:absolute;width:100%;left:0;top:-2px;z-index:3;appearance:none;margin:0;height:18px;min-height:0;background:transparent;border:none;cursor:pointer;touch-action:none;padding:0 5px;border-radius:7px}
#wSeek::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:linear-gradient(to right,var(--gold) var(--progress,0%),#b4e3ff42 var(--progress,0%))}
#wSeek::-webkit-slider-thumb{appearance:none;height:12px;width:12px;border-radius:50%;margin-top:-4px;background:#ffdf90;box-shadow:0 0 0 3px #ffcb5f28,0 0 10px #ffcf6070}
#wSeek:is(:hover,:active)::-webkit-slider-thumb{background:#fff2c9;box-shadow:0 0 0 4px #ffcb5f40,0 0 12px #ffc144a6}
#wPanel{position:fixed;inset:0;margin:auto;color:#edf8ff;background:linear-gradient(142deg,#163b5a,#07192f 85%);box-shadow:0 16px 54px #03112277;border-radius:20px;border:1px solid #aedafa4f;
 width:min(360px,94vw);padding:12px 16px 15px;max-height:94dvh;overflow:auto;font-size:14px;overscroll-behavior:contain}
#wPanel::backdrop{background:#05162b40}
#wPanel .wPanelTop,#wPanel label{display:flex;align-items:center;justify-content:space-between;gap:12px}
#wPanel .wPanelTop{font-size:17px;margin-bottom:9px}
#workbench #wDock .wPanelTop button{min-height:32px;min-width:32px;padding:0;background:none}
#wPercent{color:var(--gold);font-weight:700}
#workbench #wSpeed{width:100%;accent-color:var(--gold);height:23px;margin:5px 0;cursor:pointer}
#wRates{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
#workbench #wDock #wRates button{font-size:13px;padding:0 3px;min-height:33px}
#wPanel .wSwitches{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:15px 0 10px;padding-top:14px;border-top:1px solid #cceeff29}
#workbench #wDock .wSwitches button{min-height:39px;border-radius:11px;font-size:14px;padding:0 4px}
#wSet-hint{grid-column:1/-1;grid-row:3}
#wHelp{color:#c1daeb;font-size:12px;line-height:1.5;margin:8px 0 0}
#wMessage:not([hidden]){position:absolute;bottom:100%;left:50%;transform:translateX(-50%);background:#49211a;color:#fff3df;border-radius:10px;padding:8px 13px;max-width:95%;overflow-wrap:anywhere;z-index:5}
@media(max-width:1120px){
 #workbench #wDock :is(#wClick,#wLoop,#wHints,#wConfig) span{display:none}
 #workbench #wDock :is(#wClick,#wLoop,#wHints,#wConfig){padding:0}
}
@media(max-width:860px){
 #workbench #wDock #wClick{display:none}
 #workbench #wDock #wPlay{min-width:99px;font-size:13px;padding:0 9px}
 #wDock :is(.wLeft,.wRight){gap:5px}
 #wInfo{font-size:12px;margin-right:3px}
}
@media(max-width:680px){
 #workbench #wDock #wRate{display:none}
 #workbench #wDock #wHints{display:none}
 #wDock{height:59px}
}
@media(max-width:490px){
 #workbench #wDock #wPlay span{display:none}
 #workbench #wDock button{min-width:35px;min-height:35px}
 #workbench #wDock #wPlay{min-width:42px;padding:0}
 #wInfo{font-size:11px;margin-right:0}
}
@media(max-height:610px){
 #wDock{height:50px}
 #workbench #wDock button{min-height:32px}
 #workbench #wDock #wTools{display:flex;min-width:34px;font-size:0;gap:0;padding:0}
 #workbench #wDock #wHints{display:none}
 #workbench #wSeek{top:-3px;height:15px}
}
@media(max-height:610px) and (max-width:550px){#wDock #wInfo{display:none}}
@media(max-height:410px){#wPanel .wPanelTop{margin:0}#wPanel .wSwitches{margin:8px 0 0;padding-top:8px;gap:5px}#wHelp{margin-top:5px}}

/* A single approach light lives at the key's hinge. Its timing comes from
   output seconds, so a paused frame, repeated key or short note never queues trails. */
#wUpcoming{color:#e1caff;font-weight:600;letter-spacing:.03em;text-shadow:0 0 12px #bf78ff7a;white-space:nowrap}
#wUpcoming:before{content:'✦';margin-right:6px;color:#e7bbff}
.wRoom .pMini [data-next]:not([data-guide],.sounding){background:#c184ff;box-shadow:0 0 5px #dc94ff;z-index:3}
.wRoom .pKeys .pKey[data-next]:not([aria-pressed=true],[data-guide]){outline:2px solid #b482fa;outline-offset:-2px}
.wRoom .pKeys .ebony[data-next]:not([aria-pressed=true],[data-guide]):before{background:linear-gradient(#7737cb,#492379 46%,#28253e)}
.wRoom .pKeys .ivory[data-next]:not([aria-pressed=true],[data-guide]){background:linear-gradient(#c795ff,#f4eaff 58%,#e8d3ff)}
#wBeacon{position:absolute;top:-5px;z-index:6;transform:translateX(-50%);width:clamp(19px,var(--unit),41px);height:1px;pointer-events:none;
 --lift:calc((1 - var(--approach)) * -15px);opacity:calc(.64 + var(--approach)*.36)}
#wBeacon:before,#wBeacon:after,#wBeacon i,#wBeacon b{content:"";position:absolute;pointer-events:none;left:50%;transform:translateX(-50%)}
#wBeacon:before{top:-44px;width:165%;height:74px;background:radial-gradient(ellipse,#f4cbffcf,#b55aff9c 24%,#7247ff41 43%,transparent 70%);filter:blur(1px)}
#wBeacon:after{top:-2px;width:95%;height:4px;border-radius:50%;background:#fff5ff;box-shadow:0 0 6px 2px #fae0ff,0 0 12px 4px #c575ff,0 0 21px 6px #9b4fff80}
#wBeacon b{top:calc(-20px + var(--lift));width:15px;height:15px;background:#fff;
 clip-path:polygon(50% 0,62% 34%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 34%)}
#wBeacon i{width:3px;height:calc(43px - var(--lift));bottom:0;border-radius:50%;background:linear-gradient(transparent,#b68eff 49%,#ffe2ff);box-shadow:0 4px 10px #c4aaff}
#wBeacon i:nth-child(2),#wBeacon i:nth-child(3){height:calc(25px - var(--lift));width:2px;transform-origin:bottom;background:linear-gradient(transparent,#6fefef,#fff)}
#wBeacon i:nth-child(2){transform:translateX(-5px) rotate(calc(-28deg + var(--approach)*18deg))}
#wBeacon i:nth-child(3){transform:translateX(4px) rotate(calc(28deg - var(--approach)*18deg))}
#wBeacon i:first-child:before{position:absolute;content:"";width:3px;height:3px;border-radius:50%;top:calc(15px - var(--lift));left:-9px;background:#f4d5ff;
 box-shadow:22px -9px 1px #fff,6px -14px 0 -1px #d4b4ff,26px 4px 1px -1px #85ffff,-6px -7px 0 -1px #fff}
.wRoom:has(#wPlay:not([data-mode=ready])) .pName{visibility:hidden}
.wRoom:not(.pHidden):has(#wHints[aria-pressed=true]) .pPitch:has(#wNow):not(:has(#wHand)){display:grid;grid-template-columns:auto max-content 121px auto}
.wRoom:not(.pHidden) .pPitch:has(#wNow):after{grid-column:4}
@media(max-width:550px){
 .wRoom .pPitch:has(#wUpcoming):before,.wRoom .pPitch:has(#wUpcoming):after{display:none}
 .wRoom:not(.pHidden):has(#wHints[aria-pressed=true]) .pPitch:has(#wNow):not(:has(#wHand)){grid-template-columns:minmax(0,max-content) 110px}
}
@media(max-height:690px){#wBeacon{scale:1 .65}}
`,ft=`
#workbench .wSheet #wRhythm{flex:none;gap:6px;min-height:31px;padding:0 12px;font-size:14px;color:#145791;border:1px solid #91c3e4;background:#e2f3ff;box-shadow:none}
#workbench .wSheet #wRhythm[aria-pressed=true]{background:#145993;color:white;border-color:#145993}
#workbench .wSheet #wRhythm:hover{filter:brightness(.96)}
#workbench #wDock :is(#wReview,#wMelody)[hidden]{display:none}
#workbench #wDock.wTimed #wPlay{color:#042240;background:#89dcff}
#workbench #wDock #wReview{color:#a3ecff;border-color:#7edfff63;padding:0 8px}
#workbench #wDock #wMelody{width:100%;min-height:36px;margin-top:4px;font-size:14px}
#wDock.wTimed:has(#wReview:not([hidden])) #wInfo{display:none}
@media(max-width:1120px){
 #wDock.wTimed #wInfo{display:none}
 #workbench .wSheet #wRhythm{padding:0 9px;min-height:29px;font-size:13px}
}
@media(max-width:680px){
 #workbench .wSheet :is(#wWait,#wRhythm) svg{display:none}
 #workbench #wDock #wReview{font-size:12px;padding:0 5px}
}
@media(max-width:430px){
 #wDock.wTimed:has(#wReview:not([hidden])) #wFeedback{display:none}
 #workbench #wDock #wReview{padding:0;min-width:36px}
}
@media(max-width:550px){
 #workbench .wSheet :is(#wWait,#wRhythm){padding:0 6px;font-size:12px}
 #workbench .wMeta{gap:5px;padding-inline:6px}
}
@media(max-width:385px){
 #workbench .wMeta #wBars{font-size:0}
 #wBars:before{content:attr(data-short);font-size:11px}
 #workbench .wSheet :is(#wWait,#wRhythm){padding:0 4px}
 #wDock.wTimed #wHandle{width:42px}
}
#workbench #wReport{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(94vw,630px);max-width:96vw;
 max-height:92dvh;padding:22px 24px 16px;border-radius:22px;border:1px solid #98d9fc50;
 color:#edf9ff;background:linear-gradient(140deg,#153c5c,#091d33 76%);box-shadow:0 22px 70px #03101dbb;
 font-size:14px;font-variant-numeric:tabular-nums;line-height:1.45;text-align:left}
#wReport[open]{display:flex;flex-direction:column}
#wReport::backdrop{background:#020e20a3;backdrop-filter:blur(4px)}
#wReport .rTop,#wReport .rBottom{display:flex;justify-content:space-between;align-items:center;gap:6px}
#wReport :is(h2,p){margin:0}
#wReport h2{font-size:21px;letter-spacing:.04em}
#wReport :is(.rMeta,.rBottom,.rTitles,small){color:#b8d4e9;font-size:13px}
#wReport .rMeta{margin-top:3px}
#wReport .rStats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0 10px}
#wReport .rStats div{padding:11px 15px;border-radius:12px;background:#77cdf411;border:1px solid #b4edff26}
#wReport .rStats strong{display:block;color:#95f5eb;font-size:24px;line-height:1.3;margin-top:3px}
#wReport .rStats small{font-weight:500;font-size:15px}
#wReport .rNote{color:#d3eafc;font-size:13px;margin-bottom:10px}
#workbench #wReport button{color:#eefbff;background:#9cd9ff12;font-size:14px;padding:0 14px;min-height:39px}
#workbench #wReport button:hover{background:#72cfff26}
#workbench #wReport #wReportClose{min-width:38px;padding:0;flex:none}
#wReport .rTitles,#workbench #wRows button[data-index]{display:grid;grid-template-columns:1.1fr 1.15fr .94fr 1.39fr 16px;
 align-items:center;text-align:left;gap:5px;padding:7px 10px;width:100%;border-bottom:1px solid #bce4fa22}
#wRows{overflow-y:auto;overscroll-behavior:contain;min-height:58px;scrollbar-color:#81cdee55 transparent}
#workbench #wRows button[data-index]{background:transparent;border-radius:0;box-shadow:none;white-space:normal;line-height:1.35}
#workbench #wRows button[data-index]:is(:hover,:focus-visible){background:#97deff17}
#wRows button span{overflow-wrap:anywhere}
#wRows small{display:block;font-weight:400;font-size:12px;margin-top:2px}
#wRows .rAdjust{color:#ffc799}
#wRows svg{color:#88d9ff}
#wReport .rBottom{padding-top:14px}
#workbench #wReport #wAgain{background:#96e6ff;color:#06243c;flex:none}
@media(max-width:510px),(max-height:520px){
 #workbench #wReport{padding:12px;border-radius:16px;font-size:12px;max-height:96dvh}
 #wReport h2{font-size:17px}
 #wReport :is(.rMeta,.rBottom,.rTitles,.rNote){font-size:11px}
 #wReport .rStats{gap:6px;margin:8px 0}
 #wReport .rStats div{padding:5px 7px}
 #wReport .rStats strong{font-size:18px}
 #wReport .rStats small{font-size:12px}
 #wReport .rNote{margin-bottom:4px}
 #wReport .rTitles,#workbench #wRows button[data-index]{font-size:12px;padding:6px 0;gap:3px;grid-template-columns:1fr 1fr .85fr 1.42fr 13px}
 #wReport #wRows small{font-size:11px}
 #wReport .rBottom{padding-top:8px}
 #workbench #wReport #wAgain{font-size:12px;padding-inline:9px;min-height:34px}
}
@media(max-width:355px){
 #wReport #wRows small{font-size:10px}
 #wReport .rTitles,#workbench #wRows button[data-index]{grid-template-columns:1fr 1.1fr .93fr 1.6fr 12px}
}
@media(max-height:410px){
 #wReport .rStats div{display:flex;align-items:center;justify-content:space-around}
 #wReport .rStats strong{margin-top:0}
 #wReport .rNote{display:none}
}
`;function ht(y,x,w){const o=document.createElement("dialog");o.id="wReport",o.setAttribute("aria-labelledby","wReportTitle"),o.innerHTML=`<style>${ft}</style>
    <div class="rTop"><div><h2 id="wReportTitle">跟拍复盘</h2><div class="rMeta"></div></div>
      <button title="关闭复盘" aria-label="关闭复盘" id="wReportClose">${q("close")}</button></div>
    <div class="rStats"></div><p class="rNote"></p>
    <div class="rTitles"><span>歌词</span><span>音高</span><span>起音</span><span>按键时值</span></div>
    <div id="wRows" tabindex="0" aria-label="逐音复盘"></div>
    <div class="rBottom"><span>点任一行，从这个音重练</span><button id="wAgain">${q("start")}整段再练</button></div>`,y.append(o);const R=b=>o.querySelector(b),P=R("#wRows");o.onkeydown=o.onkeyup=b=>b.stopPropagation(),R("#wReportClose").onclick=()=>o.close(),R("#wAgain").onclick=()=>{o.close(),w()};function E(b){const{rows:M,played:h,extra:p,pitch:m,timing:c,hold:v,measured:z,round:A,rate:C}=b,f=M.length-h;R(".rMeta").textContent=`第 ${A} 轮　${Math.round(C*100)}%　共 ${M.length} 音　漏弹 ${f}　多弹 ${p}`,R(".rStats").innerHTML=[["音高与八度",m,h],["起音合拍",c,h],["时值合适",v,z]].map(([r,u,e])=>`<div><span>${r}</span><strong>${e?u:"—"}<small>${e?" / "+e:""}</small></strong></div>`).join("");const t=M.find(r=>r.miss||r.hit?.pitch||r.hit?.timing||r.hit?.hold),k=M.length?h?t?t.label+"「"+(t.lyric||x(t.midi))+"」"+(t.miss?"漏弹了":t.hit?.pitch||t.hit?.timing||"按得"+t.hit?.hold)+"，点下方这行再试。":p?"注意多弹的音，试试放慢速度。":"这一段弹得很稳。":"还没有弹到目标音，试试先用「等我弹」。":"这段只剩休止，可以从头再练。";R(".rNote").textContent=k+(f||h!==z?" 漏弹不计入三项比例，按键中断不计时值。":"");const d=(r,u,e=!1)=>`<span class="${e?"rAdjust":""}">${ke(r)}<small>${ke(u)}</small></span>`;let I=0;P.replaceChildren();function $(){const r=Math.min(I+50,M.length);for(;I<r;I++){const u=M[I],e=u.hit,D=document.createElement("button");D.dataset.index=String(I);const T=x(u.midi);D.innerHTML=d(u.lyric||T,u.label)+(e?d(e.pitch||"正确",e.pitch?x(e.midi)+" → "+T:T,!!e.pitch)+d(e.timing||"合拍",(e.offset>0?"+":"")+e.offset+" ms",!!e.timing)+d(e.length===null?"中断":e.hold||"合适",(e.length??"—")+" / "+u.length+" ms",!!e.hold):d("漏弹",T,!0)+d("—","")+d("—",u.length+" ms"))+q("right"),D.onclick=()=>{o.close(),w(u.at)},P.append(D)}if(I<M.length){const u=document.createElement("button");u.textContent="继续查看",u.onclick=()=>{u.remove(),$()},P.append(u)}}$(),o.open||o.showModal(),P.scrollTop=0}return{open:E,close(){o.open&&o.close()}}}const ut=`
.wRoom .pBar #wMethod{margin-left:auto;background:linear-gradient(115deg,#216493,#164c74);
 color:#effaff;border:1px solid #8ce9ff85;font-size:14px;min-height:38px;padding:0 13px}
#wMethod svg:last-child{width:15px}
.wRoom .pBar #wMethod.mActive{color:#082945;background:#9beadd;border-color:#a6fff3}
.wRoom .pBar #wMethod:hover{filter:brightness(1.16)}
#workbench:not(.wSing) :is(#wHear,#wListen),#workbench.wSing :is(#wWait,#wRhythm),#workbench #wKeys[hidden]{display:none}
#workbench .wSheet :is(#wHear,#wListen){flex:none;font-size:14px;min-height:31px;padding:0 14px;border:1px solid #85bfcf;background:#e2f6fa;color:#164b69}
#workbench .wSheet #wListen{color:#414786;border-color:#a7b4ec;background:#ecefff}
#workbench .wSheet :is(#wHear,#wListen):hover{filter:brightness(.94)}
#workbench.wSing #wDock #wPlay{background:#9beadd}
#workbench #wDock #wKeys{width:100%;min-height:36px;font-size:14px;margin-top:7px}
#wCheck{display:none}
#workbench.wSing #wCheck{display:flex;gap:5px;align-items:center;justify-content:space-between;font-size:13px;margin-top:11px}
#workbench #wDock #wCheck button{min-height:34px;font-size:12px;padding:0 6px;border-radius:10px}
#workbench.wSing #wDock #wInfo{color:#a9cada}
#wSingStatus{display:none;color:#a5f2e5;font-size:15px;font-weight:600;white-space:nowrap;text-shadow:0 2px 4px #001727}
.wRoom:has(.wSing) .pStage:is(:not(:has(.pKey[aria-pressed=true],#wNow,#wUpcoming)),:has(.mPrompt)) .pPitch{display:none}
.wRoom:has(.wSing) .pStage:is(:not(:has(.pKey[aria-pressed=true],#wNow,#wUpcoming)),:has(.mPrompt)) #wSingStatus{display:block}
#wSingStatus.mPrompt{color:#ffdf97}
#workbench #wPicker{position:fixed;inset:0;margin:auto;width:min(640px,94vw);max-width:96vw;box-sizing:border-box;
 max-height:94dvh;overflow:auto;overscroll-behavior:contain;padding:23px 26px 19px;border-radius:23px;
 color:#f5fbff;text-align:left;line-height:1.45;background:radial-gradient(ellipse at top right,#15516d55,transparent 60%),linear-gradient(140deg,#113552,#071e35 90%);
 border:1px solid #aedafa4f;box-shadow:0 22px 70px #03101dbb;scrollbar-color:#7fcdf477 transparent}
#wPicker::backdrop{background:#020e20a6;backdrop-filter:blur(5px)}
#wPicker .mTop,#wPicker h3{display:flex;align-items:center;gap:12px}
#wPicker h2{font-size:23px;letter-spacing:.04em;margin:0;color:#f3fbff}
#wPicker h3{color:#f1fbff;margin:18px 0 8px;font-size:16px}
#wPicker h3 span{font-size:12px;color:#a7cce1;font-weight:400}
#wPicker .mSong{color:#bcdaef;font-size:14px;overflow-wrap:anywhere}
#wPicker .mSong strong{color:#c9edff;font-weight:500}
#workbench #wPicker button{background:#aadfff12;color:#e2f3ff;line-height:1.4}
#workbench #wPicker #wDismiss{margin-left:auto;min-width:36px;min-height:36px;padding:0}
#workbench #wPicker #wEar{display:flex;width:100%;border-radius:13px;gap:10px;margin-top:12px;
 color:#b9fff3;background:linear-gradient(105deg,#145263,#1f3b60);padding:10px 14px;border:1px solid #54dbce55}
#workbench #wPicker #wEar:hover{border-color:#83eee2}
#wEar span{font-size:13px;font-weight:400;color:#e4f7fd}
#wEar svg:last-child{margin-left:auto}
@media(max-width:400px){#workbench #wPicker #wEar{padding:8px;gap:5px}#wEar span{font-size:11px}#wEar svg{width:14px}}
#wPicker .mOrigin{display:flex;gap:4px;background:#061b3080;border-radius:12px;padding:4px;margin:14px 0 2px}
#workbench #wPicker .mOrigin button{flex:1;border-radius:9px;font-size:13px;min-height:32px;background:transparent}
#workbench #wPicker .mOrigin button[aria-pressed=true]{background:#276287;color:white}
#workbench #wPicker .mOrigin button:disabled{opacity:.58;cursor:default}
#wPicker .mCards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
#wPicker .mCards.mPlay{grid-template-columns:repeat(4,minmax(0,1fr))}
#workbench #wPicker .mCards button{--tone:#80dafe;display:flex;align-items:center;justify-content:flex-start;
 gap:12px;border-radius:14px;border:1px solid #a7dfff35;min-height:79px;text-align:left;white-space:normal;
 padding:12px 13px;background:linear-gradient(118deg,#80cdff11,#80cdff08);transition:background .16s,border-color .16s}
#workbench #wPicker .mCards :is([data-method=assist],[data-method=wait]){--tone:#88efdc}
#workbench #wPicker .mCards :is([data-method=echo],[data-method=rhythm]){--tone:#cab6ff}
#workbench #wPicker .mCards :is([data-method=solo],[data-method=demo]){--tone:#ffda91}
#workbench #wPicker .mCards button svg{width:24px;height:24px;color:var(--tone);flex:none}
#workbench #wPicker .mCards button:is([aria-pressed=true],:hover,:focus-visible){
 border-color:var(--tone);background:color-mix(in srgb,var(--tone) 13%,#0e2c46)}
#wPicker strong{display:block;font-size:16px;font-weight:600}
#wPicker .mSong strong{display:inline;font-size:14px}
#wPicker small{display:block;font-size:12px;font-weight:400;color:#bcdaef;margin-top:3px}
#workbench #wPicker .mPlay button{flex-direction:column;justify-content:center;gap:6px;text-align:center;padding:11px 5px}
#wPicker .mPlay strong{font-size:14px}
#wPicker .mFoot{color:#c3dfed;font-size:13px;margin-top:17px;border-top:1px solid #a0daf72e;padding-top:13px}
#wRecent{font-size:12px;color:#94c1db;margin-top:4px}
@media(max-width:1120px){#workbench.wSing #wInfo{display:none}}
@media(max-width:720px){
 .wRoom .pBar #wMethod{padding:0 8px;font-size:13px;gap:4px;min-height:34px}
 #wMethod svg:first-child{display:none}
 #workbench .wSheet :is(#wHear,#wListen){font-size:12px;min-height:29px;padding:0 8px}
 #wSingStatus{font-size:13px}
}
@media(max-width:550px),(max-height:600px){
 #workbench #wPicker{padding:14px;border-radius:17px}
 #wPicker h2{font-size:19px}
 #wPicker h3{margin:12px 0 6px;font-size:14px}
 #wPicker .mSong,#wPicker .mSong strong{font-size:12px}
 #wPicker .mOrigin{margin-top:9px}
 #workbench #wPicker .mOrigin button{font-size:12px;padding:0 3px}
 #wPicker .mCards{gap:6px}
 #workbench #wPicker .mCards button{padding:10px;gap:7px;min-height:62px;border-radius:11px}
 #workbench #wPicker .mCards button svg{width:18px;height:18px}
 #wPicker strong,#wPicker .mPlay strong{font-size:14px}
 #wPicker small,#wPicker .mFoot,#wRecent{font-size:11px}
 #wPicker .mFoot{margin-top:11px;padding-top:9px}
}
@media(max-width:550px){
 .wRoom .pBar #wMethod{padding:0 7px;font-size:12px}
 #wPicker .mCards.mPlay{grid-template-columns:1fr 1fr}
 #workbench #wPicker .mPlay button{flex-direction:row;text-align:left;justify-content:flex-start}
 #workbench #wPicker .mCards button{padding:9px}
 .wRoom .pBar #wSelect span{display:none}
 .wRoom .pBar #wSelect svg{display:block}
}
@media(max-width:375px){
 .wRoom .pBar #wMethod{padding:0 6px;gap:1px}
 #workbench .wSheet :is(#wHear,#wListen){padding:0 4px}
 #workbench #wPicker .mCards button{padding:7px}
 #wSingStatus{font-size:11px}
}
@media(max-height:610px) and (max-width:430px){
 #workbench.wSing #wHandle{width:42px}
 #workbench.wSing #wFeedback{width:43px}
}
@media(max-height:450px) and (min-width:560px){
 #workbench #wPicker{padding:8px 15px}
 #wPicker h3{margin:6px 0 4px;font-size:13px}
 #wPicker .mSong{position:absolute;top:17px;left:120px;right:56px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 #wPicker .mOrigin{padding:2px;margin:3px 0}
 #wPicker .mCards{grid-template-columns:repeat(4,minmax(0,1fr))}
 #workbench #wPicker .mCards button{padding:6px;text-align:left;flex-direction:row;min-height:56px;gap:6px}
 #workbench #wPicker .mCards button svg{width:14px;height:14px}
 #wPicker .mFoot{margin-top:9px;padding-top:7px}
}
`,qe="workbench.05.recent",xt={follow:["voices","跟着钢琴旋律、拍点和琴键唱"],echo:["loop","先听一句，再用同样的时间模唱"],assist:["sound","给起音和节拍，随时单听一个音"],solo:["book","只给起音和预备拍，自己读谱唱"],free:["piano","自由试音，不走谱"],demo:["note","听旋律，看琴键"],wait:["pause","弹对了再前进"],rhythm:["metro","错音不停，练后复盘"]};function fe(y){const[x,w]=xt[y];return`<button data-method="${y}">${q(x)}<span><strong>${Pe[y]}</strong><small>${w}</small></span></button>`}function bt(y,x,w,o,R){const P=document.createElement("dialog");P.id="wPicker",P.setAttribute("aria-labelledby","wPickerTitle"),P.innerHTML=`<style>${ut}</style>
    <div class="mTop"><h2 id="wPickerTitle">练习方式</h2>
      <button id="wDismiss" aria-label="关闭练习方式">${q("close")}</button></div>
    <div class="mSong"></div>
    <div class="mOrigin" role="group" aria-label="开始位置">
      <button id="wHere">从当前位置</button><button id="wBeginning">从选段开头</button>
    </div>
    <h3>视唱 <span>不用开麦</span></h3>
    <div class="mCards">${fe("follow")}${fe("echo")}${fe("assist")}${fe("solo")}</div>
    <h3>钢琴 <span>屏幕琴键或电脑键盘</span></h3>
    <div class="mCards mPlay">${fe("free")}${fe("demo")}${fe("wait")}${fe("rhythm")}</div>
    <button id="wGuard">${q("voices")}<strong>守住自己的声部</strong><span>四轮合唱 · 双声部听辨</span>${q("right")}</button>
    <button id="wEar">${q("sound")}<strong>练耳</strong><span>听音找键 · 音程 · 和弦 · 旋律 · 节奏</span>${q("right")}</button>
    <div class="mFoot">点选即开始，可在「播放设置」调整速度、示范和提示。<div id="wRecent"></div></div>`,y.append(P);const E=document.createElement("div");E.id="wSingStatus",a(".pSky").append(E);const b=a("#wMethod"),M=a("#wHere"),h=a("#wBeginning"),p=b.querySelector("span");let m="",c=!1,v=!1,z="",A;const C=De(qe);let f=Array.isArray(C)?C.filter(r=>r&&typeof r.key=="string").slice(0,150):[];function t(r){c=r,M.setAttribute("aria-pressed",String(!r)),h.setAttribute("aria-pressed",String(r))}M.onclick=()=>t(!1),h.onclick=()=>t(!0),P.onkeydown=P.onkeyup=r=>r.stopPropagation(),a("#wDismiss").onclick=()=>P.close(),a("#wEar").onclick=()=>{P.close(),o()},a("#wGuard").onclick=()=>{P.close(),R()};for(const r of P.querySelectorAll("[data-method]"))r.onclick=()=>{P.close(),w(r.dataset.method,c)};function k(r){m=Je(r),z="",A=void 0;const{bars:u,code:e}=r.model.describe(r.choice);a(".mSong").innerHTML=`<strong>${ke(r.song.name)}</strong> · ${ke(e)} · ${ke(u)}`}function d(r){const{second:u}=r.view(),e=u>=r.plan.b?0:(u-r.plan.a)/r.options.rate;M.textContent="当前位置 · "+e.toFixed(1)+" 秒",M.toggleAttribute("disabled",e===0),t(e===0);for(const T of P.querySelectorAll("[data-method]"))T.setAttribute("aria-pressed",String(!r.guard&&T.dataset.method===r.method));a("#wGuard").setAttribute("aria-pressed",String(!!r.guard));const D=f.find(T=>T.key===m);a("#wRecent").textContent=D?"本段最近练习 · "+Pe[D.method]+" · "+Math.round(D.rate*100)+"%"+(D.assisted?" · 有辅助":"")+" · 提示 "+D.hints+" 次":"本机还没有这段的练习记录",P.showModal()}function I(r){const u=r.singing,e=Pe[r.method];b.classList.toggle("mActive",!!u),p.textContent=u||r.method==="free"?e:"练习方式",b.title="切换练习方式 · "+e,y.classList.toggle("wSing",!!u),u!==A&&(A=u,v=f.some(D=>D.key===m)),a("#wListen").textContent=u?.kind==="echo"?"重听":"听示范",a("#wSettingsTitle").textContent=u?(u.custom?"自定义 · ":"")+e:"播放设置",u||(E.textContent="")}function $(r,u){const{singing:e,frame:D,waiting:T,step:n}=u;if(e){const j=[e.attempt>1||v?"复唱":"初练",e.custom?"自定义":"",e.assisted?"有辅助":"","提示 "+e.hints+" 次"].filter(Boolean),O=(e.referenceMidi?"起始音 "+x(e.referenceMidi):e.sounding?"正在提示":e.correction?"弹对继续":e.count?"预备 "+e.count:e.phase==="example"?"听示范":e.phase==="done"?"本轮完成":e.phase==="listen"?"先听示范":e.phase==="answer"?"轮到你唱":Pe[e.kind])+"　"+(r.guard?"第 "+r.guard.round+" 轮":j.join(" · "));(!r.guard||e.correction||e.count)&&E.textContent!==O&&(E.textContent=O),a("#wHear").toggleAttribute("disabled",e.opening),E.classList.toggle("mPrompt",!!(e.correction||e.count))}if(!r.guard&&(e&&(e.started||e.hints>0||e.phase==="done")||!e&&(r.playing&&!T&&D?.cue||n&&(n.number>1||n.status==="done")))){const j={key:m,method:r.method,hints:e?.hints??0,assisted:e?.assisted??!1,rate:r.options.rate},W=JSON.stringify(j);if(z===W)return;z=W,f=[j,...f.filter(O=>O.key!==m)].slice(0,150),Ne(qe,f)}}return{show:k,open:d,sync:I,paint:$,close(){P.open&&P.close()},dispose(){E.remove()}}}const mt=`
#workbench #wPicker #wGuard{display:flex;width:100%;margin-top:12px;gap:10px;padding:11px 14px;
 color:#dfeaff;background:linear-gradient(112deg,#365588,#243f6a);border-radius:13px;border:1px solid #aecaff65}
#wGuard span{font-size:13px;color:#d8e8ff;font-weight:400}
#wGuard svg:last-child{margin-left:auto}
#workbench #wPicker #wGuard:hover,#workbench #wPicker #wGuard[aria-pressed=true]{border-color:#8cf5ea}
#workbench #gPanel{position:fixed;inset:0;box-sizing:border-box;width:min(590px,94vw);max-width:96vw;
 max-height:94dvh;overflow:auto;overscroll-behavior:contain;margin:auto;padding:22px 25px;border-radius:24px;
 color:#f5f9ff;background:radial-gradient(ellipse at 94% 0,#22678050,transparent 45%),linear-gradient(145deg,#113955,#0b203a 80%);
 box-shadow:0 18px 68px #031021c4;border:1px solid #a1cdef50;scrollbar-color:#85e0ef77 transparent;line-height:1.45;text-align:left}
#gPanel::backdrop{background:#020f22ac;backdrop-filter:blur(6px)}
#workbench #gPanel [hidden],#workbench #gStrip[hidden]{display:none!important}
#gPanel .gTop,#gPanel .gSong,#gPanel .gSection,#gPanel .gFoot,#gPanel .gToggle{
 display:flex;align-items:center;gap:10px}
#gPanel h2{font-size:22px;letter-spacing:.05em;line-height:1.25;margin:0}
#workbench #gPanel button{font-size:14px;color:#e4f6ff;min-height:38px;border:1px solid #88caf740;
 background:#4586b324;border-radius:12px;line-height:1.35;padding:0 12px}
#workbench #gPanel button:not(:disabled):hover{border-color:#9df3df}
#workbench #gPanel button:disabled{opacity:.46;cursor:default}
#workbench #gPanel #gClose{margin-left:auto;width:34px;padding:0;border-radius:50%;min-height:34px}
#gPanel .gSong{padding:14px 0 16px;border-bottom:1px solid #9dd6ff38;font-size:15px}
#gPanel .gSong>div{flex:1;min-width:0;overflow-wrap:anywhere}
#gPanel #gBars{font-size:13px;color:#afd5e8;margin-top:2px}
#gCode{color:#a3f3e1;padding:8px 10px;font-size:18px;min-width:28px;text-align:center;background:#31cfbf1a;border-radius:12px}
#workbench #gPanel #gExample{display:flex;flex-direction:column;gap:2px;flex:none;font-size:13px;
 color:#c5eaff;background:#13507669;padding:6px 11px}
#gExample span{font-size:12px;font-weight:400}
#gPanel .gSection{font-size:16px;font-weight:650;margin:14px 0 10px}
#workbench #gPanel label{min-height:30px;margin-bottom:0}
#gPanel .gSection :is(span,label){margin-left:auto;font-size:13px;color:#b7dbee;font-weight:400}
#gRounds{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
#workbench #gRounds button{display:flex;flex-direction:column;align-items:flex-start;padding:10px 12px;gap:3px}
#gRounds small{font-size:12px;font-weight:450;color:#b7d6e9}
#gRounds strong{font-size:16px}
#workbench #gRounds button[aria-pressed=true]{color:#b5ffef;border-color:#6ae2d2;
 background:linear-gradient(140deg,#196466,#17516b);box-shadow:0 0 14px #1eefe014}
#gRounds button[aria-pressed=true] small{color:#b2eee8}
#gRounds .gBars{display:grid;width:100%;gap:4px;margin-top:6px}
#gRounds i{height:4px;background:#9ac3de24;border-radius:5px}
#gRounds i:before{content:"";display:block;width:var(--bar);height:100%;border-radius:inherit;background:#79f1d6}
#gRounds i+i:before{background:#96b7ff}
#gTip{padding:11px 0 12px;color:#d5e9fa;font-size:14px;border-bottom:1px solid #9dd6ff38}
#gPartner{min-height:32px;padding:0 9px;border-radius:10px;border:1px solid #a3ceef50;font:inherit;font-size:14px;
 max-width:44%;color:#e9fbff;background:#153c5d;color-scheme:dark}
#gPanel .gMix{display:grid;gap:10px}
#gPanel .gBottom{display:flex;align-items:center;justify-content:space-between}
#workbench #gPanel #gReset{padding:0 6px;border:0;min-height:26px;font-size:12px;color:#c4e5fc}
#workbench #gPanel .gMix label{min-height:34px}
#gPanel .gMix label:not(.gToggle){display:grid;align-items:center;grid-template-columns:minmax(80px,23%) 1fr 50px;
 gap:10px;font-size:14px;color:#a1f2de}
#gPanel .gMix label:nth-child(2){color:#b4caff}
#gPanel .gMix output{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
#gPanel .gMix b{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
#gPanel .gMix input{accent-color:currentColor;color:inherit;width:100%;min-width:0;margin:0;min-height:23px}
#gPanel .gMix #gPiano{width:17px;accent-color:#84e7d0}
#gPanel .gToggle{font-size:14px;gap:7px;width:fit-content}
#gPanel .gToggle:has(input:disabled){opacity:.55}
#gNote{font-size:13px;color:#b0d4e8;margin-top:10px}
#gPanel .gFoot{justify-content:flex-end;padding-top:15px}
#workbench #gPanel #gStart{background:#91f1db;color:#0b3740;font-weight:700;min-width:133px}
#workbench #gPanel #gExit{margin-right:auto;border:0;padding:0 3px;color:#bddef8;background:none}
#workbench.wGuard :is(#wHear,#wListen,#wSet-piano,#wSet-choir,#wMelody,#wGoal){display:none!important}
#workbench.wGuard .wMeta{gap:10px}
#gStrip,#gSteps{display:flex;gap:6px;align-items:center}
#gSteps{border-radius:10px;padding:2px;gap:2px;background:#315a7914}
#workbench.wGuard #gStrip button{font-size:13px;gap:5px;min-height:29px;border-radius:9px;min-width:28px;line-height:1.2}
#workbench.wGuard #gSteps button[aria-pressed=true]{color:white;background:#166e77}
#workbench.wGuard #gStrip :is(#gAdjust,#gDuet){color:#194e73;background:#e0effa;border:1px solid #afcadf}
#gStrip svg{width:15px;height:15px}
#workbench.wGuard .wZoom{margin-left:auto}
#workbench.wGuard.wWide .wZoom{margin-left:auto}
@media(max-width:1130px){
 #gSteps span{display:none}
}
@media(max-width:890px){
 #workbench.wGuard #wBars{display:none}
 #workbench.wGuard.wWide .wNav{position:static;order:2;margin-left:auto;padding:0 8px}
 #workbench.wGuard .wMeta{gap:5px}
}
@media(max-width:560px){
 #workbench #gPanel{padding:14px 15px;border-radius:16px}
 #gPanel h2{font-size:19px}
 #gPanel .gSong{font-size:13px;padding:10px 0;gap:7px}
 #gPanel #gBars,#gNote,#gPanel .gSection :is(span,label){font-size:12px}
 #gPanel #gCode{padding:6px;font-size:15px}
 #workbench #gPanel #gExample{padding:5px;font-size:12px}
 #gRounds{gap:5px}
 #workbench #gRounds button{padding:8px 6px}
 #gPanel #gRounds strong{font-size:14px}
 #gTip{font-size:13px}
 #gPanel .gSection{margin:10px 0;font-size:15px}
 #gPanel .gFoot{gap:5px;justify-content:space-between;flex-wrap:wrap}
 #workbench #gPanel .gFoot button{font-size:13px;padding:0 7px;min-width:0}
 #gStrip{gap:3px}
 #gStrip svg{display:none}
 #workbench.wGuard #gStrip button{padding:0 4px;min-width:24px;min-height:28px;font-size:12px}
 #workbench.wGuard .wMeta{padding:3px 5px}
 #workbench.wGuard #wPart{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:50px}
 #workbench.wGuard .wZoom button{min-width:23px;padding:0 3px}
 #workbench #wPicker #wGuard{padding:8px;gap:6px}
 #workbench #wPicker #wGuard span{font-size:11px}
}
@media(max-width:365px){
 #workbench #wPicker #wGuard span,#workbench.wGuard #gDuet{display:none}
 #workbench #gPanel .gFoot #gExit{flex-basis:100%;min-height:26px;order:3}
}
@media(max-height:680px){
 #workbench #gPanel{padding:10px 14px}
 #gPanel .gSong{padding:6px 0}
 #gPanel .gSection{margin:7px 0}
 #workbench #gRounds button{padding:6px 8px;gap:0}
 #gPanel .gMix{gap:3px}
 #workbench #gPanel .gMix label{min-height:27px}
 #gTip,#gNote{font-size:12px;padding:6px 0;margin:0}
 #gPanel .gFoot{padding-top:5px}
}
@media(max-height:480px) and (min-width:560px){
 #workbench #gPanel[open]{display:grid;grid-template-columns:1fr 1fr;column-gap:15px;width:min(850px,96vw)}
 #gPanel .gTop,#gPanel .gFoot{grid-column:1/-1}
 #gPanel .gSong{grid-column:1;grid-row:2}
 #gPanel .gSection:nth-of-type(3){display:none}
 #gPanel .gSection{grid-column:2;grid-row:2}
 #gPanel #gRounds{grid-column:1;grid-row:3;align-self:center;gap:4px}
 #gPanel #gTip{grid-column:1;grid-row:4}
 #gPanel .gMix{grid-column:2;grid-row:3}
 #gPanel #gNote{grid-column:2;grid-row:4}
 #workbench #gRounds button{padding:6px 4px}
 #gPanel #gRounds strong,#gPanel .gSong,#gPanel .gSection{font-size:13px}
 #gPanel .gMix label:not(.gToggle){grid-template-columns:68px 1fr 38px}
}
`,$e=["独练","弱引导","去引导","合唱"],Xe=["一","二","三","四"],Ve=[["100%","0%"],["28%","80%"],["0%","80%"],["0%","100%"]],kt=$e.map((y,x)=>`<button data-round="${x+1}" title="第${Xe[x]}轮 · ${y}">
    <b>${x+1}</b><span>${y}</span></button>`).join("");function vt(y,x){const w=document.createElement("dialog");w.id="gPanel",w.setAttribute("aria-labelledby","gTitle"),w.innerHTML=`<style>${mt}</style>
    <div class="gTop"><h2 id="gTitle">守住自己的声部</h2>
      <button id="gClose" aria-label="关闭专项设置">${q("close")}</button></div>
    <div class="gSong"><b id="gCode"></b><div><strong id="gSong"></strong><div id="gBars"></div></div>
      <button id="gExample">试练 Bruin · S2<span>第 17–20 小节</span></button></div>
    <div class="gSection">四轮练习<span>可随时回到任一轮</span></div>
    <div id="gRounds" role="group" aria-label="练习轮次">${$e.map((l,L)=>`<button data-round="${L+1}">
      <small>第${Xe[L]}轮</small><strong>${l}</strong><div class="gBars" aria-hidden="true">
      <i style="--bar:${Ve[L][0]}"></i><i style="--bar:${Ve[L][1]}"></i></div></button>`).join("")}</div>
    <div id="gTip"></div>
    <div class="gSection">声部平衡<label for="gPartner">对照声部</label><select id="gPartner"></select></div>
    <div class="gMix">
      <label for="gGuide"><b id="gOwn"></b><input type="range" min="0" max="100" id="gGuide"><output id="gGuideValue" for="gGuide"></output></label>
      <label for="gOthers"><b id="gOther"></b><input type="range" min="0" max="100" id="gOthers"><output id="gOthersValue" for="gOthers"></output></label>
      <div class="gBottom"><label class="gToggle"><input type="checkbox" id="gPiano"><span>原谱钢琴伴奏</span></label>
        <button id="gReset" hidden>恢复本轮默认</button></div>
    </div>
    <div id="gNote" role="status"></div>
    <div class="gFoot"><button id="gExit">结束专项</button>
      <button id="gPair">双声部听辨</button><button id="gStart">${q("play")}<span>开始本轮</span></button></div>`,y.append(w);const o=document.createElement("div");o.id="gStrip",o.hidden=!0,o.innerHTML=`<div id="gSteps" role="group" aria-label="切换轮次">${kt}</div>
    <button id="gAdjust" aria-label="轮次与调音">${q("mixer")}调音</button>
    <button id="gDuet" aria-label="双声部听辨">听辨</button>`,a("#wGoal").before(o);const R=a("#gPartner"),P=a("#gStart"),E=a("#gGuide"),b=a("#gOthers"),M=a("#gPiano"),h=a("#gExample"),p=a("#gNote"),m=a("#gPair");let c,v,z="",A=!1,C=!1,f=[],t=me(1,""),k;const d=new Map,I=()=>f.find(l=>l.id===t.partner),$=()=>I()?.code??"其他声部";function r(l,L,Z){v=l,c=L,A=Z,f=[],d.clear();const g=l.model.describe(l.choice);z=g.code,C=l.song.id==="bruin"&&z==="S2"&&g.start.barIndex===16&&g.end.barIndex===19&&!g.precise,a("#gSong").textContent=l.song.name,a("#gCode").textContent=z,a("#gBars").textContent=g.bars+(g.precise?" · 精细区间":"")+" · 只评 "+z,h.hidden=C}function u(){const l=c.guard;if(y.classList.toggle("wGuard",!!l),o.hidden=!l,!l){d.clear();return}t={...l},f.length||(f=We(v)),d.set(l.round,{guide:l.guide,others:l.others,piano:l.piano});for(const L of o.querySelectorAll("[data-round]"))L.setAttribute("aria-pressed",String(Number(L.dataset.round)===l.round)),L.disabled=!f.length&&L.dataset.round!=="1";a("#gDuet").disabled=!f.length,a("#wMethod span").textContent="合唱专项",a("#wMethod").title="守住自己的声部 · 第 "+l.round+" 轮",a("#wSettingsTitle").textContent="合唱专项 · 第 "+l.round+" 轮",a("#wHelp").textContent="点击谱面上方的「调音」切换轮次或调节声部。录唱只评 "+z+"。"}function e(){const l=c.guard;if(!l)return;const L=c.singing,Z=l.round===1?"":l.round===4?" · 合唱 "+l.others+"%":" · "+$()+" "+l.others+"%",g=a("#wSingStatus"),B=(L.phase==="done"?"本轮完成":$e[l.round-1])+"　"+z+" "+l.guide+"%"+Z+(l.piano?" · 伴奏":"");!g.classList.contains("mPrompt")&&g.textContent!==B&&(g.textContent=B)}function D(){const{round:l}=t,L=l===1,Z=me(l,t.partner);a("#gReset").hidden=t.guide===Z.guide&&t.others===Z.others&&!t.piano;for(const s of w.querySelectorAll("[data-round]"))s.setAttribute("aria-pressed",String(Number(s.dataset.round)===l)),s.disabled=!f.length&&s.dataset.round!=="1";R.value=t.partner,R.disabled=!f.length,a("#gOwn").textContent=z+" 引导",a("#gOther").textContent=l===4?"其他声部":$(),b.disabled=L||!f.length,E.value=String(t.guide),b.value=String(t.others),a("#gGuideValue").textContent=E.value+"%",a("#gOthersValue").textContent=L?"关闭":b.value+"%",M.disabled=!c.plan.hasPiano,M.checked=t.piano,M.nextElementSibling.textContent=M.disabled?"本曲无钢琴伴奏":"原谱钢琴伴奏";const g=["先听清 "+z+" 的起音和换气，跟着钢琴唱稳自己的旋律。","加入 "+$()+"。听见另一条旋律时，继续跟住较轻的钢琴引导。","只留 "+$()+"，看谱唱出 "+z+"。需要时可以拉回一点引导。","听其余声部一起进入，保持自己的节奏。可加原谱钢琴伴奏。"],B=["第 17 小节「界」与第 18 小节「赠」都是 A♭4，换字时重新起音。","第 18 小节，S1 跳到 E♭5，S2 在 A♭4 上唱「赠予我」。","第 19 小节末，S1 还在延音，S2 已经接唱「赠我」。","第 20 小节，S1 唱 Ah，S2 继续唱「弯弯」。"];a("#gTip").textContent=(C&&(L||l===4||$()==="S1")?B:g)[l-1],p.textContent=f.length?"两拍预备后开始。需要音准复盘时，戴耳机再点「麦克风」。":"这个选段只有本声部发声。可先独练，或换一个有分唱的选段。",m.disabled=!f.length,a("#gStart span").textContent=c.playing?"从头再唱":"开始本轮",a("#gExit").hidden=!c.guard&&!A,a("#gExit").textContent=A?"返回原选段":"结束专项"}function T(){if(w.open)return;f.length||(f=We(v)),R.replaceChildren(...f.map(L=>new Option(L.code,L.id)));const l=f.find(L=>L.code[0]===z[0])??f[0];c.guard||d.clear(),t=c.guard?{...c.guard}:me(1,l?.id??""),D(),w.showModal()}function n(){k?.abort(),k=void 0,h.disabled=!1,w.open&&w.close()}function j(){const{guide:l,others:L,piano:Z}=t;d.set(t.round,{guide:l,others:L,piano:Z}),D(),c.guard&&(c.blendGuard(t,x.level()),x.update())}function W(l,L){t={...me(l,t.partner),...d.get(l)},(c.guard||L)&&(c.protect(t,x.level(),L),x.update()),w.open&&D()}function O(){const l=I();l&&(n(),c.guard||(c.protect(t,x.level(),!1),x.update()),x.pair(l))}function le(l){const L=l.target.closest("[data-round]");L&&!L.disabled&&W(Number(L.dataset.round),w.open?c.playing:!0)}return a("#gSteps").onclick=a("#gRounds").onclick=le,R.onchange=()=>{t.partner=R.value,j()},E.oninput=()=>{t.guide=E.valueAsNumber,j()},b.oninput=()=>{t.others=b.valueAsNumber,j()},M.onchange=()=>{t.piano=M.checked,j()},a("#gReset").onclick=()=>{t=me(t.round,t.partner),j()},a("#gAdjust").onclick=T,a("#gClose").onclick=n,a("#gDuet").onclick=m.onclick=O,a("#gExit").onclick=()=>{n(),c.exitGuard(),A?x.restore():x.update()},P.onclick=()=>{if(!x.level()){p.textContent="请先调高钢琴音量。";return}n(),c.protect(t,x.level(),!0),x.update()},h.onclick=async()=>{if(h.disabled)return;k=new AbortController;const{signal:l}=k;h.disabled=!0,p.textContent="正在读取 Bruin 版 S2…";try{await x.example(l)}catch(L){l.aborted||(p.textContent=L instanceof Error?L.message:"示例加载失败，请重试。")}finally{l.aborted||(h.disabled=!1)}},w.onkeydown=l=>l.stopPropagation(),w.oncancel=l=>{l.preventDefault(),n()},{show:r,open:T,close:n,sync:u,paint:e}}const yt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="M10 4Q11 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4ZM19 1V9M15 5H23"/></svg>',Rt=[.5,.75,1,1.25,1.5],Te={loop:[q("loop"),"选段循环"],click:[q("metro"),"节拍器"],hint:[yt,"下一音预亮"],piano:[q("piano"),"原谱钢琴"],choir:[q("voices"),"其他声部"]};function Se(y,x="",w=""){const[o,R]=Te[y];return`<button id="${x||"wSet-"+y}" data-switch="${y}" title="${R}" aria-label="${R}">${o}<span>${w||R}</span></button>`}function St(y,x,w,o,R,P,E,b){const M=a("#wDock"),h=a("#workbench"),p=a("#pLevel");M.insertAdjacentHTML("afterbegin",`<style>${gt}</style>
    <input id="wSeek" type="range" min="0" step="any" value="0" aria-label="选段播放位置">
    <div class="wLeft">
      <button id="wPlay"></button>
      <button id="wStop" title="停止示范并回到开头" aria-label="停止示范并回到开头"><i></i></button>
      ${Se("loop","wLoop","循环")}
      <button id="wRate" popovertarget="wPanel" title="调节速度"></button>
      ${Se("click","wClick")}
    </div>
    <div class="wRight">
      <span id="wFeedback" role="status"></span>
      <span id="wInfo"></span>
      <button id="wReview" hidden title="查看上轮复盘">复盘</button>
      ${Se("hint","wHints","下一音")}
      <button id="wConfig" popovertarget="wPanel" title="播放设置" aria-label="播放设置">${q("mixer")}<span>播放设置</span></button>
    </div>
    <div id="wPanel" popover="auto" role="group" aria-label="播放设置">
      <div class="wPanelTop"><strong id="wSettingsTitle">播放设置</strong><button popovertarget="wPanel" popovertargetaction="hide" aria-label="关闭播放设置">${q("close")}</button></div>
      <label for="wSpeed">播放速度 <output id="wPercent" for="wSpeed"></output></label>
      <input id="wSpeed" type="range" min="50" max="150" step="1">
      <div id="wRates">${Rt.map(S=>`<button data-rate-value="${S}">${S*100}%</button>`).join("")}</div>
      <div class="wSwitches">${Object.keys(Te).map(S=>Se(S)).join("")}</div>
      <button id="wMelody" hidden>${q("note")}示范旋律</button>
      <button id="wKeys" hidden>${q("piano")}当前琴键提示</button>
      <div id="wCheck" role="group" aria-label="琴键检测"><span>手弹检测</span>
        <button data-check="off">关</button><button data-check="pass">错音不停</button><button data-check="retry">弹对继续</button>
      </div>
      <p id="wHelp"></p>
    </div>
    <div id="wMessage" role="status" hidden></div>`),a(".wRight").append(a("#wTools"));const m=a("#wPlay"),c=a("#wStop"),v=a("#wSeek"),z=a("#wSpeed"),A=a("#wInfo"),C=a("#wRate"),f=a("#wPanel"),t=a("#wMessage"),k=a("#wGoal"),d=a("#wLoop"),I=a("#wWait"),$=a("#wFeedback"),r=a("#wRhythm"),u=a("#wReview"),e=a("#wMelody"),D="workbench.04.next";let T=De(D)!==!1,n,j=0,W=!1,O=!1,le;const l=()=>p.valueAsNumber/100,L=a("#wMic");let Z,g=new AbortController,B,s,H=0;function F(S=!0){if(H++,!s)return;const K=s;if(s=void 0,K.dispose(),S&&B){const{notes:J,start:ae}=B.model.describe(B.choice);w.lesson(J.map(oe=>oe.midi),B.piece.score.bars[ae.barIndex].key),V(),i(),a("#wMethod").focus()}}o.addEventListener("abort",()=>F(!1),{once:!0});async function U(S){if(!n||!B)return;const K=++H;try{L.disabled&&(g.abort(),g=new AbortController,L.disabled=!1),Z?.stop(),n.pause(),t.hidden=!0,w.stop(),w.guide(),cancelAnimationFrame(j);const{workbenchEar:J}=await tt(async()=>{const{workbenchEar:ae}=await import("./workbenchEar-DWge5ByO.js");return{workbenchEar:ae}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]),import.meta.url);if(K!==H||o.aborted)return;n.pause(),w.stop(),w.guide(),s=J(h,w,()=>F(),{...B,choice:{...B.choice,rate:n.options.rate}},P,S)}catch(J){K===H&&!o.aborted&&ie("练耳加载失败，请重试。"+String(J))}}o.addEventListener("abort",()=>g.abort(),{once:!0}),L.onclick=async()=>{if(!n||!B)return;H++,t.hidden=!0;const{signal:S}=g;try{Z||(L.disabled=!0,Z=await R({lesson:B,session:n,area:h,signal:S,sheet:x,keyboard:w,paint:i,refresh(){V(),i()}})),S.aborted||Z.open()}catch(K){S.aborted||ie("麦克风面板加载失败，请重试。"+String(K))}finally{S.aborted||(L.disabled=!1)}};let _=!1;const Q=vt(h,{level:l,example:E,restore:b,pair:U,update(){t.hidden=!0,x.refocus(),V(),i()}}),X=bt(h,w.noteName,(S,K)=>{n&&(t.hidden=!0,n.select(S,l(),K),x.refocus(),V(),i())},U,Q.open);o.addEventListener("abort",X.dispose,{once:!0}),a("#wMethod").onclick=()=>{n&&(Z?.leaveDrill(),F(),n.pause(),w.stop(),i(),X.open(n))};const Y=a("#wKeys");Y.onclick=()=>{n?.toggleGuide("keys"),V(),i()};for(const S of h.querySelectorAll("#wCheck button"))S.onclick=()=>{const K=S.dataset.check;(K==="pass"||K==="retry"||K==="off")&&n?.checkKeys(K),V(),i()};for(const S of["#wHear","#wListen"])a(S).onclick=()=>{t.hidden=!0,n?.help(S==="#wListen",l()),S==="#wListen"&&x.refocus(),V(),i()};const we=ht(h,w.noteName,S=>{n?.rhythm&&(n.seek(S??n.plan.a),n.play(l()),x.refocus(),i())});function ie(S){t.textContent=S,t.hidden=!1}function V(){if(!n)return;const{options:S,plan:K}=n,J=a(".pRoom").classList.contains("pHidden"),ae=n.waitingForKeys,oe=n.singing;X.sync(n);for(const de of h.querySelectorAll("#wCheck button"))de.setAttribute("aria-pressed",String(de.dataset.check===oe?.check));Y.hidden=!oe,Y.disabled=J,_=n.listening,Y.setAttribute("aria-pressed",String(!!(_?oe?.listenKeys:oe?.keys)&&!J)),r.setAttribute("aria-pressed",String(n.rhythm)),r.title=n.rhythm?"退出跟拍弹，保留当前位置":"跟拍弹 · 两拍预备后连续演奏",M.classList.toggle("wTimed",n.rhythm),e.hidden=!n.rhythm&&!oe,e.setAttribute("aria-pressed",String(n.melody)),I.setAttribute("aria-pressed",String(ae)),I.title=ae?"退出等我弹，保留当前位置":"等我弹 · 弹对当前音才继续",M.classList.toggle("wManual",ae),c.title=ae||n.rhythm||oe?"停止练习并回到开头":"停止示范并回到开头",c.setAttribute("aria-label",c.title),z.disabled=ae,a("#wRate").disabled=ae;for(const de of f.querySelectorAll("[data-rate-value]"))de.disabled=ae;const ue=Math.round(100*S.rate)+"%";C.textContent=S.rate+"×",C.setAttribute("aria-label","播放速度 "+ue),z.value=String(Math.round(100*S.rate)),a("#wPercent").textContent=ue;for(const de of f.querySelectorAll("[data-rate-value]"))de.setAttribute("aria-pressed",String(Number(de.dataset.rateValue)===S.rate));for(const de of M.querySelectorAll("[data-switch]")){const pe=de.dataset.switch,ce=ae&&(pe==="click"||pe==="choir"||pe==="piano");de.disabled=ce||pe==="piano"&&!K.hasPiano||pe==="loop"&&!K.canLoop||pe==="hint"&&J;const re=_?oe?.listenNext:oe?.next??T;de.setAttribute("aria-pressed",String(pe==="hint"?!!re&&!J:S[pe]&&!ce)),de.title=ce?"退出等我弹后恢复":de.disabled?pe==="hint"?"专业模式已隐藏预亮":pe==="loop"?"选段太短，无法循环":"本曲没有钢琴伴奏":Te[pe][1]}a("#wHelp").textContent=J?"专业模式已隐藏音高提示。":"紫光预告下一音，金色是示范，蓝色是手弹。",oe?a("#wHelp").textContent={follow:"与旋律一起唱。试着逐步关闭示范、当前琴键和下一音。",echo:"先听示范，预备两拍后轮到你唱。琴键提示按轮次单独设置，变速会重新示范。",assist:"听起始音和两拍预备后演唱。遇到难处可点「听本音」。",solo:"起始音和两拍预备后自行视唱。开启伴奏、节拍或提示会标为有辅助。"}[oe.kind]+(oe.check==="off"?"":" 只检查按下的琴键，不检查人声。")+(J?" 专业模式已隐藏琴键提示。":""):ae?a("#wHelp").textContent="弹对当前音才前进，连续同音需松开重弹。退出等我弹后恢复原速、节拍和伴奏设置。":n.rhythm?a("#wHelp").textContent="两拍预备后跟着节拍弹，错音不停。变速或重新定位会从当前位置重新计分。":K.hasPiano||(a("#wHelp").textContent+=" 本曲没有钢琴伴奏。"),a("#wConfig").classList.toggle("wMixOn",!ae&&(S.piano||S.choir||S.click)),Q.sync()}function i(){if(cancelAnimationFrame(j),!n||s)return;n.tick(),_!==n.listening&&V();const S=n.view(),{mode:K,frame:J,preview:ae,second:oe,waiting:ue,round:de,location:pe,step:ce,beat:re,singing:ee}=S;X.paint(n,S),Q.paint();const{a:xe,b:ve}=n.plan,{rate:Ce}=n.options,ge=n.playing,be=ce?.status==="waiting",ye=ce?be?"暂停练习":ce.status==="done"?"再来一遍":"继续练习":re?re.finished?"再练一遍":ge?"暂停跟拍":"继续跟拍":ee?ee.phase==="done"?"再唱一遍":ge?"暂停练习":"继续练习":ge?"暂停示范":K==="paused"&&oe<ve&&n.method!=="free"?"继续示范":"播放示范",Ee=ce?.status??(re?.finished||ee?.phase==="done"?"finished":K);(m.title!==ye||m.dataset.mode!==Ee)&&(m.dataset.mode=Ee,m.innerHTML=q(ge||be?"pause":"play")+"<span>"+ye+"</span>",m.setAttribute("aria-label",ye),m.title=ye,m.setAttribute("aria-pressed",String(ge||be)),c.disabled=K==="ready");const Ye=K!=="ready",Re=n.options.loop&&Ye?String(de):"";d.dataset.pass!==Re&&(d.dataset.pass=Re);const Ge=pe&&(Re?"第 "+Re+" 轮 · ":"")+pe;k.dataset.now!==Ge&&(k.dataset.now=Ge);const Ze=je((oe-xe)/Ce),Ue=je((ve-xe)/Ce),Le=ce?ce.number+" / "+ce.total:Ze+" / "+Ue,He=ee?.phase==="listen"||ee?.phase==="example",Ie=ee?.feedback&&oe<ee.until?ee.feedback:"",Be=ce?.message??re?.message??(Ie||(ee?ee.phase==="done"?"已完成":ge?ee.opening?"起始音":ue?ee.count?"预备 "+ee.count:"准备中":He?"听示范":ee.phase==="answer"?"你唱 "+Math.ceil((ve-oe)/Ce)+"s":J?.cue?n.guard?"请唱":ee.kind==="follow"?"跟唱":"请唱":"休止":"已暂停":""));$.textContent!==Be&&($.textContent=Be),$.classList.toggle("wMiss",!!(ce?.miss||re?.miss||Ie&&Ie!=="弹对了")),$.classList.toggle("wHit",!!ce&&Be==="弹对了"),A.textContent!==Le&&(A.textContent=Le,v.setAttribute("aria-valuetext",Le)),O||(v.value=String(oe-xe)),h.style.setProperty("--progress",100*(oe-xe)/(ve-xe)+"%"),m.classList.toggle("wLoading",ue);const Ke=ee&&!(He?ee.listenKeys:ee.keys);x.follow(J&&Ke?{...J,cue:void 0}:J),w.guide(!Ke&&(ge&&!ue||be)?J:void 0,(ee?He?ee.listenNext:ee.next:T)?ae:void 0,be||!!(re&&ge)),u.hidden===!!re?.report&&(u.hidden=!re?.report),re?.report||(le=void 0),re?.finished&&re.report&&le!==re.report&&(le=re.report,f.matches(":popover-open")&&f.hidePopover(),w.stop(),we.open(re.report)),(ge||ee?.sounding)&&(j=requestAnimationFrame(i))}function N(){if(H++,s){s.stop();return}Z?Z.stop():L.disabled&&(g.abort(),g=new AbortController,L.disabled=!1),W=O=!1,t.hidden=!0,f.matches(":popover-open")&&f.hidePopover(),we.close(),X.close(),Q.close();const S=n?.waitingForKeys||n?.rhythm||n?.singing||n?.method==="free";n?.stop(),S&&V(),i()}function G(S){n?.change(S,l()),V(),i()}function te(S,K,J){n&&(t.hidden=!0,n.seek(n.plan.locate(S,K,J)),i())}function ne(S,K){F(!1),N(),g.abort(),g=new AbortController,Z=void 0,B=S,n=wt(B,y,ie),X.show(B),Q.show(B,n,K),v.max=String(n.plan.b-n.plan.a),V(),i()}I.onclick=()=>{n&&(t.hidden=!0,n.toggleWait(),x.refocus(),V(),i())},r.onclick=()=>{n&&(t.hidden=!0,n.toggleRhythm(l()),x.refocus(),V(),i())},e.onclick=()=>{n?.toggleMelody(),V(),i()},u.onclick=()=>{if(!n)return;n.pause(),i();const S=n.view().beat?.report;S&&(w.stop(),we.open(S))},w.onStrike((S,K)=>{if(s){K&&s.strike(S);return}Z?.strike(S,K)||O||!n?.strike(S,K)||(n.waitingForKeys&&x.refocus(),i())},o),m.onclick=()=>{n&&(t.hidden=!0,n.playing?n.pause():n.play(l()),V(),x.refocus(),i())},c.onclick=()=>{N(),a("#wScroll").scrollLeft=0},p.addEventListener("change",()=>{n?.playing&&G({})},{signal:o});const se=new MutationObserver(V);se.observe(a("#pPro"),{attributes:!0,attributeFilter:["aria-pressed"]}),o.addEventListener("abort",()=>se.disconnect(),{once:!0}),M.addEventListener("click",S=>{const K=S.target.closest("button");if(!n||!K||K.disabled)return;const J=K.dataset.switch;K.dataset.rateValue?G({rate:Number(K.dataset.rateValue)}):J==="hint"?(n.singing?n.toggleGuide("next"):(T=!T,Ne(D,T)),V(),i()):J&&G({[J]:!n.options[J]})}),z.oninput=()=>{a("#wPercent").textContent=z.value+"%"},z.onchange=()=>G({rate:z.valueAsNumber/100}),v.onpointerdown=S=>{!n||!S.isPrimary||S.button||(W=n.playing,O=!0,n.pause(),i())},v.oninput=()=>{n&&(x.refocus(),n.seek(n.plan.a+v.valueAsNumber),i())};function he(){O&&(O=!1,W&&n?.play(l()),W=!1,i())}return v.onchange=he,v.onpointercancel=v.onlostpointercapture=he,window.addEventListener("pointerup",he,{signal:o}),{show:ne,stop:N,locate:te,guard:Q.open}}function Pt(y,x,w){const o=y.querySelector("#wScroll"),R=y.querySelector("#wRail"),P=y.querySelector("#wStatus"),E=o.parentElement,b=s=>y.querySelector("#"+s),M=b("wPrev"),h=b("wNext"),p=b("wSmaller"),m=b("wBigger"),c=y.querySelector("#wPosition"),v=document.createElement("div"),z=at();v.id="wCursor",v.hidden=!0,v.setAttribute("aria-hidden","true");let A,C,f=null,t,k=0,d,I=0,$,r,u=1,e=1;function D(){if(!d)return;const s=o.scrollLeft;d.update(s,A?.bar);const H=r.visits[A?.bar??d.barAt((s+(s>1?d.inset:0)+2)/d.scale)],F=H.barIndex+1,U=$.piece.plan.map.byBar.get(H.barId).length>1,_="第 "+F+" 节"+(U?" · 第 "+H.occurrence+" 遍":"");c.textContent!==_&&(c.textContent=_),M.disabled=s<1,h.disabled=s+o.clientWidth>=o.scrollWidth-1,y.classList.toggle("wWide",o.scrollWidth>o.clientWidth+1)}function T(s){s!==C&&(C?.classList.remove("wCurrent"),f?.classList.remove("wLyric"),C=s,C?.classList.add("wCurrent"),f=(C?.closest(".chord")??C)?.querySelector(".syl")??null,f?.classList.add("wLyric"))}function n(s){const H=A?.bar!==s?.bar;if(A=s,!s){T(),v.hidden=!0,k=0,z.reset(),H&&D();return}if(!d)return;const{bar:F,playIndex:U,q:_,second:Q,cue:X}=s;(H||!d.geometry.has(F))&&D();const Y=d.geometry.get(F);if(!Y)return;const we=X&&Y.notes.get(X.noteId);T(we?.find(he=>t[he.id].headId===X.headId));const ie=Ae(Y.bars.get(F).stops,_)*d.scale,V=C?Y.centers.get(C.id)[0]*d.scale:ie;v.hidden=!1,v.classList.toggle("wRest",!C),v.style.left=V+"px";const i=o.clientWidth;if(d.width<=i||performance.now()<k)return;const N=Math.max(0,Math.min(d.width-i,ie-i*.48)),G=V-i+26,te=V-d.inset-23,ne=document.body.dataset.motion==="full"?z.frame(Q,F,U,N,!0,i):o.scrollLeft<G||o.scrollLeft>te?N:o.scrollLeft,se=Math.max(0,Math.min(d.width-i,te,Math.max(G,ne)));Math.abs(se-o.scrollLeft)>.5&&(o.scrollLeft=se)}function j(){A&&(k=performance.now()+1600,z.reset())}function W(){if(!d||!o.clientWidth)return;const s=o.clientWidth,H=o.clientHeight-10,F=d.svg.viewBox.baseVal,U=o.scrollLeft/d.scale,_=H/F.height,Q=Math.min(s<600?1.36:1.65,Math.max(1.12,s/F.width))*Number(y.style.getPropertyValue("--paperScale")||1),X=Math.min(_,u*Q);d.size(X,s),z.reset(),v.style.width=Math.max(14,19*X)+"px",o.scrollLeft=U*X,e=X/Q,p.disabled=e<=.61,m.disabled=X>=_-.01||u>=1.99,b("wFit").textContent=Math.round(X*100)+"%",D(),A&&n(A)}function O(s){if(!d)return;j();const H=Math.max(60,o.clientWidth-d.inset-36);o.scrollBy({left:s*H,behavior:document.body.dataset.motion==="full"?"smooth":"instant"})}p.onclick=()=>{u=Math.max(.6,e*.82),W()},m.onclick=()=>{u=Math.min(2,u*1.22),W()},b("wFit").onclick=()=>{u=1,W()},M.onclick=()=>O(-1),h.onclick=()=>O(1),o.onscroll=D,o.onkeydown=j,o.onwheel=s=>{j(),!s.deltaX&&s.deltaY&&!s.ctrlKey&&o.scrollWidth>o.clientWidth&&(s.preventDefault(),o.scrollLeft+=s.deltaY)};let le=0,l;o.onpointerdown=s=>{if(l=void 0,!d||!s.isPrimary||s.button)return;const H=s.target.closest(".note,.chord"),F=H?.matches(".note")?H.id:H?.querySelector(".note")?.id;l={x:s.clientX,y:s.clientY,pointer:s.pointerId,id:F??""},j(),!(s.pointerType!=="mouse"||s.button)&&(le=s.clientX+o.scrollLeft,o.setPointerCapture(s.pointerId))},o.onpointermove=s=>{l&&Math.hypot(s.clientX-l.x,s.clientY-l.y)>6&&(l=void 0),s.buttons&&j(),s.pointerType==="mouse"&&o.hasPointerCapture(s.pointerId)&&(o.scrollLeft=le-s.clientX)},o.onpointercancel=()=>{l=void 0},o.onpointerup=s=>{const H=l;if(l=void 0,!H||!d||s.pointerId!==H.pointer||Math.hypot(s.clientX-H.x,s.clientY-H.y)>6)return;const F=d.svg.getBoundingClientRect();if(o.scrollLeft>1&&s.clientX<d.header.getBoundingClientRect().right)return;const U=(H.x-F.left)/d.scale;if(U<0||U>d.svg.viewBox.baseVal.width)return;const _=d.barAt(U),Q=d.geometry.get(_);if(!Q)return;const X=Q.bars.get(_).stops;let Y=H.id,we=12;if(!Y)for(const[V,[i]]of Q.centers)Math.abs(i-U)<we&&(Y=V,we=Math.abs(i-U));const ie=t[Y];k=0,z.reset(),ie?w(ie.bar,ie.at,ie.noteId):w(_,Ae(X.map(([V,i])=>[i,V]),U))};const L=new ResizeObserver(W);L.observe(o);function Z(s){P.hidden=!1,P.textContent="排版失败，"+s;const H=document.createElement("button");H.textContent="重新排版",H.onclick=()=>g($),P.append(H)}x.receive(s=>{if(s.epoch===I){if("error"in s)return Z(s.error);try{t=s.glyphs,d=rt(s,E,R,r.visits.map(H=>Number(H.capacity.n)/Number(H.capacity.d))),R.prepend(v),d.svg.setAttribute("aria-label",o.getAttribute("aria-label")),d.svg.setAttribute("role","img"),W(),P.hidden=!0,y.dataset.ready="true"}catch(H){Z(String(H))}}});function g(s){n(),$=s;const{choice:H,model:F,song:U}=s,{bars:_,code:Q}=F.describe(H);y.dataset.ready="false",y.classList.remove("wWide"),d?.dispose(),d=void 0,u=1,o.scrollLeft=0,o.setAttribute("aria-label",U.name+" · "+Q+" · "+_+" 五线谱"),P.hidden=!1,P.textContent="正在排版…",r=st(s),x.request({epoch:++I,page:0,layout:{strip:!0,size:r.visits.length,width:2420,only:H.staffId,score:r.score,numbers:r.numbers,font:new URL("vendor/Bravura.otf",document.baseURI).href}})}function B({bar:s,q:H,cue:F}){if(!d||!F)return;const U=d.geometry.get(s),_=U?.bars.get(s),Q=U?.notes.get(F.noteId)?.find(Y=>t[Y.id].headId===F.headId),X=Q&&U?.centers.get(Q.id);if(!(!X||!_))return{x:Ae(_.stops,H)*d.scale,y:X[1]*d.scale,scale:d.scale}}return{show:g,follow:n,point:B,refocus(){k=0,z.reset()},dispose(){I++,L.disconnect(),d?.dispose(),x.dispose()}}}const Mt=`
body:has(.wRoom){overflow:hidden}
#wMount{position:fixed;inset:0;z-index:200}
.pRoom.wRoom{height:100dvh;min-height:0;--paper:#fffcf3;--slate:#143451;--inset:max(3%,(100% - 1560px)/2)}
.wRoom .pBar{height:clamp(53px,7.2dvh,72px);flex:none;padding:0 var(--inset);gap:16px}
.wRoom .pBar :is(#pExit,#openExcerpts,b),.wRoom .pSky h1,.wRoom .pHelp{display:none}
.wHead{display:flex;align-items:center;gap:18px;min-width:0;flex:1}
.wHead h1{font-size:clamp(16px,1.6vw,23px);letter-spacing:.03em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wHead button,#workbench button{padding:0 11px;gap:6px;white-space:nowrap;min-width:0;min-height:38px;border:0;box-shadow:none;color:inherit;border-radius:18px;font:600 14px "Segoe UI","Microsoft YaHei",sans-serif}
.wHead button{flex:none}
.wRoom .wHead #wMic{background:#b998ff17;color:#e1d3ff;border:1px solid #bd9be382}
.wRoom .wHead #wMic[data-active]{background:#795ad0;color:white;border-color:#c7afff}
.wRoom .wHead #wMic[data-active=record]{background:#913c60;border-color:#ffadc2}
@media(max-width:960px){
 .wRoom .wHead #wMic{padding:0;min-width:36px;min-height:35px}
 #wMic span{display:none}
}
@media(max-width:380px){
 .wRoom .pBar .wHead{gap:4px}
 .wRoom .pBar .wHead #wMic{min-width:31px}
 .wRoom .pBar .pVolume input{width:44px}
}
#wExit{padding:0}
#wSelect,#workbench #wTools{color:var(--aqua);background:#8acbfd13;border:1px solid #a2d9fd50}
#wSelect svg,#workbench button svg{width:18px;height:18px}
#workbench{flex:none;width:100%;padding:0 var(--inset);position:relative;z-index:5}
.wSheet{height:var(--scoreHeight,35dvh);background:var(--paper);border-radius:15px;position:relative;display:flex;flex-direction:column;
 box-shadow:0 3px 14px #09192c3b,0 1px 0 #fff inset;overflow:hidden;--ink:#102641;--muted:#3b5367;color:var(--slate)}
.wMeta{display:flex;align-items:center;gap:16px;min-width:0;padding:6px 18px;border-bottom:1px solid #15335117;font-size:15px}
#wPart{display:flex;align-items:center;color:#fff;background:#165070;border-radius:9px;padding:5px 12px;font-size:15px;white-space:nowrap}
#wGoal,#wBars{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#wBars{font-weight:600}
#wGoal{padding-left:16px;border-left:1px solid #12385836;color:#516377;flex:1;font-size:14px}
.wZoom,.wNav{display:flex;align-items:center;font-size:13px;flex:none}
#workbench .wSheet button{color:#164e6e;min-height:34px;min-width:34px;font-size:18px;padding:0 7px;background:none}
#workbench .wSheet button:disabled{opacity:.4}
#workbench .wSheet button:not(:disabled):hover{background:#13608310}
#workbench #wFit{font-size:14px;min-width:46px}
.wPaper{position:relative;flex:1;min-height:0;margin:0 15px}
#wScroll{position:absolute;inset:0;overflow:auto hidden;display:flex;align-items:center;scrollbar-width:thin;scrollbar-color:#51829761 transparent;overscroll-behavior:contain;touch-action:pan-x;outline-offset:-3px;user-select:none}
#wScroll:focus-visible{outline:2px solid #0c72a95c}
#wRail{flex:none;margin:auto;position:relative}
#wRail>svg{position:relative}
#wCursor{position:absolute;top:4%;bottom:3%;transform:translateX(-50%);pointer-events:none;border-radius:16px;
 background:linear-gradient(#ffc65338,#ffcb56a6 50%,#ffca56ad 85%,#ffce6124);box-shadow:0 0 14px #ffca553d}
#wCursor:before{content:"";position:absolute;top:-3px;left:50%;transform:translateX(-50%);border:6px solid transparent;border-top:7px solid #b56509}
#wCursor.wRest{width:3px!important;background:#2f89aa70;box-shadow:none}
#wCursor.wRest:before{border-top-color:#2f7894}
.wRoom.pHidden #wCursor{display:none}
.wRoom:not(.pHidden) .wPaper .notation .wCurrent .notehead{color:#a64600;fill:currentColor;stroke:currentColor}
.wRoom:not(.pHidden) .wPaper .notation .wLyric :is(text,tspan){fill:#883502;font-weight:700}
.wPaper svg.notation{color:#102642;overflow:visible}
.wPaper svg.staffHeader{position:absolute;left:0;top:50%;transform:translateY(-50%);background:var(--paper);pointer-events:none}
.wWide .wPaper svg.staffHeader{margin-top:-4px}
.wPaper .notation .syl text,.wPaper .notation .syl tspan{fill:#194664}
.wPaper .notation .mNum text{fill:#366482}
.wNav{justify-content:center;position:absolute;top:7px;right:158px;gap:4px}
#workbench:not(.wWide) .wNav{display:none}
.wWide #wScroll{cursor:grab}
.wWide #wScroll:active{cursor:grabbing}
.wWide #wGoal{margin-right:220px}
#wPrev svg{transform:rotate(180deg)}
#wStatus:not([hidden]){position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;background:var(--paper);font-size:14px}
#workbench #wPlay:hover{filter:brightness(1.08)}
#wHandle{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:clamp(76px,14vw,170px);height:94%;touch-action:none;
 display:grid;align-content:center;justify-items:center;gap:5px;cursor:row-resize;user-select:none;color:#a9cde1;border-radius:12px}
#wHandle i{width:54%;height:2px;background:currentColor;border-radius:3px}
#wHandle:is(:hover,:focus-visible,:active){color:#fff;background:#90d8ff20}
#workbench #wTools{display:none}
.wRoom .pStage{min-height:0;flex:1;padding:0 0 10px;justify-content:start}
.wRoom .pSky{height:clamp(34px,18%,120px);padding:0;flex:none}
.wRoom .pPitch{font-size:16px;max-width:100%}
.wRoom:not(.pHidden) .pStage:has(.pKey[aria-pressed=true]) .pPitch:not(:has(#wNow)){color:#8ce4ff}
#wNow,#wHand{white-space:nowrap;text-overflow:ellipsis;overflow:hidden;font-weight:600;letter-spacing:.04em}
#wNow{flex:none;max-width:62vw}
#wHand{color:#8ce4ff}
.wRoom .pKeys .pKey[data-guide] span{color:#653307}
.wRoom .pKeys .ivory[data-guide]{background:linear-gradient(#fff7e2,#ffe6a6 42%,#ffc253);box-shadow:inset 0 -6px #b66b20,inset 0 -9px #ffe8ab,0 0 14px #ffb530}
.wRoom .pKeys .ebony[data-guide]{background:#824416;color:#5a2906;box-shadow:inset 0 -5px #45200a,0 0 14px #ffbd3e}
.wRoom .pKeys .ebony[data-guide]:before{background:linear-gradient(#b96010,#ffc54a 45%,#ffe592);inset:0 7% 9px}
.wRoom .pKeys .pKey[data-guide]>em{background:#8b4b0c}
.wRoom .pMini [data-guide]{background:#ffbc43;z-index:3;box-shadow:0 0 5px #ffc249}
body[data-motion="full"] .wRoom .pKeys [data-guide="0"]{animation:wOnset .27s ease-out}
body[data-motion="full"] .wRoom .pKeys [data-guide="1"]{animation:wRepeat .27s ease-out}
@keyframes wOnset{from{filter:brightness(1.34)}}
@keyframes wRepeat{from{filter:brightness(1.34)}}
.wRoom .pKeys .pKey[aria-pressed=true] span{color:#052f51}
.wRoom .pKeys .pKey[aria-pressed=true]>em{background:#11476d}
.wRoom .pKeys .ivory[aria-pressed=true]{background:linear-gradient(#e2f6ff,#97eaff 42%,#45bcff);
 box-shadow:inset 0 -4px #2279b7,inset 0 -6px #96e4ff,0 0 14px #2eacff;color:#0c3751}
.wRoom .pKeys .ebony[aria-pressed=true]{background:#0a5388;color:#00283f;box-shadow:inset 0 -5px #032b44,0 0 12px #48c1ff}
.wRoom .pKeys .ebony[aria-pressed=true]:before{background:linear-gradient(#146998,#52cbff 42%,#acfbff);inset:0 8% 8px}
.wRoom .pMini .sounding{background:#38beff}
.wRoom .pKeys .pKey[data-guide][aria-pressed=true],.wRoom .pMini .sounding[data-guide]{outline:2px solid #ffba38;outline-offset:-2px}
.wRoom .pKeys .pKey[data-guide][aria-pressed=true]{box-shadow:inset 0 -6px #ffbc4c,0 0 15px #ffca59}
@media(max-width:550px){
 .wRoom .pPitch:has(#wNow):before,.wRoom .pPitch:has(#wNow):after{display:none}
 .wRoom .pPitch:has(#wNow){gap:12px;padding:0 7px}
}
.wRoom .pCase{flex:1;min-height:0;display:flex;flex-direction:column;--hinge:clamp(23px,3.4dvh,40px);padding-bottom:13px;--rim:clamp(8px,1.1vw,20px)}
.wRoom .pKeys{height:auto;flex:1;min-height:0}
.wRoom .pName{font-size:10px}
.wRoom .pStrip{margin-top:14px}
.wRoom .pControls{margin-top:7px;flex-direction:row;gap:14px}
.wRoom .pMap{height:45px}
.wRoom .pRange{gap:9px}
.wRoom .pRange button,.wRoom #pCenter{min-height:40px;min-width:40px}
@media(min-height:611px){
 .wRoom.wShort .pSky{height:clamp(34px,calc(88% - 242px),18%)}
 .wRoom.wShort .pCase{--hinge:22px;padding-bottom:9px}
 .wRoom.wShort .pStrip{margin-top:10px}
 .wRoom.wShort .pControls{margin-top:3px}
 .wRoom.wShort .pKeys .ivory kbd{bottom:22%;font-size:10px}
 .wRoom.wShort .pKeys .ebony kbd{bottom:56%;font-size:10px}
}
@media(max-width:940px){
 .wRoom .pBar,.wHead{gap:10px}
 .wRoom .pVolume output,#wExit span,#wGoal{display:none}
 .wZoom{margin-left:auto}
 .wRoom .wMeta{gap:10px;padding:4px 11px}
 .wNav{position:static;margin-left:auto;order:2;padding:0 10px}
 .wWide .wNav{min-height:32px}
 .wWide .wPaper svg.staffHeader{margin-top:-4px}
 #workbench .wNav button{min-height:30px}
}
@media(max-width:760px){
 .pRoom.wRoom{--inset:2%}
 .wHead h1{font-size:15px}
 .wRoom .pBar{height:53px}
 .wRoom .pBar #wSelect{padding:0 9px;font-size:13px}
 .wRoom .pVolume{gap:5px}
 .wRoom .pCase{padding-bottom:10px;--hinge:23px;--rim:6px}
 .wRoom .pControls{margin-top:5px;gap:10px}
 .wRoom .pRange{gap:6px}
 .wRoom .pPitch{font-size:14px;letter-spacing:.6px}
 .wPaper{margin:0 6px}
 .wMeta{font-size:13px}
 #wPart{font-size:13px;padding:5px 8px}
 .wSheet{border-radius:11px}
 #wHandle{width:60px}
 #wHandle i{width:76%}
}
@media(max-width:575px){
 .wRoom .pBar,.wRoom .wHead{gap:7px}
 .wRoom .pBar #wSelect{min-width:36px;padding:0 6px;justify-content:center;font-size:12px}
 .wRoom .pBar #wSelect svg,.wRoom .pVolume svg{display:none}
 .wRoom .pBar #pStop{font-size:0;gap:0;min-width:38px;justify-content:center;padding:0}
 .wRoom .pBar #pStop i{width:13px;height:13px}
 .wRoom #pCenter{padding:0;width:40px;font-size:0;gap:0}
 .wRoom .pRange span{min-width:18px}
 .wRoom .pStrip{margin-top:12px}
 .wRoom .pStage{padding-bottom:6px}
 .wRoom .pVolume input{width:58px}
 .wRoom .wMeta{gap:7px;padding:3px 8px}
 #workbench .wZoom button{min-width:30px;min-height:33px;padding:0 4px}
 #workbench #wFit{min-width:39px;font-size:12px}
}
@media(max-width:375px){
 .wRoom .pBar #wSelect{min-width:32px;padding:0}
 .wRoom .pBar #wSelect svg{display:block}
 .wRoom .pBar #wSelect span{display:none}
}
@media(max-width:495px){
 .wRoom .pKeys:not(.numbered) .ebony span{writing-mode:horizontal-tb;transform:translateX(-50%) scaleX(.82);font-size:10px;white-space:nowrap}
}
@media(max-height:610px){
 .wRoom .pBar{height:44px}
 .wRoom .pBar #pStop,.wRoom .pBar #wSelect{min-height:34px}
 .wRoom .wMeta{padding:0 10px;font-size:13px;gap:9px}
 #wPart{font-size:13px;padding:3px 9px}
 .wRoom .wNav{position:absolute;top:0;right:126px;height:34px;padding:0}
 .wRoom .wNav span,#wGoal{display:none}
 .wWide .wZoom{margin-left:78px}
 .wWide #wBars{margin-right:auto}
 .wZoom{margin-left:auto}
 #workbench .wSheet button{min-height:30px;min-width:29px}
 #workbench #wTools{display:flex}
 .wRoom .pStage{padding:0 0 6px}
 .wRoom .pSky{height:29px}
 .wRoom .pCase{--hinge:19px;padding-bottom:7px}
 .wRoom .pKeys kbd{display:none}
 .wRoom .pPitch{font-size:13px}
 .wRoom:not(.wOptions) :is(.pControls,.pStrip){display:none}
 .wRoom.wOptions :is(.pControls,.pStrip){position:absolute;z-index:12;width:98%;max-width:870px;margin:0;background:#071d34;padding:5px 9px}
 .wRoom.wOptions .pControls{bottom:48px;border-radius:14px 14px 0 0}
 .wRoom.wOptions .pStrip{bottom:0;min-height:48px;border-radius:0 0 12px 12px;z-index:13}
 .wRoom.wOptions .pPop{max-height:calc(100dvh - 83px);overflow:auto}
 .wRoom.wOptions .pScaleGrid{grid-template-columns:repeat(12,1fr)}
}
@media(max-height:610px) and (max-width:575px){
 .wRoom .wNav{position:static;min-height:26px}
 .wRoom .wNav span{display:block}
 #workbench.wWide .wZoom{margin-left:auto}
 .wRoom.wOptions .pScaleGrid{grid-template-columns:repeat(6,1fr)}
}
`;function qt(y,x,w,o,R,P,E){const b=a(".pRoom"),M=a(".pStage"),h=a(".pBar"),p=new AbortController,m={signal:p.signal},c=document.createElement("div"),v=document.createElement("div");c.className="wHead",c.innerHTML=`<button id="wExit" aria-label="返回${R?"原曲":"钢琴"}">${q("back")}<span>返回${R?"原曲":"钢琴"}</span></button>
    <button id="wSelect" aria-label="曲库选段" title="曲库选段">${q("book")}<span>曲库选段</span></button><h1></h1>
    <button id="wMethod" aria-haspopup="dialog" aria-label="练习方式">${q("voices")}<span>练习方式</span>${q("down")}</button>
    <button id="wMic" aria-label="麦克风与录音" title="麦克风与录音" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.8" aria-hidden="true">
        <rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6"/></svg><span>麦克风</span></button>`,v.id="workbench",v.innerHTML=`<style>${Mt}</style>
    <div class="wSheet">
      <div class="wMeta">
        <strong id="wPart"></strong><span id="wBars"></span>
        <button id="wWait" aria-pressed="false" title="等我弹 · 弹对当前音才继续">${q("piano")}等我弹</button>
        <button id="wRhythm" aria-pressed="false" title="跟拍弹 · 连续演奏，结束看复盘">${q("metro")}跟拍弹</button>
        <button id="wHear" title="只听当前音，休止时听下一个音">听本音</button>
        <button id="wListen" title="重听这一句的钢琴示范">听示范</button>
        <span id="wGoal"></span>
        <div class="wZoom"><button id="wSmaller" aria-label="缩小乐谱">−</button>
          <button id="wFit" title="恢复默认大小" aria-label="恢复默认大小">100%</button>
          <button id="wBigger" aria-label="放大乐谱">＋</button></div>
      </div>
      <div class="wPaper">
        <div id="wScroll" tabindex="0"><div id="wRail"></div></div>
        <div id="wStatus" role="status"></div>
      </div>
      <div class="wNav"><button id="wPrev" aria-label="向前翻谱">${q("right")}</button>
        <span id="wPosition"></span><button id="wNext" aria-label="向后翻谱">${q("right")}</button></div>
    </div>
    <div id="wDock">
      <div id="wHandle" tabindex="0" role="separator" aria-orientation="horizontal"
        aria-label="调节乐谱和钢琴高度" aria-controls="wScroll" title="上下拖动调节高度，双击还原">
        <i></i><i></i></div>
      <button id="wTools" aria-expanded="false">${q("settings")}琴键设置</button>
    </div>`,h.prepend(c),M.before(v),b.classList.add("wRoom");const z=Pt(v,y,(g,B,s)=>t.locate(g,B,s));let A,C,f;const t=St(x,z,w,p.signal,P,g=>E("river",g),async g=>{const B=A.song.id==="bruin"?A:await E("bruin",g);g.throwIfAborted();const s=et(B);f??=A,Z(s,C,!0),t.guard()},()=>{f&&Z(f,C)}),k=a("#wHandle"),d=a("#wTools"),I="workbench.04.split",$=De(I);let r=typeof $=="number"&&$>=.18&&$<=.7?$:.43;function u(g){b.classList.toggle("wOptions",g),d.setAttribute("aria-expanded",String(g))}function e(){t.stop(),w.stop(),u(!1)}d.onclick=()=>u(!b.classList.contains("wOptions")),a("#wExit").onclick=()=>{e(),o()},a("#pStop").addEventListener("pointerdown",()=>t.stop(),m),a("#pStop").addEventListener("click",()=>t.stop(),m),window.addEventListener("keydown",g=>{g.key==="Escape"&&(t.stop(),u(!1))},m),window.addEventListener("blur",()=>{v.querySelector("#vPanel[open]")||t.stop()},m),window.addEventListener("pagehide",e,m);function D(){const g=b.clientHeight-h.offsetHeight-a("#wDock").offsetHeight-parseFloat(getComputedStyle(b).paddingTop)-parseFloat(getComputedStyle(b).paddingBottom);return{height:g,bounds:dt(g,window.innerHeight<=610)}}function T(){const{height:g,bounds:B}=D(),s=B.at(r);b.classList.toggle("wShort",g-s<360),v.style.setProperty("--paperScale",String(1+.7*Math.max(0,s/B.at(.43)-1))),b.style.setProperty("--scoreHeight",s+"px"),k.setAttribute("aria-valuemin",String(B.low)),k.setAttribute("aria-valuemax",String(B.high)),k.setAttribute("aria-valuenow",String(s)),k.setAttribute("aria-valuetext","乐谱占 "+Math.round(s/g*100)+"%")}function n(g){const{height:B,bounds:s}=D();B<=0||(r=s.at(g/B)/B,T())}function j(){Ne(I,r)}function W(){r=.43,T(),j()}k.addEventListener("touchstart",g=>{g.cancelable&&g.preventDefault()},{passive:!1});let O=0,le=0,l=-1/0;k.onpointerdown=g=>{g.button||!g.isPrimary||(le=g.clientY,O=g.clientY-a(".wSheet").offsetHeight,k.setPointerCapture(g.pointerId))},k.onpointerup=g=>{if(!(g.pointerType!=="touch"||!k.hasPointerCapture(g.pointerId))){if(Math.abs(g.clientY-le)>5){l=-1/0;return}g.timeStamp-l<350?(W(),l=-1/0):l=g.timeStamp}},k.onpointermove=g=>{k.hasPointerCapture(g.pointerId)&&n(g.clientY-O)},k.onlostpointercapture=j,k.ondblclick=W,k.onkeydown=g=>{const B=a(".wSheet").offsetHeight;if(g.key==="Enter"){g.preventDefault(),W();return}const s={ArrowUp:B-20,ArrowDown:B+20,Home:0,End:b.clientHeight};Object.hasOwn(s,g.key)&&(g.preventDefault(),n(s[g.key]),j())};const L=new ResizeObserver(T);L.observe(b),L.observe(h),L.observe(a("#wDock")),T();function Z(g,B,s=!1){s||(f=void 0),A=g,C=B;const{song:H,model:F,choice:U}=g,{bars:_,part:Q,code:X,precise:Y,start:we,notes:ie}=F.describe(U);c.querySelector("h1").textContent=H.name,c.querySelector("h1").title=H.name,a("#wPart").textContent=X,a("#wPart").title=Q.label,a("#wBars").textContent=_+(Y?" · 精细区间":""),a("#wBars").dataset.short=_.replace("第 ","").replace(" 小节","")+(Y?"*":""),a("#wGoal").textContent=U.goal,a("#wSelect").onclick=()=>{e(),B()},e(),w.lesson(ie.map(V=>V.midi),g.piece.score.bars[we.barIndex].key),z.show(g),t.show(g,s)}return{show:Z,stop:e,dispose(){e(),w.lesson(),L.disconnect(),p.abort(),z.dispose(),b.classList.remove("wRoom","wOptions","wShort"),b.style.removeProperty("--scoreHeight"),v.remove(),c.remove()}}}export{qt as workbench};
