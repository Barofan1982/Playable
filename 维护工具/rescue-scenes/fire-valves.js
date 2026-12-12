const pinY=()=>Math.round(301+(H-1280)*.38),valveY=()=>Math.round(301+(H-1280)*.39);
function pinBox(){return{x:234,y:pinY()-58,w:464,h:126}}
function plinth(y){
 rr(-8,y,738,B-y+24,12,vert(y,74,'#ffc775','#8c483b','#462943'));
 for(let i=0;i<9;i++){
  let x=i*87-26;
  rr(x,y+6,85,69,8,vert(y,74,'#d78251','#9b543c','#733244','#442c48'));
  rr(x-2,y-5,89,26,7,vert(y-5,24,'#ffde94','#ef9960','#c76c44'));
  rr(x+1,y-5,83,6,3,'#ffe4a5')
 }
}
function blaze(floor,amount,begin=240){
 const heat=clamp(amount);if(heat<.004)return;
 const left=begin+112*(1-heat),right=695;
 const scale=(89+220*heat+.188*(H-1280))*Math.min(1,.12+heat*1.87);
 ctx.save();ctx.globalAlpha=ease(heat/.21);
 glow(493,floor-88,375,'#ff4800',.6);
 // Individual flame fronts curl upward. Short, bright lobes rise out of the common pool.
 for(let layer=0;layer<2;layer++){
  const count=[6,8,9][layer],cell=(right-left)/count;
  const mag=[.87,.53,.41][layer],h=scale*mag;
  const c=[['#ff8e07','#ff3b05','#e4230a'],['#fff361','#ff9712','#ff5800'],['#fffde0','#fff268','#ffba00']][layer];
  ctx.fillStyle=vert(floor-h,h,...c);
  ctx.beginPath();ctx.moveTo(left-13,floor-7);
  for(let j=0;j<count;j++){
   const f=j*.753+layer,a=j*15.61+T*(4+.43*sin(f))+layer*13;
   const amp=h*(.66+.16*sin(a)+.12*cos(.73*a)+.07*sin(j*14)+.23*sin(j/count*PI)-.18*Math.abs(2*j/count-1));
   const x=left+j*cell,m=x+cell*.53,y=floor-amp;
   const curl=cell*(.25*sin(a*.78)+.23),v=amp*.22;
   ctx.bezierCurveTo(x-cell*.11,floor-v*1.32,m+curl,y+amp*.47,m-curl,y);
   ctx.bezierCurveTo(m+cell*.68+curl,y+amp*.38,x+cell*.77,floor-v*1.2,x+cell,floor-(j===count-1?6:v*.92));
  }
  ctx.quadraticCurveTo(right,floor+4,right-23,floor+5);ctx.lineTo(left+23,floor+5);ctx.quadraticCurveTo(left-12,floor+3,left-13,floor-7);
  ctx.closePath();ctx.fill()
 }
 // Break up the silhouette with independently timed high, low and edge flames.
 for(const j of [0,4,2,5,1,3]){
  const u=(j+.5)/6,a=T*(3.1+j*.36)+j*12.73;
  const amp=[.53,.91,.72,1,.65,.51][j]+.088*sin(a)+.047*sin(2.3*a);
  const size=scale*amp,xx=left+(right-left)*u;
  ctx.save();ctx.translate(xx,floor+11);ctx.rotate(.088*cos(a*1.21));ctx.scale(j%2?-1:1,1);
  const w=Math.min(150,(right-left)*.26+20*sin(a)*.38);
  icon(5,0,-size*.486,w,size);ctx.restore()
 }
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(let j=0;j<5;j++)glow(left+(right-left)*(j+.5)/5,floor-15,79,'#ff8a10',.53);
 ctx.restore();
 for(let j=0;j<26;j++){
  const f=(j*.917+T*(.45+.07*(j%6)))%1,x=left+(j*139)%(right-left)+sin(j+7*f)*17,y=floor-25-scale*1.1*f;
  ellipse(x,y,4*(1-f)+.8,6*(1-f)+1.1,j%2?'#ffef72':'#ff922a',.42*cos(j+T))
 }
 ctx.restore()
}
function spray(x,y,floor,amt){
 const age=T-S.openAt,flow=clamp(amt*6);
 if(amt<=0)return;
 const span=clamp(age/.335),h=floor-y-7;
 const xx=x+102+sin(age*4.5)*112;
 const anchor=y-9;
 const px=x+(xx-x)*span,py=anchor+(h+9)*span*span;
 cascade(ctx,x,anchor,px,py,64,T,flow);
 if(span>=1){
  for(let j=0;j<42;j++){
   const q=(T*1.36+j*.86)%1,base=xx+sin(j*45.13)*104*q,blow=4*q*(1-q);
   const z=py-blow*(15+35*(.5+.5*sin(j*6.74)));
   ctx.save();ctx.globalAlpha=(1-q)*.91*flow;
   circle(base,z,5+(j%5)*3+q*5,j%3?'#72f7ff':'#edffff');
   if(j%2===0)ellipse(xx+sin(j*4.11)*128*q,z-blow*43,4,8,'#b6ffff',q*2);
   ctx.restore()
  }
 }
 gold(x-47,y-24,94,23,7)
}

function trough(x,y,w,h,lava,amt){
 rr(x-6,y-5,w+12,h+16,30,'#351844bd');
 rr(x,y,w,h,25,horiz(x,w,'#f9ac54','#ffefb1','#92563b','#ffc14c','#ffef99','#cd591c'));
 rr(x+8,y+8,w-16,h-16,19,vert(y,h,'#232459','#180e35'));
 ctx.save();ctx.beginPath();ctx.roundRect(x+10,y+10,w-20,h-20,16);ctx.clip();
 const base=y+h-8,stop=base-(h-24)*amt;
 if(amt>0){
  ctx.beginPath();ctx.moveTo(x,base);for(let j=0;j<=w;j+=3)ctx.lineTo(x+j,stop+sin(T*3+j/24)*4);
  ctx.lineTo(x+w,base);ctx.closePath();ctx.fillStyle=lava?vert(stop,h,'#ffe826','#ff6600','#df1210','#ff5200'):vert(stop,h,'#89fff5','#21bffc','#104ec5');ctx.fill();
  ctx.clip();
  for(let j=0;j<16;j++){
    const u=(j*.61+T*(.31+j%6*.035))%1,v=base-u*h,xx=x+15+((j*71)%(w-30))+7*sin(u*8);
    if(lava)ellipse(xx,v,13+8*sin(u*7+j),4,'#ffde3eaa',sin(u*3)*.43);
    else circle(xx,v,2+j%6,'#6ffbff30','#d7faff8c',2);
  }
 }
 ctx.restore();
 rr(x+14,y+16,8,h-35,4,'#fffeed61');gold(x-3,y-5,w+6,20,8);
}
function dispenser(){
 const y=pinY(),floor=B-104,x=464;
 const age=T-S.vent,readyPin=S.charge>=8&&S.releases<3,stem=sin(clamp(age/.69)*PI)*.95;
 const amount=Math.max(S.fire,(3-S.releases+S.coolQueue.length)*.207);
 plinth(floor);
 const px=S.phase==='win'?mix(134,338,ease(S.ending/.68)):134;
 const run=S.phase==='win'&&S.ending<.63;
 sera(run?4+Math.floor(T*9)%4:alive(2,0,3),px,floor,Math.min(418,304+(H-1280)*.31),run?9*Math.abs(sin(T*13)):0);
 blaze(floor,amount,270-78*amount);
 // Each ball starts on the same shelf where it was visible before the pin swung away.
 const rows=y>376?4:3, size=Math.min(59,(y-152)/rows);
 const fill=age<.726?0:ease((age-.726)/.347);
 const loose=[];
 ctx.save();ctx.beginPath();ctx.roundRect(254,127,408,y-136,24);ctx.clip();
 ctx.fillStyle=horiz(254,409,'#70edff75','#5684b942','#30246f65','#5394c655','#a6fcff78');ctx.fill();
 for(let r=0;r<rows;r++)for(let i=0;i<7;i++){
   const id=r*7+i,active=id<S.charge*rows,xx=284+i*57+6*(r%2),yy=y-45-r*(size-2);
   if(S.releases<3&&fill>0){
    ctx.globalAlpha=active||readyPin?1:.73;
    icon(4,xx,yy-242*(1-fill)+sin(T*2+i+r)*1.7,size+3);
   }
   if(age<.879){
    const wait=(6-i)*.013+.04*r,dur=.55+((i+2*r)%5)*.028;
    const u=clamp((age-wait)/dur),drift=sin(9.6*id+1)*57;
    if(u<1)loose.push([xx+drift*u+24*sin(PI*u),mix(yy,floor-16,u*u),size+3-u*13]);
    else if(age<wait+dur+.15){
      const s=clamp((age-wait-dur)/.15);
      loose.push([xx+drift,floor-15-sin(PI*s)*33,(size-10)*(1-s)]);
    }
   }
 }
 ctx.restore();
 for(let xx of [246,652]){
  rr(xx,131,17,y-131,8,horiz(xx,17,'#b66633','#fff297','#eeae4a','#89422c'));
  rr(xx-6,133,30,16,6,'#ffe986')
 }
 gold(235,119,445,24,9);
 ctx.save();ctx.translate(252,y);ctx.rotate(stem);
 gold(-6,-17,416,33,16);cap(0,0,23);ctx.restore();
 for(const [xx,yy,r]of loose)icon(4,xx,yy,r);
 if(age>.46&&age<1.41){
  for(let j=0;j<44;j++){
   const q=clamp((age-.46-.009*j)/.54),xx=231+(j*47)%455;
   ctx.save();ctx.globalAlpha=sin(PI*q)*.79;
   circle(xx+10*sin(q*5+j),floor-(89+47*sin(j))*q,12+17*q,j%2?'#e1fffe':'#a7f3ff');ctx.restore()
  }
 }

 const k=readyPin?1+.055*sin(T*7):1;
 if(readyPin)glow(627,y,84,'#fff158',.98);
 wheel(ctx,628,y,42*k,stem+.35*S.releases,readyPin?'#39ed6a':'#ff9f18');
 capsule(x-27,y,216,59,readyPin?'#0a8f47':'#11517a',readyPin?'#feffad':'#ffc94a');
 icon(2,x-102,y,45);word(readyPin?'TAP PIN':Math.min(8,S.charge)+' / 8',x-1,y,31,'#fffde3',127);
}
function pit(y,heat){
 const width=436;
 rr(217,y-6,width,104,15,'#45153a');
 ctx.save();ctx.beginPath();ctx.roundRect(222,y-9,width-9,103,18);ctx.clip();
 ctx.fillStyle=vert(y,91,'#de2a00','#ff7b01','#ffdc12','#bf1303');ctx.fillRect(222,y-11,width,109);
 for(let j=0;j<42;j++){
  const x=224+j*55%408,y1=y+(j*41)%74;ellipse(x,y1,14+6*sin(T*6+j),6,'#ffec4e',.24*sin(T*3+j))
 }
 ctx.restore();
 for(let i=0;i<6;i++){
  const x=253+70*i+cos(i+T)*7,y1=y+21+24*(i%2)+5*sin(T*3+i);
  ctx.save();ctx.translate(x,y1);ctx.rotate(.15*sin(i*7+T*2));
  rr(-21,-10,44,23,7,vert(-10,24,'#e1501c','#ae220d','#9a1b16'));
  rr(-21,-11,44,15,7,vert(-11,15,'#ffb123','#eb4a15'));ctx.restore()
 }
 const cool=1-clamp(heat/.8);
 for(let j=0;j<6;j++){
  const x=221+j*72,dh=(1-ease(cool*8-j)) *113;
  if(dh>106)continue;
  rr(x,y+dh-7,70,74,9,vert(y+dh-6,74,'#bedddd','#7784b0','#4e4a80'));
  rr(x,y+dh-9,70,15,5,'#bbf4fa');
 }
 if(heat>0){
  glow(418,y+42,178,'#ff7d17',.43);
  for(let j=0;j<42;j++){
   const t=(T*.84+j*.598)%1,x=224+(j*59)%422,h=(1-t)*heat*191;
   if(x<224+cool*426)continue;
   circle(x,y+23-h,(.33+t)*5,'#ffc627');
   ellipse(x,y+12,9,3,'#fff092')
  }
 }
}
function sluice(){
 const lineY=valveY(),floor=B-106,room2=S.room===2,cleared=S.phase==='win'||S.roomTransition>0;
 const transit=S.phase==='win'?ease(S.ending/.88):0;
 const lavaFail=S.red>=8;
 plinth(floor);
 if(room2)pit(floor,S.fire);else blaze(floor,S.fire,264);
 const fleeing=transit>0&&transit<1;
 const pose=fleeing?4+Math.floor(T*10)%4:cleared?11:alive(room2?8:0,2,3);
 sera(pose,132+transit*435,floor,Math.min(382,285+.29*(H-1280)),fleeing?10*Math.abs(sin(T*13)):0);
 for(let i=0;i<2;i++){
  const x=i?582:352,col=i?'#ff5432':'#17caff',n=i?S.red:S.yellow,goal=i?8:S.yellowTarget;
  const pour=i?lavaFail:S.waterOpen,vol=i?(lavaFail?.24:.78):S.waterOpen?S.fire*.96:.82;
  trough(x-99,133,198,lineY-127,!!i,vol);
  rr(x-37,lineY,74,72,10,horiz(x-37,74,'#954326','#ffc569','#ffebad','#a54719'));
  gold(x-47,lineY+48,94,23,7);
  const y=193+Math.max(0,H-1280)*.125;
  capsule(x,y,161,55,i?'#891e30':'#074887','#ffe591');
  icon(i?0:1,x-54,y,39);
  word(Math.min(n,goal)+'/'+goal,x+23,y,28,'#fff',95);
  wheel(ctx,x,lineY+12,48,(n/goal)*PI*1.54+(pour?T*2:0),col);
  if(pour&&i===0)spray(x,lineY+71,floor,S.fire);
  if(pour&&i===1){
    const f=ease(S.ending/.49);rr(x-26,lineY+67,52,Math.max(4,(floor-lineY-64)*f),16,horiz(x-26,52,'#eb2804','#ffdb13','#ff6701','#ff2101'));blaze(floor,clamp(.8+S.ending),233)
  }
 }
 if(room2&&S.roomIntro>0&&T-S.roomIntro<1.1){capsule(152,167,193,53,'#23366e','#fff9aa');word('ROOM 2',152,167,24)}
}
