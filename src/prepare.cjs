'use strict';
// One-time extraction from the audited handoff. Subsequent builds run offline from this project alone.
const fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..');
const baseline=process.argv[2] || path.join(root,'..','合唱练习台_重构蓝图','资源基线');
const original=fs.readFileSync(path.join(baseline,'原版.html'),'utf8');
const start=original.indexOf('<script type="application/octet-stream" id="choir-file-0">');
const map=original.indexOf('<script>window.CHOIR_EMBEDDED=',start);
const end=original.indexOf('</script>',map);
if(start<0||map<0||end<0) throw Error('源文件结构不匹配');
const core=original.slice(0,start)+original.slice(end+9);
fs.writeFileSync(path.join(__dirname,'upstream.html'),core);
const raw=path.join(baseline,'原始资源');
for(const entry of fs.readdirSync(raw,{withFileTypes:true})){
  fs.cpSync(path.join(raw,entry.name),path.join(root,entry.name),{recursive:true});
}
const index=JSON.parse(fs.readFileSync(path.join(baseline,'默认工程索引.json')));
const presets=path.join(root,'assets','presets');fs.mkdirSync(presets,{recursive:true});
const summary={};
for(const row of index){
  const data=fs.readFileSync(path.join(baseline,'默认工程快照',row.id+'.json'),'utf8');
  fs.writeFileSync(path.join(presets,row.id+'.js'),'window.CHOIR_PRESETS['+JSON.stringify(row.id)+']='+data+';');
  summary[row.id]={bars:row.bars,parts:row.parts.length,voices:row.parts.join(' ')};
}
fs.writeFileSync(path.join(__dirname,'catalog-summary.json'),JSON.stringify(summary));
fs.copyFileSync(path.join(baseline,'资源清单.json'),path.join(__dirname,'resource-manifest.json'));

