function actionAt(x,y){
 if(!actable())return false;
 const i=cellAt(x,y),a=S.selected,v=S.board[i];
 if(!v){S.selected=-1;return false}
 if(v===4)return equip(i);
 if(a>=0&&a!==i&&S.board[a]===v)return mergePair(a,i);
 S.selected=a===i?-1:i;S.lastTap=S.age;return true;
}
function drop(a,p){
 if(!actable())return;
 const b=cellAt(p.x,p.y),v=S.board[a];
 S.selected=-1;
 if(v===4&&p.y<B){
  const which=tank?(p.x<360?0:1):-1,goal=goalPoint(which);
  if(Math.hypot(p.x-goal.x,p.y-goal.y)<143||balls&&p.x>232&&Math.abs(p.y-pinY())<79){
   if(!equip(a,which))tip('DRAIN ALREADY OPEN')
  }else tip('TAP THE '+toolName);
  return
 }
 if(b<0||b===a)return;
 if(mergePair(a,b))return;
 if(!S.board[b]){S.board[b]=v;S.board[a]=0;record('move',{from:a,to:b});return}
 tip('MERGE TWO ALIKE',.98);
}
function update(dt){
 S.frames++;
 if(S.autoPaused||!ready)return;
 const over=S.phase!=='play';
 if(over&&S.ending>=1.68)return;
 S.age+=dt;
 if(over)S.ending=Math.min(1.68,S.ending+dt);
 else if(S.started){
  S.time+=dt;rescueUpdate(dt);
  if(S.phase==='play'&&S.time>=C.seconds&&!committed())end(false,'Time is up. Try again!');
  if(auto&&actable()&&S.time>=S.nextAuto){rescueAuto();S.nextAuto=S.time+C.autoInterval}
 }
 ui()
}
function state(){
 const remaining=S.board.reduce((a,v)=>a+weight(v),0);
 return {started:S.started,paused:S.autoPaused,id:C.id,mode,phase:S.phase,time:+S.time.toFixed(3),ending:S.ending,auto,progress:S.progress,goal:C.goal,capacity:slotCount,used:S.used,seed:S.seed,actions:S.actions,frames:S.frames,board:S.board,cols:S.cols,rows:S.rows,cell:S.cell,boardX:S.boardX,boardY:B,selected:S.selected,busy:S.busy,H,ready,actable:actable(),travel:S.travel,goalPoint:goalPoint(),heroBox:S.heroBox,drains:S.drains,water:S.water,fire:S.fire,room:S.room,waterOpen:S.waterOpen,releases:S.releases,conserved:remaining+8*(S.used+Number(!!S.travel))===slotCount*8,played:S.sounds,guide:guide()};
}
canvas.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||!ready||S.phase!=='play')return;
 e.preventDefault();unlockAudio();
 const p=localPoint(e),i=cellAt(p.x,p.y);
 if(i<0||!S.board[i]){
  S.selected=-1;
  if(i<0&&actable()&&S.board.includes(4)){
   const which=tank?(p.x<360?0:1):-1,target=goalPoint(which);
   if(Math.hypot(p.x-target.x,p.y-target.y)<(tank?96:75))equip(S.board.indexOf(4),which);
  }
  return
 }
 if(auto||S.autoPaused){auto=false;S.autoPaused=false;S.selected=-1}
 if(!actable())return;
 pointer={...p,start:p,i,id:e.pointerId,moved:false};canvas.setPointerCapture(e.pointerId)
});
canvas.addEventListener('pointermove',e=>{
 if(pointer?.id!==e.pointerId)return;
 const p=localPoint(e);Object.assign(pointer,p);
 if(Math.hypot(p.x-pointer.start.x,p.y-pointer.start.y)>18)pointer.moved=true;
});
canvas.addEventListener('pointerup',e=>{
 if(pointer?.id!==e.pointerId)return;
 const p=localPoint(e),old=pointer;pointer=null;
 if(old.moved||Math.hypot(p.x-old.start.x,p.y-old.start.y)>18)drop(old.i,p);
 else actionAt(old.start.x,old.start.y);
 ui();draw();
});
for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{if(pointer?.id===e.pointerId)pointer=null});
$('auto').addEventListener('click',()=>{if(S.phase!=='play'||!ready)return;unlockAudio();auto=!auto;S.started=true;S.autoPaused=!auto;pointer=null;S.selected=-1;S.nextAuto=S.time+.2;ui()});
for(const id of['retry','resultRetry'])$(id).addEventListener('click',()=>reset());
window.__jjTerminal=()=>S&&S.ending>=(S.phase==='win'?(tank?0:.85):.47)?(S.phase==='win'?'success':S.phase==='fail'?'failure':''):'';
window.__sevenPlayable={state};
if(qa)Object.assign(window.__sevenPlayable,{reset,advance(seconds){for(let i=0;i<Math.ceil(seconds*60);i++)update(Math.min(1/60,seconds-i/60));draw();return state()},coordinates:{tilePoint,goalPoint}});
function resize(){space();if(ready)draw()}
addEventListener('resize',resize);new ResizeObserver(resize).observe(stage);
document.addEventListener('visibilitychange',()=>last=performance.now());
function frame(now){
 const dt=Math.min(.066,Math.max(0,(now-last)/1000));last=now;
 if(!document.hidden&&window.__journeyAudio.canPlayEffects()&&!S.autoPaused&&S.ending<1.56){update(dt);draw()}
 requestAnimationFrame(frame)
}
reset(C.seed);
Promise.all(loaders).then(()=>{cacheArt();ready=true;last=performance.now();resize();requestAnimationFrame(frame)});
