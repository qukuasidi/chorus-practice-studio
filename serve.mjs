import { createServer } from 'node:http'
import { createReadStream, existsSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { sep, join, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'

const folder=fileURLToPath(new URL('./web/',import.meta.url))
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.json':'application/json','.mp3':'audio/mpeg',
  '.css':'text/css','.pdf':'application/pdf','.otf':'font/otf','.png':'image/png','.txt':'text/plain;charset=utf-8','.pcm':'application/octet-stream'}

export async function preview(port=0){
  if(!existsSync(join(folder,'index.html')))throw Error('dist/web is missing. Run npm run build first.')
  const base=realpathSync(folder)
  const server=createServer((req,res)=>{
    if(req.headers.host!=='127.0.0.1:'+server.address().port||!['GET','HEAD'].includes(req.method))return res.writeHead(403).end()
    try{
      const name=decodeURIComponent(req.url.split('?')[0]).slice(1)||'index.html'
      if(!/^[\w./+-]+$/.test(name)||name.startsWith('.')||name.includes('..'))throw Error()
      const path=realpathSync(join(base,name))
      if(!path.startsWith(base+sep)||!statSync(path).isFile())throw Error()
      // The γ desktop launcher uses the same member entry as the published packages.
      const member=name==='index.html'&&process.argv.includes('--gamma')
        ?Buffer.from(readFileSync(path,'utf8').replace('<html ','<html data-member-entry ')):undefined
      const size=member?.length??statSync(path).size,range=req.headers.range
      const header={'Content-Type':types[extname(path)]??'application/octet-stream','X-Content-Type-Options':'nosniff',
        'Cache-Control':/^assets\//.test(name)||req.url.includes('?v=')?'public,max-age=31536000,immutable':'no-cache',
        'Accept-Ranges':'bytes'}
      let start=0,end=size-1
      if(range){
        const m=/^bytes=(\d*)-(\d*)$/.exec(range)
        if(m){
          start=m[1]?+m[1]:Math.max(0,size-Number(m[2]))
          if(m[1]&&m[2])end=Math.min(end,+m[2])
        }
        if(!m||start>end)return res.writeHead(416,{'Content-Range':'bytes */'+size}).end()
        header['Content-Range']='bytes '+start+'-'+end+'/'+size
      }
      res.writeHead(range?206:200,{...header,'Content-Length':end-start+1})
      if(req.method==='HEAD')return res.end()
      if(member)return res.end(member.subarray(start,end+1))
      const stream=createReadStream(path,{start,end})
      stream.on('error',()=>res.destroy()).pipe(res)
      res.on('close',()=>stream.destroy())
    }catch{res.writeHead(404).end()}
  })
  await new Promise((ok,fail)=>server.once('error',fail).listen(port,'127.0.0.1',ok))
  return {url:'http://127.0.0.1:'+server.address().port+'/',close(){server.close();server.closeAllConnections()}}
}
if(resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(process.argv.includes('--current')){
    const tag=readFileSync('VERSION','utf8').trim()
    if(!existsSync(join(folder,'VERSION'))||readFileSync(join(folder,'VERSION'),'utf8').trim()!==tag)
      throw Error('Please run npm run build for '+tag)
    console.log('dist/web '+tag)
  }
  if(process.argv.includes('--check')){
    const test=await preview()
    try{
      const entry=await (await fetch(test.url)).text()
      const js=entry.match(/src="([^"]+\.js)"/)?.[1]
      if(!js||!(await fetch(new URL(js,test.url))).ok)throw Error('Incomplete preview')
      console.log('Preview OK')
    }finally{test.close()}
    process.exit(0)
  }
  // A stable origin keeps the library history and theme across launcher restarts.
  // Gamma's browser storage must stay separate from the previous local site.
  const local=process.argv.includes('--gamma') ? await preview(41739) : await preview(41740).catch(error=>{
    if(!['EADDRINUSE','EACCES'].includes(error.code))throw error
    console.log('Port 41740 is busy. Browser preferences on this temporary port are separate.')
    return preview()
  })
  console.log('Choir preview   '+local.url+'   (Ctrl+C to stop)')
  if(process.argv.includes('--open')&&process.platform==='win32'){
    spawn(join(process.env.SystemRoot,'System32','rundll32.exe'),['url.dll,FileProtocolHandler',local.url],
      {windowsHide:true,stdio:'ignore'}).on('error',()=>console.log(local.url))
  }
  if(process.argv.includes('--open')&&process.platform!=='win32')spawn(process.platform==='darwin'?'open':'xdg-open',[local.url],{stdio:'ignore'}).on('error',()=>console.log(local.url))
  process.once('SIGINT',local.close)
}
