const fs=require('fs'),path=require('path'),esbuild=require('esbuild');
const collection=path.resolve(__dirname,'../..'),data=fs.readFileSync(path.join(__dirname,'female-packed.json'),'utf8');
const result=esbuild.buildSync({entryPoints:[path.join(__dirname,'business.js')],bundle:true,minify:true,format:'iife',write:false,target:'es2020'}).outputFiles[0].text;
const logo='data:image/webp;base64,'+fs.readFileSync(path.join(collection,'corn/juicy-journey-logo.webp')).toString('base64');
for(const [id,title]of [['sera-market','Sera Market'],['juice-line','Juice Line']]){
 const dest=path.join(collection,id);fs.mkdirSync(path.join(dest,'source'),{recursive:true});
 const config=JSON.stringify({id,title});
 let html=fs.readFileSync(path.join(__dirname,'business-template.html'),'utf8').replace('__TITLE__',title).replace('__LOGO__',logo).replace('__CONFIG__',config).replace('__CHARACTER__',data).replace('__GAME__',()=>result.replace(/<\/script/gi,'<\\/script'));
 if(Buffer.byteLength(html)>=5e6)throw Error('5 MB limit');fs.writeFileSync(path.join(dest,'index.html'),html);fs.writeFileSync(path.join(dest,'source/config.json'),config);console.log(id,Buffer.byteLength(html));
}
