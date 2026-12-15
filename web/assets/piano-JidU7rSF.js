import{r as Be,i as ce,$ as P,c as Te}from"./index-C8mTCuXC.js";const De=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];let Le=0;const be=Array.from({length:88},(o,s)=>{const d=s+21,t=De[d%12],n=t.endsWith("♯"),x=Le;return n||Le++,{midi:d,black:n,white:x,name:t+(Math.floor(d/12)-1),hz:440*2**((d-69)/12)}});function ue(o,s=23,d){const t=Math.max(0,Math.min(Le-o,Math.round(s)-Math.floor(o/2))),n=be.filter(h=>h.white<t+o&&h.white>=t+Number(h.black)),x=n.at(-1).midi,p=n.filter(h=>h.midi%12===0&&h.midi+12<=x),a=t+Math.floor(o/2),y=p.find(h=>d!==void 0&&d>=h.midi&&d<h.midi+12)??p.reduce((h,$)=>Math.abs($.white-a)<Math.abs(h.white-a)?$:h),g=new Map(Array.from("AWSEDFTGYHUJK",(h,$)=>["Key"+h,y.midi+$]));return{first:t,visible:n,bindings:g,center:a}}function Me(o,s,d){if(!s.length)return d;const t=s[0],n=Math.min(...s),x=Math.max(...s),p=Array.from({length:53-o},(y,g)=>ue(o,g+Math.floor(o/2),t)),a=y=>{const g=y.visible[0].midi,h=y.visible.at(-1).midi;return(g<=n&&h>=x?0:1e3)+([...y.bindings.values()].includes(t)?0:100)+(g<=t&&h>=t?0:1e4)+Math.abs(y.center-d)};return p.reduce((y,g)=>a(g)<a(y)?g:y).center}function Ge(o,s){const d=new Map,t=new Set;let n=!1;function x(g){if(n=g,!g){for(const h of t)o.release(h);t.clear()}}function p(g){const h=d.get(g);h!==void 0&&(d.delete(g),Array.from(d.values()).includes(h)||(n?t.add(h):o.release(h),s(h,!1)))}function a(g,h){if(d.get(g)===h)return;p(g);const $=Array.from(d.values()).includes(h);d.set(g,h),$||(t.delete(h)&&o.release(h),o.press(h),s(h,!0))}function y(){const g=new Set(d.values());d.clear(),t.clear(),n=!1,o.silence();for(const h of g)s(h,!1)}return{press:a,lift:p,pedal:x,stop:y}}const Ie=`
.pRoom{
 --gold:#ffdf99;--aqua:#65dcff;--sea:#105d88;--deep:#07172f;--night:#040e20;
 --rim:clamp(10px,1.7vw,28px);--hinge:clamp(42px,6.4dvh,66px);
 min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;isolation:isolate;
 background:radial-gradient(ellipse 68% 64% at 50% 35%,color-mix(in srgb,var(--sea) 68%,var(--deep)),transparent),
 linear-gradient(170deg,var(--deep),var(--night) 92%);color:#f2f9ff;overflow:hidden;
 padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
}
body[data-theme="1"] .pRoom{--sea:#0d666c;--gold:#86ebf9;--deep:#091b25}
body[data-theme="2"] .pRoom{--sea:#426e9d;--deep:#1c314c;--gold:#fff;--aqua:#91d5ff}
body[data-theme="3"] .pRoom{--sea:#904b31;--deep:#261713;--night:#19100e;--aqua:#ffc58c}
body[data-theme="4"] .pRoom{--sea:#743778;--deep:#1e1036;--gold:#e9ff89;--aqua:#94ffde}
body[data-theme="5"] .pRoom{--sea:#763356;--deep:#1a1630;--night:#0e0c20;--aqua:#ffbfbd}
body:is([data-theme="3"],[data-theme="5"]) .pSea{filter:sepia(.92) saturate(1.6)}
body[data-theme="4"] .pSea{filter:hue-rotate(52deg)}
.pRoom button{color:inherit;-webkit-tap-highlight-color:transparent}
.pRoom :is(.pBar,.pControls) button{touch-action:manipulation}
.pRoom .pBar{display:flex;gap:20px;height:clamp(68px,8.5dvh,88px);padding:0 3.7%;border-bottom:1px solid #caeaff22;background:#02102724}
.pBar b{border-left:1px solid #fff3;padding-left:21px;font-size:18px;letter-spacing:2px}
.pBar #pExit{padding:0 5px;font-size:15px;gap:10px}
.pBar #openExcerpts{border-radius:22px;padding:0 16px;font-size:14px;white-space:nowrap;background:#89d9ff18;color:var(--aqua);border:1px solid #8edaff52}
@media(max-width:760px){.pBar #openExcerpts{padding:0 9px;gap:4px;min-height:40px;font-size:13px}}
@media(max-width:520px){.pRoom .pBar b{display:none}}
@media(max-width:375px){.pBar #openExcerpts svg{display:none}}
.pVolume{margin-left:auto;gap:12px;font-size:14px;color:#daebff}
.pVolume output{min-width:38px}
.pVolume input{width:clamp(86px,11vw,162px);margin:0;outline-offset:0;appearance:none;touch-action:pan-y}
.pVolume input::-webkit-slider-runnable-track{height:5px;background:linear-gradient(to right,var(--gold) var(--percent),#f1f7ff40 var(--percent));border-radius:5px}
.pVolume input::-webkit-slider-thumb{appearance:none;height:16px;width:16px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #ffffff21,0 1px 4px #03122799;margin-top:-5.5px}
.pVolume input::-moz-range-track{height:5px;background:#f1f7ff40}
.pVolume input::-moz-range-progress{background:var(--gold)}
.pRoom :is(#pStop,#pCenter){border:1px solid #dbf1ff47;background:#d4e4ff0b;padding:0 18px;border-radius:24px;font-size:14px;min-height:44px;gap:10px;white-space:nowrap}
#pStop>i:not(.splash){width:11px;height:11px;border-radius:2px;background:#ffab95}
.pRoom :is(.pBar,.pControls) button:not(:disabled):hover{background:#ffffff20;color:#fff}
.pStage{position:relative;flex:1;display:flex;align-items:center;flex-direction:column;justify-content:center;padding-bottom:clamp(15px,3.2dvh,52px)}
.pLights{position:absolute;z-index:3;top:0;left:0;width:100%;pointer-events:none;user-select:none}
.pLights:not([hidden])~.pSky{z-index:4;pointer-events:none}
.pLights:not([hidden])~.pSky .pSea{display:none}
.pLights:not([hidden])~.pSky .pPitch{text-shadow:0 2px 5px #061326,0 0 14px #031127}
.pLights:not([hidden])~.pCase .pName{position:relative;z-index:4;text-shadow:0 1px 3px #03040b,0 0 6px #03040b}
.pSky{position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;
 width:100%;height:clamp(115px,23dvh,318px);padding-bottom:2.7dvh}
.pSea{position:absolute;inset:-22% 0 auto;height:143%;width:100%;pointer-events:none;z-index:-1;mask-image:radial-gradient(ellipse 24% 44% at 50% 45%,transparent 21%,#0002 46%,black 100%)}
.pRoom .pSky h1{font:600 clamp(36px,3.6vw,56px)/1.3 STSong,SimSun,serif;margin:0;padding-left:.2em;letter-spacing:.2em;color:#fffaf0;text-shadow:0 3px 20px #04122970}
.pPitch{font:normal 18px/1.4 Georgia,serif;color:var(--gold);display:flex;align-items:center;gap:16px;letter-spacing:1.6px}
.pPitch:before,.pPitch:after{content:'';width:54px;height:1px;background:linear-gradient(90deg,transparent,var(--gold))}
.pPitch:after{transform:rotate(180deg)}
.pCase{position:relative;width:min(94%,1560px);border-radius:16px 16px 12px 12px;
 padding:0 var(--rim) clamp(17px,2.8vh,30px);border:1px solid #667483;
 background:linear-gradient(90deg,#050910,#252d39 6px,transparent 1.6% 98.4%,#29333d calc(100% - 6px),#03080d),
 linear-gradient(180deg,#3d4853 0,#232c39 3px,#0c1520 var(--hinge),#0a0c11 82%,#181f2a);
 box-shadow:0 4px 0 #020612,0 21px 34px -8px #0009,0 2px 3px #cde4ff54 inset,0 -5px 4px #010611b0 inset}
.pName{height:var(--hinge);display:flex;align-items:center;justify-content:center;gap:14px;
 font:600 12px/1 Georgia,serif;color:#edd6a3;letter-spacing:.38em;text-shadow:0 1px #000;padding-left:.38em}
.pName i{width:40px;height:1px;background:linear-gradient(90deg,transparent,#eed497aa)}
.pName i:last-child{transform:rotate(180deg)}
.pKeys{height:clamp(172px,min(23vw,33dvh),355px);position:relative;isolation:isolate;touch-action:none;
 user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;
 background:#03040a;border-top:5px solid #912733;box-shadow:0 -2px 0 #c8995c,0 0 0 4px #06080e,0 4px 3px #000}
.pKeys:before{content:"";position:absolute;z-index:4;top:-5px;left:0;right:0;height:12%;pointer-events:none;background:linear-gradient(#0007,transparent)}
.pRoom .pKeys .pKey{position:absolute;top:0;min-height:0;min-width:0;margin:0;padding:0;display:block;
 transform:none;transition:none;overflow:visible;border:0;touch-action:none;cursor:pointer;
 font:500 13px/1 "Segoe UI",sans-serif;outline-offset:-3px;-webkit-user-select:none}
.pRoom .pKeys button.pKey:after,.pRoom .pKeys .ivory:before,.pRoom .pStrip button:after{display:none}
.pRoom .pKeys button.pKey:is(:hover,:active){transform:none}
.pRoom .pKeys .ivory{width:var(--unit);height:100%;border-radius:0 0 5px 5px;
 background:linear-gradient(90deg,#aeb3bb,#f6f5ef 6%,#fffdf7 54%,#f8f6ef 90%,#dededb 98%);
 color:#414d61;border:1px solid #11151b;
 box-shadow:inset 0 -7px 0 #b3b5b9,inset 0 -10px 1px #e7e6e0,inset 0 14px 34px -17px #141b28a6}
.pRoom .pKeys .ebony{width:calc(var(--unit) * .62);margin-left:calc(var(--unit) * -.31);height:61.5%;z-index:2;
 border-radius:0 0 5px 5px;background:linear-gradient(90deg,#171b22 0%,#353d49 9%,#0a0e16 19%,#141921 83%,#343a41 92%,#020509 100%);
 color:#d9e3ed;border:1px solid #03060c;box-shadow:0 6px 5px #0005,0 2px 2px #0009,inset 0 -10px #06070b,inset 0 -13px 1px #363b42}
.pRoom .pKeys .ebony:before{content:"";position:absolute;inset:0 12% 14px;border-radius:0 0 4px 4px;background:linear-gradient(178deg,#151a21,#292f38 77%,#15191d 99%);transform:none;opacity:1;animation:none}
.pKeys .pKey>*{pointer-events:none;position:absolute;left:50%;transform:translateX(-50%)}
.pKeys span{bottom:10%;font-weight:650;white-space:nowrap;color:#788291}
.pKeys .ebony span{bottom:23%;font-size:12px;color:#a3afbf}
.pKeys .pScaleTone.ivory span{color:#16416a}
.pKeys .pScaleTone.ebony span{color:#e4f6ff}
.pKeys .pRoot.ivory span{color:#0057a4}
.pKeys .pRoot.ebony span{color:#ffe198}
.pKeys .pKey[aria-pressed=true] span{color:#543212}
.pKeys .pScaleTone>em,.pLegend i{width:5px;height:5px;border-radius:50%;background:#5da3c1;bottom:5.4%}
.pKeys .pScaleTone.ebony>em{bottom:12%;background:#98ddf2}
.pKeys .pRoot>em,.pLegend i:first-child{width:7px;height:7px;rotate:45deg;border-radius:1px;background:#0975c6}
.pKeys .pRoot>em{rotate:none;transform:translateX(-50%) rotate(45deg)}
.pKeys .pRoot.ebony>em,.pLegend i:first-child{background:#ffd789}
.pKeys .pRoot.ebony[aria-pressed=true]>em{background:#704205}
.pKeys span i{position:absolute;left:50%;translate:-50% 0;width:3px;background:radial-gradient(circle,currentColor 1px,transparent 1.4px) center top/3px 3.5px repeat-y}
.pKeys span .above{bottom:calc(100% + 1px)}
.pKeys span .below{top:calc(100% + 1px)}
.pKeys.numbered .pKey.pScaleTone>em{bottom:auto;top:11%}
.pKeys.numbered .pScaleTone:not(.pRoot)>em{width:8px;height:3px;border-radius:2px}
.pKeys kbd,.pHelp kbd{font:500 12px/1.45 "Segoe UI",sans-serif;border-radius:4px;border:1px solid #8d99a9a6;min-width:1.65em}
.pKeys .ivory kbd{bottom:23%;background:#ffffff78}
.pKeys .ebony kbd{bottom:51%;border-color:#8290a48f}
.pHidden .pKeys :is(kbd,span,em),.pHidden .pLegend{display:none}
.pHidden .pRange span{visibility:hidden}
@media(hover:hover){
 .pRoom .pKeys .ivory:hover{background:linear-gradient(#dceaf3,#fff 45%,#c5e4fc)}
 .pRoom .pKeys .ebony:hover:before{background:linear-gradient(#222933,#314760)}
}
.pRoom .pKeys .ivory[aria-pressed=true]{background:linear-gradient(#f5edce,#ffe4a9 42%,#ffce76);color:#48300f;
 box-shadow:inset 0 0 0 2px #ffedbc,inset 0 -3px #cf924d,inset 0 16px 20px -10px #80320d55}
.pRoom .pKeys .ebony[aria-pressed=true]{background:#60380b;box-shadow:inset 0 -5px #1f1205,0 0 12px #ffc959;color:#281807}
.pRoom .pKeys .ebony[aria-pressed=true]:before{background:linear-gradient(#974d14,#ffc869 48%,#ffe3a0);inset:0 8% 8px}
.pKeys [aria-pressed=true]>*{translate:0 3px}
body[data-motion="full"] .pKeys [aria-pressed=true]{animation:pStrike .29s ease-out}
@keyframes pStrike{0%{filter:brightness(1.2)}35%{filter:brightness(1.08) saturate(1.6)}100%{filter:none}}
.pStrip{width:min(90%,870px);margin-top:clamp(19px,3.2dvh,44px);display:flex;align-items:stretch;justify-content:center;gap:14px;position:relative;z-index:6;font-size:14px}
.pStrip button{border-radius:11px;padding:0 14px;gap:8px;min-height:42px;min-width:0;white-space:nowrap;touch-action:manipulation;user-select:none}
.pStrip b{font-weight:550}
.pStrip>button,.pStrip #pLabels{border:1px solid #c1e4ff42;background:#b4dcff0b}
.pStrip>button{flex:1}
.pStrip #pScale b{color:var(--gold)}
.pStrip #pLabel{display:none}
.pStrip :is(#pScale,#pLabel) svg{width:16px;color:#b9d4ec}
.pStrip #pLabels{display:flex;align-items:center;border-radius:12px;padding:3px;gap:2px}
.pStrip #pLabels button{color:#bed0e1;min-height:36px;padding:0 clamp(10px,1.85vw,23px);border-radius:9px}
.pRoom .pStrip button:hover,.pStrip #pLabels button:hover{background:#bcdfff22;color:white;box-shadow:none}
.pStrip :is(#pLabels button,.pScaleGrid button)[aria-pressed=true]{background:var(--aqua);color:#072039;font-weight:650;box-shadow:0 0 14px #78d4ff27}
.pStrip #pPro .pSlash{display:none}
.pStrip #pPro[aria-pressed=true]{background:#bcdfff21;color:var(--gold)}
.pStrip #pPro[aria-pressed=true] .pSlash{display:block}
.pStrip #pPro b:after{content:'模式'}
.pStrip #pPedal{touch-action:none;-webkit-touch-callout:none}
.pLamp{width:7px;height:7px;border-radius:50%;background:#7990a9}
.pStrip #pPedal[aria-pressed=true]{color:var(--gold);background:#ffbc4817;border-color:var(--gold)}
#pPedal[aria-pressed=true] .pLamp{background:var(--gold);box-shadow:0 0 10px var(--gold)}
#pPedal[aria-pressed=true] .pFoot{transform-origin:3px 14px;transform:rotate(16deg);fill:var(--gold)}
body[data-motion="full"] .pFoot{transition:transform .12s ease-out}
.pStrip .pPop{position:absolute;bottom:calc(100% + 9px);left:0;width:min(100%,390px);background:#0c2036;border:1px solid #7ba6c28c;border-radius:16px;padding:14px;box-shadow:0 12px 40px #0009}
.pPop>div:not(.pScaleGrid){display:flex;justify-content:space-between;color:#fff1c9;align-items:baseline;margin-bottom:8px;font-weight:650}
.pPop span{color:#abc7df;font:13px "Segoe UI",sans-serif}
.pScaleGrid{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}
.pScaleGrid+div{margin-top:15px}
.pScaleGrid button{border:1px solid #abc7df36;background:#91d5ff09;font:600 16px Georgia;padding:0;min-height:38px;border-radius:8px}
.pControls,.pRange{display:flex;align-items:center;gap:14px}
.pControls{width:min(90%,870px);gap:32px;margin-top:clamp(13px,2.2dvh,27px)}
.pRange{flex:1;min-width:0}
.pRange button{background:#e1f5ff0c;border:1px solid #ebf6ff37;border-radius:50%;min-width:44px;min-height:44px;padding:0}
#pLeft svg{transform:rotate(180deg)}
.pRange span{font:14px "Segoe UI",sans-serif;color:#d8eaff;text-align:center;min-width:27px}
.pMap{position:relative;flex:1;min-width:0;height:52px;display:flex;align-items:center;touch-action:none;cursor:grab;outline-offset:6px;user-select:none}
.pMap:active{cursor:grabbing}
.pMini{width:100%;height:36px;position:relative;pointer-events:none}
.pMini i{position:absolute;width:calc(100% / 52 - 1px);background:#90a9bd;height:100%;border-radius:0 0 1px 1px}
.pMini .sharp{z-index:1;height:61%;width:calc(100% / 84);translate:-50%;background:#0a182b}
.pWindow{position:absolute;inset:-4px auto;z-index:2;background:#74d8ff30;border:2px solid var(--aqua);box-shadow:0 0 12px #1ec8fb55;border-radius:4px;backdrop-filter:brightness(1.5)}
.pMini .sounding{background:#ffbc4c;z-index:3}
.pHelp{display:flex;justify-content:center;align-items:center;gap:22px;font-size:13px;color:#a5bcd0;margin-top:clamp(12px,2.1vh,32px)}
.pLegend{display:inline-flex;align-items:center;gap:7px}
.pLegend i:not(:first-child){margin-left:6px}
.pHelp kbd{padding:1px 6px;margin-right:4px;color:#d9e9f6}
.pTouchHint{display:none}
@media(hover:none){.pKeys:not(.mapped) kbd,.pDeskHint{display:none}.pTouchHint{display:inline}}
@media(max-width:760px){
 .pRoom .pBar{padding:0 3%;height:62px;gap:10px}
 .pBar b{font-size:16px;letter-spacing:1px;border:none;padding:0;white-space:nowrap}
 #pExit span,.pVolume output{display:none}
 .pBar #pExit{min-width:32px}
 .pRoom #pStop{min-height:40px;padding:0 11px;gap:6px;font-size:13px}
 .pVolume{gap:6px}.pVolume input{width:clamp(54px,18vw,100px)}
 .pStage{padding-bottom:3.5vh}
 .pRoom .pSky h1{font-size:34px}
 .pPitch{font-size:15px;gap:10px;letter-spacing:.6px}
 .pPitch:before,.pPitch:after{width:22px}
 .pSky{height:clamp(122px,25dvh,233px)}
 .pSea{mask-image:radial-gradient(ellipse 43% 40% at 50% 45%,transparent 20%,#0002 55%,#000 100%)}
 .pCase{width:98%;--rim:7px;--hinge:42px;border-radius:10px;padding-bottom:15px}
 .pKeys{height:clamp(162px,min(52vw,31dvh),245px);border-top-width:4px}
 .pKeys kbd{font-size:10px;min-width:1.3em}
 .pKeys span,.pKeys .ebony span{font-size:11px}
 .pKeys .ivory kbd{bottom:25%}
 .pKeys .ebony kbd{bottom:58%}
 .pName{font-size:10px}
 .pStrip{width:94%;gap:7px;font-size:13px;margin-top:22px}
 .pStrip>button{padding:0 6px;gap:5px}
 .pStrip #pLabel{display:flex;flex:1.2}
 .pStrip #pPro b:after{content:''}
 .pStrip #pLabels{display:none}
 .pStrip #pLabels.opened{position:absolute;bottom:calc(100% + 9px);left:50%;transform:translateX(-50%);display:flex;width:min(100%,380px);padding:5px;background:#0c2036;border:1px solid #7ba6c28c;box-shadow:0 12px 40px #0009}
 .pStrip #pLabels button{flex:1;padding:0;min-height:40px}
 .pControls{margin-top:14px;flex-direction:column;width:94%;gap:10px}
 .pRange{width:100%;gap:5px}
 .pRange span{font-size:12px}
 .pMini{height:31px}
 .pRoom #pCenter{min-height:41px;font-size:13px}
 .pHelp{margin-top:14px;gap:12px;font-size:12px}
 .pLegend{gap:4px}
}
@media(min-width:496px) and (max-width:760px){
 .pControls{flex-direction:row;gap:13px}
 .pRoom #pCenter{padding:0 10px}
}
@media(max-width:495px){
 .pStrip{width:96%;gap:5px}
 .pKeys .ebony span{font-size:10px;bottom:24%;writing-mode:vertical-rl;transform:translateX(-50%) rotate(180deg)}
 .pKeys.numbered .ebony span{writing-mode:horizontal-tb;transform:translateX(-50%) scaleX(.82)}
 .pKeys .ebony kbd{bottom:63%}
 .pKeys .ivory span{font-size:10px;transform:translateX(-50%) scaleX(.9)}
 .pStrip>button{padding:0 3px;gap:3px}
 .pDeskHint kbd{padding:0 1px;margin-right:0}
 .pHelp{font-size:11px;gap:8px}
}
@media(max-width:360px){
 .pRoom .pBar{gap:6px;padding:0 2%}
 .pRoom #pStop{padding:0 8px}
 .pPitch{letter-spacing:0;font-size:13px}
 .pStrip{font-size:12px;gap:4px}
 .pStrip>button{gap:2px;padding:0 2px}
 .pStrip>button svg{width:16px}
 .pHelp{font-size:10px}
}
@media(max-height:660px) and (orientation:portrait){
 .pRoom .pBar{height:52px}
 .pSky{height:99px;gap:8px;padding-bottom:5px}
 .pControls{margin-top:7px;gap:4px}
 .pStrip{margin-top:14px}
 .pHelp{margin-top:7px}
 .pStage{padding-bottom:10px}
}
@media(min-height:636px) and (max-height:730px) and (orientation:landscape){
 .pSky{height:20dvh;gap:8px;padding-bottom:1.6dvh}
 .pStage{padding-bottom:10px}
 .pHelp{margin-top:8px}
 .pRoom .pBar{height:58px}
}
@media(max-height:635px) and (orientation:landscape){
 .pRoom{--hinge:27px;--rim:10px}
 .pRoom .pBar{height:50px;padding:0 2%}
 .pStage{padding:5px 0 10px;gap:0}
 .pSky{height:44px;padding:0;flex-direction:row}
 .pRoom .pSky h1,.pPitch{font-size:16px;letter-spacing:1px}
 .pPitch:before,.pPitch:after,.pHelp,.pName i{display:none}
 .pCase{width:98%;padding-bottom:10px;--hinge:24px}
 .pName{font-size:9px}
 .pKeys{height:clamp(100px,calc(100dvh - 258px),280px)}
 .pKeys .ivory kbd{bottom:25%}
 .pKeys .ebony kbd{bottom:58%;font-size:10px}
 .pKeys .ebony span{bottom:26%;font-size:11px}
 .pKeys .ivory span{bottom:12%;font-size:11px}
 .pKeys .pScaleTone.ebony>em{bottom:16%;height:4px;width:4px}
 .pStrip{margin-top:9px;width:94%;gap:7px}
 .pStrip button{min-height:36px}
 .pStrip #pLabels button{min-height:30px}
 .pStrip .pPop{width:100%;padding:9px}
 .pScaleGrid{grid-template-columns:repeat(12,1fr)}
 .pScaleGrid+div{margin-top:8px}
 .pControls{width:94%;margin-top:8px;flex-direction:row;gap:16px}
 .pRange{gap:7px}
 .pMap{height:42px}.pMini{height:26px}
 .pRoom #pCenter,.pRange button,.pRoom #pStop{min-height:38px}
 .pRange button{min-width:38px}
 .pSea{display:none}
}
@media(max-height:349px) and (orientation:landscape){
 .pRoom .pBar{height:43px}
 .pStage{padding:0 0 4px}
 .pSky{height:34px}
 .pControls{margin-top:5px}
 .pStrip{margin-top:6px}
}
`,Se=o=>Math.min(1,Math.max(0,o));function ee(o){const s=Se(o);return s*s*(3-2*s)}const xe=o=>Math.exp(-o*o),qe=.74,Fe=.49;function Ne(o){if(o.length===1)return{root:o[0],lean:0,width:1,accent:"aqua",curl:0};for(const t of o){const n=new Set(o.map(p=>(p.midi-t.midi+120)%12)),x=n.has(10)||n.has(11);if(n.has(7)&&n.has(4))return{root:t,lean:.52,width:1.25,accent:"gold",curl:x?.72:.13};if(n.has(7)&&n.has(3))return{root:t,lean:-.6,width:.94,accent:"violet",curl:x?.85:.48};if(n.has(6)&&n.has(3))return{root:t,lean:-.14,width:.74,accent:"rose",curl:.95};if(n.has(8)&&n.has(4))return{root:t,lean:.14,width:1.14,accent:"rose",curl:.66}}const s=o[0],d=(o.at(-1).midi-s.midi)%12;return{root:s,lean:.28*Math.sin(d),width:1.05,accent:"aqua",curl:d/14}}function Ve(o,s,d){o.sort((E,z)=>E.midi-z.midi);const t=o[0],n=o.at(-1),x=o.length>1,p=o.reduce((E,z)=>E+z.x,0)/o.length,a=Se(((t.midi+n.midi)/2-32)/58),{root:y,width:g,lean:h,accent:$,curl:k}=Ne(o);return{born:s,chord:x,rush:d,lean:h,curl:k,accent:$,x:.64*p+.24*y.x+.12*t.x,width:g*(.099-.052*a)+.069*(n.x-t.x),speed:(x?.49:.12)+(x?.3:.15)*a,power:x?Math.min(1.1,.52+.17*o.length):.72}}function Oe(o,s,d){d.fill(0);for(const t of o.pulses){const n=t.retire===void 0?1:1-ee((s-t.retire)/.18),x=1.06-(1-Se((s-t.born)/Fe))**3;for(let p=0;p<d.length;p++){const a=p/(d.length-1),y=.21*a,g=t.off===void 0?0:ee((s-t.off-y)/(qe-y)),h=n*(1-g)*ee((x-a+.07)/.14)*ee((a-g*.86+.1)/.1);d[p]=Math.max(d[p],h)}}}function Ue(o){const s=new Map,d=new Map,t=new Float32Array(o+1);let n,x=0,p=0,a=0,y=1;function g(k,E,z,l){let f=s.get(k);if(!z){d.delete(k);const L=f?.pulses.at(-1);L&&L.off===void 0&&(L.off=l);return}const N=n?l-n.born:1/0,I=N<.08&&d.size>0&&[...d.keys()].some(L=>s.get(L).strike>=n.born);I||(p=Se(p*Math.exp(-N/.33)+.62*(1-ee((N-.075)/.18)))),f||(f={midi:k,x:E,strike:l,pulses:[]},s.set(k,f)),f.strike=l;for(const L of f.pulses)L.retire!==void 0&&L.retire>=l&&delete L.retire;const j=f.pulses.at(-1);if(j&&j.retire===void 0&&l-j.born<.042?delete j.off:f.pulses.push({born:l}),d.set(k,{midi:k,x:E}),n=Ve([...d.values()],I?n.born:l,p),p>.43){for(const L of s.values())if(!d.has(L.midi))for(const B of L.pulses)B.retire??=l+.05}}function h(k,E=0,z=1){for(const[i,m]of s){for(;m.pulses.length;){const O=m.pulses[0];if((O.off??1/0)+qe>k&&(O.retire??1/0)+.18>k)break;m.pulses.shift()}m.pulses.length||s.delete(i)}const l=n?Math.max(0,k-n.born):1/0,f=Math.max(0,k-x);if(a+=(p*(1-ee((l-.15)/.46))-a)*(1-Math.exp(-f/.11)),y+=(4/Math.max(4,s.size)-y)*(1-Math.exp(-f/.1)),x=k,!n||l>1.28&&!s.size)return t.fill(0),{rays:s,lift:t,rush:a,strength:y,accent:"aqua"};const N=1-Math.exp(-f/(.042+.072*a)),I=n.power*(1-ee((l-.22)/(.89-.42*n.rush))),j=n.speed*l,L=(n.chord?1:.42)*(1-n.rush),B=I*L*ee(l/.15)*(1-ee((j-.26)/.22)),F=I*(.88-.37*n.rush)*(1-.65*L*ee(l/.38)),W=n.width*(1+n.rush*.45),X=d.size?[...d.values()].reduce((i,m)=>i+m.x,0)/d.size:n.x,_=d.size?ee((l-.24)/.5)*(.36+.08*Math.sin(l*2.1)):0,H=E+z*X+W*(n.lean+.34*Math.sin(l*1.72));for(let i=0;i<=o;i++){const m=i/o-E-z*n.x,O=(Math.abs(m)-j)/W,Y=m<0?-1:1,J=n.curl*xe((O+1.45)*1.36),Z=B*(1+Y*n.lean)*(xe(O)-J*.48),pe=F*xe(m/(1.52*W)-n.lean*.72),oe=Math.tanh((pe+Z+_*xe((i/o-H)/(W*1.45)))*1.38);t[i]=t[i]+(oe-t[i])*N}return{rays:s,lift:t,rush:a,strength:y,accent:n.accent}}function $(){d.clear(),s.clear(),t.fill(0),a=p=x=0,y=1,n=void 0}return{note:g,sample:h,clear:$,get active(){return!!(s.size||n&&x-n.born<=1.28)}}}const we=o=>Math.max(0,Math.min(1,o));function fe(o){return o=we(o),o*o*(3-2*o)}const{sin:Q,cos:Ae,PI:ye}=Math;function We(o){const s=document.createElement("canvas");s.width=s.height=96;const d=s.getContext("2d"),t=d.createRadialGradient(48,48,0,48,48,48);d.fillStyle=o;const n=d.fillStyle;return t.addColorStop(0,n),t.addColorStop(.27,n+"76"),t.addColorStop(.62,n+"22"),t.addColorStop(1,n+"00"),d.fillStyle=t,d.fillRect(0,0,96,96),s}function Xe(o,s){const d=o.getContext("2d");if(!d)return{note(){},clear(){},dispose(){}};const t=d,n=o.parentElement,x=n.querySelector(".pSky"),p=new Map;let a=0,y=0,g=0,h=0,$=0,k=0,E=0,z=0,l="",f="",N="",I="",j=0,L=0;const B=144,F=new Float32Array(B+1),W=new Float32Array(B+1),X=Ue(B),_=new Float32Array(25);function H(b,v,c,K,D,U){p.has(D)||p.set(D,We(D)),t.globalAlpha=U,t.drawImage(p.get(D),b-c,v-K,c*2,K*2)}function i(b,v,c,K,D){H(b,v,4*c,4*c,K,D*.65),t.globalAlpha=D,t.fillStyle="#ffffeb",t.beginPath(),t.moveTo(b,v-c*1.4),t.lineTo(b+c*.19,v-c*.18),t.lineTo(b+c,v),t.lineTo(b+c*.19,v+c*.18),t.lineTo(b,v+c*1.4),t.lineTo(b-c*.19,v+c*.18),t.lineTo(b-c,v),t.lineTo(b-c*.19,v-c*.18),t.fill()}function m(b,v,c){t.strokeStyle=v,t.globalAlpha=c,t.lineWidth=b,t.stroke()}function O(b,v,c,K){const D=Math.min(k,z*1.23),U=Math.min(120,a/11);for(let M=0;M<U;M++){const G=M*317.51%a,w=k-D*(.18+.78*(M*73%107)/107)+3*Q(M+b*.48),T=.42+.27*Q(M*8+b*1.6);M%9===1?i(G,w,2.3+1.7*T,f,T):(t.fillStyle=M%3?f:l,t.globalAlpha=T,t.fillRect(G,w,1.35,1.35))}for(let M=0;M<2;M++){const G=M?l:N;for(let w=0;w<=B;w++){const T=w/B,C=T*ye*3.15+M*1.53+.63*Q(.45*b+M*3),ne=fe((Math.abs(T-.5)*a-Math.min(100,a*.17))/Math.min(225,a*.32)),de=v[w],ae=.095+.04*Ae(C)+ne*(.33+.235*Q(C+.68)+.085*Q(1.84*C+b*.54)),te=de*(.95-ae)*(.17+.52*ne)*(M?.96:.64);F[w]=k-D*(ae+te),W[w]=k-D*(.035+ne*(.24+.2*Q(C-1.38)+.05*Ae(C*2.3-b*.71))+te*.46)}for(let w=0;w<=12;w++){const T=w/12;t.beginPath();for(let C=0;C<=B;C++)t.lineTo(a*C/B,F[C]*(1-T)+W[C]*T);w?m(.8,w===12?f:G,w===12?.43:.13+.12*(1-T)):(m(8,G,.038),m(3,G,.09),m(1.05,M?f:l,.78))}for(let w=1;w<B;w++){const T=we(v[w]);w%4===0&&H(w*a/B,F[w],a/17,14+T*32,G,.068+(.1+.1*K)*T),M&&w%2===0&&T>.01&&H(w*a/B,F[w],a/24,10+T*22,c,.29*T*(1-K));const C=Q(w*341+b*1.78+M*2);w%7===0&&C>0&&i(w*a/B,F[w],1.7+C*2.1+T*3,G,.72*C),M&&T>.46&&w%3===1&&i(w*a/B,F[w]-T*(8+6*Q(w*12+b*7)),3.8,c,(T-.46)*(1-K))}}}function Y(b,v,c,K){const D=Math.max(0,v-b.strike),U=1-fe(D/.32),M=c*(1-.38*K),G=h+$*b.x,w=G-a/2,T=w>1?1:-1,C=Math.min(1,z/150,a/540+.24),ne=T*Math.min(a*.31,195)*(1-Math.abs(w)*2/a),de=g-k+z*(.47+.35*we((b.midi-32)/58)+.065*Q(b.midi*1.69+v*1.1)),ae=b.midi*1.69+v*2.9,te=S=>G+ne*fe(S*1.46)+C*(17*Q(6*S+ae)+7*Q(10*S-ae))*S,le=S=>g-de*S,e=b.midi%12,r=e<3?l:e<6?f:e<9?I:N,u=b.pulses.at(-1).off,R=u!==void 0?1-fe((v-u)/(.19-.1*K)):1;H(G,g-3,50*C,53*C,r,R*(.54+.32*U)),H(G,g-4,70*C,6,r,R),i(G,g-4,(7+5*U*(1-K))*C,f,R),Oe(b,v,_);const q=t.createLinearGradient(0,g,0,g-de);t.fillStyle=r;const V=t.fillStyle;for(let S=0;S<=24;S++)q.addColorStop(S/24,V+Math.round(255*_[S]).toString(16).padStart(2,"0"));for(let S=-1;S<=1;S++){t.beginPath();for(let A=0;A<=24;A++){const re=A/24;t.lineTo(te(re)+S*C*13*Q(ye*re)*Q(7*re+ae*.62),le(re))}S?K<1&&m(.85,q,.67*M*(1-K)):(m(22*C,q,.047*M),m(10*C,q,.12*M),m(4*C,q,.31*M),m(1.45,q,M))}for(let S=0;S<=24;S+=2){const A=S/24;_[S]>.02&&H(te(A),le(A),26*C,25*C,r,.17*M*_[S])}i(te(1),le(1),C*6,r,M*_[24]);for(const S of b.pulses){const A=1-(1-we((v-S.born)/.54))**3;A<1&&i(te(A),le(A),C*6,r,M*_[Math.round(A*24)]*(1-fe((A-.72)/.28)))}for(let S=0;S<18&&K<1;S++){const A=(v*(.52+.13*(S%4))+S*.618+b.midi*.37)%1,re=M*_[Math.round(A*24)]*Q(A*ye)*(1-K);if(re<=0)continue;const Ke=te(A)+C*(9+37*A)*Q(S*116+A*4),ze=le(A);S%5===0?i(Ke,ze,3.8*C,f,re):(t.globalAlpha=re,t.fillStyle=S%2?r:"#fff9da",t.beginPath(),t.arc(Ke,ze,C*(.9+S%3*.42),0,2*ye),t.fill())}}function J(b){const v=b/1e3,{rays:c,lift:K,rush:D,accent:U,strength:M}=X.sample(v,h/a,$/a);t.clearRect(0,0,a,y),t.globalCompositeOperation="lighter",O(v,K,U==="gold"?f:U==="violet"?I:U==="rose"?"#ff89aa":l,D);for(const w of c.values())Y(w,v,M,D);t.globalCompositeOperation="destination-out",t.save(),t.translate(a/2,E),t.scale(Math.min(216,a*.4),Math.min(137,z*.72));const G=t.createRadialGradient(0,0,.46,0,0,1);G.addColorStop(0,"#000"),G.addColorStop(1,"#0000"),t.globalAlpha=1,t.fillStyle=G,t.fillRect(-1,-1,2,2),t.restore(),c.size&&H(a/2,(k+g-5)/2,a<640?93:116,17,"#ffffff",.9)}function Z(b){b-L>=(X.active?14:40)&&(L=b,J(b)),j=requestAnimationFrame(Z)}function pe(){if(o.hidden)return;const b=n.getBoundingClientRect(),v=s.getBoundingClientRect(),c=x.getBoundingClientRect();if(a=b.width,h=v.left-b.left,$=v.width,g=v.top-b.top+s.clientTop,k=c.bottom-b.top,z=c.height,E=k-z*.54,y=g+50,!a||!z)return;const K=Math.min(devicePixelRatio,1.75,Math.sqrt(9e5/(a*y))),D=Math.round(a*K),U=Math.round(y*K);o.width!==D&&(o.width=D),o.height!==U&&(o.height=U),o.style.height=y+"px",t.setTransform(o.width/a,0,0,o.height/y,0,0),t.lineCap="round",L=0}function oe(){X.clear(),L=0}function se(){if(cancelAnimationFrame(j),o.hidden=document.body.dataset.motion!=="full",o.hidden||document.hidden){oe();return}const b=getComputedStyle(n);l=b.getPropertyValue("--aqua").trim(),f=b.getPropertyValue("--gold").trim();const v=["3","5"].includes(document.body.dataset.theme);N=v?"#ff795f":"#418aff",I=v?"#ff91bd":"#ca8eff",pe(),j=requestAnimationFrame(Z)}function ke(b,v,c){o.hidden||document.hidden||(X.note(b,v,c,performance.now()/1e3),L=0)}const ie=new ResizeObserver(pe),me=new MutationObserver(se);for(const b of[n,x,s])ie.observe(b);return me.observe(document.body,{attributes:!0,attributeFilter:["data-motion","data-theme"]}),document.addEventListener("visibilitychange",se),se(),{note:ke,clear:oe,dispose(){cancelAnimationFrame(j),me.disconnect(),ie.disconnect(),document.removeEventListener("visibilitychange",se),oe()}}}const He="CDEFGAB",Pe=["Do","Re","Mi","Fa","Sol","La","Si"],$e=[0,2,4,5,7,9,11],ve=o=>o<0?"♭":o>0?"♯":"",_e=["C","D♭","D","E♭","E","F","F♯","G","A♭","A","B♭","B"],Qe=["A","B♭","B","C","C♯","D","D♯","E","F","F♯","G","G♯"],he=[!1,!0].flatMap(o=>_e.map((s,d)=>{const t=(d+(o?9:0))%12,n=o?Qe[d]:s;return{id:n+(o?"m":""),root:n,tonic:t,minor:o,major:d,letter:He.indexOf(s[0])}}).sort((s,d)=>s.tonic-d.tonic)),Re={name:"音名",fixed:"固定唱名",movable:"首调唱名",number:"简谱"};function Ce(o,s=!1){const d=$e.map((n,x)=>{const p=(o.letter+x)%7,a=(o.major+n-$e[p]+18)%12-6;return{letter:p,alter:a,index:x,offset:n}}),t=s||d.some(n=>n.alter<0);return Array.from({length:88},(n,x)=>{const p=x+21,a=(p-o.major)%12,y=d.filter(f=>f.offset<=a).at(-1),g=d[(y.index+1)%7],h=a===y.offset,$=!h&&(y.alter>0||t&&g.alter>=0),k=$?g:y,E=h?0:$?-1:1,z=k.alter+E,l=He[k.letter]+ve(z);return{name:l,pitch:l+(Math.floor((p-z)/12)-1),fixed:Pe[k.letter]+ve(z),movable:Pe[k.index]+ve(E),number:ve(E)+(k.index+1),register:Math.floor((p-E-60-o.major)/12),diatonic:h,tonic:p%12===o.tonic}})}const je=o=>o?"小调":"大调",Ee=o=>he.filter(s=>s.minor===o).map(s=>`<button data-scale="${s.id}" aria-label="${s.root}${je(o)}">${s.root}</button>`).join("");function Ze(o,s,d,t){const n=Be("piano.02");let x=he.find(i=>i.id===n?.scale)??he[0],p,a=n&&Object.hasOwn(Re,n.label)?n.label:"name",y=n?.pro===!0,g=Ce(x);o.innerHTML=`<button id="pScale" aria-controls="pScales" aria-expanded="false"><b></b>${ce("down")}</button>
    <div id="pScales" class="pPop" role="group" aria-label="选择调式" hidden>
      <div>大调 <span>主音 Do · 1</span></div>
      <div class="pScaleGrid">${Ee(!1)}</div>
      <div>自然小调 <span>主音 La · 6</span></div>
      <div class="pScaleGrid">${Ee(!0)}</div>
    </div>
    <button id="pLabel" aria-controls="pLabels" aria-expanded="false"><b></b>${ce("down")}</button>
    <div id="pLabels" role="group" aria-label="琴键标记">
      ${Object.entries(Re).map(([i,m])=>`<button data-label="${i}">${m}</button>`).join("")}
    </div>
    <button id="pPro" title="切换基础与专业模式" aria-label="专业模式，隐藏琴键提示">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.3"/><path class="pSlash" d="M3 3L21 21"/>
      </svg><b></b>
    </button>
    <button id="pPedal" aria-label="延音踏板" aria-pressed="false" title="轻点切换延音，或长按踏板、按住空格">
      <svg viewBox="0 0 26 22" width="24" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 19H24"/><path class="pFoot" d="M3 15V11L18 4Q24 2 23 8L9 15Z"/>
      </svg><b>延音</b><i class="pLamp"></i>
    </button>`;const h=P("#pScale"),$=P("#pLabel"),k=P("#pScales"),E=P("#pLabels"),z=P("#pPro"),l=P("#pPedal"),f=(i,m)=>i.setAttribute("aria-pressed",String(m));function N(){P("#pScale b").textContent=x.root+" "+je(x.minor),P("#pLabel b").textContent=Re[a],P("#pPro b").textContent=y?"专业":"基础",f(z,y),P(".pRoom").classList.toggle("pHidden",y);for(const i of k.querySelectorAll("button"))f(i,i.dataset.scale===x.id);for(const i of E.querySelectorAll("button"))f(i,!y&&i.dataset.label===a)}function I(){k.hidden=!0,E.classList.remove("opened"),h.setAttribute("aria-expanded","false"),$.setAttribute("aria-expanded","false")}function j(i,m,O){const Y=i.getAttribute("aria-expanded")==="true";I(),!Y&&(i.setAttribute("aria-expanded","true"),m===k?k.hidden=!1:E.classList.add("opened"),O&&(m.querySelector("button[aria-pressed=true]")??m.querySelector("button"))?.focus())}function L(i,m){if(i===h)return j(i,k,m);if(i===$)return j(i,E,m);i!==l&&(i.dataset.scale?(x=he.find(O=>O.id===i.dataset.scale),g=Ce(x),m&&h.focus()):i.dataset.label?(a=i.dataset.label,y=!1,m&&$.offsetWidth&&$.focus()):i===z&&(y=!y),I(),N(),s(),Te("piano.02",{scale:(p??x).id,label:a,pro:y}))}N();const B=i=>i.target.closest("button");o.onclick=i=>{const m=B(i);m&&m!==l&&L(m,i.detail===0)},o.onpointerdown=i=>{const m=B(i);!m||m===l||i.button!==0||(i.isPrimary?i.pointerType==="mouse"&&i.preventDefault():(i.preventDefault(),L(m,!1)))},document.addEventListener("pointerdown",i=>{(!o.contains(i.target)||B(i)===l)&&I()},{signal:t,capture:!0}),o.addEventListener("focusout",i=>{o.contains(i.relatedTarget)||I()});let F=!1,W=!1,X,_=0;function H(){const i=F||W;d(i),f(l,i)}return l.onpointerdown=i=>{i.button!==0||X!==void 0||(i.preventDefault(),l.setPointerCapture(i.pointerId),X=i.pointerId,_=i.timeStamp,F=!F,H())},l.onpointerup=l.onpointercancel=l.onlostpointercapture=i=>{i.pointerId===X&&(X=void 0,(i.type!=="pointerup"||i.timeStamp-_>=320)&&(F=!1,H()))},l.oncontextmenu=i=>i.preventDefault(),l.onclick=i=>{i.detail===0&&(F=!F,H())},{signature(i,m=!1){if(i===void 0){if(!p)return;x=p,p=void 0}else{p??=x;const O=(i*7%12+12)%12;x.major!==O&&(x=he.find(Y=>!Y.minor&&Y.major===O))}g=Ce(x,m),N(),s()},get notes(){return g},get label(){return a},get pro(){return y},space(i){i!==W&&(W=i,H())},reset(){I(),X=void 0,F=W=!1,f(l,!1)}}}function Ye(){const o=Array.from({length:37},(d,t)=>{const n=t*3.1,x=t/36;return`<path d="M-20 ${133+n} C 240 ${-90+n*2.4} 360 ${428-n} 670 ${222+n*.47} S 1130 ${-34+n*3} 1460 ${230-n*1.5}" opacity="${t%9===0?.72:.2+.19*x}" stroke="${t%9===0?"#ffe4a1":"url(#foam)"}"/>`}).join(""),s=Array.from({length:94},(d,t)=>{const n=t*347%1440,x=54+t*t*79%216,p=t%8===0?1.65:.8;return Math.abs(n-720)<231?"":`<circle cx="${n}" cy="${x}" r="${p}" opacity="${.3+.13*(t%5)}"/>`}).join("");return`<svg class="pSea" aria-hidden="true" viewBox="0 0 1440 340" preserveAspectRatio="none">
    <defs><linearGradient id="foam"><stop stop-color="#49d6ff"/><stop offset=".5" stop-color="#bbe5ff" stop-opacity=".1"/><stop offset="1" stop-color="#67e5ff"/></linearGradient></defs>
    <g fill="none">${o}</g><g fill="#ffedc0">${s}</g></svg>`}const ge=(o,s)=>100*o/s+"%";function Je(){return be.map(o=>`<i data-mini="${o.midi}" class="${o.black?"sharp":""}" style="left:${ge(o.white,52)}"></i>`).join("")}function tt(o,s,d){const t=Be("piano.01"),n=Number.isInteger(t?.level)&&t.level>=0&&t.level<=100?t.level:65,x=d??P("#app");x.innerHTML=`<style>${Ie}</style><section class="pRoom" aria-label="视唱练耳">
    <header class="pBar">
      <button id="pExit" aria-label="返回曲库">${ce("back")}<span>曲库</span></button>
      <b>视唱练耳</b>
      ${d?"":`<button id="openExcerpts">${ce("book")}曲库选段</button>`}
      <label class="pVolume"> <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14"/></svg>
        <input id="pLevel" type="range" min="0" max="100" value="${n}" aria-label="钢琴音量"><output for="pLevel"></output></label>
      <button id="pStop" aria-label="全部停音" title="全部停音 (Esc)"><i></i>全部停音</button>
    </header>
    <div class="pStage">
      <canvas class="pLights" aria-hidden="true" hidden></canvas>
      <div class="pSky">${Ye()}
        <h1>自由钢琴</h1>
        <output class="pPitch" aria-live="off"></output>
      </div>
      <div class="pCase">
        <div class="pName" aria-hidden="true"><i></i>BLUE OCEAN<i></i></div>
        <div class="pKeys" role="group" aria-label="自由钢琴 88 键"></div>
      </div>
      <div class="pStrip" role="group" aria-label="钢琴练习设置"></div>
      <div class="pControls">
        <div class="pRange">
          <button id="pLeft" aria-label="向低音移动一个八度">${ce("right")}</button>
          <span class="pLow"></span>
          <div class="pMap" role="slider" tabindex="0" aria-label="移动钢琴音区" aria-valuemin="0">
            <div aria-hidden="true" class="pMini">${Je()}<div class="pWindow"></div></div>
          </div>
          <span class="pHigh"></span>
          <button id="pRight" aria-label="向高音移动一个八度">${ce("right")}</button>
        </div>
        <button id="pCenter"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/></svg>回中央 C</button>
      </div>
      <div class="pHelp"><span class="pLegend"><i></i>主音 <i></i>调内音</span>
        <span class="pDeskHint">按字母弹奏　按住 <kbd>空格</kbd> 延音　<kbd>Esc</kbd> 全部停音</span>
        <span class="pTouchHint">轻点切换延音，长按松手即停</span></div>
    </div>
  </section>`;const p=P(".pKeys"),a=P(".pMap"),y=P(".pWindow"),g=P(".pPitch"),h=P("#pLeft"),$=P("#pRight"),k=P("#pLevel");function E(){const e=k.valueAsNumber;o.volume(e/100),P(".pVolume output").textContent=e+"%",k.style.setProperty("--percent",e+"%")}k.oninput=E,E();const z=()=>p.clientWidth>=1120?29:p.clientWidth>=790?22:15;let l=z(),f=ue(l,Number.isInteger(t?.center)?t.center:23),N,I;const j=()=>Te("piano.01",{center:N??f.center,level:k.valueAsNumber});k.onchange=j;const L=new Set,B=new Set,F=Xe(P(".pLights"),p),W=new AbortController,X={signal:W.signal};let _=0,H,i,m=!1,O,Y=!1,J;const Z=document.createElement("div");Z.id="wBeacon",Z.setAttribute("aria-hidden","true"),Z.innerHTML="<i></i><i></i><i></i><b></b>";function pe(){Z.remove();for(const R of[p,a])R.querySelector("[data-next]")?.removeAttribute("data-next");if(!i||c.pro)return;const e=p.querySelector('[data-midi="'+i.midi+'"]'),r=a.querySelector('[data-mini="'+i.midi+'"]');if(r&&(r.dataset.next=""),!e)return;const u=be[i.midi-21];e.dataset.next="",Z.style.left=ge(u.white-f.first+(u.black?0:.5),l),Z.dataset.midiHint=String(u.midi),p.append(Z),oe()}function oe(){i&&Z.isConnected&&Z.style.setProperty("--approach",document.body.dataset.motion==="full"?i.power.toFixed(3):"1")}function se(){for(const q of[p,a])q.querySelector("[data-guide]")?.removeAttribute("data-guide");const e=H?.cue;if(!e||c.pro)return;const r=p.querySelector('[data-midi="'+e.midi+'"]'),u=a.querySelector('[data-mini="'+e.midi+'"]'),R=String(e.attack%2);r&&(r.dataset.guide=R),u&&(u.dataset.guide=R)}function ke(e,r,u=!1){const R=H,q=m!==u;m=u;const V=i?.attack!==r?.attack||i?.midi!==r?.midi||i?.ready!==r?.ready;i=r,H=e,(q||u&&(R?.cue!==e?.cue||V))&&G(),V?pe():oe(),!(!q&&!V&&!!R==!!e&&R?.cue===e?.cue)&&(e?.cue?.attack!==R?.cue?.attack&&se(),b())}function ie(){if(clearTimeout(_),(H||i)&&!c.pro){me();return}g.textContent=c.pro?"专业模式":"A4 = 440 Hz"}function me(){const e=H?.cue,r=document.createElement("span");if(r.id="wNow",r.textContent="休止",e){const{pitch:u}=c.notes[e.midi-21],R=e.midi<f.visible[0].midi?"← ":e.midi>f.visible.at(-1).midi?"→ ":"";r.textContent=(m?"请弹　":"示范　")+(e.lyric?e.lyric+" · ":"")+R+u}if(g.replaceChildren(),H&&g.append(r),i&&(!L.size||!H)){const u=document.createElement("span");u.id="wUpcoming";const R=i.midi<f.visible[0].midi?"← ":i.midi>f.visible.at(-1).midi?"→ ":"";u.textContent=(i.ready?"起音　":"下一音　")+R+c.notes[i.midi-21].pitch,g.append(u)}if(L.size){const u=document.createElement("span");u.id="wHand",u.textContent="手弹　"+[...L].sort((R,q)=>R-q).map(R=>c.notes[R-21].pitch).join(" "),g.append(u)}}function b(){if(clearTimeout(_),c.pro||H||i){ie();return}if(g.childElementCount&&ie(),!L.size){_=window.setTimeout(ie,1100);return}const e=[...L].sort((V,S)=>V-S),r=e.map(V=>c.notes[V-21]),u=r[0],R=c.label,q=be[e[0]-21].hz.toFixed(2);g.textContent=r.length===1?u.pitch+(R==="name"?"":" · "+u[R])+"　"+q+" Hz":r.slice(0,5).map(V=>R==="name"?V.pitch:V[R]).join("　")+(r.length>5?"　…":"")}const v=Ge(o,(e,r)=>{r?L.add(e):L.delete(e);const u=be[e-21];F.note(e,(u.white-f.first+(u.black?0:.5))/l,r),p.querySelector('[data-midi="'+e+'"]')?.setAttribute("aria-pressed",String(r)),a.querySelector('[data-mini="'+e+'"]').classList.toggle("sounding",r),b(),O?.(e,r),!r&&Y&&!L.size&&queueMicrotask(G)}),c=Ze(P(".pStrip"),D,v.pedal,W.signal);function K(){B.clear(),v.stop(),c.reset(),F.clear(),ie()}function D(){p.classList.toggle("numbered",c.label==="number");for(const e of p.querySelectorAll(".pKey")){const r=Number(e.dataset.midi),u=c.notes[r-21],R=c.label==="name"&&r%12===0&&u.name==="C"?u.pitch:u[c.label];e.setAttribute("aria-label",c.pro?"琴键 "+(r-20):u.pitch+(r===60?" 中央 C":"")+(c.label==="name"?"":" "+R)+(u.tonic?" 主音":u.diatonic?" 调内音":"")),e.classList.toggle("pScaleTone",u.diatonic&&!c.pro),e.classList.toggle("pRoot",u.tonic&&!c.pro);const q=e.querySelector("span");if(q.textContent=c.pro?"":R,!c.pro&&c.label==="number"&&u.register){const V=document.createElement("i");V.className=u.register>0?"above":"below",V.style.height=3.5*Math.abs(u.register)+"px",q.append(V)}}se(),pe(),L.size?b():ie()}function U(){const{first:e,visible:r,bindings:u}=f,R=new Map([...u].map(([S,A])=>[A,S.slice(-1)]));p.style.setProperty("--unit",100/l+"%"),p.innerHTML=r.map(S=>{const A=R.get(S.midi);return`<button class="pKey ${S.black?"ebony":"ivory"}" data-midi="${S.midi}"
        aria-pressed="false" tabindex="${A==="A"?0:-1}" style="left:${ge(S.white-e,l)}"
        ${A?'aria-keyshortcuts="'+A+'"':""}>
        ${A?"<kbd>"+A+"</kbd>":""}<span></span><em aria-hidden="true"></em></button>`}).join(""),D(),y.style.left=ge(e,52),y.style.width=ge(l,52),h.disabled=e===0,$.disabled=e+l===52;const q=r[0].name,V=r.at(-1).name;P(".pLow").textContent=q,P(".pHigh").textContent=V,a.setAttribute("aria-valuemax",String(52-l)),a.setAttribute("aria-valuenow",String(e)),a.setAttribute("aria-valuetext",q+" 至 "+V)}function M(e,r){const u=z(),R=ue(u,e,r);l===u&&R.first===f.first&&R.bindings.get("KeyA")===f.bindings.get("KeyA")||(K(),l=u,f=R,U())}function G(){Y=!1;const e=H?.cue?.midi??i?.midi;if(!(m&&(!e||[...f.bindings.values()].includes(e)))&&!(!m&&!J)){if(L.size){Y=!0;return}if(m&&e)J??=f,f=ue(l,Me(l,[e],f.center),e);else if(J)f=ue(l,J.center,J.bindings.get("KeyA")),J=void 0;else return;U()}}U();const w=new ResizeObserver(()=>{l!==z()&&(M(I?Me(z(),I,f.center):f.center,I?.[0]),m&&G())});w.observe(p),h.onclick=()=>{M(f.center-7),j()},$.onclick=()=>{M(f.center+7),j()},P("#pCenter").onclick=()=>{M(23),j()},P("#pStop").onpointerdown=e=>{e.button===0&&K()},P("#pStop").onclick=e=>{e.detail===0&&K()},P("#pExit").onclick=()=>{K(),s()};const T=e=>{const r=a.getBoundingClientRect();return(e.clientX-r.left)*52/r.width};let C=0;a.addEventListener("touchstart",e=>{e.cancelable&&e.preventDefault()},{passive:!1}),a.onpointerdown=e=>{if(e.button||!e.isPrimary)return;const r=T(e);C=r>=f.first&&r<f.first+l?r-f.center:0,a.setPointerCapture(e.pointerId),M(r-C)},a.onpointermove=e=>{a.hasPointerCapture(e.pointerId)&&M(T(e)-C)},a.onlostpointercapture=j,a.onkeydown=e=>{const r={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1,PageUp:7,PageDown:-7,Home:-52,End:52};Object.hasOwn(r,e.key)&&(e.preventDefault(),M(f.center+r[e.key]),j())};function ne(e){const r=document.elementsFromPoint(e.clientX,e.clientY).find(R=>R.hasAttribute("data-midi")),u="touch"+e.pointerId;r&&p.contains(r)?v.press(u,Number(r.dataset.midi)):v.lift(u)}p.onpointerdown=e=>{e.button===0&&(e.preventDefault(),p.setPointerCapture(e.pointerId),B.add(e.pointerId),ne(e))},p.onpointermove=e=>{B.has(e.pointerId)&&ne(e)};const de=e=>{B.delete(e.pointerId)&&v.lift("touch"+e.pointerId)};p.onpointerup=p.onpointercancel=de,p.onlostpointercapture=e=>{e.target===p&&de(e)},p.oncontextmenu=e=>e.preventDefault(),window.addEventListener("keydown",e=>{if(e.key==="Escape"){K();return}if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;const r=e.target;if(r.isContentEditable||r.closest?.("textarea,select,input:not([type=range]),[role=textbox]"))return;if(e.code==="Space"&&!r.closest?.("button")){e.preventDefault(),e.repeat||c.space(!0);return}if(p.contains(r)&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();const q=p.querySelector('[data-midi="'+(Number(r.dataset.midi)+(e.key==="ArrowRight"?1:-1))+'"]');q&&(r.tabIndex=-1,q.tabIndex=0,q.focus());return}const u=p.contains(r)&&(e.code==="Space"||e.code==="Enter"),R=u?Number(r.dataset.midi):f.bindings.get(e.code);R!==void 0&&(u||p.classList.add("mapped"),e.preventDefault(),e.repeat||v.press(e.code,R))},X),window.addEventListener("keyup",e=>{e.code==="Space"&&c.space(!1),v.lift(e.code)},X),window.addEventListener("blur",K,X);let ae=0;p.onclick=e=>{const r=e.target.closest("[data-midi]");if(!r||e.detail!==0)return;const u="tap"+ ++ae;v.press(u,Number(r.dataset.midi)),setTimeout(()=>v.lift(u),240)};function te(e,r,u=!1){J=void 0,Y=!1,I=e,e?(N??=f.center,M(Me(z(),e,f.center),e[0])):N!==void 0&&(M(N),N=void 0),c.signature(r,u)}function le(e,r){O=e,r.addEventListener("abort",()=>{O=void 0},{once:!0})}return{stop:K,lesson:te,guide:ke,onStrike:le,audition:o.audition,clock:o.clock,noteName:e=>c.notes[e-21].pitch,dispose(){K(),W.abort(),w.disconnect(),F.dispose()}}}export{tt as pianoRoom};
