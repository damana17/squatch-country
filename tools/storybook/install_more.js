// Installs a bake_more.js bake (creatures, vehicles, town buildings, props) without touching the other sheets: node install_more.js <bake folder>
const fs=require('fs'),path=require('path');
const dir=process.argv[2],root=path.resolve(__dirname,'../..'),art=path.join(root,'art/storybook'),metaFile=path.join(root,'js/storybook-meta.js');
const add=JSON.parse(fs.readFileSync(path.join(dir,'meta.json'),'utf8'));
const src=fs.readFileSync(metaFile,'utf8'),head=src.split('\n')[0],meta=JSON.parse(src.slice(src.indexOf('const SB_META=')+14,src.lastIndexOf(';')));
for(const g in add){if(g==='moreglow'||g==='marks'||g==='signs'){meta[g]=Object.assign(meta[g]||{},add[g]);continue}
  fs.copyFileSync(path.join(dir,g+".webp"),path.join(art,g.toLowerCase()+".webp"));meta[g]=add[g]}
fs.writeFileSync(metaFile,head+'\nconst SB_META='+JSON.stringify(meta)+';\n');
console.log('installed',Object.keys(add).join(', '));
