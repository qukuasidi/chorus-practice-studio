'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(__dirname,'..');
const types={'.html':'text/html;charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.png':'image/png','.pdf':'application/pdf','.otf':'font/otf','.csv':'text/csv;charset=utf-8','.musicxml':'application/vnd.recordare.musicxml+xml','.md':'text/plain;charset=utf-8'};
const server=http.createServer((req,res)=>{
  let name;
  try {name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}
  catch {res.writeHead(400).end();return;}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
  const file=path.resolve(root,'.'+(name==='/'?'/index.html':name));
  if(!file.startsWith(root+path.sep)){res.writeHead(404).end();return;}
  fs.stat(file,(error,stats)=>{
    if(error||!stats.isFile()){res.writeHead(404).end();return;}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Length':stats.size});
    if(req.method==='HEAD')res.end();
    else fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  });
});
server.listen(Number(process.argv[2]||0),'127.0.0.1',()=>console.log('http://127.0.0.1:'+server.address().port+'/'));

