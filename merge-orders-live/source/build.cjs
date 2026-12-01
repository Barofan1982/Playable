const fs=require('fs'),path=require('path');
const root=__dirname,manifest=JSON.parse(fs.readFileSync(path.join(root,'asset-manifest.json'))),assets={},audio={};
for(const id of [...Object.keys(manifest.items),'zuri-atlas','chloe-atlas'])assets[id]='data:image/webp;base64,'+fs.readFileSync(path.join(root,'assets',id+'.webp')).toString('base64');
for(const c of JSON.parse(fs.readFileSync(path.join(root,'audio/manifest.json')))){if(c.error)throw Error(c.error);audio[c.id]={text:c.text,duration:c.duration,envelope:c.envelope,src:'data:audio/mpeg;base64,'+fs.readFileSync(path.join(root,'audio',c.id+'.mp3')).toString('base64')}}
let html=fs.readFileSync(path.join(root,'template.html'),'utf8').replace('__ASSETS__',JSON.stringify(assets)).replace('__AUDIO__',JSON.stringify(audio));
for(const [token,file]of [['__RULES__','rules.js'],['__PERFORMANCE__','performance.js'],['__GAME__','game.js']])html=html.replace(token,fs.readFileSync(path.join(root,file),'utf8').replace(/<\/script/gi,'<\\/script'));
if(Buffer.byteLength(html)>=5000000)throw Error('5 MB limit');fs.writeFileSync(path.join(root,'../index.html'),html);console.log('Live Orders '+Buffer.byteLength(html)+' bytes');
