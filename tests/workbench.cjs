'use strict';
const path=require('node:path'), fs=require('node:fs'), assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const withBrowser=require('../src/check-browser.cjs');
const root=path.resolve(__dirname,'..'), verify=path.join(root,'verification');
const browser=process.env.CHOIR_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const url=pathToFileURL(path.join(root,'index.html')).href;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function main() {
  fs.mkdirSync(verify,{recursive:true});
  await withBrowser(browser,async({send,evaluate,on,browser:engine})=>{
    const errors=[],checks=[];
    on('Runtime.exceptionThrown',p=>errors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text));
    await send('Runtime.enable');await send('Page.enable');
    async function wait(expression) {
      for(let i=0;i<180;i++) {if(await evaluate(expression))return;await sleep(100);}
      throw Error('等待超时 '+expression+' | '+await evaluate("document.body.innerText.slice(0,1000)"));
    }
    const check=(value,message)=>{assert.ok(value,message);checks.push(message);};
    async function shot(name){const result=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});fs.writeFileSync(path.join(verify,name),Buffer.from(result.data,'base64'));}
    async function size(width,height){await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});}
    await size(1280,850);
    await send('Page.navigate',{url});
    await wait("document.querySelectorAll('.hub-song').length===16");
    await shot('曲库桌面.png');
    await evaluate("document.querySelector('.hub-find input').value='茨冈';document.querySelector('.hub-find input').dispatchEvent(new Event('input'))");
    check(await evaluate("document.querySelectorAll('.hub-song').length===1 && document.querySelector('.hub-song').hash==='#zigu'"),'曲名搜索定位唯一练习入口');
    await evaluate("document.querySelector('.hub-find input').value='';document.querySelector('.hub-find input').dispatchEvent(new Event('input'));document.querySelector('a[href=\"#resources\"]').click()");
    await wait("document.querySelector('.hub-infocard details[open]')");
    check(await evaluate("byId('archive-open').getBoundingClientRect().width>0"),'资料页备份动作可见');
    await evaluate("document.querySelector('.hub-nav a[href=\"#library\"]').click()");
    await wait("document.querySelector('.hub-song[href=\"#river\"]')");
    await evaluate("document.querySelector('.hub-song[href=\"#river\"]').click()");
    await wait("document.querySelector('#st-render svg .measure') && document.querySelector('.v2-mainbar')");
    await shot('跟唱桌面.png');
    await size(390,844);await sleep(200);
    check(await evaluate("document.documentElement.scrollWidth<=390"),'390 像素练习页无横向溢出');
    await shot('跟唱手机.png');
    await evaluate("document.querySelector('.v2-voice-button').click()");
    await wait("document.querySelector('#v2-studio-sheet[open]')");
    await shot('手机声部.png');
    await evaluate("const pick=document.querySelector('.v2-voice-modes').parentElement.querySelector('select');pick.selectedIndex=1;pick.dispatchEvent(new Event('change'));document.querySelector('.v2-voice-modes button:nth-child(2)').click();document.querySelector('#v2-studio-sheet').close()");
    check(await evaluate("document.querySelector('.v2-voice-button').textContent.includes('突出')"),'选声部后突出模式即时反映到播放栏');
    await evaluate("document.querySelector('#st-render svg .note').dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}))");
    check(await evaluate("!location.hash.startsWith('#studio')"),'跟唱点音头保持练习模式');
    await evaluate("document.querySelector('.studio-header .studio-back').click()");
    await wait("document.querySelector('.hub-hero-copy')");
    check(await evaluate("document.querySelector('.hub-launch').hash==='#river'"),'曲库首页继续最近曲目');
    check(await evaluate("!!JSON.parse(localStorage.getItem('choir.v2.session:river')).sound.performance.focus && !(await studioReadSaved('river'))".replace("!!JSON","(async()=>!!JSON")+")()"),'混音设置保存为练习覆盖层，内置谱无写入');
    await evaluate("document.querySelector('.hub-launch').click()");
    await wait("document.querySelector('#st-render svg .measure')");
    check(await evaluate("document.querySelector('.v2-voice-button').textContent.includes('突出')"),'重新打开恢复突出声部');
    await evaluate("document.querySelector('#st-copy-preset').click()");
    await wait("document.querySelector('.desk-v2:not(.studio-practice)') && document.querySelector('#st-render svg .measure')");
    check(await evaluate("!byId('st-save-shared').hidden && byId('st-title').value.endsWith('（副本）')"),'显式编辑副本保留原曲');
    await evaluate("document.querySelector('#st-save-shared').click()");
    await wait("catalog.some(x=>x.personal)");
    await evaluate("location.hash='#personal'");
    await wait("document.querySelector('.hub-edit')");
    check(await evaluate("document.querySelector('.hub-song-label strong').textContent.endsWith('（副本）')"),'已保存的个人曲可在我的曲谱重新打开');
    await size(320,740);
    await evaluate("location.hash='#library'");
    await wait("document.querySelector('.hub-hero-copy')");
    check(await evaluate("document.documentElement.scrollWidth<=320"),'320 像素曲库可浏览');
    await evaluate("location.hash='#resources'");
    await wait("document.querySelector('.hub-infocard details[open]')");
    check(await evaluate("document.querySelectorAll('#practice-archive').length===1"),'往返工作区后存档面板保持唯一且可用');
    assert.deepEqual(errors,[]);
    fs.writeFileSync(path.join(verify,'界面回归.json'),JSON.stringify({browser:engine,checks,errors},null,2));
    console.log(engine,checks.length+' UI checks passed');
  });
}
main().catch(error=>{console.error(error);process.exitCode=1;});
