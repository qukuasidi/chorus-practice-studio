'use strict';
const path=require('node:path'), fs=require('node:fs'), assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const withBrowser=require('../src/check-browser.cjs');
const root=path.resolve(__dirname,'..');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const xml='<?xml version="1.0" encoding="UTF-8"?><score-partwise version="4.0"><work><work-title>交换回归</work-title></work><part-list><score-part id="P1"><part-name>女高音 S</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><voice>1</voice><type>whole</type><lyric><text>风</text></lyric></note></measure></part></score-partwise>';
function storedZip(name,bytes){
  const key=Buffer.from(name),data=Buffer.from(bytes);
  let crc=0xffffffff;for(const byte of data){crc^=byte;for(let b=0;b<8;b++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
  crc=(~crc)>>>0;
  const head=Buffer.alloc(30);head.writeUInt32LE(0x04034b50);head.writeUInt16LE(20,4);head.writeUInt32LE(crc,14);head.writeUInt32LE(data.length,18);head.writeUInt32LE(data.length,22);head.writeUInt16LE(key.length,26);
  const cen=Buffer.alloc(46);cen.writeUInt32LE(0x02014b50);cen.writeUInt16LE(20,4);cen.writeUInt16LE(20,6);cen.writeUInt32LE(crc,16);cen.writeUInt32LE(data.length,20);cen.writeUInt32LE(data.length,24);cen.writeUInt16LE(key.length,28);
  const end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(1,8);end.writeUInt16LE(1,10);end.writeUInt32LE(cen.length+key.length,12);end.writeUInt32LE(head.length+key.length+data.length,16);
  return Buffer.concat([head,key,data,cen,key,end]);
}
async function main(){
  await withBrowser(process.env.CHOIR_BROWSER||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',async({send,evaluate,browser})=>{
    const passed=[];
    async function wait(exp){for(let i=0;i<250;i++){if(await evaluate(exp))return;await sleep(80);}throw Error(exp+' | '+await evaluate("document.getElementById('st-status')?.textContent"));}
    await send('Page.navigate',{url:pathToFileURL(path.join(root,'index.html')).href+'#studio/import'});
    await wait("document.querySelector('.desk-v2') && document.querySelector('#st-render svg')");
    async function inject(name,bytes){
      const b64=Buffer.from(bytes).toString('base64');
      await evaluate(`(()=>{const d=new DataTransfer();d.items.add(new File([Uint8Array.from(atob(${JSON.stringify(b64)}),c=>c.charCodeAt(0))],${JSON.stringify(name)}));const input=byId('st-file');input.files=d.files;input.dispatchEvent(new Event('change'));})()`);
    }
    await inject('roundtrip.musicxml',xml);
    await wait("byId('st-status').textContent.includes('roundtrip.musicxml')");
    assert.equal(await evaluate("byId('st-title').value"),'交换回归');passed.push('独立 MusicXML 可编辑导入');
    await inject('roundtrip.mxl',storedZip('score.musicxml',xml));
    await wait("byId('st-status').textContent.includes('roundtrip.mxl')");
    passed.push('MXL 主乐谱解包与可编辑导入');
    await evaluate("window.outputs={};studioDownload=(name,content,type)=>window.outputs[type]={name,content};byId('st-save').click();byId('st-xml').click()");
    const flags=await evaluate(`(()=>{const score=JSON.parse(outputs['application/json'].content);const xml=new DOMParser().parseFromString(outputs['application/vnd.recordare.musicxml+xml'].content,'application/xml');return {bars:score.bars.length,pitch:xml.querySelector('note pitch step')?.textContent,lyric:xml.querySelector('note lyric text')?.textContent}})()`);
    assert.deepEqual(flags,{bars:1,pitch:'C',lyric:'风'});passed.push('工程 JSON、MusicXML 导出保留节数、音高与歌词');
    await wait("document.querySelector('#st-render svg .note')");
    await evaluate("window.print=()=>{window.printSheets=document.querySelectorAll('.studio-print svg').length};byId('st-print').click()");
    await wait("window.printSheets>0");passed.push('打印命令生成分页矢量谱面');
    const raw=JSON.parse(fs.readFileSync(path.join(root,'src/catalog-summary.json'),'utf8'));
    assert.equal(Object.keys(raw).length,16);
    await inject('invalid.mxl',Buffer.from('invalid'));
    await wait("byId('st-status').textContent.includes('ZIP') || byId('st-status').textContent.includes('压缩')");
    assert.equal(await evaluate("byId('st-title').value"),'交换回归');passed.push('损坏 MXL 显示错误并保留当前工程');
    fs.writeFileSync(path.join(root,'verification','文件交换回归.json'),JSON.stringify({browser,passed},null,2));
    console.log(passed.join('\n'));
  });
}
main().catch(e=>{console.error(e);process.exitCode=1;});

