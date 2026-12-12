// Portrait design space, measured in 720ths of the game width. The board and hit test share one transform.
const C=CONFIG,mode=C.mode,rock=mode==='rocks',tank=mode==='water',balls=mode==='balls',valves=mode==='valves';
const $=id=>document.getElementById(id),canvas=$('game'),ctx=canvas.getContext('2d',{alpha:false}),stage=$('stage');
const qa=new URLSearchParams(location.search).has('qa'),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,v)=>a+(b-a)*v;
const ease=t=>clamp(t)**2*(3-2*clamp(t)),PI=Math.PI,sin=Math.sin,cos=Math.cos,TAU=2*PI,colors=['#ff3544','#ffcf18','#7cfa36','#20cdff'];
const swatch=rock?['#2563ac','#203a77','#111f54','#5ddfff']:tank?['#09718a','#0a485d','#052f50','#5be5d7']:balls?['#9251bd','#512d83','#341963','#e9acff']:['#6452b2','#39327d','#1a1758','#92c8ff'];
let S,random,auto=false,audio,last=performance.now(),pointer=null,nextSeed=C.seed,H=1280,B=0,A=0,T=0,ready=false,dpr=1;
const sprites={},loaders=[],logo=document.querySelector('#hud .logo');
for(const [key,val]of Object.entries(RESOURCES)){
 const img=new Image();img.src=val;sprites[key]=img;loaders.push(img.decode());
}
loaders.push(logo.decode());
const atlas=[[110,7,132,396],[396,7,180,396],[689,9,175,394],[1018,38,154,365],[52,420,232,385],[412,423,146,382],[680,421,234,384],[1029,421,157,384],[47,832,248,408],[389,831,185,409],[707,835,144,405],[986,834,209,406]];
const pieces=[[22,24,379,380],[435,24,380,380],[851,24,379,380],[20,436,382,382],[438,436,372,373],[864,432,363,387],[22,855,380,380],[426,830,396,402],[873,841,332,392]];
const frames=[],items=[];
function extract(img,[x,y,w,h],pad,span){
 const c=document.createElement('canvas');
 c.width=Math.round(span*(w+pad*2)/(h+pad*2));c.height=span;
 const g=c.getContext('2d');g.imageSmoothingQuality='high';
 g.drawImage(img,x-pad,y-pad,w+2*pad,h+2*pad,0,0,c.width,c.height);return c;
}
function cacheArt(){
 for(const rec of atlas)frames.push(extract(sprites.sera,rec,5,rec[3]+10));
 for(let k=0;k<pieces.length;k++)items.push(extract(sprites.units,pieces[k],5,k<4?164:k===7?384:292));
}
function space(){
 const r=canvas.getBoundingClientRect();H=Math.round(r.height*720/r.width);
 dpr=Math.max(1,Math.min(1.65,r.width*(window.devicePixelRatio||1)/720,Math.sqrt(2450000/(720*H))));
 const w=Math.round(720*dpr),h=Math.round(H*dpr);
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 ctx.setTransform(w/720,0,0,h/H,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='medium';
 B=H-502;A=B-74;
 if(S){S.cell=156;S.boardX=(720-S.cols*S.cell)*.5;S.boardY=B;}
}
function localPoint(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*720/r.width,y:(e.clientY-r.top)*H/r.height}}
window.__jjView={screen(x,y){const scale=canvas.clientWidth/720;return{x:x*scale,y:y*scale,scale}},inverse:localPoint};
function gradient(x,y,dx,dy,...stops){const g=ctx.createLinearGradient(x,y,x+dx,y+dy);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
const vert=(y,h,...colors)=>gradient(0,y,0,h,...colors),horiz=(x,w,...colors)=>gradient(x,0,w,0,...colors);
function glow(x,y,r,bright,opacity=1){ctx.save();ctx.globalAlpha*=opacity;const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,bright);g.addColorStop(1,bright.slice(0,7)+'00');circle(x,y,r,g);ctx.restore()}
function word(v,x,y,sz,col='#fff',width=680){
 ctx.fillStyle=col;ctx.font=sz+'px JJFinal, Trebuchet MS, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(v,x,y+sz*.049,width)
}
function icon(n,x,y,w,h=w,rad=0){
 if(w<=0||h<=0)return;
 if(rad){ctx.save();ctx.translate(x,y);ctx.rotate(rad);ctx.drawImage(items[n],-w/2,-h/2,w,h);ctx.restore()}
 else ctx.drawImage(items[n],x-w*.5,y-h*.5,w,h);
}
function glint(x,y,r,col='#fff'){
 ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(x,y-r);for(let a=0;a<4;a++){const b=a*PI*.5;ctx.quadraticCurveTo(x+(cos(b)+sin(b))*r*.07,y+(sin(b)-cos(b))*r*.07,x+cos(b)*r*.79,y+sin(b)*r)}ctx.fill()
}
function capsule(x,y,w,h,bg='#172655',trim='#fff3ce'){
 const l=x-w/2,t=y-h/2,r=h*.5;
 rr(l,t+4,w,h,r,'#1a113962');
 rr(l,t,w,h,r,bg,trim,3);
}
function gold(x,y,w,h,r=10){
 rr(x,y+4,w,h,r,'#8a3816');rr(x,y,w,h,r,vert(y,h,'#fffdab','#ffcd36','#ec7c0c','#ffb622'),'#ae561c',2);
 rr(x+4,y+2,w-8,Math.min(7,h*.28),Math.min(4,r),'#fffcd68c');
}
function cap(x,y,r=8){
 circle(x,y+2,r,'#8f471e');circle(x,y,r,vert(y-r,2*r,'#fffccd','#ffc43a','#be6018'));
 ellipse(x-r*.25,y-r*.57,r*.42,r*.24,'#fffeee');
}
function clockInfo(){
 const secs=rock?rockGap()/3.2:tank?((1-S.water)/.012):balls?(1-S.fire)/.005:C.seconds-S.time;
 const left=Math.max(0,Math.ceil(Math.min(C.seconds-S.time,secs)));
 return {left,caption:rock?'UNLOCK THE EXIT':tank?'DRAIN THE TOWER':balls?'PUT OUT THE FIRE':'ROOM '+S.room+' OF 2',
 count:rock?S.used+' / 2 LOCKS':tank?(S.used?'DRAINING':'USE A WRENCH'):balls?S.releases+' / 3 PULLS':S.waterOpen?'COOLING':'FIT THE WHEEL'};
}
function header(){
 ctx.fillStyle=vert(0,169,'#1023498c','#112a581c','#10255300');ctx.fillRect(0,0,720,169);
 ctx.drawImage(logo,16,20,154,154*logo.naturalHeight/logo.naturalWidth);
 const {left,caption,count}=clockInfo(),win=S.phase==='win';
 capsule(357,58,346,84,vert(16,84,'#fffcd6','#ffd892','#ffb957'),'#fff6bb');
 circle(236,58,33,'#fff5df','#cb8b36',3);tool(4,236,58,62);
 word(caption,390,43,27,'#652f1a',228);
 word(win?'SERA IS SAFE':count,390,75,24,win?'#087338':'#963f14',213);
 capsule(622,58,154,78,vert(19,78,'#2b4c81','#102456'),'#ffdc78');
 const free=win||committed();
 word(win?'SAFE':free?'RESCUE':'TIME',622,42,21,'#fffbd9',112);
 if(win)tick(622,74,13);
 else if(free)word(tank?Math.ceil(S.water*100)+'%':balls?'COOLING':'FLOW',622,74,24,'#9afaff',114);
 else word(left+'s',622,74,29,left<=10?'#ff8079':'#fff',100);
}
function tick(x,y,r){
 circle(x,y,r,'#19a574','#a8ffcf',3);line([[x-r*.54,y],[x-r*.12,y+r*.36],[x+r*.57,y-r*.44]],'#fff',r*.23)
}
function ui(){
 const {left,caption,count}=clockInfo(),key=[left,caption,count,auto,S.phase].join('-');
 if(key===S.displayKey)return;S.displayKey=key;
 $('title').textContent=caption;$('progress').textContent=count;
 $('status').textContent=left+'s';$('instruction').textContent=C.instruction;
 $('auto').setAttribute('aria-pressed',String(auto));$('auto').disabled=S.phase!=='play';
}
function fresh(){
 Object.assign(S,{age:0,sounds:[],dust:[],lastTap:-10,actionAt:-10,blink:0,slide:150,door:0,react:0,nudge:0,
   vent:-10,roomIntro:-10,tip:'',tipUntil:0,over:0});
 space();
}
function feedback(t){S.message=t;S.messageUntil=S.time+1.6}
function tip(t,d=1.33){S.tip=t;S.tipUntil=S.time+d}
// During rescue, Sera steps in front of the entire mechanism, including the particle pass.
let heroLayer=null;
function sera(...args){
 if(S.phase==='win'||S.roomTransition){heroLayer=args;return}
 paintHero(...args);
}
function paintHero(pose,x,floor,h,hop=0){
 const img=frames[pose],frameH=h*img.height/405,w=img.width*h/405;
 const centre=[.498,.433,.54,.457,.561,.492,.527,.435,.50,.493,.51,.488][pose];
 x=clamp(x,7+w*centre,713-w*(1-centre));
 const feet=floor-hop;
 S.heroBox={x:x-w*centre,y:feet-frameH+h*.013,w,h:frameH};
 if(S.phase==='win')glow(x,feet-h*.45,h*.61,'#fff59c',.32);
 ellipse(x,floor+3,h*.169,h*.031,'#24134144');ellipse(x,floor+2,h*.113,h*.015,'#28183040');
 ctx.drawImage(img,x-w*centre,feet-frameH+h*.013,w,frameH);
}
function alive(danger,calm,defend){
 if(S.phase==='fail')return 3;
 if(S.phase==='win')return S.ending<.29?10:11;
 if(S.age<S.react)return defend;
 const v=S.age%4.7;
 return v<1.37?danger:v<2.13?calm:v<3.66?danger:defend;
}
function puff(x,y,col,n=14,m=1){
 for(let i=0;i<n;i++){
  const f=(i+.15)*2.4,q=48+((i*171.25)%141);
  S.dust.push({x,y,vx:cos(f)*q*m,vy:-128+sin(f)*q*m,start:S.age,life:.43+.24*(i%4)/3,r:4+((i*3)%8)*.88,col,i});
 }
}
function puffLayer(){
 S.dust=S.dust.filter(p=>S.age-p.start<p.life);
 for(const p of S.dust){const t=S.age-p.start,u=t/p.life,x=p.x+p.vx*t,y=p.y+p.vy*t+324*t*t;
   ctx.save();ctx.globalAlpha=1-ease((u-.61)/.39);
   if(p.i%3===0)glint(x,y,p.r*1.8*(1-u*.48),'#fffee7');
   else{ctx.translate(x,y);ctx.rotate(t*9+p.i);rr(-p.r*.53,-p.r*.76,p.r*1.08,p.r*1.54,p.r*.32,p.i%2?p.col:'#ffe770')}
   ctx.restore()
 }
}
