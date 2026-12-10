'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..'), single=path.join(root,'..','合唱练习台_2.0_单文件.html');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'src/resource-manifest.json'),'utf8')).resources;
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const data=fs.readFileSync(single);
const mapIndex=data.indexOf('<script>window.CHOIR_EMBEDDED=');
const line=data.toString('utf8',mapIndex,data.indexOf('</script>',mapIndex));
const [map,gzip]=line.slice('<script>window.CHOIR_EMBEDDED='.length,-1).split(';window.CHOIR_GZIP=').map(JSON.parse);
const index=new Map(manifest.map(r=>[r.path,r]));
for(const [name,[mime,id]] of Object.entries(map)){
  const token=Buffer.from('id="'+id+'">');
  const pos=data.indexOf(token);
  assert.notEqual(pos,-1);
  const from=pos+token.length, end=data.indexOf('</script>',from);
  let bytes=Buffer.from(data.toString('ascii',from,end),'base64');
  if(gzip[name]) bytes=zlib.gunzipSync(bytes);
  assert.deepEqual(bytes,fs.readFileSync(path.join(root,name)),name);
  if(index.has(name))assert.equal(sha(bytes),index.get(name).sha256,name);
}
assert.equal(Object.keys(map).length,351);
const result={originalResources:manifest.length,frozenPresets:16,embeddedEntries:Object.keys(map).length,compressedEntries:Object.keys(gzip).length,singleFileBytes:data.length,singleFileSHA256:sha(data),indexBytes:fs.statSync(path.join(root,'index.html')).size};
fs.writeFileSync(path.join(root,'verification','发布校验.json'),JSON.stringify(result,null,2));
console.log(result);

