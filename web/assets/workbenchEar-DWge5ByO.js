import{e as Se,i as ne,$ as n,r as Ae,c as he}from"./index-C8mTCuXC.js";import{e as Je}from"./excerpts-BJqdlUm6.js";import"./samples-CRPpyT9Q.js";import"./realtime-BonhMhIt.js";import"./graph-CLCQXm9S.js";import"./tempo-DCx-vBG7.js";import"./validate-C9ViX75W.js";import"./voices-BUCURvF2.js";import"./melody-DAxbyF_0.js";import"./compile-BD2_1IVh.js";import"./transport-YvnGDrT8.js";import"./concert-B90_dckG.js";const Ce=["","小二度","大二度","小三度","大三度","纯四度","三全音","纯五度","小六度","大六度","小七度","大七度","纯八度"],We=["C","D♭","D","E♭","E","F","G♭","G","A♭","A","B♭","B"],O=e=>We[e%12]+(Math.floor(e/12)-1),ie=e=>Math.floor(e/12)*7+"CDEFGAB".indexOf(O(e)[0]),U=e=>e==="exact"||e==="name",Ze=e=>e>0?"上行":"下行",ve={exact:"精确到八度",name:"只辨音名",melodic:"先后发声",harmonic:"同时发声"},Te=(e,o)=>Array.from({length:o-e+1},(d,c)=>e+c),ge=Te(55,79),Oe=ge.filter(e=>!O(e).includes("♭")),pe={basic:{name:"基础",tones:Oe.filter(e=>e>=60&&e<=72),black:!1},white:{name:"进阶",tones:Oe,black:!1},pro:{name:"专业",tones:ge,black:!0},wide:{name:"宽音域",tones:Te(36,84),black:!0},full:{name:"全琴",tones:Te(21,108),black:!0}},Me=e=>e.bank??(e.pro?"pro":"basic"),ae=e=>e.reference??(e.pro?"solo":"fixed");function Ve(e,o){const{tones:d,black:c}=pe[e],l=o==="random"?c?ge:d:[60];return{tones:d,references:l,combinations:d.length*l.length}}function ye(e,o,d,c){const l=new Set(o.slice(0,d)),s=new Map;for(const h of o.slice(0,e.length*2))s.set(h,(s.get(h)??0)+1);const a=e.filter(h=>!l.has(h)),v=h=>1/(1+(s.get(h)??0))**2;let u=c()*a.reduce((h,x)=>h+v(x),0);for(const h of a)if((u-=v(h))<0)return h;return a.at(-1)}function He(e,o,d,c,l=Math.random){const{tones:s,references:a}=Ve(o,d),v=c.filter(f=>f.rule===e&&Me(f)===o&&s.includes(f.last)),u=v.map(f=>f.last),h=e==="name",x=h?[...new Set(s.map(f=>f%12))]:s,b=ye(x,h?u.map(f=>f%12):u,Math.min(12,Math.floor(x.length/2)),l),A=h?s.filter(f=>f%12===b):[b],R=A.length===1?A[0]:ye(A,u,0,l),w=v.filter(f=>ae(f)==="random").map(f=>f.first),T=d==="random"?ye(a,w,2,l):60;return{rule:e,bank:o,reference:d,first:T,last:R,pro:pe[o].black}}function qe(e,o){const d=[],c=o?ge:pe.basic.tones;for(const l of c){if(U(e)){d.push({rule:e,pro:o,first:60,last:l});continue}for(const s of c){const a=Math.abs(l-s),v=Math.abs(ie(l)-ie(s));!a||a>12||e==="harmonic"&&s>l||(a===6?v!==3&&v!==4:v!==[0,1,1,2,2,3,3,4,5,5,6,6,7][a])||d.push({rule:e,pro:o,first:s,last:l})}}return d}function et(e,o,d){if(U(e))return He(e,o?"pro":"basic",o?"solo":"fixed",d?[d]:[]);const c=qe(e,o).filter(l=>l.rule!==d?.rule||l.pro!==d.pro||l.first!==d.first||l.last!==d.last);return c[Math.floor(Math.random()*c.length)]}function xe(e){if(U(e.rule))return{value:e.last};const o=Math.abs(e.last-e.first);return e.rule==="melodic"?{value:o,direction:Math.sign(e.last-e.first)}:{value:o}}function we(e,o){return U(e.rule)?O(o.value):(o.direction?Ze(o.direction):"")+Ce[o.value]}function Le(e,o){const d=xe(e),c=o.value-d.value,l=Math.abs(c);if(U(e.rule)){const v=!c||e.rule==="name"&&c%12===0,u=e.rule==="name"?l%12===6?Math.sign(c)*6:(c%12+18)%12-6:c,h=Math.abs(u),x=Math.floor(h/12),b=h%12,A=(x?(x===1?"一个":x+" 个")+"八度":"")+(x&&b?"又":"")+(b===1?"一个半音":b?b+" 个半音":""),R=v?c?"同名音，按本题规则算对。":"音高和八度都对了。":(e.rule==="name"?"按最近的同名音比较，":"")+(u>0?"高了":"低了")+A+"。";return{correct:v,detail:R}}const s=e.rule==="melodic"&&o.direction!==d.direction,a=c?(c>0?"宽了":"窄了")+l+" 个半音":"音程大小正确";return{correct:!s&&!c,detail:a+(s?"，方向相反。":"。")}}function Pe(e){let o,d=0,c=0,l=0,s=!1;const a=[];function v(u){if(s||!l)return;const h=U(e.rule);if(!Number.isInteger(u.value)||u.value<(h?21:1)||u.value>(h?108:12)||e.rule==="melodic"&&Math.abs(u.direction??0)!==1)return;const x={...u},{correct:b}=Le(e,x);if(o)a.push(x),o.corrected=b;else{const A=Date.now();o={version:1,at:A,id:A+"-"+Math.random().toString(36).slice(2),question:e,first:x,correct:b,retries:a,corrected:!1,replays:d,hints:c,assisted:c>0}}return s=!0,o}return{question:e,submit:v,hear(){l++&&d++,o&&(o.replays=d)},hint(){c++,o&&(o.hints=c)},retry(){o&&!o.correct&&!o.corrected&&(s=!1)},get replays(){return d},get hints(){return c},get review(){return s},get heard(){return l>0},get record(){return o}}}function tt(e,o,d){const c=(x,b,A=0,R=!1,w=.78)=>[{midi:x,at:A,duration:R?.95:.58},{midi:b,at:A+(R?0:w),duration:R?.95:.58}],l=x=>[{midi:x,at:0,duration:.75}],{first:s,last:a,rule:v}=e,u=U(v),h=v==="harmonic";if(o==="reference")return l(s);if(o==="swap")return c(a,s);if(o==="together")return c(s,a,0,!0);if(o==="hint")return u?[60,62,64,65,67,69,71,72].map((x,b)=>({midi:x,at:b*.34,duration:.25})):c(s,a,0,!1,1.25);if(o==="target")return u?l(a):c(s,a,0,h);if(o==="compare"&&d){if(u)return c(a,d.value,0,!1,1.04);const x=s+d.value*(d.direction??1);return[...c(s,a,0,h),...c(s,x,1.96,h)]}return u&&ae(e)==="solo"?l(a):c(s,a,0,h)}function ot(e){const{first:o,last:d,rule:c}=e,l=U(c)&&ae(e)==="solo",s=c==="harmonic",a=Math.abs(ie(o)-ie(d)),v=s&&a===1,u=(m,r,S)=>`<path d="M${m} ${S}H${r}" stroke="#5b7189" stroke-width="1.1"/>`,h=(m,r,S)=>`<text x="${m}" y="${r}">&#x${S};</text>`,x=(m,r)=>h(m,r?43:63,r?"E062":"E050"),b=m=>O(m).includes("♭"),A=d<55,R=d<36?-12:d>91?24:d>79?12:0,w=!l&&!s&&(A||R!==0),T=R===0?"":`<text x="${w?132:13}" y="19" style="font:italic bold 14px Georgia,serif">${R<0?"8vb":R===24?"15ma":"8va"}</text>`,f=(l?[d]:[o,d]).map((m,r)=>{const S=l||r===1,M=l?137:s?140+(r&&v?12:0):w?r?202:80:r?181:95,$=73-(ie(m-(S?R:0))-ie(S&&A?43:64))*5;let B="";for(let C=83;C<=$;C+=10)B+=u(M-11,M+11,C);for(let C=23;C>=$;C-=10)B+=u(M-11,M+11,C);const z=b(m)?h(M-19-(r&&s&&b(o)&&a<5?12:0),$,"E260"):r&&!s&&b(o)&&ie(o)===ie(m)?h(M-19,$,"E261"):"";return B+z+h(M-6,$,"E0A2")}).join("");return`<svg id="eScore" viewBox="0 0 240 113" role="img" aria-label="参考谱 · ${l?O(d):O(o)+(s?" 与 ":" 到 ")+O(d)}">
    ${[33,43,53,63,73].map(m=>u(6,234,m)).join("")}
    <path d="M234 33V73" stroke="#52617b" stroke-width="2"/>
    ${x(13,l&&A)}${w?'<path d="M117 33V73" stroke="#52617b"/>'+x(132,A):""}${T}${f}</svg>`}const it=`
@font-face{font-family:earMusic;src:url("vendor/Bravura.otf") format("opentype")}
.earOn :is(.wSheet,#wDock,#wSelect,#wMic,.wHead h1,#wSingStatus,.pStrip){display:none!important}
.earOn .wHead:after{content:"练耳";order:-1;letter-spacing:.08em;font-size:18px;font-weight:600}
.earOn .wHead #wExit{order:-2}
.earOn .pStage .pPitch{display:flex!important}
.earOn .pCase{margin-top:0}
.earOn .pStage .pControls{display:flex;position:static;background:none;padding:0}
.earOn .pKeys .pKey[data-ear]{outline:3px solid #56caff;outline-offset:-3px}
.earOn .pKeys .pKey[data-ear=ref]{outline-color:#1bb29f}
.earOn .pKeys .pKey[data-ear=target]{outline-color:#faad32;box-shadow:inset 0 -6px #cf8026,0 0 16px #ffc15866}
.earOn .pKeys .ivory[data-ear=target]:not([aria-pressed=true]){background:linear-gradient(#fffdf6,#fff0c0 50%,#ffcf61)}
.earOn .pKeys .ebony[data-ear=target]:not([aria-pressed=true]):before{background:linear-gradient(#835212,#ffbe42)}
.earOn .pKeys .ebony[data-ear=target]:not([aria-pressed=true]) span{color:#381f03;text-shadow:0 1px #ffdfa6}
.earOn .pMini [data-ear]{background:#38beff;z-index:3}
.earOn .pMini [data-ear=ref]{background:#50f5cd}
.earOn .pMini [data-ear=target]{background:#ffbd3e}
.earOn:has(.ePro) .pKeys em{display:none}
#eRoom{height:clamp(314px,45dvh,465px);overflow:auto;overscroll-behavior:contain;color:#edf8ff;
 border:1px solid #92d8ff3d;border-radius:20px;display:flex;flex-direction:column;
 background:radial-gradient(ellipse at 22% 55%,#197e912b,transparent 51%),linear-gradient(128deg,#103a58 0%,#0c2745 57%,#102644 100%);
 padding:0 clamp(15px,2vw,34px);scrollbar-color:#68bcd28c transparent;box-shadow:0 15px 45px #02183134;font-size:14px;line-height:1.45}
#eRoom [hidden]{display:none!important}
#eRoom .eTop,#eRoom .eActions,#eRoom .eFoot,#eDirection,.eTabs,.eOptions{display:flex;align-items:center;gap:9px}
#eRoom .eTop{padding:12px 0;border-bottom:1px solid #91cdff2e;gap:17px;flex:none}
#eRoom .eTabs{padding:3px;gap:3px;border-radius:13px;background:#031b33a6}
#eRoom :is(button,select){font-size:14px;border:1px solid #90cdee44;border-radius:11px;
 display:inline-flex;align-items:center;justify-content:center;gap:6px;color:#e7f7ff;background:#7acbff12;
 padding:0 15px;min-height:37px;font-family:inherit;font-weight:550;cursor:pointer;touch-action:manipulation}
#eRoom select{appearance:auto;padding:0 8px;color-scheme:dark;background-color:#143656}
#eRoom button:disabled{opacity:.45;cursor:default}
#eRoom button svg{width:18px;height:18px}
#eRoom .eTabs button,#eRoom #eBack{background:transparent;border:none;color:#b8d7ec}
#eRoom .eTabs button{min-height:34px}
#eRoom .eTabs button[aria-pressed=true]{background:#286383;color:#f2fcff}
#eRoom #eBack{margin-left:auto;padding:0 7px}
#eRoom button:not(:disabled):hover,#eRoom button.eSounding{border-color:#70dcec;background-color:#357395;color:white}
#eRoom button[aria-pressed=true]{background:#19596d;color:#a4ffe8;border-color:#63ddcd}
#eRoom :is(#eSubmit,#eNext,#ePlay){background:#92f4df;color:#07344a;border-color:#baffef;min-width:110px;font-weight:700}
#eRoom #ePlay{background:#a1dcff;border-color:#c9eeff}
#eRoom :is(#eSubmit,#eNext,#ePlay):not(:disabled):hover{filter:brightness(1.12)}
#eRoom .eBody{display:grid;grid-template-columns:1fr 1fr;flex:1;align-items:stretch;padding:12px 0}
.eListen,.eAnswer,#eTry,#eResult{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:10px;min-width:0}
#eTry,#eResult{gap:15px;width:100%}
.eAnswer{border-left:1px solid #a6d8fb2e;padding:0 3%}
#eScope,#eNotice,#eRoom .eFoot{font-size:13px;color:#b5d8ed;font-variant-numeric:tabular-nums}
#eRoom .eFoot{justify-content:space-between;padding:10px 0;gap:4px;flex:none;border-top:1px solid #91cdff2e}
#eScope{letter-spacing:.04em}
#ePrompt{font-size:18px;letter-spacing:.04em;color:#f5fbff;font-weight:600}
#eArt,#eArt div{display:flex;align-items:center;justify-content:center;gap:4px}
#eArt{gap:22px;height:clamp(45px,8dvh,88px)}
#eArt div:last-child{transform:scaleX(-1)}
#eArt i{width:3px;border-radius:5px;background:linear-gradient(#78f2ea,#6abeff);opacity:.68}
#eArt>svg{width:47px;height:47px;stroke:#9bebe1;filter:drop-shadow(0 0 12px #6ff5f288)}
body[data-motion=full] .ePlaying #eArt i{animation:ePulse .72s ease-in-out infinite alternate}
@keyframes ePulse{from{transform:scaleY(.45);opacity:.65}to{transform:scaleY(1.3);opacity:1}}
#eNotation:empty{display:none}
#eScore{display:block;font:40px earMusic;fill:#112f48;color:#112f48;width:clamp(166px,24dvh,256px);background:#fffdf6;border-radius:12px}
#eSelect,#eVerdict{font-size:15px;color:#d5eaff}
#eSelect b{display:block;font-size:clamp(24px,3.5dvh,34px);color:#eaf9ff;letter-spacing:.045em;margin:0 0 7px}
#eVerdict strong{color:#ffcf82;display:block;font-size:22px;margin-bottom:7px}
#eVerdict.eOk strong{color:#88efd6}
#eChoices{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;width:min(94%,465px)}
#eRoom #eChoices button{padding:0 4px;font-size:14px;min-height:32px}
#eRoom .eActions{justify-content:center;flex-wrap:wrap}
#eRoom .eActions #eSubmit{min-width:120px}
#eRoom .eActions #eNext{min-width:108px}
#eRoom.ePair #eTry{gap:9px}
@media(max-width:970px),(max-height:730px){
 #eRoom .eTop{padding:7px 0;gap:9px}
 #eRoom .eFoot{padding:6px 0}
 #eRoom :is(button,select){padding:0 9px;font-size:13px;min-height:34px}
 #eRoom .eBody{padding:8px 0}
 #eRoom .eListen,#eTry,#eResult{gap:7px}
 #ePrompt{font-size:16px}
 #eArt{gap:12px}
 #eArt div{gap:3px}
 #eRoom #eChoices{width:100%;gap:5px}
 #eNotice,#eScope{font-size:12px}
 #eRoom .eActions,#eDirection{gap:6px}
}
@media(max-width:559px),(max-width:690px) and (min-height:500px){
 #eRoom{height:min(54dvh,458px);border-radius:15px;padding:0 10px}
 #eRoom .eTop{display:grid;grid-template-columns:1fr auto;gap:5px}
 #eRoom .eTabs{justify-self:start}
 #eRoom .eOptions{grid-row:2;grid-column:1/3;justify-content:center;gap:6px}
 #eRoom .eOptions select{flex:1;max-width:146px;min-height:30px}
 #eRoom .eTabs button,#eRoom #eBack{min-height:30px}
 #eRoom .eBody{display:flex;flex-direction:column;justify-content:space-evenly;gap:8px}
 #eRoom .eListen,#eRoom #eTry,#eRoom #eResult{gap:6px}
 .eAnswer{border:none;padding:0;flex:none}
 #eRoom #eChoices{width:min(100%,400px)}
 #eRoom #eChoices button{font-size:13px}
 #eRoom .eListen{flex:none}
 #eRoom #eArt{height:35px}
 #eArt div{transform:scaleY(.64)}
 #eArt div:last-child{transform:scale(-1,.64)}
 #eArt>svg{width:30px;height:30px}
 #eRoom.ePair #eArt,#eRoom.ePair:not(.eReview) #ePrompt{display:none}
 #eRoom #eSelect{font-size:13px}
 #eSelect b{display:inline-block;font-size:19px;margin:0 7px 0 0}
 #eRoom #ePlay{min-width:80px}
 #eRoom .eFoot{font-size:11px;flex-wrap:wrap}
 #eRoom #eVerdict{font-size:13px}
 #eRoom #eVerdict strong{font-size:17px;margin-bottom:2px}
 #eRoom #eScore{width:146px}
 #eRoom .eActions #eSubmit{min-width:90px}
}
@media(max-height:610px){
 #eRoom{height:54dvh;padding:0 10px}
 #eRoom .eTop{padding:4px 0}
 #eRoom .eBody{padding:5px 0}
 #eRoom .eListen,#eRoom #eTry,#eRoom #eResult{gap:5px}
 #eRoom :is(button,select),#eRoom .eTabs button,#eRoom #eChoices button{min-height:29px;font-size:12px}
 #eRoom .eFoot{padding:3px 0;font-size:11px}
 #eRoom #eArt{display:none}
 #eRoom #eScore{width:116px}
 #eRoom #eVerdict strong{font-size:16px;margin-bottom:2px}
 #eRoom #eSelect,#eRoom #eVerdict,#ePrompt{font-size:13px}
 .earOn .pStage .pControls{height:29px;margin:0}
 .earOn .pStage .pMap{height:25px}
 .earOn .pStage .pMini{height:21px}
 .earOn .pRange button,.earOn #pCenter{min-height:27px}
 .earOn .pStage .pSky{height:24px}
 .earOn .pStage .pPitch{font-size:12px}
}
@media(max-width:690px) and (max-height:735px) and (min-height:500px){
 #eRoom{height:55dvh}
 #eRoom #eArt{display:none}
}
@media(max-width:379px){
 #eRoom :is(button,select){font-size:12px;padding:0 6px}
 #eRoom #eSelect span{font-size:12px}
 #eRoom .eActions{gap:5px}
}
@media(max-height:610px) and (min-width:691px),(max-height:499px) and (min-width:560px){
 #eRoom.ePair:not(.eReview) #eSelect{display:none}
 #eRoom.ePair #eTry{gap:5px}
 #eRoom .eBody{padding:3px 0}
 #eRoom .eTop{padding:2px 0}
 #eRoom .eFoot{border:none;padding:1px 0}
 #eRoom.eReview #eScope{display:none}
 #eRoom .eListen{gap:3px}
 .earOn .pStage .pSky,.earOn .pStage .pLights{display:none!important}
 .earOn .pStage .pCase{--hinge:15px}
}
@media(max-height:710px) and (max-width:690px) and (min-height:500px){
 #eRoom{height:57dvh}
 #eRoom.ePair:not(.eReview) #eSelect{display:none}
 #eRoom .eBody{gap:5px}
 #eRoom .eFoot{border:0;padding:1px 0}
 #eRoom .eTop{padding:3px 0;gap:2px}
 #eRoom.eReview #eScope{display:none}
 #eRoom.eReview .eListen{display:grid;grid-template-columns:auto 1fr;gap:2px 6px}
 #eRoom.eReview #eNotation{grid-row:span 2}
 #eRoom.eReview #eNotice{grid-column:1/3}
}
@media(max-height:610px) and (min-width:560px) and (max-width:790px){
 #eRoom .eActions #eSubmit{min-width:86px}
}
@media(max-height:410px) and (min-width:560px){
 #eRoom{height:clamp(194px,56dvh,222px)}
 #eRoom .eTabs{padding:1px}
 #eRoom .eTop{gap:5px}
 #eRoom .eFoot{padding:0}
 #eRoom #eChoices{gap:3px}
 #eRoom #eChoices button{min-height:27px}
}
@media(max-height:499px) and (min-width:560px) and (max-width:750px){
 #eRoom :is(button,select){padding:0 5px}
 #eRoom .eOptions,#eRoom .eActions,#eDirection{gap:4px}
 #eRoom .eActions #eSubmit,#eRoom #ePlay{min-width:68px}
 #eRoom #eCompare svg{display:none}
 #eRoom .eBody{grid-template-columns:46% 54%}
 #eRoom #ePrompt,#eRoom #eVerdict{font-size:12px}
 #eRoom .eAnswer{padding:0 2%}
 #eRoom .eListen{gap:3px}
 #eRoom #eSelect b{font-size:18px}
}
@media(max-height:365px) and (min-width:560px){
 .earOn:not(:has(#eRoom.eExtended)) .pStage .pControls,.earOn .pStage .pName{display:none!important}
 .earOn .pStage .pCase{--hinge:8px;padding-bottom:6px}
 #eRoom.eExtended{height:174px}
 #eRoom.eExtended #eScore{width:98px}
 #eRoom.eExtended.eReview .eListen{gap:1px}
 #eRoom.eExtended #eNotice{font-size:11px}
}
@media(max-width:820px){
 #eRoom .eOptions select{padding:0 3px;font-size:12px;min-width:0}
 #eRoom:not(.ePair) .eOptions{gap:4px}
 #eRoom:not(.ePair) #eLevel{flex:.8}
 #eRoom:not(.ePair) #eAnchor{flex:1}
 #eRoom:not(.ePair) #eRule{flex:1.12}
}
@media(min-width:560px) and (max-width:730px) and (max-height:499px),(min-width:691px) and (max-width:820px){
 #eRoom .eTop{gap:6px}
 #eRoom .eTop button{font-size:12px;padding:0 6px}
 #eRoom #eBack svg{display:none}
 #eRoom .eOptions select{flex:none!important}
 #eRoom .eActions{gap:4px}
 #eRoom #ePlay{min-width:60px}
 #eRoom #eScope{font-size:11px}
 #eRoom .eActions button{padding:0 6px}
}
`,Re={major:"大三和弦",minor:"小三和弦",major7:"大七和弦",minor7:"小七和弦",dominant:"属七和弦"},ke=["原位","第一转位","第二转位","第三转位"],De=e=>e?["major7","minor7","dominant"]:["major","minor"],Fe={major:[0,4,7],minor:[0,3,7],major7:[0,4,7,11],minor7:[0,3,7,10],dominant:[0,4,7,10]};function Ke(e,o,d,c){const l=Fe[o].map((s,a)=>e+s+(a<d?12:0)).sort((s,a)=>s-a);return{mode:"chord",root:e,quality:o,inversion:d,requireBass:c,tones:l.map(s=>({midi:s,at:0,duration:1.25,level:.69}))}}function nt(e,o){return[55,57,58,59,60,62,63,64,65].flatMap(d=>De(e).flatMap(c=>Fe[c].map((l,s)=>Ke(d,c,s,o))))}function Ge(e){const o=O(e.root),d="CDEFGAB".indexOf(o[0]);return e.tones.map(({midi:c},l)=>{const s=(d+2*((e.inversion+l)%e.tones.length))%7,a=(c-[0,2,4,5,7,9,11][s]+18)%12-6;return"CDEFGAB"[s]+(a<0?"♭":a>0?"♯":"")+(Math.floor((c-a)/12)-1)})}function at({song:e,piece:o}){const d=Je(e,o),c=d.parts.find(a=>a.code==="B1"),l=d.spans.findIndex(a=>a.barIndex===11);if(!c||l<0)throw Error("该版本缺少《河》B1 第 12 小节。");const s=d.range({...d.begin(),part:c.id,staffId:c.staffId,voice:c.voices[0]},l,l);return{song:e,piece:o,model:d,choice:s}}function Qe(e,o,d){const{model:c,song:l,piece:s}=e,a=o==="part"?c.range(e.choice,0,c.spans.length-1):e.choice,{notes:v,code:u,start:h}=c.describe(a),{rate:x,voice:b,staffId:A,assetVersion:R}=a,w=new Map(s.plan.map.notes.filter(m=>m.event.staffId===A&&m.event.voice===b).flatMap(m=>m.event.heads.map(r=>[r.headId,r]))),T=Math.min(v.length,o==="river"?3:d);if(T<2)return[];const f=v.map(m=>{const r=Math.max(a.from.second,m.start),S=Math.min(a.to.second,m.end),M=m.sources[0],$=w.get(M.headId),B=m.start<a.from.second?h:c.spans[m.playIndex];let z=O(m.midi);if($&&Math.abs($.alter)<=1){const C=[0,2,4,5,7,9,11]["CDEFGAB".indexOf($.step)],g=(m.midi-$.alter-C)/12-1;Number.isInteger(g)&&(z=$.step+($.alter===1?"♯":$.alter===-1?"♭":"")+g)}return{midi:m.midi,name:z,at:r/x,duration:(S-r)/x,beats:m.beats*(S-r)/(m.end-m.start),bar:B.barIndex+1,barId:B.barId,visit:B.occurrence,noteId:M.noteId}}),k=[];for(let m=0;m+T<=f.length;m++){const r=f.slice(m,m+T).map(S=>({...S,at:S.at-f[m].at}));r.some((S,M)=>M>0&&S.at-r[M-1].at-r[M-1].duration>3)||r.at(-1).at>16||k.push({mode:"melody",source:o,songId:l.id,title:l.name,staffId:A,voice:b,assetVersion:R,code:u,rate:x,tones:r,from:f[m].at*x})}return k}function rt(e,o){const d=60/e,c=o===2?[[0],[0,.5],[.5]]:[[0],[0,.5],[0,.25,.5],[0,.5,.75],[0,.75],[.25,.75]];let l=[[]];for(let s=0;s<4;s++)l=l.flatMap(a=>c.map(v=>[...a,...v.map(u=>u+s)]));return l.filter(s=>s[0]===0&&(o===2||s.some(a=>!Number.isInteger(a*2)))).map(s=>({mode:"rhythm",bpm:e,division:o,tones:s.map(a=>({midi:60,at:a*d,duration:Math.min(.11,d/5)}))}))}function $e(e){return(e.mode==="melody"&&e.duet?"duet/"+e.staffId+"/"+e.duet.peer:e.mode)+":"+e.tones.map(d=>d.midi+"@"+Math.round(d.at*1e3)).join(",")}function Be(e){return e.mode==="chord"?["chord",e.tones.length,e.requireBass].join("/"):e.mode==="rhythm"?["rhythm",e.division,e.bpm].join("/"):[e.duet?"duet:"+e.duet.peer:"melody",e.songId,e.assetVersion,e.source,e.staffId,e.voice,e.rate,e.tones.length].join("/")}function st(e,o){const d=new Set(o.slice(0,Math.min(12,Math.floor(e.length/2)))),c=e.filter(s=>!d.has($e(s))),l=c.length?c:e;return l[Math.floor(Math.random()*l.length)]}function dt(e,o){if(!o.quality)throw Error("请先选择和弦性质。");const d=e.requireBass?o.inversion:e.inversion;return Ke(e.root,o.quality,d,e.requireBass)}function _e(e,o,d){const c=60/e;return Array.from({length:o+4},(l,s)=>({midi:s<o?79:s===o?84:81,at:s*c,duration:.055,level:s<o?.53:.28}))}function mt(e,o,d,c=2){if(o==="solo")return e.tones;if(e.mode==="melody"&&e.duet&&(o==="play"||o==="hint")){const{pan:a,tones:v}=e.duet,u=o==="hint"?1.5:1,h=(x,b)=>x.map(A=>({...A,at:A.at*u,duration:A.duration*u,level:.76,pan:b}));return[...h(e.tones,a),...h(v,-a)].sort((x,b)=>x.at-b.at)}if(o==="hint")return e.mode==="chord"?e.tones.map((a,v)=>({...a,at:v*.48,duration:.45,level:1})):e.tones.map(a=>({...a,at:a.at*1.5,duration:a.duration*1.5}));if(o==="play")return e.mode!=="rhythm"?e.tones:[..._e(e.bpm,c),...e.tones.map(a=>({...a,at:a.at+c*60/e.bpm}))];const l=e.mode==="chord"?dt(e,d).tones:d.hits.map(a=>({midi:e.mode==="rhythm"?60:a.midi,at:Math.max(0,a.at),duration:e.mode==="rhythm"?.1:.29}));if(o==="mine")return l;const s=(e.mode==="rhythm"?240/e.bpm:Math.max(...e.tones.map(a=>a.at+a.duration)))+.62;return[...e.tones,...l.map(a=>({...a,at:a.at+s}))]}function lt(e,o){if(e.mode==="chord"){const w=o.quality===e.quality,T=!e.requireBass||e.inversion===o.inversion;return{mode:"chord",quality:w,bass:T,correct:w&&T}}const d=e.mode==="melody",c=e.tones,l=o.hits,s=d?.125:Math.min(.115,60/e.bpm/e.division*.35),a=c.length,v=l.length,u=new Map;if(d&&a===v)l.forEach((w,T)=>u.set(T,w));else{const w=Array.from({length:a+1},()=>Array(v+1).fill(0)),T=w.map(m=>m.slice());for(let m=0;m<=a;m++)for(let r=0;r<=v;r++){if(!m&&!r)continue;const S=m?w[m-1][r]+1:1/0,M=r?w[m][r-1]+1:1/0;let $=1/0;if(m&&r){const z=c[m-1],C=l[r-1],g=Math.abs(C.at-z.at),D=d?Math.min(.9,g*.8)+(z.midi===C.midi?0:.82):g/Math.min(.19,60/e.bpm/e.division*.5);$=w[m-1][r-1]+D}const B=Math.min($,S,M);w[m][r]=B,T[m][r]=B===$?0:B===S?1:2}let f=a,k=v;for(;f||k;){const m=T[f][k];m?m===1?f--:k--:u.set(--f,l[--k])}}const h=c.map((w,T)=>{const f=u.get(T)??null,k=f?f.at-w.at:0;return{index:T,hit:f,ms:f?Math.round(k*1e3):null,pitch:!!f&&(!d||w.midi===f.midi),timing:f?k<-s?"early":k>s?"late":"ok":"missing"}}),x=v-u.size,b=a-u.size,A=h.filter(w=>w.pitch).length,R=h.filter(w=>w.timing==="ok").length;return{mode:e.mode,rows:h,extra:x,missed:b,pitches:A,timed:R,correct:!x&&R===a&&A===a}}function ct(e){const o=e;let d=0,c=0,l=!1,s,a={quality:"",inversion:-1,hits:[]};const v=()=>o.mode==="chord"?!!a.quality&&De(o.tones.length===4).includes(a.quality)&&(!o.requireBass||Number.isInteger(a.inversion)&&a.inversion>=0&&a.inversion<o.tones.length):o.mode==="rhythm"||a.hits.length>0;function u(x,b){return!d||l||o.mode==="chord"||a.hits.length>=o.tones.length+4||!Number.isFinite(b)||o.mode==="rhythm"&&(b<-.18||b>=240/o.bpm)||o.mode==="melody"&&(x<21||x>108||!Number.isInteger(x))?!1:(a.hits.push({midi:x,at:b}),!0)}function h(){if(l||!d||!v())return;const x=lt(o,a);if(s)s.retries.push(a),s.corrected=x.correct;else{const b=Date.now();s={version:1,id:b+"-"+Math.random().toString(36).slice(2),at:b,question:e,first:a,correct:x.correct,retries:[],corrected:!1,hints:c,replays:d-1,assisted:c>0}}return l=!0,x}return{question:e,submit:h,strike:u,complete:v,get answer(){return a},get review(){return l},get record(){return s},get heard(){return d>0},get hints(){return c},get replays(){return Math.max(0,d-1)},hear(){d++,s&&(s.replays=d-1)},hint(){c++,s&&(s.hints=c)},undo(){l||a.hits.pop()},clear(){l||(a.hits.length=0)},retry(){s&&!s.correct&&!s.corrected&&(l=!1,a={quality:"",inversion:-1,hits:[]})}}}function pt(e,o,d,c){const{choice:l,model:s}=e,a={...l,part:o.id,staffId:o.staffId,voice:o.voice},v=d?a:l,u=d?l:a,{code:h,notes:x}=s.describe(u),b=s.parts.findIndex(R=>R.id===v.part)<s.parts.findIndex(R=>R.id===u.part);return Qe({...e,choice:v},"selection",c).flatMap(R=>{const w=R.tones.at(-1),T=w.at+w.duration,f=x.flatMap(m=>{const r=Math.max(0,(m.start-R.from)/R.rate),S=Math.min(T,(m.end-R.from)/R.rate);return S-r>.015?[{midi:m.midi,at:r,duration:S-r}]:[]});return f.some(m=>R.tones.some(r=>m.midi!==r.midi&&Math.min(r.at+r.duration,m.at+m.duration)-Math.max(m.at,r.at)>.035))?[{...R,duet:{peer:u.part,code:h,pan:b?-.75:.75,tones:f}}]:[]})}function ut(e,o){if(e.mode==="rhythm"){const f=r=>46+r*e.bpm/60*70,k=Array.from({length:5},(r,S)=>`<path d="M${46+S*70} 27v74" stroke="#acbdc7"/>
      ${S<4?`<text x="${46+S*70}" y="19">${S+1}</text>`:""}`).join(""),m=(r,S,M)=>S.map($=>`<rect x="${f($.at)-3}" y="${r}" width="6" height="23" rx="3" fill="${M}"/>`).join("");return`<svg id="mScore" viewBox="0 0 340 112" role="img" aria-label="四拍节奏，题目 ${e.tones.length} 次，作答 ${o.hits.length} 次">
      <g font-size="13" fill="#214361" text-anchor="middle">${k}<text x="20" y="50">题目</text><text x="20" y="90">作答</text></g>
      ${m(34,e.tones,"#108575")}${m(74,o.hits,"#4b62b6")}</svg>`}const d=e.mode==="chord",c=e.mode==="chord"?Ge(e):e.tones.map(f=>f.name),l=c.map(f=>Number(f.at(-1))*7+"CDEFGAB".indexOf(f[0])),s=Math.min(...l)<25&&Math.max(...l)<34,a=s?18:30,v=l.map(f=>78-(f-a)*5),u=(f,k,m)=>`<path d="M${f} ${m}h${k}" stroke="#536e84" stroke-width="1.1"/>`,h=(f,k,m)=>`<text x="${f}" y="${k}">&#x${m};</text>`,x=Math.min(0,Math.min(...v)-26),b=Math.max(102,Math.max(...v)+20),A=l.map((f,k)=>d?176+(k>0&&f-l[k-1]===1?13:0):73+242*k/(c.length-1)),R=new Map,w=c.map((f,k)=>{const m=v[k],r=A[k];let S="";for(let j=88;j<=m;j+=10)S+=u(r-11,22,j);for(let j=28;j>=m;j-=10)S+=u(r-11,22,j);const M=f.includes("♭")?"E260":f.includes("♯")?"E262":"",$=R.get(m)??"";R.set(m,M);const B=M!==$?h(d?157-k%3*11:r-19,m,M||"E261"):"";if(e.mode==="chord")return S+B+h(r-6,m,"E0A2");const z=e.tones[k].beats,C=m<58,g=C?1:-1,D=r-g*5.4,G=h(r-6,m,z>=3.75?"E0A2":z>=1.9?"E0A3":"E0A4"),I=z<.7?h(D,m+g*29,z<.35?C?"E243":"E242":C?"E241":"E240"):"";return S+B+G+(z>=3.75?"":`<path d="M${D} ${m}v${g*29}" stroke="#112f48" stroke-width="1.3"/>${I}`)}).join(""),T=c.map((f,k)=>`<text x="${d?170+(k-(c.length-1)/2)*55:A[k]}" y="${b+12}">${Se(f)}</text>`).join("");return`<svg id="mScore" viewBox="0 ${x} 340 ${b-x+22}" role="img" aria-label="参考谱 · ${Se(c.join(" "))}">
    <g fill="#112f48" style="font:40px earMusic">${[38,48,58,68,78].map(f=>u(6,326,f)).join("")}
    ${h(11,s?48:68,s?"E062":"E050")}${w}</g>
    <g fill="#145477" text-anchor="middle" font-size="14" font-weight="600">${T}</g></svg>`}const ft=`
#eRoom .eTabs button{gap:0}
#eRoom.duet .eTop strong{color:#a2f4e4;white-space:nowrap;letter-spacing:.06em}
#eRoom.duet .mListen .eActions{flex-wrap:wrap;justify-content:center}
#eRoom.duet #mDesk #mPlay{min-width:65px}
#eRoom.duet .mListen .eActions button{padding:0 9px}
@media(max-width:690px){
 #eRoom.duet .eTop strong{font-size:14px}
 #eRoom.duet #mDesk.review .mListen button{padding:0 4px;min-width:0}
 #eRoom.duet #mDesk.review #mPlay svg{display:none}
}
#eRoom.mOpen>.eBody,#eRoom.mOpen>.eFoot,#eRoom.mOpen .eOptions{display:none!important}
#eRoom #mOptions>div,#mQuality,#mInversion,#mTapArea,#mSeq{display:flex;gap:7px;justify-content:center;align-items:center}
#mDesk{flex:1;display:flex;flex-direction:column;min-width:0}
#mDesk .mLayout{flex:1;display:grid;grid-template-columns:46% 54%;padding:12px 0}
#mDesk :where(.mListen,.mAnswer,#mTry,#mResult,#mTuneArea,#mChordArea){
 display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-width:0;text-align:center}
#mDesk .mAnswer{border-left:1px solid #a5d2ff33;padding:0 3%}
#mDesk #mTry,#mDesk #mResult{width:100%}
#mScope,#mStatus,#mTapInfo{color:#bfdfee;font-size:14px}
#mScope{font-size:16px;color:#eff9ff;font-weight:600;overflow-wrap:anywhere;max-width:98%}
#mStatus{max-width:100%;min-height:1.45em}
#mVisual{height:clamp(68px,10dvh,108px);display:grid;place-items:center;width:min(350px,94%);background:
 radial-gradient(ellipse at center,#50fbdb24,transparent 65%)}
#mVisual .mEmblem{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;
 background:linear-gradient(125deg,#348f9c9e,#234576);position:relative;box-shadow:inset 0 0 0 1px #a1fff787;color:#acfbf3}
.mEmblem:after,.mEmblem:before{content:'';position:absolute;inset:-6px;border:1px solid #7bd8f459;border-radius:50%}
.mEmblem:after{inset:-13px;opacity:.6}
#mVisual svg{width:30px;height:30px}
body[data-motion=full] .sounding .mEmblem:before,body[data-motion=full] .sounding .mEmblem:after{
 animation:mRipple 1.65s ease-out infinite}
body[data-motion=full] .sounding .mEmblem:after{animation-delay:-.82s}
@keyframes mRipple{0%{transform:scale(.88);opacity:1}100%{transform:scale(1.58);opacity:0}}
#eRoom #mDesk :is(#mPlay,#mSubmit,#mNext,#mStart){background:#93f2de;border-color:#bcfff1;color:#0a3448;min-width:102px;font-weight:700}
#eRoom #mDesk :is(#mPlay,#mStart){background:#a1dcff;border-color:#d8f4ff}
#eRoom #mDesk :is(#mPlay,#mSubmit,#mNext,#mStart):not(:disabled):hover{filter:brightness(1.12)}
#eRoom #mDesk button[aria-pressed=true]{background:#146252;color:#bbffef;border-color:#82eedb}
#mDesk :is(#mQuality,#mInversion,#mSeq,#mTapArea){flex-wrap:wrap}
#eRoom #mQuality button{min-height:48px;font-size:16px}
#eRoom #mInversion button{font-size:13px}
#mDesk #mInversion{padding-top:12px;border-top:1px solid #89c4de44}
#mSeq{min-height:48px;max-width:100%;font-size:15px;color:#c0e4f6}
#mSeq span{padding:6px 10px;background:#123457;border:1px solid #679bbb77;border-radius:10px;display:flex;align-items:baseline;gap:7px;
 font-variant-numeric:tabular-nums;font-size:18px;line-height:1.5;color:#f1f8ff}
#mSeq span:last-child{border-color:#69e2c9;color:#92ffed}
#mSeq small{font-size:11px;color:#9dc7da}
#mMeter{display:flex;gap:12px;justify-content:center}
#mMeter span{display:grid;place-items:center;border-radius:50%;width:42px;height:42px;background:#021b3299;color:#c0daef;
 border:1px solid #91c1d958;font-weight:600;font-size:18px}
#mMeter span.on{color:#073146;background:#85f9dc;box-shadow:0 0 24px #52ffe75c}
#mTapArea{width:100%}
#eRoom #mPad{min-width:150px;min-height:68px;border-radius:16px;background:linear-gradient(130deg,#225d84,#295084);
 border:1px solid #83d6ff80;font-size:18px;touch-action:none;user-select:none}
#eRoom #mPad.pulse{background:#b2fff5;color:#052640;box-shadow:0 0 18px #8bebdb66}
#mTapInfo{flex-basis:100%}
#mDesk #mScore{display:block;width:min(29vw,335px);max-height:clamp(100px,15dvh,157px);background:#fffdf7;border-radius:12px}
#mVerdict{font-size:18px;color:#ffcf82;font-weight:700}
#mVerdict.ok{color:#89efda}
#mBreakdown{font-size:14px;color:#cde8fa;max-height:clamp(88px,15dvh,180px);overflow:auto;
 scrollbar-color:#72a0b4 transparent;min-width:0;width:min(100%,460px);line-height:1.85}
#mBreakdown .mLine{display:grid;grid-template-columns:24px 1fr 1fr;align-items:center;text-align:left;gap:5px;
 color:#9feadd;padding:3px 9px;border-bottom:1px solid #93b7d52d;font-variant-numeric:tabular-nums}
#mBreakdown .mLine span:first-child{color:#8aaccc}
#mBreakdown .mLine span:last-child{text-align:right}
#mBreakdown .miss{color:#ffc077}
@media(max-width:1090px){
 #eRoom .eTabs button{padding:0 10px}
 #eRoom .eTop{gap:9px}
}
@media(max-width:960px){
 #eRoom .eTabs button{padding:0 8px;font-size:13px}
 #eRoom .eTabs button span{display:none}
 #eRoom #mOptions select{padding:0 5px;font-size:13px}
 #mDesk #mTry,#mDesk #mResult,#mDesk :is(.mListen,#mTuneArea,#mChordArea){gap:9px}
 #mScope,#mVerdict{font-size:15px}
 #mStatus,#mTapInfo,#mSeq,#mBreakdown{font-size:13px}
 #eRoom #mQuality button{font-size:14px;min-height:37px}
 #eRoom #mInversion button,#eRoom #mQuality button{padding:0 7px}
 #mSeq span{font-size:15px;padding:4px 6px;gap:4px}
 #mMeter span{width:33px;height:33px;font-size:15px}
}
@media(max-height:735px){
 #mDesk .mLayout{padding:7px 0}
 #mDesk :is(.mListen,#mTuneArea,#mTry,#mResult,#mChordArea){gap:7px}
 #mVisual{height:60px}
 #mVisual .mEmblem{width:45px;height:45px}
 #mVisual svg{width:23px;height:23px}
 #eRoom #mPad{min-height:50px}
}
@media(max-width:559px),(max-width:690px) and (min-height:500px){
 #eRoom .eTop{gap:5px;grid-template-columns:minmax(0,1fr) auto}
 #eRoom .eTabs{display:grid;grid-template-columns:repeat(5,1fr);width:100%;gap:2px}
 #eRoom .eTabs button{padding:0;font-size:13px}
 #eRoom #eBack{font-size:0;gap:0;width:31px;height:32px;border:1px solid #89adca60;padding:0}
 #mOptions{grid-row:2;grid-column:1/3}
 #eRoom #mOptions select{min-height:30px;flex:1;max-width:154px;min-width:0;font-size:12px}
 #mDesk .mLayout{display:flex;flex-direction:column;justify-content:space-evenly;gap:10px}
 #mDesk .mAnswer{border:0;padding:0}
 #mDesk .mListen,#mDesk #mTry,#mDesk #mTuneArea,#mDesk #mChordArea,#mDesk #mResult{gap:7px}
 #mDesk #mScore{width:min(65vw,264px);max-height:94px}
 #mDesk #mBreakdown{max-height:99px;font-size:13px}
 #eRoom #mQuality button{min-height:33px;font-size:13px}
 #mDesk #mInversion{padding-top:6px;gap:4px}
 #eRoom #mInversion button{font-size:12px;padding:0 5px}
 #mDesk #mSeq{gap:4px;min-height:36px}
 #mSeq span{font-size:14px;padding:3px 5px}
 #mDesk .eActions{gap:5px}
 #mStatus,#mTapInfo{font-size:12px}
 #mScope{font-size:14px}
 #mDesk #mVisual{height:53px}
 #mVisual .mEmblem{width:41px;height:41px}
 #mVisual svg{width:22px;height:22px}
}
@media(max-width:690px) and (max-height:735px){
 #mDesk #mVisual{display:none}
 #mDesk .mLayout{gap:6px;padding:4px 0}
 #mDesk #mTapArea{gap:3px}
 #mDesk #mScore{width:174px;max-height:60px}
 #mDesk #mBreakdown{max-height:67px;line-height:1.4;font-size:12px}
 #mDesk .mListen,#mDesk #mTry,#mDesk #mTuneArea,#mDesk #mChordArea,#mDesk #mResult{gap:5px}
 #mScope,#mVerdict{font-size:13px}
 #eRoom #mPad{min-height:36px;font-size:14px;min-width:125px}
 #eRoom #mQuality button{font-size:12px;min-height:29px}
 #mSeq span small{display:none}
}
@media(max-height:610px) and (min-width:691px),(max-height:499px) and (min-width:560px){
 #eRoom .eTabs button{padding:0 6px;font-size:12px}
 #eRoom #mOptions select{padding:0 2px;font-size:12px;min-width:0}
 #eRoom #mOptions>div{gap:3px}
 #eRoom #mOptions{min-width:0}
 #eRoom #mDesk :is(#mPlay,#mSubmit,#mNext,#mStart){min-width:76px}
 #mDesk #mScore{width:min(31vw,210px);max-height:60px}
 #mDesk #mVisual{display:none}
 #mDesk #mBreakdown{max-height:62px;font-size:12px;line-height:1.4}
 #mDesk .mLayout{gap:2px;padding:3px 0;grid-template-columns:44% 56%}
 #mDesk .mListen,#mDesk #mTry,#mDesk #mTuneArea,#mDesk #mChordArea,#mDesk #mResult{gap:5px}
 #mDesk #mInversion{padding-top:4px;gap:3px}
 #mScope,#mVerdict{font-size:13px}
 #mStatus,#mTapInfo{font-size:11px}
 #mDesk #mSeq{min-height:32px}
 #mDesk #mTapArea{gap:4px}
 #eRoom #mPad{min-height:38px;font-size:14px;min-width:120px}
 #eRoom #mQuality button{min-height:30px;font-size:13px}
 #eRoom #mInversion button{font-size:12px;padding:0 5px}
}
@media(max-width:770px) and (min-width:560px){
 #eRoom .eTabs button{padding:0 5px;font-size:12px}
 #eRoom #eBack{font-size:0;gap:0;padding:0 4px}
 #eRoom #eBack svg{display:block}
}
@media(max-width:559px),(max-width:690px) and (min-height:500px){
 #mDesk.review .mListen{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5px}
 #mDesk.review #mScope,#mDesk.review #mStatus{grid-column:1/-1}
 #mDesk.review #mScore{width:100%;max-height:76px}
 #mDesk.review .mListen .eActions{gap:3px}
 #eRoom #mDesk.review .mListen button{min-width:0;min-height:29px;font-size:12px;padding:0 6px}
 #mDesk.review #mBreakdown{max-height:84px;line-height:1.35}
 #mDesk.review .mLine{padding:2px 5px}
 #mDesk.review .mLayout{gap:5px;padding:4px 0}
}
@media(max-width:559px) and (max-height:710px){
 #mDesk.review #mBreakdown{max-height:58px}
 #mDesk .mLayout,#mDesk.review .mLayout{gap:3px;padding:1px 0}
 #mDesk.review .mListen{gap:2px}
 #mDesk .eFoot{padding:0}
 #eRoom #mDesk :is(#mPlay,#mSubmit,#mNext,#mStart){min-height:28px}
}
`,Ee="workbench.08.answers",Ie=(e,o)=>n(e).setAttribute("aria-pressed",String(o)),te=(e,o)=>n(e).toggleAttribute("disabled",o),oe=e=>n("#m"+e),Z=e=>oe(e).value,ht=e=>e>0?"+"+e+" ms":e+" ms";function xt(e,o,d,c,l){const s=document.createElement("section");s.id="mDesk",s.hidden=!0,s.innerHTML=`<style>${ft}</style>
    <div class="mLayout">
      <div class="mListen">
        <div id="mScope"></div>
        <div id="mVisual" aria-hidden="true"></div>
        <div id="mReveal"></div>
        <div id="mMeter" hidden aria-label="四拍进度">${[1,2,3,4].map(t=>`<span>${t}</span>`).join("")}</div>
        <div class="eActions">
          <button id="mPlay">${ne("play")}<span>听题</span></button>
          <button id="mHint"></button><button id="mSolo" hidden>独听目标</button><button id="mCompare" hidden>交替听</button>
        </div>
        <div id="mStatus" role="status"></div>
      </div>
      <div class="mAnswer">
        <div id="mTry">
          <div id="mChordArea"><div id="mQuality" role="group" aria-label="和弦性质"></div>
            <div id="mInversion" role="group" aria-label="转位"></div></div>
          <div id="mTuneArea">
            <div id="mSeq" aria-live="polite"></div>
            <div class="eActions"><button id="mUndo">撤销</button><button id="mClear">重弹</button><button id="mListenMine">听自己</button></div>
          </div>
          <div id="mTapArea">
            <button id="mStart">开始作答</button><button id="mPad">点这里打拍</button>
            <div id="mTapInfo" role="status"></div>
          </div>
          <div class="eActions"><button id="mSkip">换一题</button><button id="mSubmit">提交</button></div>
        </div>
        <div id="mResult" hidden>
          <div id="mVerdict" role="status"></div>
          <div id="mBreakdown" tabindex="0"></div>
          <div class="eActions"><button id="mRetry">订正</button><button id="mNext">下一题 ${ne("right")}</button></div>
        </div>
      </div>
    </div>
    <div class="eFoot"><span id="mCount"></span><span id="mStats"></span></div>`;const a=document.createElement("div");if(a.id="mOptions",a.hidden=!0,a.innerHTML=`<div id="mChordOptions">
    <select id="mFamily" aria-label="和弦种类"><option value="triad">三和弦</option><option value="seven">七和弦</option></select>
    <select id="mRule" aria-label="和弦判定"><option value="type">只辨性质</option><option value="bass">性质＋转位</option></select>
    </div><div id="mTuneOptions">
    <select id="mLine" aria-label="指定复现声部" hidden></select>
    <select id="mSource" aria-label="旋律来源"><option value="river">《河》示例</option><option value="selection">当前选段</option><option value="part">当前声部全曲</option></select>
    <select id="mLength" aria-label="旋律长度">${[3,4,5,6].map(t=>`<option value="${t}">${t} 音</option>`).join("")}</select>
    </div><div id="mTapOptions">
    <select id="mGrid" aria-label="节奏难度"><option value="2">八分</option><option value="4">十六分</option></select>
    <select id="mTempo" aria-label="每分钟拍数">${[60,80,100,120].map(t=>`<option value="${t}" ${t===80?"selected":""}>${t} BPM</option>`).join("")}</select>
    <select id="mLead" aria-label="预备拍"><option value="2">预备 2 拍</option><option value="4">预备 4 拍</option></select>
    </div>`,n("#eBack").before(a),e.append(s),l){const t=d.model.describe(d.choice).code;oe("Line").add(new Option("复现 "+t,"own")),oe("Line").add(new Option("复现 "+l.code,"peer")),oe("Line").hidden=!1,oe("Length").value="4",oe("Source").value="selection",oe("Source").hidden=!0,e.classList.add("duet"),e.querySelector(".eTabs").hidden=!0;const i=document.createElement("strong");i.textContent="双声部听辨",a.before(i)}const v=n("#mVisual"),u=n("#mStatus"),h=n("#mScope"),x=n("#mMeter"),b=n("#mPad"),A=n("#mSeq"),R=n("#mHint"),w=new AbortController,T=Ae(Ee);let f=Array.isArray(T)?T.filter(t=>t?.version===1&&t.question&&Array.isArray(t.question.tones)&&["chord","melody","rhythm"].includes(t.question.mode)).slice(0,300):[];const k=f.map(t=>$e(t.question));let m,r,S,M=new AbortController,$,B=0,z=0,C=!1,g=!1,D=!1,G=0,I=0,j=0;const X=()=>Number(Z("Lead"));function N(){if(!r?.record)return;const t=r.record;f=[t,...f.filter(i=>i.id!==t.id)].slice(0,300),he(Ee,f)}function V(){if(!r)return;const t=Be(r.question),i=f.filter(y=>Be(y.question)===t);n("#mCount").textContent=(r.record&&!r.review?"订正中":"本题")+" · 重听 "+r.replays+" · 提示 "+r.hints,n("#mStats").textContent=i.length?"首答 "+i.filter(y=>y.correct).length+" / "+i.length+"　已订正 "+i.filter(y=>y.corrected).length:"本组还没有记录"}function q(){for(const t of document.querySelectorAll(".pRoom [data-ear]"))t.removeAttribute("data-ear");if(!(!r?.review||r.question.mode==="rhythm"))for(const{midi:t}of r.question.tones)for(const i of document.querySelectorAll(`.pRoom [data-midi="${t}"],.pRoom [data-mini="${t}"]`))i.dataset.ear="target"}function F(){if(!r)return;const{question:t,answer:i,review:y,heard:L}=r,P=!C&&!g;if(n("#mPlay span").textContent=l&&y?"合听":L?"重听":"听题",te("#mPlay",g),te("#mHint",!L||g),te("#mSubmit",!P||!L||!r.complete()||t.mode==="rhythm"&&!D),n("#mSubmit").textContent=r.record&&!y?"提交订正":"提交",t.mode==="chord")for(const E of s.querySelectorAll("[data-quality],[data-bass]"))E.setAttribute("aria-pressed",String(E.dataset.quality?E.dataset.quality===i.quality:Number(E.dataset.bass)===i.inversion));else if(t.mode==="melody"){A.innerHTML=i.hits.length?i.hits.map((E,H)=>`<span><small>${H+1}</small>${O(E.midi)}</span>`).join(""):"听完后，在下方依次弹出旋律";for(const E of["#mUndo","#mClear","#mListenMine"])te(E,!i.hits.length||C)}else te("#mStart",!L||!P),te("#mPad",!g),n("#mStart").textContent=g?"打拍中":D?"重打一次":"开始作答",n("#mTapInfo").textContent=g||D?"已打 "+i.hits.length+" 次"+(D?" · 可提交或重打":""):"可用琴键、空格或点屏";V()}function _(){j++,$?.(),$=void 0,cancelAnimationFrame(B),clearTimeout(z),C=g=!1,s.classList.remove("sounding"),b.classList.remove("pulse");for(const t of x.children)t.classList.remove("on")}function ue(){if(!m)return;const t=g||C;g&&(r?.clear(),D=!1),_(),t&&(u.textContent="已停音，可以重新听题或作答。",F())}function re(){return n("#pLevel").valueAsNumber?!0:(u.textContent="请先调高钢琴音量。",!1)}function J(t,i,y,L){const P=j,E=60/i;G=t+y*E;let H=-100;function K(){if(P!==j)return;const ee=(o.clock(!0)-G)/E,Q=Math.max(-y,Math.floor(ee));Q!==H&&(H=Q,Array.from(x.children).forEach((Y,fe)=>Y.classList.toggle("on",Q===fe)),Q<4&&(u.textContent=Q<0?"预备　"+-Q:(C?"听题 · ":"")+"第 "+(Q+1)+" 拍")),ee<4?B=requestAnimationFrame(K):L()}K()}function W(t){if(!r||g||!re())return;const{question:i,answer:y}=r;_();const L=j,P=!r.review,E=mt(i,t,y,X());t==="hint"?r.hint():t==="play"&&r.hear(),N(),u.textContent=t==="solo"?"正在独听目标声部。":t==="compare"?"先听目标，再听你的作答。":t==="mine"?"正在回听你的旋律。":t==="hint"?i.mode==="chord"?"从最低音开始，逐音听。":"慢速试听，原题速度不变。":i.mode==="rhythm"?"先听 "+X()+" 拍预备，再听四拍节奏。":"正在播放，请听完再答。",C=!0,F(),s.classList.add("sounding");const H=P&&i.mode==="rhythm"&&t==="play",K=o.clock()+(H?.09:.025);let ee=H?2:1;function Q(){j===L&&(--ee||(C=!1,s.classList.remove("sounding"),P?u.textContent=i.mode==="melody"?"第一键开始计时，按起音间隔判节奏。":i.mode==="chord"?i.requireBass?"选出和弦性质和转位。":"只判和弦性质，转位不计分。":"点「开始作答」，预备后跟拍复现。":u.textContent="可以重听，或继续下一题。",F()))}$=o.audition(E,Q,K),H&&J(K,i.bpm,X(),Q)}function de(t,i=!1){i||(r=ct(t)),s.classList.remove("review"),D=!1,I=0;const y=t.mode==="chord",L=t.mode==="melody",P=t.mode==="rhythm",E=L&&/^[BT]/.test(t.code);if(o.lesson(E?[48,72]:[60,55,79],0,!0),q(),n("#mTry").hidden=!1,n("#mResult").hidden=!0,n("#mChordArea").hidden=!y,n("#mTuneArea").hidden=!L,n("#mTapArea").hidden=!P,n("#mSkip").hidden=L&&t.source==="river",n("#mNext").textContent=L&&t.source==="river"?"练当前选段":"下一题",n("#mSolo").hidden=n("#mCompare").hidden=!0,te("#mPlay",!1),R.hidden=!1,R.textContent=y?"分解听":"慢速听",x.hidden=!P,v.hidden=P,n("#mReveal").replaceChildren(),v.innerHTML=`<div class="mEmblem">${ne(y?"piano":"note")}</div>`,y){const H=t.tones.length===4;h.textContent=(H?"七和弦":"三和弦")+" · "+(t.requireBass?"性质与转位":"只辨性质"),n("#mQuality").innerHTML=De(H).map(K=>`<button data-quality="${K}">${Re[K]}</button>`).join(""),n("#mInversion").hidden=!t.requireBass,n("#mInversion").innerHTML=ke.slice(0,t.tones.length).map((K,ee)=>`<button data-bass="${ee}">${K}</button>`).join(""),u.textContent="可在下方钢琴试弹，提交后揭晓。"}else L?(h.textContent=t.title+" · "+t.code+" · "+t.tones.length+" 音 · "+Math.round(t.rate*100)+"%",u.textContent="听一遍短句，记住音高和节奏。",t.duet&&(h.textContent="请弹 "+t.code+" · "+(t.duet.pan<0?"左":"右")+"声道 · "+t.tones.length+" 音",u.textContent="戴耳机听两条线，另一声部是 "+t.duet.code+"。")):(h.textContent="四拍节奏 · "+t.bpm+" BPM",u.textContent="高音给拍，听低音的节奏。");F(),e.scrollTop=0}async function me(){if(!m)return;M.abort(),M=new AbortController;const{signal:t}=M;_(),o.stop(),r=void 0,q(),s.classList.remove("review"),n("#mReveal").replaceChildren(),n("#mVerdict").replaceChildren(),n("#mBreakdown").replaceChildren(),n("#mResult").hidden=n("#mTry").hidden=v.hidden=x.hidden=R.hidden=n("#mSolo").hidden=n("#mCompare").hidden=!0,n("#mStats").textContent=n("#mCount").textContent="",te("#mPlay",!0),u.textContent="正在准备题目…",h.textContent="";const i=Z("Source");n("#mLength").hidden=i==="river";try{let y;if(m==="chord")y=nt(Z("Family")==="seven",Z("Rule")==="bass");else if(m==="rhythm")y=rt(Number(Z("Tempo")),Z("Grid")==="2"?2:4);else if(l)y=pt(d,l,Z("Line")==="peer",Number(Z("Length")));else{if(i==="river"&&!S){const P=d.song.id==="river"?d:await c(t);if(t.aborted)return;S=at(P)}y=Qe(i==="river"?S:d,i,Number(Z("Length")))}const L=st(y,k);if(!L)throw Error(l?"本段没有合适的分唱短句，请调整音数或返回换声部。":i==="part"?"这个分部的连续音符太少，请减少音数或换一个分部。":"可用旋律太短或休止太长，请缩短题目或改选当前声部全曲。");k.unshift($e(L)),k.length>300&&k.pop(),de(L),L.mode==="melody"&&L.source!=="river"&&y.length===1&&(n("#mSkip").hidden=!0,l||(u.textContent="本段只有这一题，切到当前声部全曲可练更多。"))}catch(y){t.aborted||(u.textContent=y instanceof Error?y.message:"选段读取失败，请切换来源。")}}function se(t){m=t;for(const[i,y]of[["Chord","chord"],["Tune","melody"],["Tap","rhythm"]])Ie("#m"+i,y===t),n("#m"+i+"Options").hidden=y!==t;e.classList.add("mOpen"),e.classList.remove("ePro","ePair","eReview","eExtended"),e.dataset.topic=t,s.hidden=a.hidden=!1,me()}function le(){M.abort(),_(),m=void 0,r=void 0,s.hidden=a.hidden=!0;for(const t of["#mReveal","#mVerdict","#mBreakdown","#mScope"])n(t).replaceChildren();e.classList.remove("mOpen"),delete e.dataset.topic;for(const t of["#mChord","#mTune","#mTap"])Ie(t,!1);q()}function ce(t){if(!(!r||r.review||!r.heard||C)){if(r.question.mode==="melody"){const i=performance.now()/1e3;if(r.answer.hits.length||(I=i),i-I>30){u.textContent="间隔较长，请点「重弹」再来一次。";return}r.strike(t,i-I)?F():u.textContent="已达输入上限，可撤销或重弹。"}else if(g){const i=o.clock(!0)-G;r.strike(t,i)&&(clearTimeout(z),b.classList.add("pulse"),z=window.setTimeout(()=>b.classList.remove("pulse"),95),F())}}}function be(){if(!r||r.question.mode!=="rhythm"||C||!r.heard||!re())return;_(),o.stop();const{bpm:t}=r.question,i=X(),y=o.clock()+.09;D=!1,g=!0,r.clear(),F(),$=o.audition(_e(t,i),()=>{},y),J(y,t,i,()=>{u.textContent="四拍结束，提交后查看偏差。",g=!1,D=!0,F()})}function p(){if(!r||C||g||r.question.mode==="rhythm"&&!D)return;const t=r.submit();if(!t)return;const i=r.question,y=r.answer;N(),V(),q(),s.classList.add("review"),n("#mTry").hidden=R.hidden=x.hidden=v.hidden=!0,n("#mResult").hidden=!1,n("#mCompare").hidden=i.mode!=="chord"&&!y.hits.length,n("#mSolo").hidden=!l,l&&(n("#mPlay span").textContent="合听"),n("#mRetry").hidden=t.correct;const L=n("#mVerdict"),P=n("#mBreakdown");L.classList.toggle("ok",t.correct);const E=t.correct?r.record.corrected?"已订正":"答对了":"再听听";if(n("#mReveal").innerHTML=ut(i,y),t.mode==="chord"&&i.mode==="chord"){L.textContent=E+" · "+Re[i.quality]+" · "+ke[i.inversion];const H=i.requireBass?" · "+ke[y.inversion]:"";P.innerHTML=`<div>你选了 ${Re[y.quality]}${H}</div>
        <div>${t.quality?"性质正确":"性质有误"} · ${i.requireBass?t.bass?"转位正确":"转位有误":"转位不计分"}</div>`,h.textContent="根音 "+O(i.root)+" · 最低音 "+Ge(i)[0],u.textContent="交替听同一根音下的题目与选择。"}else if(t.mode!=="chord"&&i.mode!=="chord"){const H=i.mode==="melody",K=i.tones.length,ee=H?"音高 "+t.pitches+"/"+K+" · ":"";L.textContent=E+" · "+ee+"节奏 "+t.timed+"/"+K,i.mode==="melody"&&(h.textContent=i.title+" · "+i.code+" · 第 "+i.tones[0].bar+" 小节起");const Q=t.rows.map((Y,fe)=>{const Ue=i.tones[fe],ze=Y.hit,Ye=Y.timing==="missing"?"漏拍":Y.timing==="early"?"偏早":Y.timing==="late"?"偏晚":"拍内",Xe=i.mode==="melody"?i.tones[fe].name+" → "+(ze?O(ze.midi):"漏弹"):"第 "+Number((1+Ue.at*i.bpm/60).toFixed(2))+" 拍";return`<div class="mLine"><span>${fe+1}</span><b class="${Y.pitch?"":"miss"}">${Se(Xe)}</b>
          <span class="${Y.timing==="ok"?"":"miss"}">${Ye} ${Y.ms===null?"":ht(Y.ms)}</span></div>`});P.innerHTML=Q.join(""),u.textContent=(H?"以第一键对齐":"以预备拍对齐")+" · 漏 "+t.missed+" 次 · 多 "+t.extra+" 次"}P.scrollTop=0,e.scrollTop=0,n(t.correct?"#mNext":"#mRetry").focus({preventScroll:!0})}for(const t of a.querySelectorAll("select"))t.onchange=()=>void me();return n("#mPlay").onclick=()=>W("play"),R.onclick=()=>W("hint"),n("#mCompare").onclick=()=>W("compare"),n("#mSolo").onclick=()=>W("solo"),n("#mListenMine").onclick=()=>W("mine"),n("#mUndo").onclick=()=>{r?.undo(),F()},n("#mClear").onclick=()=>{r?.clear(),F()},n("#mStart").onclick=be,b.onpointerdown=t=>{t.button===0&&g&&(t.preventDefault(),ce(60))},b.onclick=t=>{t.detail===0&&ce(60)},window.addEventListener("keydown",t=>{g&&t.code==="Space"&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&(t.preventDefault(),t.stopImmediatePropagation(),t.repeat||ce(60))},{capture:!0,signal:w.signal}),document.addEventListener("visibilitychange",()=>{document.hidden&&ue()},{signal:w.signal}),n("#mChordArea").onclick=t=>{const i=t.target.closest("button");!r||r.review||!i||(i.dataset.quality&&(r.answer.quality=i.dataset.quality),i.dataset.bass&&(r.answer.inversion=Number(i.dataset.bass)),F())},n("#mSubmit").onclick=p,n("#mRetry").onclick=()=>{r&&(_(),r.retry(),D=!1,o.stop(),n("#mResult").hidden=n("#mCompare").hidden=!0,n("#mTry").hidden=R.hidden=!1,n("#mReveal").replaceChildren(),n("#mVerdict").replaceChildren(),n("#mBreakdown").replaceChildren(),de(r.question,!0),W("play"))},n("#mSkip").onclick=n("#mNext").onclick=()=>{r?.question.mode==="melody"&&r.question.source==="river"&&(oe("Source").value="selection"),me()},{topic:se,stop:ue,mark:q,strike:ce,close:le,get active(){return!!m},dispose(){le(),w.abort(),s.remove(),a.remove()}}}const je="workbench.07.answers",Ne=[6,14,9,21,32,19,14,26,44,34,20,29,16,12,22,11,7].map((e,o)=>`<i style="height:${e}px;animation-delay:-${o*37%100/100}s"></i>`).join("");function Lt(e,o,d,c,l,s){const a=n(".pRoom"),v=n(".pKeys"),u=document.createElement("section");u.id="eRoom",u.setAttribute("aria-label","练耳"),u.innerHTML=`<style>${it}</style>
    <div class="eTop">
      <div class="eTabs" role="group" aria-label="练耳题型">
        <button id="eKey" aria-label="听音找键"><span>听音</span>找键</button><button id="eInterval" aria-label="音程听辨">音程<span>听辨</span></button>
        <button id="mChord" aria-pressed="false">和弦</button><button id="mTune" aria-pressed="false">旋律</button><button id="mTap" aria-pressed="false">节奏</button>
      </div>
      <div class="eOptions">
        <select id="eLevel" aria-label="听辨难度"><option value="basic">基础</option><option value="pro">专业</option></select>
        <select id="eAnchor" aria-label="参考音方式"><option value="random">随机参考</option><option value="fixed">固定 C4</option><option value="solo">无参考音</option></select>
        <select id="eRule" aria-label="本题判定规则"></select>
      </div>
      <button id="eBack">${ne("back")}回到乐谱</button>
    </div>
    <div class="eBody">
      <div class="eListen">
        <div id="eScope"></div>
        <div id="eArt" aria-hidden="true"><div>${Ne}</div>${ne("sound")}<div>${Ne}</div></div>
        <div id="eNotation"></div>
        <div id="ePrompt"></div>
        <div class="eActions">
          <button id="ePlay">${ne("play")}<span>听题</span></button>
          <button id="eRef">参考 C4</button><button id="eHint">提示</button>
        </div>
        <div id="eNotice" role="status"></div>
      </div>
      <div class="eAnswer">
        <div id="eTry">
          <div id="eSelect" aria-live="polite"></div>
          <div id="eChoices" role="group" aria-label="音程大小">${Ce.slice(1).map((p,t)=>`<button data-size="${t+1}">${p}</button>`).join("")}</div>
          <div class="eActions">
            <div id="eDirection" role="group" aria-label="旋律方向"><button data-dir="1">↗ 上行</button><button data-dir="-1">↘ 下行</button></div>
            <button id="eSkip" title="换题不计分">换一题</button><button id="eSubmit" disabled>提交</button>
          </div>
        </div>
        <div id="eResult" hidden>
          <div id="eVerdict" role="status"></div>
          <div class="eActions"><button id="eCompare">${ne("sound")}交替听</button><button id="eSwap">交换顺序</button><button id="eBoth">同时听</button></div>
          <div class="eActions"><button id="eRetry">订正</button><button id="eNext">下一题 ${ne("right")}</button></div>
        </div>
      </div>
    </div>
    <div class="eFoot"><span id="eCount"></span><span id="eStats"></span></div>`,e.append(u),a.classList.add("earOn"),n("#wMethod span").textContent="练习方式",n("#wMethod").title="切换练习方式",n("#wMethod").classList.remove("mActive");const h=n("#eLevel"),x=n("#eRule"),b=n("#eAnchor"),A="workbench.07.keyPool",R=Ae(A);let w=R&&Object.hasOwn(pe,R.bank)?R.bank:"basic",T=R?.reference&&["random","solo","fixed"].includes(R.reference)?R.reference:void 0,f="basic";const k=n("#eNotice"),m=n("#ePlay"),r=n("#eSubmit"),S=n("#eScope"),M=n("#ePrompt"),$=n("#eSelect"),B=Ae(je);let z=Array.isArray(B)?B.filter(p=>p?.version===1&&typeof p.id=="string"&&p.question&&Object.hasOwn(ve,p.question.rule)&&Array.isArray(p.retries)).slice(0,300):[];const C=z.filter(p=>U(p.question.rule)).map(p=>p.question);let g,D=0,G=0,I,j,X=!1;const N=()=>U(g.question.rule),V=xt(u,o,c,l,s),q=()=>{g.record&&(z=[g.record,...z.filter(p=>p.id!==g.record.id)].slice(0,300),he(je,z))};function F(){const p=g.question,t=z.filter(i=>Me(i.question)===Me(p)&&i.question.rule===p.rule);n("#eCount").textContent=(g.record&&!g.review?"订正中":"本题")+" · 重听 "+g.replays+" · 提示 "+g.hints,n("#eStats").textContent=t.length?"首答 "+t.filter(i=>i.correct).length+" / "+t.length+"　已订正 "+t.filter(i=>i.corrected).length:"本组还没有记录",n("#eStats").title="本机最近 300 题，按难度和判定规则统计"}function _(){if(V.active){V.mark();return}for(const i of a.querySelectorAll("[data-ear]"))i.removeAttribute("data-ear");const p=(i,y)=>{for(const L of a.querySelectorAll(`[data-midi="${i}"],[data-mini="${i}"]`))L.dataset.ear=y},t=g.question;g.review?(N()&&I&&I.value!==t.last&&p(I.value,"choice"),N()||p(t.first,"target"),p(t.last,"target")):(X&&p(t.first,"ref"),N()&&D&&p(D,"choice"))}const ue=new MutationObserver(_);ue.observe(v,{childList:!0});function re(){const p=N(),t=g.question.rule==="melodic";n("#eChoices").hidden=p,n("#eDirection").hidden=!t;for(const i of u.querySelectorAll("[data-size],[data-dir]"))i.setAttribute("aria-pressed",String(i.dataset.size?Number(i.dataset.size)===D:Number(i.dataset.dir)===G));$.innerHTML=p?`<b>${D?O(D):"试弹找音"}</b><span>${D?"继续试弹可改选，提交后才计分。":"在下方钢琴选音，最后一键为准。"}</span>`:t?"选择音程大小和方向":"只选音程大小，无需判断方向",r.disabled=!g.heard||!D||t&&!G,r.textContent=g.record?"提交订正":"提交",_()}function J(){V.active&&V.stop(),j?.(),j=void 0,u.classList.remove("ePlaying"),u.querySelector(".eSounding")?.classList.remove("eSounding")}function W(p){const t=g.question,i=p==="swap"?{...t,first:t.last,last:t.first,rule:"melodic"}:p==="together"?{...t,first:Math.min(t.first,t.last),last:Math.max(t.first,t.last),rule:"harmonic"}:t;n("#eNotation").innerHTML=ot(i),M.textContent=N()&&ae(t)==="solo"?"目标音 "+O(t.last):O(i.first)+(i.rule==="harmonic"?" ＋ ":" → ")+O(i.last)}function de(p,t){J();const i=g.question;if(!n("#pLevel").valueAsNumber){k.textContent="请先调高钢琴音量。";return}g.review&&W(p),p==="play"?(g.hear(),n("#ePlay span").textContent="重听",g.review||re(),k.textContent=N()?ae(i)==="solo"?"只播放目标音":"先听 "+O(i.first)+"，再听目标音":i.rule==="melodic"?"听两个音的距离和方向":"两个音同时响，只听距离"):p==="reference"||p==="hint"?(g.hint(),p==="reference"?(X=!0,_(),k.textContent="青色标记为 "+O(i.first)+"，可在琴上对照。"):k.textContent=N()?"听一遍 C 大调音阶，再试着找音。":"把两个音拉开，比较音程距离。"):p==="compare"?k.textContent="先听正确答案，再听你的选择。":p==="swap"?k.textContent="交换后 · "+we(i,{value:xe(i).value,direction:Math.sign(i.first-i.last)}):p==="together"&&(k.textContent="同时发声 · "+Ce[xe(i).value]),(p==="play"||p==="reference"||p==="hint")&&(F(),g.record&&q()),u.classList.add("ePlaying"),t.classList.add("eSounding"),j=o.audition(tt(i,p,I),()=>{t.classList.remove("eSounding"),u.classList.remove("ePlaying")})}function me(){J(),o.stop();const p=g.question,t=N();if(D=G=0,I=void 0,X=t&&ae(p)!=="solo",t&&o.lesson(w==="basic"?[60,72,48]:[60,55,79],0,!0),u.classList.toggle("ePair",!t),u.classList.toggle("eExtended",t&&(w==="wide"||w==="full")),u.classList.toggle("ePro",p.pro),n("#eKey").setAttribute("aria-pressed",String(t)),n("#eInterval").setAttribute("aria-pressed",String(!t)),u.classList.remove("eReview"),n("#eResult").hidden=!0,n("#eTry").hidden=!1,n("#eNotation").replaceChildren(),n("#eVerdict").replaceChildren(),n("#eArt").hidden=!1,t){const{tones:i,combinations:y}=Ve(w,ae(p));S.textContent=O(i[0])+"–"+O(i.at(-1))+" · "+(p.pro?"含黑键":"白键")+" · "+i.length+" 音"+(ae(p)==="random"?" / "+y+" 组":"")}else S.textContent=(p.pro?"G3 – G5 · 含黑键":"C4 – C5 · 白键")+"　/　"+ve[p.rule];M.textContent=t?X?"参考 "+O(p.first)+"　→　目标音 ？":"听一个音，找出琴键":p.rule==="melodic"?"两音先后响，听出距离和方向":"两音同时响，听出距离",n("#eRef").textContent="参考 "+O(p.first),n("#eSkip").hidden=!t,n("#eRef").hidden=!t,n("#eHint").hidden=!1,n("#ePlay span").textContent=g.heard?"重听":"听题",k.textContent=g.record?"订正不改变首答记录。":t&&(w==="full"||w==="wide")?"听题后可用琴下的音区条左右移动。":"先点「听题」，提交前可改选。",re(),F(),u.scrollTop=0}function se(p=!1){const t=x.value;if(U(t)){const i=He(t,w,b.value,C);C.unshift(i),C.length>300&&C.pop(),g=Pe(i)}else{const i=h.value==="pro";g=Pe(et(t,i,g?.question)),p&&o.lesson(i?[60,55,79]:[60,72,48],0,!0)}me()}function le(p){V.active&&V.close(),b.hidden=!p;const t=p?Object.keys(pe):["basic","pro"];h.innerHTML=t.map(y=>`<option value="${y}">${pe[y].name}</option>`).join(""),h.value=p?w:f,b.value=T??(w==="pro"?"solo":"random");const i=p?["exact","name"]:["melodic","harmonic"];x.innerHTML=i.map(y=>`<option value="${y}">${ve[y]}</option>`).join(""),se(!0)}function ce(p){if(V.active){V.strike(p);return}g.review||!N()||(D=p,re())}function be(){const p=g.question;I=G?{value:D,direction:G}:{value:D};const t=g.submit(I);if(!t)return;J(),o.stop(),q(),F();const i=N(),{detail:y,correct:L}=Le(p,I);i&&!v.querySelector('[data-midi="'+p.last+'"]')&&o.lesson([p.last],0,!0),u.classList.add("eReview"),n("#eTry").hidden=!0,n("#eResult").hidden=!1,n("#eArt").hidden=!0,n("#eRef").hidden=!0,n("#eHint").hidden=!0,W("play");const P=n("#eVerdict");if(P.classList.toggle("eOk",L),P.innerHTML=`<strong>${L?t.corrected?"已订正":"答对了":"再听听"} · ${we(p,xe(p))}</strong>
      <div>你的选择　${we(p,I)}　${y}</div>`,i&&I.value!==p.last&&(I.value-p.last)%12===0){const E=p.rule==="name"?"精确到八度时，"+Le({...p,rule:"exact"},I).detail:"只辨音名时，这个回答算对。";P.insertAdjacentHTML("beforeend","<small>"+E+"</small>")}n("#eSwap").hidden=i,n("#eBoth").hidden=i||p.rule==="harmonic",n("#eRetry").hidden=L,k.textContent=i?"金色是目标音，蓝色是你的选择。":"金色标出题目中的两个音。",_(),u.scrollTop=0,n("#eCompare").focus({preventScroll:!0})}n("#eBack").onclick=d,n("#eKey").onclick=()=>{(V.active||!N())&&le(!0)},n("#eInterval").onclick=()=>{(V.active||N())&&le(!1)};for(const[p,t]of[["#mChord","chord"],["#mTune","melody"],["#mTap","rhythm"]])n(p).onclick=()=>{u.dataset.topic!==t&&(J(),n("#eKey").setAttribute("aria-pressed","false"),n("#eInterval").setAttribute("aria-pressed","false"),n("#eNotation").replaceChildren(),n("#eVerdict").replaceChildren(),V.topic(t))};h.onchange=()=>{N()?(w=h.value,b.value=T??(w==="pro"?"solo":"random"),he(A,{bank:w,reference:T})):f=h.value,se(!0)},b.onchange=()=>{T=b.value,he(A,{bank:w,reference:T}),se()},x.onchange=()=>se(),m.onclick=()=>de("play",m);for(const[p,t]of[["Ref","reference"],["Hint","hint"],["Compare","compare"],["Swap","swap"],["Both","together"]]){const i=n("#e"+p);i.onclick=()=>de(t,i)}for(const p of u.querySelectorAll("[data-size],[data-dir]"))p.onclick=()=>{p.dataset.size?D=Number(p.dataset.size):G=Number(p.dataset.dir),re()};return r.onclick=be,n("#eSkip").onclick=n("#eNext").onclick=()=>{se(),m.focus({preventScroll:!0})},n("#eRetry").onclick=()=>{g.retry(),me(),de("play",m),m.focus({preventScroll:!0})},le(!0),s?(V.topic("melody"),n("#mPlay").focus({preventScroll:!0})):m.focus({preventScroll:!0}),{strike:ce,stop:J,dispose(){ue.disconnect(),J(),V.dispose(),o.stop();for(const p of a.querySelectorAll("[data-ear]"))p.removeAttribute("data-ear");a.classList.remove("earOn"),u.remove()}}}export{Lt as workbenchEar};
