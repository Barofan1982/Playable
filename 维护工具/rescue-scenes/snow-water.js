function steps(x){return A-145+Math.floor(clamp((x-140)/430)*10)*9}
function cliff(){
 const h=235+.345*(H-1280),floorY=steps(140);
 const front=x=>floorY-h-98+3.2*S.time-(x-140)*.18+(S.phase==='fail'&&rockGap()<=0?52*ease(S.ending/.43):0);
 ctx.save();ctx.beginPath();ctx.moveTo(-8,-7);ctx.lineTo(728,-7);ctx.lineTo(728,front(728)-52);ctx.lineTo(-8,front(-8)-51);ctx.closePath();
 ctx.fillStyle=vert(0,front(5),'#182a66','#556193','#202449');ctx.fill();
 for(let j=0;j<7;j++){
   const bx=j*130-32,fy=front(bx);
   for(let i=1;i<6;i++){
    const y=fy-55-i*115;if(y<-96)break;
    icon(6,bx+51*(i%2),y,168+26*cos(i*4+j),153,.23*sin(j*3+i));
   }
 }
 for(let j=0;j<11;j++){
  const x=j*80-30,y=front(x)-50;
  boulder(ctx,x,y,55+6*sin(j),sin(j*16)*.49,j);
 }
 for(let j=0;j<6;j++){
  const x=j*146-3,w=148+18*Math.sin(j*24.19),y=front(x)-w*.53;
  icon(6,x,y,w,w,.11*sin(j*7+T*1.34));
 }
 ctx.restore();
 for(let j=0;j<58;j++){
  const x=(j*193+23*sin(T*1.4+j))%735,y=(j*177+T*(24+j%4*8))%B;
  circle(x,y,1+j%4,'#f9ffffd9')
 }
 for(const d of S.rockDebris){
  const x=d.x,y=front(x)+d.t*d.vy*.53;
  boulder(ctx,x,y,d.r*1.15,d.t*6,d.x|0)
 }
 // An arched gate, elevated stair treads and continuous support under the player's feet.
 const y0=steps(570),exit=605,release=S.phase==='win'?ease(S.ending/.56):0;
 rr(491,y0-249,228,262,86,vert(y0-249,255,'#8ea4d8','#41538c','#25396c'));
 ctx.save();ctx.beginPath();ctx.roundRect(exit-103,y0-234,206,238,[99,99,0,0]);ctx.clip();
 ctx.fillStyle=vert(y0-237,248,'#ffeb7c','#fffed0','#fff');ctx.fillRect(exit-109,y0-244,218,250);
 for(let i=0;i<10;i++)glint(exit+sin(i*34+1)*87,y0-((i*37+T*156)%218),4+i%8);
 ctx.restore();
 if(release<1){ctx.save();ctx.globalAlpha=1-release;icon(7,exit,y0-119-release*40,235,259);ctx.restore()}
 if(release<1){
  ctx.save();ctx.globalAlpha=1-release;ctx.translate(0,-40*release);
  const y=y0-111;
  capsule(exit,y,194,100,vert(y-50,100,'#8b482d','#532747','#422142'),'#ffc858');
  for(let i=0;i<2;i++){
   const x=i?650:559;
   if(i<S.used)tick(x,y,29);
   else{
    if(i===S.used&&S.board.includes(4))glow(x,y,62,'#ffff87',.84);
    icon(8,x,y,60,66)
   }
  }
  ctx.restore()
 }
 if(release)glow(exit,y0-117,206,'#ffef8d',release*.6);
 for(let j=10;j>=-4;j--){
  const x=118+j*43,y=steps(140+Math.max(j,0)*43+.15);
  const w=j===10?198:49;
  rr(x,y+2,w,B-y+25,8,horiz(x,w,'#635694','#7466a9','#786cac','#4a477a'));
  for(let i=0;i<3;i++)line([[x+1,y+58*i+44],[x+w-1,y+58*i+44]],'#524783',3);
  rr(x-4,y-4,w+6,27,8,vert(y-4,26,'#a4f3ff','#68bdfb','#416bd7'));
  rr(x-4,y-6,w+6,14,7,vert(y-6,15,'#fff','#c6f3ff'));
  if((j+6)%3===0)ellipse(x+9,y+9,6,12,'#abebfe')
 }
 if(release<.25){
  const yy=y0-276;
  capsule(exit,yy,126,42,'#25654b','#e6ff98');word('EXIT',exit,yy,26,'#ffffdd');
 }
 let px=140+185*ease((T-(S.stepAt??1e6))/.81);
 if(S.phase==='win')px=mix(S.depart||px,590,ease(S.ending/.85));
 const moving=(S.phase==='win'&&S.ending<.79)||S.phase==='play'&&S.stepAt!=null&&T-S.stepAt<.81;
 const pose=moving?4+Math.floor((S.phase==='win'?S.ending:T-S.stepAt)*11)%4:alive(0,1,3);
 const base=steps(px),jump=moving?Math.abs(sin((S.phase==='win'?S.ending:T-S.stepAt)*19))*8:0;
 sera(pose,px,base,h,jump);
 if(S.phase==='play'&&rockGap()<33){
  const k=clamp((33-rockGap())/33);ctx.fillStyle=vert(0,370,'#ff444451','#ff334400');ctx.fillRect(0,0,720,370);
  if(k>.2)glint(px+74,base-h+15,14+sin(T*14)*6,'#ff7451')
 }
}
function cistern(){
 const floor=B-190,ceiling=153,level=S.water,depth=floor-ceiling,top=floor-depth*level;
 const h=Math.min(455,(floor-154)*.87);
 const wave=x=>top+Math.sin(T*3.21+x/51)*6+sin(x/23-T*3.5)*3;
 function fluid(front){
  if(level<=0)return;ctx.save();ctx.beginPath();ctx.moveTo(0,floor+5);
  for(let x=0;x<=723;x+=4)ctx.lineTo(x,wave(x)+(front?0:-13));
  ctx.lineTo(724,floor);ctx.closePath();
  ctx.fillStyle=front?vert(top,Math.max(1,floor-top),'#20ebfc77','#00b5edad','#1353cdd3'):vert(top-18,depth,'#6bfff4','#00caff','#225dbf');
  ctx.fill();ctx.clip();
  for(let j=0;j<35;j++){
    const x=(j*263)%749+sin(T*1.45+j)*9,y=floor-((j*91+T*(18+j%15*4))%depth);
    if(front){if(j%3===0)circle(x,y,3+j%8,'#9afaff19','#d4feff81',1.6)}
    else ellipse(x,y,23+j%17,3,'#dffeff54',-.1)
  }
  ctx.restore();
  if(front){
    for(let k=0;k<2;k++){
      ctx.beginPath();for(let x=0;x<=724;x+=4)ctx.lineTo(x,wave(x)+k*8);
      ctx.strokeStyle=k?'#b5fbff80':'#f6fffe';ctx.lineWidth=k?3:5;ctx.stroke()
    }
  }
 }
 if(!S.used){ctx.save();ctx.setLineDash([16,10]);line([[64,ceiling],[654,ceiling]],'#ed434a',5);ctx.restore()}
 fluid(false);
 const win=S.phase==='win',breathe=sin(T*3),x=360+12*sin(T*1.61);
 const float=Math.max(0,level*depth-h*.685)*(1-ease((level-.78)/.21));
 const pose=level>.61&&S.phase==='play'?9:alive(8,9,1);
 sera(pose,x,floor-3,h,float+(win?Math.max(0,sin(S.ending*7))*23:4+4*breathe));
 fluid(true);
 if(level>.05){
  for(let j=0;j<17;j++){
    const a=j*29.4,q=cos(T*2+a),x0=x+q*67;
    ellipse(x0,wave(x0)-1,3+j%10,1.2+j%3,'#dbffffa9')
  }
 }
 for(let d of [-1,1]){
  const p=d<0?18:677;
  rr(p,116,25,floor-96,10,horiz(p,25,'#6b3419','#ed904a','#ffd591','#c2672b','#733d26'));
  for(let j=0;j<3;j++)gold(p-8,140+j*(floor-182)*.5,41,18,4);
 }
 if(!S.used){capsule(111,ceiling+1,127,39,'#c82542','#ffe8b4');word('DANGER',111,ceiling+2,21);
 capsule(606,ceiling+1,109,44,'#165592','#93fbff');word(Math.ceil(level*100)+'%',606,ceiling+1,24)}
 rr(0,floor,720,104,10,vert(floor,104,'#88e8f0','#124c74','#102346'));
 for(let i=0;i<2;i++){
   const {x,y}=goalPoint(i);
   capsule(x,y,205,78,vert(y-39,78,'#fff7c1','#e9944c','#a24812'),'#7b3921');
   capsule(x,y,180,61,vert(y-31,61,'#04112d','#163964'),'#ffe692');
   if(S.drains[i]||win){
    if(win&&!S.drains[i]){cap(x,y,19);continue}
    if(level>0)cascade(ctx,x,floor-2,x,y+49,64,T+i,clamp(level*9));
    tick(x,y,22)
   }else{
    const readyTool=S.board.includes(4);
    if(readyTool)glow(x,y,68,'#ffffa7',.79);
    cap(x-66,y,10);cap(x+66,y,10);tool(4,x,y,readyTool?67:57);
   }
 }
}
