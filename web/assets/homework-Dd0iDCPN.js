import{t as Ye,b as Je,c as nt,w as at,d as ot,l as rt,a as lt,p as st}from"./homework-DdLn3L2O.js";import{l as dt}from"./index-C8mTCuXC.js";import{d as be}from"./tempo-DCx-vBG7.js";import{s as ct}from"./layout-wAc8wSbb.js";import{p as vt}from"./panorama-BulaTYA9.js";import{a as pt}from"./geometry-BmKEPdCt.js";import{i as ut,r as ft}from"./capture-kSmqYmKa.js";import{d as ht}from"./report-LIIBZhGE.js";import"./graph-CLCQXm9S.js";import"./voices-BUCURvF2.js";import"./validate-C9ViX75W.js";import"./source-C27WTr_T.js";import"./geometry-CdVPWv8-.js";import"./compile-BD2_1IVh.js";import"./melody-DAxbyF_0.js";const bt={steady:["音准很稳","这一句很贴合","声部线条很清晰"],breath:["气息托得很稳","长音保持得很好"],recover:["调整很快，稳住了","音准又回来了"]};function ge(n){return{lastMs:n?.lastMs??-1/0,rotation:n?.rotation??{steady:0,breath:0,recover:0},index:-1,time:-1/0,lastVoiced:-1/0,accurate:0,deviation:0,decided:!1,streak:0,recovering:!1}}function gt(n,L,t,b,S){const{time:m,midi:w,confidence:k}=t,a=h=>({state:h,cue:null});if(m<=n.time)return a(n);const i=be(L,h=>h.start<=m),l=L[i];if(!l||m>=l.end)return a(ge(n));const u=L[n.index],F=i!==n.index,v=u&&m-n.time<=.12&&(!F||i===n.index+1&&l.start-u.end<.001&&n.decided)?{...n}:ge(n);F&&(v.accurate=0,v.deviation=0,v.decided=!1),v.index=i,v.time=m;const y=l.end-l.start,C=Math.min(.03,m-Math.max(n.time,l.start)),c=w===null||k<.85?1/0:Math.abs(w-l.midi)*100;if(Number.isFinite(c))v.lastVoiced=m;else if(m-v.lastVoiced>.12)return a(ge(v));if(c<=28?v.accurate+=C:c>=40&&c<=150&&(v.deviation+=C),v.decided||m-l.start<y*.88)return a(v);if(v.decided=!0,v.accurate<Math.max(.1,y*.72))return v.recovering=v.streak>0&&y<=.85&&v.deviation>=y*.6,v.streak=0,a(v);v.streak++;const g=v.recovering&&v.streak===3?"recover":l.beats>=2&&v.accurate>=.8&&v.streak>=2?"breath":v.streak>=5?"steady":null;if(!g||b-v.lastMs<10100)return a(v);const E=bt[g],G=v.rotation[g];return v.lastMs=b,v.rotation={...v.rotation,[g]:(G+1)%E.length},{state:v,cue:{kind:g,text:E[G]}}}function Qe(n,L){if(!L)return null;const{mode:t,total:b,pitch:S,rhythm:m,notes:w,weakBars:k}=n;if(t==="rubato"&&S>=90&&w.some(i=>i.neutral))return"乐句的呼吸很自然，音准也保持得很稳。";if(b>=92)return"这一遍唱得很扎实，乐句走得稳稳的。";if(b>=80)return S<m?"乐句已经很流畅了，再听一听换音时的音高。":"乐句已经很流畅了，再把起音和拍点对齐一些。";const a=k[0]?"第 "+k[0].bar+" 小节":"最不熟的一句";return b>=65?"乐句的框架已经有了，下一遍可以单练"+a+"。":"先从"+a+"开始，放慢速度，跟着范唱轻声试一试。"}function mt(n,L){const t=n.getContext("2d");let b=0,S=0,m=0,w=-48,k=1,a=0,i=0,l=!1,u=new Float32Array;function F(c){if(m=b=a=0,k=1,l=!1,u=new Float32Array,!c)return;const{samples:g,rate:E}=c,G=Math.round(E*.005);S=G/E,b=g.length/E,u=new Float32Array(Math.ceil(g.length/G));for(let h=0;h<u.length;h++){let O=0;const W=h*G,p=Math.min(g.length,W+G);for(let z=W;z<p;z++)O+=g[z]**2;u[h]=Math.sqrt(O/(p-W))}}function x(){const c=n.clientWidth,g=n.clientHeight,E=Math.min(devicePixelRatio,3);if(!b||!c||!g)return;l||(i=Math.min(b,Math.max(.25,b/k)),a=Math.max(0,Math.min(b-i,m-i/2))),n.width=Math.round(c*E),n.height=Math.round(g*E),t.setTransform(E,0,0,E,0,0);const G=getComputedStyle(n),h=d=>G.getPropertyValue("--v-"+d).trim(),O=(g-23)/2,W=d=>(d-a)*c/i,p=d=>Math.max(0,1+d/72)*(O-5);t.fillStyle=h("mist"),t.font="11px Segoe UI, sans-serif";const z=10**Math.floor(Math.log10(i/5)),o=([1,2,5,10,20].find(d=>d*z*c/i>48)??50)*z;for(let d=Math.ceil(a/o)*o;d<a+i;d+=o)t.fillStyle=h("mist")+"33",t.fillRect(W(d),0,1,g-17),t.fillStyle=h("mist"),W(d)<c-37&&t.fillText(d.toFixed(o<.1?2:o<1?1:0)+"s",W(d)+3,g-5);for(let d=0;d<c;d++){let T=0,H=1;for(let Y=Math.floor((a+d*i/c)/S);Y<(a+(d+1)*i/c)/S;Y++){const le=u[Y]??0;T=Math.max(T,le),H=Math.min(H,le)}const D=20*Math.log10(T),I=Math.max(.6,p(D));t.fillStyle=h("line")+(D<w?"49":"85"),t.fillRect(d,O-I,1,I*2);const $=Math.min(I,p(20*Math.log10(H)));t.fillStyle=h("line")+(D<w?"68":""),t.fillRect(d,O-$,1,$*2)}t.strokeStyle=h("gold"),t.setLineDash([4,3]),t.beginPath();for(const d of[O-p(w),O+p(w)])t.moveTo(0,d),t.lineTo(c,d);t.lineWidth=3,t.strokeStyle=h("bg"),t.stroke(),t.lineWidth=1,t.strokeStyle=h("gold"),t.stroke();const A=Math.max(2,Math.min(c-2,W(m)));t.fillStyle=h("bg"),t.fillRect(A-2.5,0,5,g-19),t.fillStyle=h("cue"),t.fillRect(A-1.5,0,3,g-19),t.beginPath(),t.moveTo(A-7,0),t.lineTo(A+7,0),t.lineTo(A,10),t.fill(),n.setAttribute("aria-valuenow",m.toFixed(3)),n.setAttribute("aria-valuemax",String(b))}function v(c){m=Math.min(b,Math.max(0,Math.round(c*1e3)/1e3)),x(),L()}function y(c){const g=n.getBoundingClientRect();v(a+i*Math.max(0,Math.min(1,(c.clientX-g.left)/g.width)))}n.onpointerdown=c=>{n.setPointerCapture(c.pointerId),l=!0,y(c)},n.onpointermove=c=>{l&&y(c)},n.onlostpointercapture=()=>{l=!1,x()},n.onkeydown=c=>{["ArrowLeft","ArrowRight"].includes(c.key)&&(c.preventDefault(),v(m+(c.key==="ArrowLeft"?-.01:.01)))};const C=new ResizeObserver(x);return C.observe(n),{load:F,set:v,draw:x,position:c=>(c-a)*100/i,entry:()=>m,gate(c){w=c,x()},zoom(c){k=c,x()},dispose:()=>C.disconnect()}}function $e(n){return["C","C♯","D","E♭","E","F","F♯","G","A♭","A","B♭","B"][n%12]+(Math.floor(n/12)-1)}function xt(n,L){const t=n.getContext("2d");let b=0,S=0,m=0,w=0,k=0,a,i=[],l,u="",F="",x="",v="",y="",C="",c="",g=0;const E=new ResizeObserver(()=>{const h=Math.min(devicePixelRatio,2);b=n.clientWidth,S=n.clientHeight,n.width=Math.round(b*h),n.height=Math.round(S*h),t.setTransform(h,0,0,h,0,0),u=""});E.observe(n),n.onclick=h=>L(m+(h.offsetX-w)/k);function G(h,O,W){if(!b||!S||!a)return;const p=document.body.dataset.theme??"0";if(u!==p){u=p;const r=getComputedStyle(n),M=P=>r.getPropertyValue("--v-"+P).trim();F=M("ink"),x=M("line"),v=M("gold"),y=M("ok"),C=M("mist"),c=M("bg")}m=h,w=Math.max(82,b*.3),k=b<560?95:Math.min(200,b/5.5);const z=r=>w+(r-h)*k,o=a.min-2,A=a.max+2,d=(S-64)/Math.max(6,A-o),T=r=>Math.max(30,Math.min(S-32,S*.5+2+((o+A)*.5-r)*d)),H=h-w/k,D=h+(b-w)/k;t.clearRect(0,0,b,S);const I=t.createLinearGradient(0,0,b,S);I.addColorStop(0,F+"04"),I.addColorStop(1,F+"0b"),t.fillStyle=I,t.fillRect(0,0,b,S),t.textBaseline="middle",t.textAlign="left",t.font='600 11px "Segoe UI",sans-serif';for(let r=o;r<=A;r++){const M=r%12===0;t.fillStyle=F+(M?"25":"0e"),t.fillRect(0,Math.round(T(r)),b,1)}for(let r=Math.max(0,be(a.tempo,M=>M.start<=H));r<a.tempo.length;r++){const M=a.tempo[r],P=z(M.start);if(P>b)break;P>30&&(t.fillStyle=C,t.fillText("第 "+M.bar+" 节",P+7,13)),t.fillStyle=F+"33",t.fillRect(P,5,1,S-13);for(const j of M.beats)t.fillStyle=F+"0c",t.fillRect(z(j.second),26,1,S-55)}t.fillStyle=F+"08",t.fillRect(0,0,w,S);const $=Math.max(0,be(a.notes,r=>r.start<=H));let Y=-1,le=-1;for(let r=$;r<a.notes.length;r++){const M=a.notes[r],P=z(M.start),j=z(M.end);if(P>b)break;const Z=M.start<=h&&h<M.end;Z&&(le=r);const Q=Math.max(6,Math.min(15,d*.86)),se=Z?v:x;if(t.fillStyle=se+(Z?"ff":M.end<h?"96":"cf"),t.beginPath(),t.roundRect(P+1,T(M.midi)-Q/2,Math.max(3,j-P-3),Q,Q/2),t.fill(),t.fillStyle=F+"65",t.fillRect(P+5,T(M.midi)-Q/2+1,Math.max(0,j-P-12),1),i[r]&&P>Y){t.font=(Z?"bold 17":"14")+'px "Microsoft YaHei",sans-serif',t.fillStyle=Z?v:F;const de=i[r];t.fillText(de,P+1,S-14,Math.max(14,j-P)),Y=P+Math.min(t.measureText(de).width,j-P)+3}}const ce=l?.trajectory??O,ee=W/1e3,fe=Math.max(0,be(ce,r=>r.time-ee<=H));let te=-1,J=0,ne=0,X=0,ie=$,U;t.lineCap="round";for(let r=fe;r<ce.length;r++){const M=ce[r],P=M.time-ee;if(P>D)break;if(M.midi===null||M.midi<a.min-4)continue;const j=ce[r-2]?.midi,Z=ce[r+2]?.midi;if(j!=null&&Z!=null&&Math.abs(j-M.midi)>9&&Math.abs(Z-M.midi)>9)continue;for(;ie<a.notes.length-1&&a.notes[ie+1].start<=P;)ie++;const Q=a.notes[ie],se=T(M.midi),de=z(P),Ae=Math.abs(M.midi-Q.midi)<.42?y:v;if(te>=0&&P-te<.036&&Math.abs(J-M.midi)<=7)t.lineWidth=3.2,t.strokeStyle=Ae,t.beginPath(),t.moveTo(X,ne),t.lineTo(de,se),t.stroke();else if(te>=Q.start&&P-te<.5&&Q.beats>=2&&P<=Q.end){t.fillStyle=C;for(let ve=X+4;ve<de;ve+=6)t.beginPath(),t.arc(ve,T(Q.midi),1.3,0,7),t.fill()}Math.abs(P-h)<.075&&(U=se),te=P,J=M.midi,ne=se,X=de}const ue=t.createLinearGradient(w-28,0,w,0);if(ue.addColorStop(0,v+"00"),ue.addColorStop(1,v+"24"),t.fillStyle=ue,t.fillRect(w-28,0,28,S),t.fillStyle=v,t.fillRect(w,0,2,S),t.beginPath(),t.moveTo(w-5,0),t.lineTo(w+7,0),t.lineTo(w+1,8),t.fill(),U!==void 0||le!==-1){const r=U??T(a.notes[le].midi);t.fillStyle=U!==void 0?y:v,t.shadowColor=t.fillStyle,t.shadowBlur=12,t.beginPath(),t.arc(w+1,r,6,0,7),t.fill(),t.shadowBlur=0,t.fillStyle=c,t.beginPath(),t.arc(w+1,r,2.5,0,7),t.fill()}t.fillStyle=c,t.fillRect(0,0,34,S),t.fillStyle=C,t.font='600 11px "Segoe UI",sans-serif';let V=S;for(let r=o;r<=A;r++)[0,4,7].includes(r%12)&&V-T(r)>14&&(t.fillText($e(r),6,T(r)),V=T(r));n.dataset.frames=String(++g)}return{paint:G,reset(h,O,W){a=h,i=O,l=W},dispose:()=>E.disconnect()}}function yt(n,L,t,b){const S=n.querySelector(".vRail"),m=n.querySelector(".vCursor"),w=t.score.bars.map(p=>Number(p.capacity.n)/Number(p.capacity.d)),k=ct();let a,i;const l=new Map;let u,F,x=0,v=-1,y=-1,C=0,c=0,g=!1;function E(){if(a)for(const p of a.svg.querySelectorAll(".note .notehead")){const z=i.glyphs[p.closest(".note").id];if(!z)continue;const o=l.get(z.headId);if(!o)continue;const A=o.reduce((T,H)=>Math.abs(H.visit-v)<Math.abs(T.visit-v)?H:T);p.dataset.note=String(A.index),p.setAttribute("tabindex","0"),p.setAttribute("role","button");const d=F?.notes[A.index];d?p.dataset.tint=Ye(d):delete p.dataset.tint,p.setAttribute("aria-label","第 "+(z.bar+1)+" 节 "+z.name+(d?" · 查看诊断":" · 定位")),p.classList.toggle("vPicked",y===A.index)}}function G(){if(!u||!a||!C)return;const{bar:p,q:z}=Je(u,t,c),o=p.bar-1;let A=p.playIndex!==v;A&&(v=p.playIndex,n.dataset.bar=String(p.bar)),a.geometry.has(o)||(A=a.update(Math.max(0,a.bars[o].x*a.scale-C*.3),o)||A);const d=a.geometry.get(o)?.bars.get(o);if(m.hidden=!d,!d)return;const T=pt(d.stops,z)*a.scale,H=Math.max(82,C*.3,a.inset+16),D=k.frame(c,o,p.playIndex,Math.max(0,Math.min(a.width-C,T-H)),g,C);S.style.transform="translate3d("+-D+"px,0,0)",m.style.transform="translate3d("+(T-D)+"px,0,0)",(a.update(D,o)||A)&&E()}function h(){C=n.clientWidth,!(!a||!C||!n.clientHeight)&&(a.size(Math.min(C<560?1.05:1.4,(n.clientHeight-6)/a.svg.viewBox.baseVal.height),C),k.reset(),G())}const O=new ResizeObserver(h);O.observe(n),L.receive(p=>{if(p.epoch===x){if("error"in p){n.dataset.loading=p.error;return}i=p,a=vt(p,n,S,w),h(),delete n.dataset.loading}});function W(p){if(p instanceof MouseEvent&&a&&a.header.style.display!=="none"&&p.clientX<a.header.getBoundingClientRect().right)return;const z=p.target.closest("[data-note]");if(z){b(Number(z.dataset.note));return}if(p instanceof MouseEvent){if(!a)return;const o=a.svg;for(const A of a.geometry.values()){const d=o.getBoundingClientRect();if(p.clientX<d.left||p.clientX>d.right)continue;const{target:T}=A.hit(p.clientX,p.clientY);if(T?.kind==="head"){const H=o.querySelector('[id="'+CSS.escape(T.id)+'"] [data-note]');if(H){b(Number(H.dataset.note));return}}}}}return n.onclick=W,n.onkeydown=p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),W(p))},{reset(p){const z=!u||u.staffId!==p.staffId;u=p,F=void 0,y=-1,c=0,g=!1,l.clear(),p.notes.forEach((o,A)=>{for(const d of o.sources)l.has(d.headId)||l.set(d.headId,[]),l.get(d.headId).push({index:A,visit:d.playIndex})});for(const o of S.querySelectorAll("[data-note]")){for(const A of["data-note","data-tint","tabindex","aria-label","role"])o.removeAttribute(A);o.classList.remove("vPicked")}z&&(x++,a?.dispose(),a=void 0,m.hidden=!0,n.dataset.loading="正在排版…",L.request({epoch:x,page:0,layout:{strip:!0,size:w.length,width:2420,only:p.staffId,score:t.score,font:new URL("vendor/Bravura.otf",document.baseURI).href}})),k.reset(),v=-1,G()},report(p){F=p,E()},select(p){y=p,E()},draw(p,z){c=p,g=z,G()},dispose(){x++,a?.dispose(),O.disconnect(),L.dispose()}}}const wt=`
.vocal{
 --v-bg:#112c41;--v-ink:#f4f9ff;--v-line:#86cceb;--v-gold:#ffce73;--v-ok:#52f8b7;--v-mist:#c1d8e7;
 --hit:#00714e;--warn:#885900;--bad:#ba273a;--free:#3c6492;--curve:18px;
 position:fixed;inset:0;z-index:80;display:flex;flex-direction:column;overflow:auto;
 color:var(--ink);background:var(--bg);font:14px/1.5 "Segoe UI","Microsoft YaHei",sans-serif;
 font-variant-numeric:tabular-nums;isolation:isolate
}
[data-theme="1"] .vocal{--v-bg:#091723;--v-line:#50dbfc;--v-gold:#f7cb76;--curve:10px}
[data-theme="2"] .vocal{--v-bg:#082953;--v-line:#75c9ff;--v-ok:#60ffcc;--curve:8px}
[data-theme="3"] .vocal{--v-bg:#44242b;--v-line:#ffa99a;--v-mist:#f4d4c8;--v-gold:#ffda8e;--curve:20px}
[data-theme="4"] .vocal{--v-bg:#171022;--v-line:#cbf95d;--v-gold:#ff8cd3;--v-ok:#32fff3;--curve:5px 20px}
[data-theme="5"] .vocal{--v-bg:#24162e;--v-line:#ecb572;--v-gold:#fff2b0;--v-ok:#62ebbd;--v-mist:#efcbe4;--curve:3px 20px}
:is([data-theme="1"],[data-theme="4"]) .vocal{--hit:#58ebb4;--warn:#ffd56c;--bad:#ff919c;--free:#a2caff}
.vocal button,.vocal input,.vocal select{min-height:38px;min-width:0;font:inherit;border-radius:10px}
.vocal button{gap:6px;padding:0 12px;white-space:nowrap;font-weight:600}
.vocal button:hover{background:var(--wash);color:var(--blue)}
.vocal .vTop,.vFlex,.vLine,.vKey,.vBar,.vLegend{display:flex;align-items:center;gap:10px}
.vocal .vTop{padding:12px clamp(14px,2.4vw,42px);background:var(--v-bg);color:var(--v-ink);gap:18px}
.vTop strong{font-size:19px;white-space:nowrap}
.vTop .vTitle{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;border-left:1px solid #ffffff48;padding-left:18px;color:var(--v-mist)}
.vTop .vLocal{margin-left:auto;font-size:12px;color:var(--v-mist);white-space:nowrap}
.vTop button{border:1px solid #ffffff42;background:#ffffff0e}
.vocal .vTop button:hover,.vocal .vGuide button:hover{background:#ffffff21;color:var(--v-ink)}
.vBody{display:grid;grid-template-columns:minmax(0,1fr) clamp(306px,25vw,355px);gap:18px;padding:18px clamp(16px,2.4vw,42px);margin:auto;width:min(100%,1840px);flex:1;min-height:620px}
.vMain{display:grid;grid-template-rows:minmax(195px,.95fr) minmax(230px,1.22fr) auto;gap:14px;position:relative;min-width:0;min-height:0}
.vMain.big{grid-template-rows:minmax(170px,.45fr) minmax(300px,1.85fr) auto}
.vPaper,.vGuide,.vPanel,.vMix,.vCard{border:1px solid var(--line);border-radius:var(--curve);overflow:hidden;background:var(--surface);box-shadow:0 4px 18px #14244008}
.vPaper,.vGuide{display:flex;flex-direction:column;min-height:0}
.vPaper{background:var(--paper)}
.vBar{padding:10px 18px;gap:14px}
.vBar b{font-size:15px}
.vBar .vPosition{color:var(--blue);font-weight:600}
.vLegend{margin-left:auto;gap:12px;font-size:12px}
.vLegend span,.vKey{white-space:nowrap}
.vLegend span:before,.vKey:before{content:"";display:inline-block;vertical-align:middle;border-radius:50%;margin-right:5px;width:9px;height:9px;background:var(--dot)}
.vLegend span{color:var(--muted)}
[data-tint=hit]{--dot:var(--hit)}[data-tint=warn]{--dot:var(--warn)}[data-tint=error]{--dot:var(--bad)}[data-tint=free]{--dot:var(--free)}
.vScore{position:relative;flex:1;min-height:0;overflow:hidden;isolation:isolate}
.vScore[data-loading]:before{content:attr(data-loading);position:absolute;inset:30% 0 auto;text-align:center;color:var(--muted)}
.vRail{position:absolute;top:50%;will-change:transform}
.vRail>svg{position:absolute;top:0;transform:translateY(-50%);overflow:visible}
.vCursor{pointer-events:none;position:absolute;top:8%;height:84%;width:2px;background:var(--stick);box-shadow:0 0 0 4px color-mix(in srgb,var(--stick) 10%,transparent)}
.vCursor:before{content:"";position:absolute;left:-4px;width:10px;height:10px;border-radius:50%;background:inherit}
.vScore .notehead[data-note]{cursor:pointer;pointer-events:all}
.vScore .notehead[data-tint],.vScore .notehead[data-tint] use{color:var(--dot);fill:var(--dot);stroke:var(--dot)}
.vScore .notehead[data-note]:is(.vPicked,:hover,:focus-visible){outline:2px solid currentColor;outline-offset:3px;border-radius:50%}
.vScore .notehead[data-tint] use{filter:drop-shadow(0 0 2px color-mix(in srgb,var(--dot) 44%,transparent))}
.vGuide{background:var(--v-bg);color:var(--v-ink);border:none}
.vGuide .vBar{padding-block:8px;border-bottom:1px solid #ffffff20}
.vKey{font-size:12px;gap:1px;color:var(--v-mist)}
.vKey:before{width:16px;border-radius:4px;height:5px}
.vGuide button{color:var(--v-ink);font-size:13px;min-height:33px;background:#ffffff10;border:1px solid #ffffff30;margin-left:auto}
.vGuideInfo{display:flex;align-items:center;gap:12px;flex:1;min-width:0;position:relative}
#vCueText{position:absolute;right:0;white-space:nowrap;pointer-events:none;line-height:26px;padding:0 12px;
 font-weight:600;font-size:13px;border-radius:14px;color:var(--v-bg);background:var(--v-gold);animation:vNod 2.2s both}
@keyframes vNod{0%,100%{opacity:0}10%,78%{opacity:1}}
@media(prefers-reduced-motion:reduce){#vCueText{animation:none}}
@media(max-width:980px){
 .vGuideInfo{gap:7px}
 .vGuideInfo:has(#vCueText:not([hidden])) .vKey{visibility:hidden}
 #vCueText{padding:0 8px;font-size:12px}
}
.vPanel .vEncourage{display:flex;align-items:center;min-height:38px;cursor:pointer}
.vPanel .vClosing{margin:0 0 14px;padding:10px 12px;color:var(--ink);background:var(--wash);
 border-left:3px solid var(--blue);border-radius:4px;line-height:1.7}
.vCanvas{position:relative;flex:1;min-height:0}
.vCanvas canvas{position:absolute;width:100%;height:100%;cursor:crosshair;touch-action:manipulation}
.vCue{position:absolute;inset:0;display:grid;place-content:center;background:#08162980;color:white;text-align:center;pointer-events:none}
.vCue strong{font-size:58px;line-height:1.2}
.vMix{padding:12px 18px}
.vLine{justify-content:space-between;min-width:0}
.vLine>input[type=range]{height:20px;min-height:20px;flex:1;margin:0}
.vMix .vLine{color:var(--muted);font-size:12px}
.vMix .vFlex{margin-top:8px}
.vocal .vAction{background:var(--nav);color:var(--inverse);border:1px solid var(--line);min-height:43px}
.vocal .vAction:hover{filter:brightness(1.14);background:var(--nav);color:var(--inverse)}
.vocal .vSoft{background:var(--wash);color:var(--blue)}
.vMessage{font-size:13px;min-width:0;overflow-wrap:anywhere;color:var(--muted)}
.vLevel{margin-left:auto;display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12px;white-space:nowrap}
.vLevel i{display:block;width:76px;height:12px;background:var(--line);mask:repeating-linear-gradient(90deg,#000 0 4px,transparent 4px 6px)}
.vLevel u{display:block;height:100%;width:0;background:var(--hit)}
.vPanel{min-height:0;position:relative}
.vInner{position:absolute;inset:0;padding:19px;overflow:auto;scrollbar-width:thin}
.vocal h3{font-size:17px;line-height:1.4}
.vocal p{font-size:13px;color:var(--muted);line-height:1.65}
.vPanel hr{height:1px;background:var(--line);border:0;margin:15px 0}
.vPanel .vTiny,.vTiny{font-size:12px;color:var(--muted)}
.vPanel label,.vCard label{font-weight:500;gap:6px}
.vPanel fieldset{border:none;margin:0;padding:0;min-width:0}
.vPanel fieldset:disabled{opacity:.88}
.vField{display:grid;gap:6px;margin-top:12px}
.vPanel :is(input[type=number],select){width:100%;max-width:100%;padding:0 9px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}
.vPanel .vLine label{flex:1}
.vPanel input[type=checkbox],.vMix input[type=checkbox]{width:16px;height:16px;min-height:16px;margin:0}
.vPanel .vTiny button,.vPanel button.vTiny,.vCard button.vTiny{min-height:26px;padding:0 5px;font-size:12px;color:var(--blue)}
.vPanel .vDuo{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
.vPanel .vDuo button{border:1px solid var(--line)}
.vPanel .vDuo button[aria-pressed=true]{background:var(--wash);border-color:var(--blue);color:var(--blue)}
.vPanel .vDrop{display:flex;flex-direction:column;gap:4px;padding:15px 4px;border:1.5px dashed var(--blue);border-radius:14px;background:var(--wash);color:var(--blue);cursor:pointer;text-align:center}
.vDrop.drag{outline:3px solid var(--blue)}
.vDrop b{font-size:15px}.vDrop svg{margin-bottom:3px}
.vDrop input{position:absolute;opacity:0;width:1px;pointer-events:none}
.vDrop:focus-within{outline:2px solid var(--blue)}
.vocal .vWide{width:100%;margin:10px 0}
.vRing{width:105px;height:105px;border-radius:50%;background:conic-gradient(var(--hit) var(--value),var(--wash) 0);display:grid;place-items:center;flex:none}
.vRing div{background:var(--surface);display:grid;place-content:center;text-align:center;height:92px;width:92px;border-radius:50%}
.vRing b{font-size:30px;line-height:1.2}
.vStats{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:14px 0}
.vStats span{background:var(--wash);border-radius:10px;padding:8px 11px;font-size:12px;color:var(--muted)}
.vStats b{display:block;font-size:18px;color:var(--ink)}
.vPanel .vWeak{width:100%;border-bottom:1px solid var(--line);border-radius:0;justify-content:space-between;padding:0 3px;font-size:13px}
.vPanel .vWeak span{color:var(--bad)}
.vCard{z-index:3;position:absolute;top:35%;left:50%;transform:translateX(-50%);width:min(94%,394px);padding:18px;box-shadow:0 20px 80px #00132948;max-height:65%;overflow:auto}
.vCard h3{color:var(--dot)}
.vCard .vStats{grid-template-columns:repeat(3,1fr)}
.vCard .vFlex>*{flex:1}
.vMix .vGains{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:7px}
.vGains label{font-size:12px;white-space:nowrap}
.vGains input[type=range]{flex:1;width:50%;min-height:20px}
.vPill{padding:4px 10px;border-radius:22px;color:var(--bad);background:color-mix(in srgb,var(--bad) 10%,var(--surface));font-weight:bold;font-size:12px}
.vMeter{padding:18px 0;text-align:center;color:var(--blue)}
.vMeter strong{display:block;font-size:48px;line-height:1.2}
.vMeter b{display:block;margin-bottom:9px;font-size:17px}
.vLiveBar{height:10px;margin:18px 0 8px;background:var(--line);border-radius:12px;overflow:hidden}
.vLiveBar i{display:block;height:100%;background:var(--hit)}
.vMobile{display:none}
.vocal{--v-cue:#ff7c84}
.vLevel i,.vLiveBar{mask:none;position:relative;overflow:visible}
.vLevel i:after,.vLiveBar:after{content:"";position:absolute;left:var(--gate);top:-4px;bottom:-4px;width:3px;box-shadow:0 0 0 1px var(--surface);background:var(--bad);border-radius:2px}
.vocal:not(.above) :is(.vLevel u,.vLiveBar i){background:var(--muted);opacity:.58}
.vocal.above :is(.vLevel i,.vLiveBar):after{background:var(--hit)}
#vGateBox{margin:12px 0}
#vGate{display:block;width:100%;margin:0;min-height:28px}
#vGateValue,#vEntry{font-weight:700;color:var(--blue);font-size:13px}
#vAlign{margin-top:12px;border-bottom:1px solid var(--line)}
.vRecording{position:relative;overflow:hidden}
.vRecording i{position:absolute;inset:8px auto 8px 0;width:2px;background:white;box-shadow:0 0 0 1px #142439;pointer-events:none}
#vWave{display:block;background:var(--v-bg);width:100%;height:120px;touch-action:none;cursor:crosshair;margin:8px 0;border-radius:6px}
#vZoom{width:78px;font-size:13px;min-height:32px}
.vSteps{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:8px 0}
.vSteps button,#vAlign .vDuo button{padding:0 3px;font-size:13px}
.vSteps button{color:var(--blue);background:var(--wash)}
#vFirst{margin-top:5px}
#vVerify{margin:0}
#vMark:enabled{background:var(--nav);color:var(--inverse)}
#vPending{color:var(--blue)}
@media(max-width:980px){
 .vBody{grid-template-columns:minmax(0,1fr) 286px;gap:10px;padding:10px}
 .vInner{padding:14px}.vMain{gap:10px}.vBar{gap:8px;padding:8px 12px}.vLegend{gap:6px}
 .vLegend span:before{margin-right:3px}
 .vScore .notehead[data-note]{stroke-width:2}
 .vTop .vLocal{display:none}.vTop button:last-child{margin-left:auto}
 .vMix .vFlex{flex-wrap:wrap}.vMessage{width:100%;order:5}
}
@media(max-width:760px){
 .vocal .vTop{gap:9px;padding:8px 10px}.vTop strong{font-size:16px}.vTop #vTheme span{display:none}.vTop .vTitle{padding-left:9px;font-size:13px}
 .vTop button{padding:0 8px}
 .vMobile{display:flex}
 .vBody{display:block;min-height:570px;position:relative}
 .vMain{height:100%;grid-template-rows:minmax(140px,.74fr) minmax(180px,1fr) auto}
 .vMain.big{grid-template-rows:137px 1fr auto}.vMain.big .vLegend{display:none}
 .vPanel{display:none;position:absolute;inset:6px 9px auto;max-height:96%;overflow:auto;z-index:5;box-shadow:0 24px 70px #0005}
 .vPanel.shown{display:block}.vInner{position:static;overflow:visible}
 .vMix{padding:9px 10px}.vMix .vFlex{gap:6px}.vMix button{font-size:13px;padding:0 9px}
 .vBar{flex-wrap:wrap;gap:7px}.vLegend{width:100%;margin:0;justify-content:space-between}
 .vBar b{font-size:13px}.vBar .vPosition{margin-left:auto}
 .vKey{font-size:11px}.vGuide .vBar button{padding:0 7px;font-size:12px}
 .vLevel i{width:44px}.vLevel span{display:none}
 .vCard{top:34%;max-height:64%;padding:13px}
 .vCard .vFlex button{font-size:13px;padding:0 5px}
 .vGains label{gap:4px}.vMix .vGains{gap:8px}
}
`,Ee={accurate:"精准",sharp:"略偏高 ↑",flat:"略偏低 ↓",high:"明显偏高 ↑",low:"明显偏低 ↓",early:"抢拍",late:"拖拍",missing:"漏唱",breath:"换气偏长",short:"时值偏短",long:"时值偏长",elastic:"弹性节奏"},pe=n=>n===null?"—":(n>0?"+":"")+n,_e=n=>n.issues.length?n.issues.map(L=>Ee[L]).join(" · "):n.neutral?Ee.elastic:Ee.accurate,et=n=>n.mode==="strict"?"严格卡拍":"合唱弹性",ye=n=>"第 "+n.from+(n.from===n.to?"":"–"+n.to)+" 节";function kt(n,L,t,b,S,m){const w=document.createElement("canvas");w.width=1200,w.height=1520;const k=w.getContext("2d"),a="#102c48",i="#52677c",l="#f7ca73",u="#046952";function F(y,C,c,g,E,G=24){k.fillStyle=E,k.beginPath(),k.roundRect(y,C,c,g,G),k.fill()}function x(y,C,c,g,E=a,G=!1,h=1030){k.font=(G?"bold ":"")+g+'px "Microsoft YaHei",sans-serif',k.fillStyle=E,k.fillText(y,C,c,h)}F(0,0,1200,1520,"#f6f5ed",0),F(0,0,1200,370,a,0);for(let y=0;y<5;y++)k.strokeStyle="#ffffff24",k.lineWidth=3,k.beginPath(),k.moveTo(660,80+22*y),k.bezierCurveTo(840,-40+22*y,980,280+22*y,1240,100+22*y),k.stroke();x("蓝海合唱团    /    作业自测",76,95,35,l,!0),x(n,74,210,69,"white",!0),x(L+"     ·     "+ye(t)+"     ·     "+et(b)+"模式",77,292,34,"#cce0f0"),F(68,416,1064,398,"#fff"),x("综合得分",124,504,34,i),x(String(b.total),115,665,122,u,!0,325),x("音准 65%  +  节奏 35%",124,747,26,i);for(const[y,C]of["pitch","rhythm","breathing","stability"].entries()){const c=551+y%2*285,g=509+Math.floor(y/2)*156;x(["音准","节奏","呼吸参考","稳定度参考"][y],c,g,28,i),x(String(b[C]),c,g+78,58,a,!0)}const v=Qe(b,m);v&&x(v,78,865,31,u,!0),x("重点练习",77,920,44,a,!0),x("校准偏移  "+pe(b.latencyMs)+" ms",795,920,26,i),b.weakBars.length||x("本次未发现明显偏差。",78,1025,33,u),b.weakBars.slice(0,5).forEach((y,C)=>{const c=970+80*C;F(74,c,1050,68,C%2?"#f6f5ed":"#e7ebea",12),x("第 "+y.bar+" 节",102,c+46,31,a,!0),x(_e(b.notes[y.indices[0]]),337,c+45,28,i,!1,515),x(y.indices.length+" 个提示",920,c+45,27,i)}),x("合唱练习台   /   本地自测记录",76,1455,27,i),x(S.toLocaleString("zh-CN",{hour12:!1}),751,1455,26,i),w.toBlob(y=>{if(!y)return;const C=document.createElement("a"),c=URL.createObjectURL(y);C.href=c,C.download="作业自测-"+n+"-"+L+"-"+t.from+"-"+t.to+".png",C.click(),setTimeout(()=>URL.revokeObjectURL(c),1500)},"image/png")}const De=n=>[Math.floor(n/60),Math.floor(n%60)].map(L=>String(L).padStart(2,"0")).join(":"),Mt=["羊皮纸乐谱","深夜音频工作站","深海蓝韵","珊瑚暮色","酸液霓虹","午夜爵士俱乐部"],St={back:"M20 12H4L11 5M4 12l7 7",mic:"M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v4M9 22h6",file:"M12 17V3L6 9M12 3l6 6M3 15v5h18v-5",expand:"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",play:"M6 4l13 8-13 8z",theme:"M12 3a9 9 0 1 0 0 18c6 0-1-7 5-7 7 0 3-11-5-11ZM7 10v1m4-5v1m5 0v1",download:"M12 2v14l-6-6m6 6 6-6M3 16v5h18v-5",loop:"M4 11V7h15l-4-4m5 10v4H5l4 4"},_=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+St[n]+'"/></svg>',Ct=`
<style>${wt}</style>
<div class="vTop"><button id="vExit" aria-label="返回练唱">${_("back")}练唱</button><strong>作业自测</strong>
 <span class="vTitle"></span><span class="vLocal">仅在本机处理 · 录音不上传</span>
 <button id="vTheme" aria-label="切换主题">${_("theme")}<span></span></button></div>
<div class="vBody"><div class="vMain">
 <section class="vPaper">
  <div class="vBar"><b id="vPart"></b><span class="vPosition"></span>
    <div class="vLegend" hidden><span data-tint="hit">精准</span><span data-tint="warn">轻微偏差</span><span data-tint="error">跑调 / 漏唱</span><span data-tint="free">自由节奏</span></div>
  </div>
  <div class="vScore" aria-label="目标声部五线谱"><i class="vCursor" hidden></i><div class="vRail"></div></div>
 </section>
 <section class="vGuide">
  <div class="vBar"><b>音高引导</b><div class="vGuideInfo"><span class="vKey" style="--dot:var(--v-line)">目标音</span><span class="vKey" style="--dot:var(--v-ok)">我的声音</span>
    <span id="vCueText" role="status" hidden></span></div>
    <button id="vExpand" aria-pressed="false">${_("expand")}<span>放大</span></button></div>
  <div class="vCanvas"><canvas id="vGuide" aria-label="标准音高与我的音高轨迹，点击可定位"></canvas>
   <div class="vCue" hidden><strong></strong>准备起唱</div>
  </div>
 </section>
 <div class="vMix">
   <div class="vLine"><time id="vTime">00:00</time><input id="vSeek" type="range" min="0" step=".001" aria-label="自测进度" value="0"><time id="vDuration"></time></div>
   <div class="vFlex"><button class="vAction" id="vPlay"></button><button class="vSoft" id="vStart"></button>
   <button class="vMobile vSoft" id="vShow">设置</button>
   <span class="vMessage" role="status"></span><div class="vLevel"><span>电平</span><i><u></u></i></div></div>
   <div class="vGains" hidden>
    <label><input type="checkbox" id="vMineOn" checked>人声<input aria-label="录音音量" type="range" id="vMine" min="0" max="120" value="95"></label>
    <label><input type="checkbox" id="vBandOn" checked>伴奏 / 范唱<input aria-label="伴奏音量" type="range" id="vBand" min="0" max="120" value="70"></label>
   </div>
 </div>
 <section class="vCard" role="region" aria-label="逐音诊断" hidden></section>
</div>
<section class="vPanel"><div class="vInner">
<div class="vLine"><h3 id="vHeading">自测设置</h3><button class="vMobile vTiny" id="vHide">收起</button></div>
<label class="vEncourage"><input type="checkbox" id="vEncourage" checked>鼓励语（正反馈）</label>
<div id="vSetup">
 <fieldset id="vFields">
 <div class="vField"><label for="vLane">目标声部</label><select id="vLane"></select></div>
 <div class="vField"><div class="vLine">练习小节<button id="vAll" class="vTiny">选择整曲</button></div>
 <div class="vLine"><input type="number" id="vFrom" min="1" aria-label="起始小节">至<input type="number" id="vTo" min="1" aria-label="结束小节"></div></div>
 <div class="vField"><label for="vMode">节奏评分</label><select id="vMode"><option value="rubato">合唱弹性模式</option><option value="strict">严格卡拍模式</option></select></div>
 <div class="vField"><label for="vBreath">循环呼吸容错</label><select id="vBreath"><option value="relaxed">宽松</option><option selected value="standard">标准</option><option value="strict">严格</option></select></div>
 <div class="vField"><div class="vLine"><label><input type="checkbox" id="vModel" checked>模范唱</label><label><input type="checkbox" id="vPiano" checked>钢琴伴奏</label></div></div>
 <div class="vField"><div class="vLine">延迟校准 <label style="flex:none"><input type="checkbox" id="vAuto" checked>自动估计</label></div>
 <label id="vOffset" hidden><input id="vLatency" type="number" min="-1000" max="1000" step="1" value="0">ms</label></div>
 <hr><h3>录音来源</h3>
 <div class="vDuo"><button id="vMic">${_("mic")} 开麦</button><button id="vUpload">${_("file")} 录音文件</button></div>
 <div id="vGateHome"><div id="vGateBox">
 <div class="vLine"><label for="vGate">人声噪声门</label><b id="vGateValue"></b></div>
 <input id="vGate" type="range" min="-60" max="-20" value="-48" step="1">
 <div class="vLine vTiny"><span>−60 · 轻声</span><span>−20 · 强过滤</span></div>
 <div id="vMonitor"><div class="vLiveBar"><i></i></div><p id="vLevelText"></p></div>
 </div></div>
 <div id="vMicInfo">
 <button id="vCalibrate" class="vSoft vWide">测环境底噪（1.5 秒）</button>
 <p id="vNoise" role="status">测量时请保持安静。录音时请戴好耳机。</p>
 <div class="vField"><label for="vCount">起唱准备</label><select id="vCount"><option value="bar">1 小节预备拍（按曲速与拍号）</option><option value="seconds">3 秒倒数</option></select><p id="vTempo"></p></div>
 <button class="vAction vWide" id="vRecord">${_("mic")} 开始录音</button></div>
 <div id="vFileInfo"><label class="vDrop">${_("file")}<b>点选或拖入录音</b><span class="vTiny">WAV · MP3 · M4A · WebM · OGG</span><input type="file" id="vFile" accept="audio/*,.wav,.mp3,.m4a,.webm,.ogg"></label>
 <p id="vPrivacy" style="margin-top:9px"></p></div>
 </fieldset>
</div>
<fieldset id="vAlign" hidden>
 <div class="vLine"><strong>录音进拍</strong><output id="vEntry"></output></div>
 <div class="vRecording"><i hidden></i><canvas id="vWave" tabindex="0" role="slider" aria-label="录音进拍时间，左右键微调" aria-valuemin="0"></canvas></div>
 <div class="vLine"><span class="vTiny">拖动红线 · 虚线为门槛</span>
 <select id="vZoom" aria-label="波形缩放"><option value="1">全览</option><option value="4">4×</option><option value="16">16×</option><option value="64">64×</option><option value="256">256×</option></select></div>
 <div class="vSteps"><button data-step="-50">-50ms</button><button data-step="-10">-10ms</button><button data-step="10">+10ms</button><button data-step="50">+50ms</button></div>
 <select id="vAnchor" aria-label="进拍锚点"><option value="first-note">对准本声部首个发声音符</option><option value="bar-start"></option></select>
 <p id="vFirst"></p>
 <div class="vDuo"><button id="vRaw">试听原录音</button><button id="vMark" disabled>就在这里进拍</button></div>
 <button class="vSoft vWide" id="vVerify">试听前 3 秒叠听验证</button>
 <div id="vGateReview"></div>
 <p id="vPending" role="status"></p>
 <div class="vDuo"><button id="vSnap">重新吸附</button><button class="vAction" id="vRescore">确认并重算</button></div>
 </fieldset>
 <div id="vResults" hidden></div>
<section id="vSinging" hidden>
 <hr><div class="vLine"><b id="vLaneTitle"></b><span class="vPill">● 麦克风已开启</span></div>
 <div class="vMeter"><b id="vSyllable"></b><strong id="vPitch"></strong><span class="vTiny">当前目标音</span></div>
 <div id="vGateLive"></div><hr>
 <h3>跟随引导线</h3><p style="margin:10px 0">横条越高，音越高。跟着指针唱到横条末端，注意保持气息平稳。</p>
 <p>如果需要换气，可在长音中段短暂换气。结束后查看音准、节奏与呼吸表现。</p>
 <button id="vFinish" class="vWide vAction">结束录音并评分</button>
</section>
</div></section></div>`;function Lt(n,L,t,b,S){const m=n.piece,w=nt(m);if(!w.length)throw Error("本谱没有可自测的声部");const k=document.querySelector(".studio"),a=document.createElement("section");a.className="vocal",a.innerHTML=Ct,a.setAttribute("aria-label","单人作业自测"),document.querySelector("#app").append(a),k.inert=!0;const i=e=>a.querySelector(e),l=e=>i("#v"+e),u=e=>i("#v"+e),F=i("#vLane"),x=l("From"),v=l("To"),y=l("Seek"),C=i(".vMain"),c=i(".vPanel"),g=i(".vCard"),E=i(".vMessage"),G=yt(i(".vScore"),t,m,Oe),h=xt(i("#vGuide"),Be),O=i("#vFields"),W=i("#vResults"),p=m.score.bars.length,z=m.score.title;let o,A=[],d,T,H=new AbortController,D,I,$=0,Y=0,le=0,ce=new Date,ee=!L.microphone,fe=!1,te=!0,J=!0,ne=!1,X=!1,ie=!1;const U=l("Gate"),ue=i("#vAlign"),V=mt(i("#vWave"),Ie);let r="idle";const M=l("Encourage"),P=i("#vCueText");try{M.checked=localStorage.getItem("vocalEncourage")!=="false"}catch{}let j=ge(),Z=0,Q=0;function se(){clearTimeout(Q),P.hidden||(P.hidden=!0,P.textContent="")}function de(){W.querySelector(".vClosing")?.remove();const e=d&&Qe(d,M.checked);if(!e)return;const s=document.createElement("p");s.className="vClosing",s.textContent=e,W.querySelector(".vStats").before(s)}M.onchange=()=>{try{localStorage.setItem("vocalEncourage",String(M.checked))}catch{}se(),j=ge(j),Z=I?.frames.length??0,de()};function Ae(){if(!I||!M.checked||Z>=I.frames.length)return;const e=(we().latencyMs??0)/1e3,s=performance.now();for(;Z<I.frames.length;){const f=I.frames[Z++],{state:R,cue:B}=gt(j,o.notes,{...f,time:f.time-e},s);j=R,B&&(P.textContent=B.text,P.hidden=!1,Q=window.setTimeout(se,2200))}}const ve=()=>w[Number(F.value)],we=()=>({gateDb:+U.value,mode:l("Mode").value==="strict"?"strict":"rubato",breath:l("Breath").value,...l("Auto").checked?{}:{latencyMs:l("Latency").valueAsNumber}}),We=()=>{i("#vTheme span").textContent=Mt[Number(document.body.dataset.theme)],V.draw(),te=!0},He=new MutationObserver(We);if(He.observe(document.body,{attributes:!0,attributeFilter:["data-theme"]}),We(),i(".vTitle").textContent=z,w.forEach((e,s)=>F.add(new Option(e.name,String(s)))),F.selectedIndex=Math.max(0,w.findIndex(e=>e.staffId===n.state.lyric)),x.max=v.max=String(p),x.value="1",v.value=String(p),n.state.enabled&&n.state.loop){const e=m.plan.map.spans.filter(s=>s.end>n.state.loop.a&&s.start<n.state.loop.b);e.length&&(x.value=String(Math.min(...e.map(s=>s.barIndex))+1),v.value=String(Math.max(...e.map(s=>s.barIndex))+1))}const Re=m.plan.tracks.some(e=>e.hand);l("Piano").checked=Re,l("Piano").disabled=!Re,Re||(l("Piano").parentElement.title="此曲没有钢琴声部");function ae(e){c.classList.toggle("shown",e),e&&(c.scrollTop=0,i(".vInner").scrollTop=0)}function q(e){E.textContent=e}function oe(){const e=r!=="idle",s=r==="recording";ue.hidden=!ne,ue.disabled=r==="loading"||r==="scoring";const f=i("#vGateBox"),R=i(ne?"#vGateReview":s?"#vGateLive":"#vGateHome");f.parentElement!==R&&R.append(f),i("#vMonitor").hidden=ee||ne,i(".vRecording i").hidden=!X&&!ie,u("Mark").disabled=!X||!D,u("Raw").textContent=X?"停止试听":"试听原录音",u("Verify").textContent=ie?"停止叠听":"试听前 3 秒叠听验证",O.disabled=e,y.disabled=s||r==="loading"||!J,u("Play").disabled=!J,u("Play").innerHTML=e?s?"结束录音":r==="playing"?"暂停":"取消":_("play")+(d?"叠听对比":"试听"),u("Start").innerHTML=d?"重新自测":ee?_("file")+"选录音":_("mic")+"开麦",u("Start").disabled=e||!J,u("Show").textContent=ne?"对齐 / 成绩":d?"成绩":"设置",i(".vGains").hidden=!d,i(".vLegend").hidden=!d,s||(i(".vCue").hidden=!0),i("#vSetup").hidden=!!d||s,W.hidden=!d,i("#vSinging").hidden=!s,i("#vLaneTitle").textContent=ve().name,i("#vHeading").textContent=d?"练习报告":s?"实时跟唱":"自测设置",a.dataset.state=r,te=!0}function me(e){ee=e||!L.microphone,u("Mic").disabled=!L.microphone,u("Mic").setAttribute("aria-pressed",String(!ee)),u("Upload").setAttribute("aria-pressed",String(ee)),i("#vMicInfo").hidden=ee,i("#vFileInfo").hidden=!ee,i("#vPrivacy").textContent=L.microphone?"文件仅在本机解码，不会上传。":"当前环境推荐使用录音文件，本地评分不上传。",oe()}function N(){r==="measuring"&&(i("#vNoise").textContent="测量已停止"),se(),j=ge(j),Z=0,H.abort(),H=new AbortController,D?.stop(),I?.stop(),D=void 0,I=void 0,r="idle",X=ie=!1,Fe(0),oe()}function ke(e){fe||(N(),q(e instanceof Error?e.message:String(e)),ae(!1))}function Me(){N(),g.hidden=!0,W.replaceChildren(),d=void 0,T=void 0,ne=!1,V.load(),$=0;try{if(!x.validity.valid||!v.validity.valid||!x.value||!v.value||+x.value>+v.value)throw Error("请填入有效的起止小节");o=ft(m.score,{...ve(),from:+x.value,to:+v.value,speed:n.state.rate}),i("#vTempo").textContent=o.count.beats+"/"+o.count.unit+" 拍 · ♩ = "+o.tempo[0].beats[0].bpm.toFixed(1)+" · "+o.speed+"×",A=at(m,o),G.reset(o),h.reset(o,A),J=o.notes.length>0,q(J?ye(o)+" · "+o.notes.length+" 个音":"所选声部在此区间没有发声音符"),i("#vPart").textContent=ve().name,y.max=String(o.duration),i("#vDuration").textContent=De(o.duration)}catch(e){J=!1,q(String(e))}oe()}function Be(e){!J||r==="recording"||r==="scoring"||r==="loading"||(D&&(N(),q(d?"点选彩色音头查看诊断":ye(o))),$=Math.min(o.duration,Math.max(0,e)),g.hidden=!0,G.select(-1),te=!0)}function Ne(){d&&D?.mix({voice:l("MineOn").checked?+l("Mine").value/100:0,backing:l("BandOn").checked?+l("Band").value/100:0})}async function Se(e=!1,s=$,f=o.duration){if(!J||r!=="idle")return;if(e&&!l("Auto").checked&&(!l("Latency").value||!l("Latency").validity.valid)){q("手动延迟请填入 −1000 至 1000 ms 的整数");return}N(),ae(!1),g.hidden=!0,r="loading",oe(),q(e?"正在准备麦克风…":"正在准备声音…");const R=H.signal;$=e||s>=f-.03?0:s,Y=f;try{if(e){const K=await L.record(o,R,+U.value);if(R.aborted){K.stop();return}I=K}const B=await L.listen(o,{from:$,until:Y,model:l("Model").checked,piano:l("Piano").checked,latency:d?.latencyMs??0,...T?{audio:T}:{}},R,e?l("Count").value==="bar"?o.count:3:void 0);if(R.aborted){B.stop();return}D=B,I?.arm(B.origin),Ne(),r=e?"recording":"playing",q(e?"准备起唱":d?"叠听中 · 已校准 "+pe(d.latencyMs)+" ms":"试听中 · "+ye(o)),oe()}catch(B){R.aborted||(e&&me(!0),ke(B))}}function ze(){if(!I||!D||D.time()<.1){N(),q("已取消录音");return}const e=I.frames,s=I.finish();N();try{qe(ht(o,e,we()),s)}catch(f){ke(f)}}async function Ce(e,s=!!e){if(!J||r!=="idle")return;if(!l("Auto").checked&&(!l("Latency").value||!l("Latency").validity.valid)){q("请检查手动延迟值");return}N(),r="scoring",oe(),q(e?"正在本机解码并评分…":"正在本机重新评分…"),e&&ae(!1);const f=H.signal;try{const R=e?await e.arrayBuffer():T;f.throwIfAborted(),e&&(l("Anchor").value="first-note",l("Zoom").value="1");const B=we(),K=l("Anchor").value==="bar-start"?"bar-start":"first-note";(!e||l("Auto").checked)&&(B.entrySec=s?"auto":V.entry()),e||delete B.latencyMs;const re=await L.file(R,o,{...B,anchor:K},f);if(f.aborted)return;ne=!0,e&&V.load(re.audio);const he=o.notes[0],{q:Pe}=Je(o,m,he.start),it=1+Pe*m.score.bars[he.bar-1].unit/4;i("#vAnchor option:last-child").textContent="对准所选第 "+o.from+" 节第 1 拍",i("#vFirst").textContent="本声部首音在第 "+he.bar+" 节第 "+Number(it.toFixed(2))+" 拍",qe(re.report,re.audio),V.set(re.report.entrySec??Math.max(0,re.report.latencyMs/1e3+he.start)),i("#vPending").textContent=B.entrySec==="auto"&&re.report.entrySec===null?"未找到持续发声，请降低门槛或手动打点。":s?"已定位进拍，可试听核对。":"已按红线重新评分。",e||(ae(!0),i("#vResults .vRing").scrollIntoView({block:"nearest"}))}catch(R){f.aborted||ke(R)}}function qe(e,s){N(),T=s,d=e,ce=new Date,$=o.notes[0].start,G.report(e),h.reset(o,A,e),W.innerHTML=`<div class="vFlex" style="margin:16px 0">
      <div class="vRing" style="--value:${e.total}%"><div><b>${e.total}</b><span class="vTiny">总分</span></div></div>
      <div><b>${et(e)}模式</b><p>${ye(o)}</p><p>校准 ${pe(e.latencyMs)} ms</p></div></div>
      <div class="vStats">${["音准 · 65%","节奏 · 35%","呼吸参考","稳定度参考"].map((f,R)=>"<span>"+f+"<b>"+[e.pitch,e.rhythm,e.breathing,e.stability][R]+"</b></span>").join("")}</div>
      <button class="vWide vAction" id="vPng">${_("download")}导出 PNG 成绩单</button>
      <hr><h3>薄弱小节</h3><p>${e.weakBars.length?"按失分排序，点选查看诊断":"本次没有明显偏差。"}</p>
      ${e.weakBars.map(f=>'<button class="vWeak" data-index="'+f.indices[0]+'">第 '+f.bar+" 节<span>"+f.indices.length+" 个提示　›</span></button>").join("")}
      <button class="vSoft vWide" id="vAgain">重新自测</button>`,de(),u("Png").onclick=()=>kt(z,ve().name,o,e,ce,M.checked),u("Again").onclick=Ve,W.querySelectorAll("[data-index]").forEach(f=>f.onclick=()=>Oe(Number(f.dataset.index))),q("点选彩色音头查看诊断"),ae(!1),i(".vInner").scrollTop=0,oe()}function Ve(){Me(),ae(!0)}function Oe(e){if(!J||!["idle","playing"].includes(r)||(Be(o.notes[e].start),G.select(e),!d))return;ae(!1);const s=d.notes[e],f=d.latencyMs,R=s.neutral?"速度偏离约 "+pe(s.speedPercent)+"%，属于自由处理，不扣分。":s.status==="missing"?"未检测到足够的有效发声。":s.gapMs>40?"中段断口 "+s.gapMs+" ms，"+(s.issues.includes("breath")?"超出换气容差。":"已按换气容错处理。"):"实唱时值 "+s.durationMs+" ms · 已校准 "+pe(f)+" ms";g.dataset.tint=Ye(s),g.innerHTML=`<div class="vLine"><b>第 ${s.bar} 节 · 第 ${s.occurrence} 遍　${$e(s.midi)}</b><button id="vDismiss" class="vTiny" aria-label="关闭诊断">关闭 ×</button></div>
      <h3>${_e(s)}</h3>
      <div class="vStats"><span>音分偏差<b>${pe(s.cents)}</b></span><span>起音 ms<b>${pe(s.onsetMs)}</b></span><span>速度 %<b>${pe(s.speedPercent)}</b></span></div>
      <p>${R}</p><div class="vFlex" style="margin-top:12px"><button class="vAction" id="vCompare">${_("play")}叠听对比</button>
      <button class="vSoft" id="vRepeat">${_("loop")}小节循环重练</button></div>`,g.hidden=!1,u("Dismiss").onclick=()=>{g.hidden=!0,G.select(-1)};const B=o.tempo.find(K=>K.playIndex===s.playIndex);u("Compare").onclick=()=>void Se(!1,B.start,Math.max(B.end,s.end)),u("Repeat").onclick=()=>{const K=ot(m,s.playIndex);Te(),n.change({loop:K,enabled:!0,second:K.a,part:m.plan.tracks.find(re=>re.staffId===o.staffId).id,lyric:o.staffId,mode:"practice",rate:1}),window.dispatchEvent(new Event("reader-mode")),n.toggle()}}function Ie(){ie&&(N(),q("已停止叠听"));const e=Math.round(V.entry()*1e3);i("#vEntry").textContent=(e/1e3).toFixed(3)+" 秒 · "+e+" ms",i("#vPending").textContent="设置已变动，请确认并重算。"}function Fe(e){const s=20*Math.log10(e),f=s>+U.value,R=Math.max(0,Math.min(100,(s+72)*100/72))+"%";i(".vLevel u").style.width=R,i(".vLiveBar i").style.width=R,a.classList.toggle("above",f);const B=e?(f?"超过门槛":"低于门槛")+" · "+Math.round(s)+" dBFS":"等待输入";i("#vLevelText").textContent!==B&&(i("#vLevelText").textContent=B)}function Ge(){i("#vGateValue").textContent=U.value+" dBFS",a.style.setProperty("--gate",(+U.value+72)*100/72+"%"),I?.setGate(+U.value),Fe(I?.level()??0),V.gate(+U.value),ne&&Ie()}async function tt(){if(r!=="idle"||!L.microphone)return;N(),r="measuring",oe();const e=H.signal,s=i("#vNoise");s.textContent="请保持安静，正在测量环境底噪…";try{const f=await L.record(o,e,+U.value);if(e.aborted){f.stop();return}I=f;const R=performance.now()+3500;for(;f.levels.length<150;)if(await new Promise(K=>setTimeout(K,25)),e.throwIfAborted(),performance.now()>R)throw Error("输入中断，请重试");const B=ut(f.levels);N(),U.value=String(B),Ge(),s.textContent="测量完成，按稳态底噪 +6 dB 设置为 "+B+" dBFS。"}catch(f){e.aborted||(N(),s.textContent=String(f))}}async function je(e){const s=e?X:ie;if(N(),g.hidden=!0,s||!T){q("试听已停止");return}X=e,ie=!e;const f=H.signal,R=e||l("Anchor").value==="bar-start"?0:o.notes[0].start;Y=e?T.samples.length/T.rate:Math.min(o.duration,R+3),r="loading",oe();try{const B=await L.listen(o,{audio:T,from:R,until:Y,model:!e,piano:!e&&l("Piano").checked,latency:e?0:(V.entry()-R)*1e3},f);if(f.aborted){B.stop();return}D=B,r="playing",oe(),q(e?"原录音播放中，开口时点击打点":"从红线开始叠听")}catch(B){f.aborted||ke(B)}}U.oninput=Ge,Ge(),u("Calibrate").onclick=()=>void tt(),l("Zoom").onchange=()=>V.zoom(+l("Zoom").value),l("Anchor").onchange=Ie,ue.querySelectorAll("[data-step]").forEach(e=>{e.onclick=()=>V.set(V.entry()+Number(e.dataset.step)/1e3)}),u("Raw").onclick=()=>void je(!0),u("Verify").onclick=()=>void je(!1),u("Mark").onclick=()=>{D&&X&&(V.set(D.time()),N(),q("已标记进拍"))},u("Rescore").onclick=()=>{N(),Ce()},u("Snap").onclick=()=>{N(),Ce(void 0,!0)};function Ue(){if(!fe){if(I&&Fe(I.level()),D){const e=D.time();if(X||ie){const s=l("Anchor").value==="bar-start"?0:o.notes[0].start,f=V.position(X?e:V.entry()+e-s);i(".vRecording i").style.left=f+"%"}if(X?u("Raw").textContent="停止 "+Math.max(0,e).toFixed(2)+"s":$=Math.max(0,Math.min(Y,e)),I){e>=0&&Ae();const s=be(o.notes,K=>K.start<=$),f=o.notes[s],R=f&&$<f.end?$e(f.midi):"—",B=f&&$<f.end?A[s]||"延音":"休止";if(i("#vPitch").textContent!==R&&(i("#vPitch").textContent=R),i("#vSyllable").textContent!==B&&(i("#vSyllable").textContent=B),i(".vCue").hidden=e>=0||e<-(l("Count").value==="bar"?o.count.duration:3),e<0){const{beats:K,duration:re,interval:he}=o.count,Pe=l("Count").value==="bar"?Math.max(1,Math.floor((e+re)/he)+1)+" / "+K:String(Math.min(3,Math.ceil(-e)));i(".vCue strong").textContent!==Pe&&(i(".vCue strong").textContent=Pe)}else E.textContent!=="录音中 · 跟随金色指针"&&q("录音中 · 跟随金色指针")}e>=Y+(I?.35:0)&&(I?ze():(N(),q("播放结束"),$=0))}if(o&&(D||te)){te=!1;const e=o.tempo[Math.max(0,be(o.tempo,f=>f.start<=$))],s="第 "+e.bar+" 节 · 第 "+e.occurrence+" 遍";i(".vPosition").textContent!==s&&(i(".vPosition").textContent=s),G.draw($,!!D),h.paint($,I?.frames??[],d?.latencyMs??we().latencyMs??0),i("#vTime").textContent!==De($)&&(i("#vTime").textContent=De($)),y.value=String($)}le=requestAnimationFrame(Ue)}}const Ke=new ResizeObserver(()=>{te=!0});Ke.observe(i(".vCanvas")),u("Play").onclick=()=>{r==="recording"?ze():r!=="idle"?(N(),q("已暂停")):Se()},u("Start").onclick=()=>{d?Ve():ee?l("File").click():Se(!0)},u("Record").onclick=()=>void Se(!0),u("Finish").onclick=ze,u("Show").onclick=()=>ae(!0),u("Hide").onclick=()=>ae(!1),u("Mic").onclick=()=>me(!1),u("Upload").onclick=()=>me(!0),u("All").onclick=()=>{x.value="1",v.value=String(p),Me()},u("Theme").onclick=b,u("Expand").onclick=()=>{const e=C.classList.toggle("big");u("Expand").setAttribute("aria-pressed",String(e)),i("#vExpand span").textContent=e?"收起":"放大"},l("Auto").onchange=()=>{i("#vOffset").hidden=l("Auto").checked},y.oninput=()=>Be(+y.value);for(const e of[F,x,v])e.onchange=Me;for(const e of["MineOn","BandOn","Mine","Band"])l(e).oninput=Ne;const xe=i(".vDrop"),Le=l("File");Le.onchange=()=>{Le.files?.[0]&&Ce(Le.files[0]),Le.value=""},xe.ondragover=e=>{e.preventDefault(),xe.classList.add("drag")},xe.ondragleave=()=>xe.classList.remove("drag"),a.ondragover=e=>e.preventDefault(),a.ondrop=e=>{e.preventDefault(),xe.classList.remove("drag"),!d&&e.dataTransfer?.files[0]&&r==="idle"&&(me(!0),Ce(e.dataTransfer.files[0]))};function Xe(e){e.key!=="Escape"||document.querySelector("dialog[open]")||(g.hidden?c.classList.contains("shown")?ae(!1):r!=="idle"?(N(),q("已停止")):Te():g.hidden=!0)}function Ze(){document.hidden&&r!=="idle"&&(N(),q("离开页面，已停止自测"))}function Te(){fe||(fe=!0,N(),cancelAnimationFrame(le),Ke.disconnect(),He.disconnect(),window.removeEventListener("keydown",Xe),document.removeEventListener("visibilitychange",Ze),V.dispose(),G.dispose(),h.dispose(),a.remove(),k.inert=!1,S())}return u("Exit").onclick=Te,window.addEventListener("keydown",Xe),document.addEventListener("visibilitychange",Ze),Me(),me(ee),u("Exit").focus(),Ue(),Te}function qt(n,L,t,b,S){const m=rt(n,t.piece,L,k=>st(k,t.piece),lt),w=dt();try{return Lt(t,m,w,b,S)}catch(k){throw w.dispose(),k}}export{qt as open};
