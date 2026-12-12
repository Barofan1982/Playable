function tool(level,x,y,size,rot=0){
 if(!level||size<=0)return;
 ctx.save();ctx.translate(x,y);ctx.rotate(rot);const w=size*(level===1?.83:level===2?.91:1);
 ctx.drawImage(sprites.tools,(level-1)*256,0,256,256,-w*.5,-w*.5,w,w);
 ctx.restore()
}
function guide(){
 if(!actable()||S.autoPaused||auto||pointer||S.tipUntil>S.time)return null;
 if(tank&&S.used&&!S.board.includes(4))return null;
 const i=S.board.indexOf(4);if(i>=0)return {tap:i};
 if(S.age-S.lastTap<1.15)return null;
 const pair=bestPair(S.board,S.cols,S.selected);
 return pair?{pair}:null;
}
function recipe(){
 const y=B-59,done=S.phase==='win',filling=S.waterOpen||S.travel||S.used===slotCount;
 const available=S.board.includes(4),using=S.travel;
 let label=available?'TAP TO USE':'MERGE';
 if(filling)label='IN USE';
 if(tank&&S.used)label=available?'TAP TO SPEED UP':'DRAINING';
 if(done)label='SAVED!';
 if(S.phase==='fail')label='TRY AGAIN';
 const tipOn=S.tipUntil>S.time&&S.phase==='play';
 const bg=available?'#10654d':'#30204f';
 capsule(360,y,595,75,vert(y-38,75,available?'#12a365':swatch[0],bg),'#ffe098');
 if(tipOn){word(S.tip,360,y,30,'#fff5c2',535);return}
 word(label,171,y,29,'#fffbe7',176);
 for(let j=0;j<4;j++){
  const x=303+j*102;
  if(j){line([[x-58,y-9],[x-48,y],[x-58,y+9]],'#ffeab0',6)}
  const lit=j===3&&(available||using||done);
  circle(x,y,31,lit?'#fff5ad':'#fff3dc',lit?'#ffcf34':'#aa8357',3);
  tool(j+1,x,y,lit?66:56)
 }
}
function board(){
 const c=S.cell,g=guide(),readyAt=S.board.indexOf(4);
 ctx.fillStyle=swatch[2];ctx.fillRect(0,B-17,720,H-B+18);
 rr(0,B-20,720,H-B+20,34,vert(B-20,H-B+22,swatch[3],swatch[0],swatch[1]));
 rr(5,B-15,710,H-B+8,29,vert(B-17,H-B+12,'#fff3b8','#ffbd49','#ce6b27','#ffd874'));
 rr(11,B-9,698,H-B-5,24,vert(B-12,H-B,swatch[0],swatch[1],swatch[2]));
 recipe();
 const hovering=pointer?.moved?cellAt(pointer.x,pointer.y):-1;
 const hint=g?.pair,pt=(T* .57)%1;
 for(let i=0;i<S.board.length;i++){
  const {x,y}=tilePoint(i),v=S.board[i],s=c*.474,on=v===4,active=S.selected===i||pointer?.i===i||hovering===i&&S.board[pointer.i]===v;
  rr(x-s,y-s+6,2*s,2*s,25,'#21133470');
  rr(x-s,y-s,2*s,2*s,25,vert(y-s,2*s,'#fffdf2','#ffdd99','#db9153'));
  rr(x-s+2,y-s+2,2*s-4,2*s-12,24,vert(y-s,2*s,on?'#fcffbc':i%2===Math.floor(i/4)%2?'#fff3da':'#ffedc6',on?'#9ae280':'#f5cf8b'));
  if(!v||pointer?.moved&&pointer.i===i)continue;
  const focus=hint?.includes(i),rise=focus?sin(T*6)*.038+.055:0;
  if(active||on)rr(x-s+3,y-s+3,2*s-6,2*s-8,24,null,on?'#2cba59':'#259bfa',7);
  if(on||focus)glow(x,y,91,'#fffdb4',.69);
  const age=S.effect?.i===i?S.age-S.effect.at:10,q=clamp(age/.38);
  const size=c*(.765+rise+sin(PI*q)*.23+(on?.034*sin(T*5):0));
  ellipse(x,y+c*.294,c*.249,c*.044,'#a053282f');
  tool(v,x,y-4,size);
  if(on||focus)glint(x-c*.255,y-c*.24,9+6*sin(T*5),'#fff');
  if(on){
   circle(x+48,y+43,20,'#09985c','#fff6c8',3);
   line([[x+38,y+43],[x+45,y+50],[x+57,y+36]],'#fff',5);
  }
  if(q<1){
   ctx.save();ctx.globalAlpha=1-q;
   for(let d=0;d<2;d++){
    ctx.beginPath();ctx.arc(x,y,29+q*59,q*8+d*PI,q*8+d*PI+2.27);ctx.strokeStyle=d?'#fff':'#ffc113';ctx.lineWidth=10*(1-q)+2;ctx.stroke()
   }ctx.restore()
  }
 }
 if(S.travel){
  const t=ease((S.age-S.travel.at)/.38),a=tilePoint(S.travel.i),b=goalPoint(S.travel.which);
  const x=mix(a.x,b.x,t)+sin(PI*t)*44,y=mix(a.y,b.y,t)-sin(PI*t)*106;
  glow(x,y,97,'#fff8ac',.82);tool(4,x,y,126-.28*t*126,sin(PI*t)*.34)
 }
 if(pointer?.moved){
  const v=S.board[pointer.i];glow(pointer.x,pointer.y,103,'#fff39c',.71);
  tool(v,pointer.x,pointer.y-16,c*.93)
 }
 if(g?.tap>=0){
  const p=tilePoint(g.tap);hand(p.x,p.y,p.x>556);
 }else if(hint){
  const a=tilePoint(hint[0]),b=tilePoint(hint[1]),v=ease((pt-.14)/.66);
  ctx.save();ctx.globalAlpha=clamp((1-pt)*7);
  ctx.setLineDash([4,16]);line([[a.x,a.y],[b.x,b.y]],'#60391190',6);ctx.restore();
  ctx.save();ctx.globalAlpha=clamp((1-pt)*9);
  hand(mix(a.x,b.x,v),mix(a.y,b.y,v),Math.max(a.x,b.x)>603);ctx.restore()
 }
}
function hand(x,y,flip){
 const q=sin(T*6.3)*.5+.5;
 ctx.save();ctx.translate(x,y);ctx.scale(flip?-1:1,y>H-102?-1:1);
 ctx.shadowColor='#27134959';ctx.shadowOffsetY=5;ctx.shadowBlur=5;
 ctx.drawImage(sprites.hand,-5+q*8,-6+q*8,90,91);ctx.restore()
}
function draw(){
 if(!ready)return;
 T=S.age;heroLayer=null;
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 ctx.fillStyle=swatch[0];ctx.fillRect(0,0,720,H);
 const shake=clamp((S.nudge-T)/.39);
 ctx.save();if(shake)ctx.translate(sin(T*91)*5*shake,cos(77*T)*3*shake);
 const bgHeight=B+2,scale=Math.max(728,bgHeight);
 ctx.drawImage(sprites.env,(720-scale)*.5,bgHeight-scale,scale,scale);
 if(rock)cliff();else if(tank)cistern();else{if(balls)dispenser();else sluice()}
 ctx.restore();
 header();board();puffLayer();
 if(S.roomTransition)roomBanner();
 if(S.phase==='fail'){
   ctx.fillStyle='rgba(193,17,30,'+(.15*ease(S.ending/.5))+')';ctx.fillRect(0,0,720,H);
 }else if(S.phase==='win')winLayer();
 if(heroLayer)paintHero(...heroLayer);
 ctx.restore();
}
function roomBanner(){
 const f=clamp((.55-S.roomTransition)/.55);
 ctx.save();ctx.globalAlpha=Math.min(1,4*f);capsule(444,A-166,340,68,'#137850','#fff29d');word('ROOM 1 CLEAR!',444,A-165,34,'#fffbd2');ctx.restore()
}
function winLayer(){
 const t=S.ending;
 for(let i=0;i<72;i++){
   const v=t-(i%9)*.029;if(v<0)continue;
   const d=i%2?-1:1, x=360+d*(339-v*(80+(i*23)%388)),y=B-6-v*(390+i*47%593)+v*v*447;
   ctx.save();ctx.translate(x,y);ctx.rotate(i-v*9);
   if(i%5===0)glint(0,0,11);else rr(-6,-10,12*Math.max(.21,Math.abs(sin(v*8+i))),20,3,['#fff17e','#ff4f87','#33ebff','#9bff53'][i%4]);ctx.restore()
 }
}
