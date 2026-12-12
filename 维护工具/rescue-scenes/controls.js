function actionAt(x,y){
 if(!ready||S.phase!=='play'||S.time<S.busy||S.waterOpen||S.roomTransition||balls&&S.releases>=3||tank&&S.progress===8)return false;
 if(balls){
   const p=pinBox();
   if(x>=p.x&&x<=p.x+p.w&&y>=p.y&&y<=p.y+p.h){
     if(S.charge<8){tip('MATCH GREEN TO FILL');return false}
     return releasePin()
   }
 }
 const col=Math.floor((x-S.boardX)/S.cell),row=Math.floor((y-S.boardY)/S.cell);
 return col>=0&&col<S.cols&&row>=0&&row<S.rows?blast(row*S.cols+col):false
}
function autoAction(){if(S.phase==='play'&&S.time>=S.busy)rescueAuto()}
function update(dt){
 S.frames++;
 if(S.autoPaused||!ready)return;
 const over=S.phase!=='play';
 if(over&&S.ending>=1.56)return;
 S.age+=dt;
 if(over){S.ending=Math.min(1.56,S.ending+dt)}
 else if(S.started){
  S.time+=dt;rescueUpdate(dt);
  if(S.phase==='play'&&S.time>=C.seconds)end(false,'Time is up. Try again!');
  if(auto&&S.phase==='play'&&S.time>=S.nextAuto&&S.time>=S.busy){autoAction();S.nextAuto=S.time+C.autoInterval}
 }
 for(const f of S.falling)f.t+=dt;
 S.falling=S.falling.filter(f=>f.t<f.life);
 ui()
}
function state(){
 return {started:S.started,paused:S.autoPaused,id:C.id,mode,phase:S.phase,time:+S.time.toFixed(3),ending:S.ending,auto,progress:S.progress,goal:C.goal,moves:S.moves,errors:S.errors,seed:S.seed,actions:S.actions,frames:S.frames,board:S.board,cols:S.cols,rows:S.rows,cell:S.cell,boardX:S.boardX,boardY:S.boardY,groups:tileGroups(),busy:S.busy,H,
 heroBounds:rock?rockHeroBounds():null,rockGap:rock?rockGap():null,rockFront:rock?rockFrontAt(S.rockHero.x):null,rockDebris:rock?S.rockDebris:null,
 water:S.water,plates:S.plates,fire:S.fire,charge:S.charge,releases:S.releases,room:S.room,yellow:S.yellow,yellowTarget:S.yellowTarget,red:S.red,waterOpen:S.waterOpen,pin:pinBox(),ready,conserved:S.board.filter(t=>t!==null).length+S.removed+S.discardedTiles===S.generatedTiles}
}
canvas.addEventListener('pointerdown',e=>{
 if(!ready||S.phase!=='play'||!e.isPrimary)return;
 e.preventDefault();pointer={...localPoint(e),id:e.pointerId};canvas.setPointerCapture(e.pointerId)
});
canvas.addEventListener('pointerup',e=>{
 if(pointer?.id!==e.pointerId)return;
 const p=localPoint(e),d=Math.hypot(pointer.x-p.x,pointer.y-p.y);pointer=null;
 if(d>40||S.phase!=='play'||!ready)return;
 if(p.y>=S.boardY-6||balls&&p.y>=pinY()-58&&p.y<=pinY()+68){
  auto=false;S.started=true;S.autoPaused=false;actionAt(p.x,p.y);
 }
 ui();draw()
});
canvas.addEventListener('pointercancel',()=>pointer=null);
$('auto').addEventListener('click',()=>{if(S.phase!=='play'||!ready)return;auto=!auto;S.started=true;S.autoPaused=!auto;pointer=null;S.nextAuto=S.time+.15;ui()});
for(const id of['retry','resultRetry'])$(id).addEventListener('click',()=>reset());
window.__jjTerminal=()=>S&&S.ending>=(S.phase==='win'?.96:.47)?(S.phase==='win'?'success':S.phase==='fail'?'failure':''):'';
window.__sevenPlayable={state};
if(qa)Object.assign(window.__sevenPlayable,{reset,advance(seconds){for(let i=0;i<Math.ceil(seconds*60);i++)update(Math.min(1/60,seconds-i/60));draw();return state()},setAuto(v){auto=v;S.started=true;S.autoPaused=!v;S.nextAuto=S.time+.15;ui()},act(x,y){S.started=true;return actionAt(x,y)},releasePin,autoAction,coordinates:{tilePoint}});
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
