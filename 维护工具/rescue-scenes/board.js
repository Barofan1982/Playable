function target(type,from){
 if(rock)return{x:604,y:A-166};
 if(tank)return{x:from.x,y:B-60};
 if(balls)return type===0?{x:445,y:A-91}:{x:473,y:pinY()};
 return type===0?{x:581,y:valveY()}:{x:352,y:valveY()};
}
function onMatch(g){
 if(rock){S.stepAt=T;S.stepFrom=S.walkX||140;S.stepDuration=clamp(.175+g.cells.length*.035,.235,.59)}
 if(valves&&S.waterOpen)S.openAt=S.age;S.actionAt=S.age;S.lastTap=S.age;S.react=rock?S.age:S.age+.38;S.blink=1;
 S.tipUntil=0;
 const useful=rock||tank||(balls&&(g.type===2||g.type===0))||(valves&&(g.type===0||g.type===1));
 const used=new Set();
 for(const i of g.cells){
  const p=tilePoint(i);
  if(tank&&S.plates[i%8]===0&&!used.has(i%8)&&S.drainedAt[i%8]===-10){S.drainedAt[i%8]=S.age;puff(p.x,B-55,'#5ceafa',12,.63)}
  used.add(i%8);
  S.rays.push({i,type:g.type,...p,to:target(g.type,p),at:S.age,useful});
 }
 if((valves||balls)&&g.type===0){tip(valves?'RED OPENS LAVA!':'RED FEEDS THE FIRE!');S.nudge=S.age+.39;}
 else if(balls&&g.type!==2)tip('TAP GREEN TO FILL');
 else if(valves&&g.type!==1&&!S.waterOpen)tip('TAP YELLOW TO OPEN');
}
function rays(){
 S.rays=S.rays.filter(f=>S.age-f.at<.6);
 for(const f of S.rays){
  const age=S.age-f.at,u=clamp(age/.41),v=ease(u),p=sin(PI*u);
  if(!f.useful){if(age<.2)icon(f.type,f.x,f.y,S.cell*(1-ease(age/.2)));continue}
  const x=mix(f.x,f.to.x,v)+sin(f.i)*p*32,y=mix(f.y,f.to.y,v)-p*84;
  if(u<1){
   const w=S.cell*(1-ease(age/.18)*.56)*(1-.44*v);
   ctx.save();ctx.globalAlpha=p*.72;
   const path=ctx.createLinearGradient(f.x,f.y,x,y);path.addColorStop(0,colors[f.type]+'00');path.addColorStop(1,'#fffad5');
   ctx.lineWidth=7;ctx.strokeStyle=path;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.quadraticCurveTo(mix(f.x,x,.6),mix(f.y,y,.6)-30,x,y);ctx.stroke();ctx.restore();
   glow(x,y,40,colors[f.type],.8);icon(f.type,x,y,w,w,p*(f.i%2?.55:-.55));
  }else{const q=clamp((age-.41)/.19);glint(x,y,29*(1-q));glow(x,y,52,'#fffcb2',1-q)}
 }
}
function goodGroup(){
 const list=tileGroups();
 if(tank)list.sort((a,b)=>b.cells.filter(i=>S.plates[i%8]>0).length-a.cells.filter(i=>S.plates[i%8]>0).length);
 else list.sort((a,b)=>b.cells.length-a.cells.length||Math.abs(a.cells[0]-S.cols*3.45)-Math.abs(b.cells[0]-S.cols*3.45));
 const valid=list.filter(g=>rock||tank||g.type===(balls?2:1));
 return valid.find(g=>g.cells.some(i=>i>=S.cols&&i<S.cols*5)&&(!tank||g.cells.some(i=>S.plates[i%8]>0)))||valid[0]
}
function hand(x,y,flip=false){
 const q=Math.sin(S.age*6.4)*.5+.5;
 ctx.save();ctx.translate(x,y);ctx.scale(flip?-1:1,y>H-112?-1:1);
 ctx.shadowColor='#25114969';ctx.shadowOffsetY=6;ctx.shadowBlur=5;
 ctx.drawImage(sprites.hand,-6+q*11,-6+q*12,90,91);ctx.restore();
}
function guideState(){
 if(S.phase!=='play'||S.autoPaused||auto||pointer||S.roomTransition||S.waterOpen||S.time<S.busy||tank&&S.progress===8||balls&&S.releases===3)return null;
 if(balls&&S.charge>=8)return{pin:true};
 if(S.age-S.lastTap<(S.started?2.46:.38))return null;
 return goodGroup();
}
function board(){
 const c=S.cell,swatch2=swatch[2];
 ctx.fillStyle=swatch2;ctx.fillRect(0,B-25,720,H-B+26);
 rr(0,B-32,720,H-B+32,34,vert(B-35,H-B+62,swatch[3],swatch[0],swatch[1]));
 rr(5,B-27,710,H-B+20,29,vert(B-29,H-B+25,'#fff3b8','#ffbd49','#ce6b27','#f6a93b','#ffe195'));
 rr(10,B-21,700,H-B+7,24,swatch2);
 rr(13,B-17,694,H-B+4,23,vert(B-22,H-B+24,swatch[0],swatch[1],swatch[2]));
 const g=guideState(),bump=sin(S.age*6.4)*.5+.5;
 for(let i=0;i<S.board.length;i++){
  const p=tilePoint(i),v=S.board[i];
  rr(p.x-c*.485,p.y-c*.47,c*.97,c*.965,c*.2,'#0a14395c');
  if(v===null){rr(p.x-c*.44,p.y-c*.414,c*.88,c*.855,c*.17,'#030b2d29');continue}
  if(g?.cells?.includes(i))continue;
  icon(v,p.x,p.y-1,c*.976);
 }
 if(g?.cells){
  for(const i of g.cells){
   const {x,y}=tilePoint(i);glow(x,y,c*.84,'#fff988',.88);
   icon(g.type,x,y-3,c*(1.009+.095*bump));glint(x-c*.26,y-c*.31,5+bump*8)
  }
  const f=tilePoint(g.cells.find(i=>i>=S.cols&&i<S.cols*5)??g.cells[0]);
  hand(f.x,f.y+1,f.x>552)
 }
 if(g?.pin)hand(590,pinY()+5,true);
}
function prompt(){
 let note=rock?'TAP MATCHING BLOCKS':tank?'BREAK ALL 8 SEALS':balls?'MATCH GREEN TO FILL':'MATCH YELLOW TO OPEN';
 if(S.phase!=='play'||S.waterOpen||tank&&S.progress===8||S.roomTransition||balls&&S.releases>=3)return;
 if(S.tipUntil>S.time)note=S.tip;
 else if(balls&&S.charge>=8)return;
 else if(S.started)return;
 const y=B-(tank?133:65);
 const w=Math.min(430,38+note.length*15.5);
 capsule(360,y,w,50,vert(y-25,50,'#fffdf2','#ffe497'),'#ffbb39');word(note,360,y,25,'#6e351e',w-20);
}
function draw(){
 if(!ready)return;
 T=S.age;
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 ctx.fillStyle=swatch[0];ctx.fillRect(0,0,720,H);
 const shake=clamp((S.nudge-T)/.39);
 ctx.save();if(shake)ctx.translate(sin(T*91)*5*shake,cos(77*T)*3*shake);
 const bgHeight=B+2,scale=Math.max(728,bgHeight);
 ctx.drawImage(sprites.env,(720-scale)*.5,bgHeight-scale,scale,scale);
 if(rock)cliff();else if(tank)cistern();else{if(balls)dispenser();else sluice()}
 ctx.restore();
 header();board();rays();puffLayer();prompt();
 if(S.roomTransition)roomBanner();
 if(S.phase==='fail'){
   ctx.fillStyle='rgba(193,17,30,'+(.15*ease(S.ending/.5))+')';ctx.fillRect(0,0,720,H);
 }else if(S.phase==='win')winLayer();
 ctx.restore();
}
function roomBanner(){
 const f=clamp((.55-S.roomTransition)/.55);
 ctx.save();ctx.globalAlpha=Math.min(1,4*f);capsule(360,A-166,340,68,'#137850','#fff29d');word('ROOM 1 CLEAR!',360,A-165,34,'#fffbd2');ctx.restore()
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
