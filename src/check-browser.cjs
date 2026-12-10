'use strict';
const fs=require('node:fs'), path=require('node:path'), os=require('node:os');
const {spawn}=require('node:child_process');
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
module.exports=async function withBrowser(executable,task) {
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'choir-wave-'));
  const child=spawn(executable,['--headless','--disable-gpu','--enable-precise-memory-info','--autoplay-policy=no-user-gesture-required','--no-first-run','--disable-extensions','--no-default-browser-check','--disable-features=msEdgeFirstRunExperience','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:'ignore'});
  let ws, startupError; child.on('error',e=>{startupError=e});
  try {
    const marker=path.join(profile,'DevToolsActivePort');
    for(let n=0;!fs.existsSync(marker)&&n<300;n++){if(startupError)throw startupError;await delay(100);}
    const port=fs.readFileSync(marker,'utf8').split(/\r?\n/)[0];
    const targets=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();
    const target=targets.find(t=>t.type==='page'&&t.url==='about:blank')??targets.find(t=>t.type==='page');
    ws=new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
    let seq=0;
    const pending=new Map();
    const listeners=new Map();
    function on(method,handle){listeners.set(method,handle);}
    ws.onmessage=e=>{const m=JSON.parse(String(e.data));listeners.get(m.method)?.(m.params);const cb=pending.get(m.id);if(cb){pending.delete(m.id);m.error?cb.reject(Error(m.error.message)):cb.resolve(m.result)}};
    function send(method,params={}){return new Promise((resolve,reject)=>{let id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});}
    async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;}
    const browser=(await send('Browser.getVersion')).product;
    return await task({browser,send,evaluate,on});
  } finally {
    ws?.close();
    if(child.exitCode===null){child.kill();await Promise.race([new Promise(r=>child.once('exit',r)),delay(2000)]);}
    const resolved=path.resolve(profile);
    if(path.dirname(resolved)===path.resolve(os.tmpdir())&&path.basename(resolved).startsWith('choir-wave-')) {
      try {fs.rmSync(resolved,{recursive:true,force:true,maxRetries:3,retryDelay:100});} catch {}
    }
  }
};
