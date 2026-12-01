// Installs a camp bake (bake_camp.js) without touching the other sheets: node install_camp.js <bake folder>
const fs=require('fs'),path=require('path');
const dir=process.argv[2],root=path.resolve(__dirname,'../..'),art=path.join(root,'art/storybook'),metaFile=path.join(root,'js/storybook-meta.js');
fs.mkdirSync(art,{recursive:true});
for(const s of['camp','campsnow','campshadow'])fs.copyFileSync(path.join(dir,s+'.webp'),path.join(art,s+'.webp'));
const src=fs.readFileSync(metaFile,'utf8'),head=src.split('\n')[0],body=src.slice(src.indexOf('const SB_META=')+14,src.lastIndexOf(';'));
const meta=JSON.parse(body),add=JSON.parse(fs.readFileSync(path.join(dir,'meta.json'),'utf8')),glow=JSON.parse(fs.readFileSync(path.join(dir,'glow.json'),'utf8'));
Object.assign(meta,add);meta.campglow=glow;
fs.writeFileSync(metaFile,head+'\nconst SB_META='+JSON.stringify(meta)+';\n');
console.log('installed',Object.keys(add).join(', '));
