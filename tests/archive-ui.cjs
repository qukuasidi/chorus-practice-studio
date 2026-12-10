'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),withBrowser=require('../src/check-browser.cjs');
const root=path.resolve(__dirname,'..'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const file=pathToFileURL(path.join(root,'index.html')).href;
async function main(){
  await withBrowser(process.env.CHOIR_BROWSER||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',async({send,evaluate,browser})=>{
    const checks=[];
    async function wait(exp){for(let i=0;i<200;i++){if(await evaluate(exp))return;await sleep(70);}throw Error('等待超时 '+exp+' | '+await evaluate("document.body.innerText.slice(-1000)"));}
    await send('Page.navigate',{url:file+'#resources'});
    await wait("document.querySelector('.hub-infocard #archive-open')");
    await evaluate(`window.testId='mine-00000000000000000000000000000001';
      window.feedArchive=async()=>{const score=await loadFrozenScore('wind');score.title='演练副本';
      const data={schema:'choir-rehearsal',version:2,name:'合唱存档演练',active:testId,songs:{[testId]:{}},scores:{[testId]:score}};
      const transfer=new DataTransfer();transfer.items.add(new File([JSON.stringify(data)],'test.json',{type:'application/json'}));
      const input=byId('archive-file');input.files=transfer.files;input.dispatchEvent(new Event('change'));}; await feedArchive()`.replace('await feedArchive()','feedArchive()'));
    const dialog=title=>"Array.from(document.querySelectorAll('dialog[open]')).find(e=>e.querySelector('h2')?.textContent==="+JSON.stringify(title)+")";
    const act=async(title,value)=>{await wait('!!('+dialog(title)+')');await evaluate("("+dialog(title)+").querySelector('button[value="+value+"]').click()");};
    await act('导入预览','cancel');
    assert.equal(await evaluate("studioReadLibrary().then(x=>x.length)"),0);checks.push('预览并取消后目录保持空');
    await evaluate('feedArchive()');
    await act('导入预览','yes');await act('导入完成','yes');
    await wait("document.querySelector('#st-render svg .measure')");
    assert.equal(await evaluate("studioReadLibrary().then(x=>x[0]?.name)"),'演练副本');checks.push('确认导入后可直接跟唱新增个人谱');
    await evaluate("location.hash='#resources'");
    await wait("document.querySelector('.hub-infocard #archive-undo')");
    await evaluate("byId('archive-undo').click()");
    await act('撤回上次导入','yes');await act('已撤回上次导入','yes');
    assert.equal(await evaluate("studioReadLibrary().then(x=>x.length)"),0);checks.push('只打开而未修改的个人谱随上次导入一起撤回');
    fs.writeFileSync(path.join(root,'verification','存档交互回归.json'),JSON.stringify({browser,checks},null,2));
    console.log(checks.join('\n'));
  });
}
main().catch(e=>{console.error(e);process.exitCode=1;});

