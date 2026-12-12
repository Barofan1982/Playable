function rng(seed){let x=seed>>>0;return()=>{x+=0x6D2B79F5;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
const pick=a=>a[Math.floor(random()*a.length)],shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function rr(x,y,w,h,r,fill,stroke,width=2){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke();}}
function circle(x,y,r,fill,stroke,width=2){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}}
function ellipse(x,y,rx,ry,fill,angle=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();}
function line(points,col,w=3){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();}
function chime(kind='tap'){if(!window.__journeyAudio.canPlayEffects())return;try{audio ||= new (window.AudioContext||window.webkitAudioContext)();window.__journeyAudio.registerContext(audio,{independent:true});const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.setValueAtTime(kind==='win'?830:kind==='bad'?170:510,audio.currentTime);o.frequency.exponentialRampToValueAtTime(kind==='bad'?100:980,audio.currentTime+.1);g.gain.setValueAtTime(.025,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.18);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.19);}catch{}}
function record(kind,data={}){S.actions.push({kind,time:+S.time.toFixed(3),...data});}
function end(win,reason){if(S.phase!=='play')return;S.phase=win?'win':'fail';if(rock)S.depart=140+clamp((S.rockHero.x-150)/400)*399;S.nudge=win?0:S.age+.39;S.ending=0;S.endTime=S.time;auto=false;if(S.travel){S.board[S.travel.i]=4;S.travel=null}S.selected=-1;pointer=null;record(win?'success':'failure',{reason});$('resultTitle').textContent=win?'Good Job!':'Try Again!';$('resultText').textContent=reason;$('result').classList.toggle('fail',!win);$('result').hidden=false;if(!win||!rock)chime(win?'win':'bad');ui();}
function baseState(seed){return{seed,started:false,autoPaused:false,phase:'play',time:0,ending:0,endTime:null,busy:0,nextAuto:.7,moves:C.moves||0,progress:0,selected:null,drag:null,fx:[],flights:[],actions:[],message:'',messageUntil:0,frames:0,errors:0};}
function reset(seed){random=rng(seed===undefined?nextSeed++:seed);S=baseState(seed===undefined?nextSeed-1:seed);auto=false;pointer=null;initRescue();fresh();$('result').hidden=true;$('shuffle').hidden=C.mode!=='mahjong';ui();draw();}
let samples;
function unlockAudio(){
 if(!window.__journeyAudio.canPlayEffects())return;
 try{
  if(!audio){audio=new (window.AudioContext||window.webkitAudioContext)();window.__journeyAudio.registerContext(audio,{independent:true})}
  if(audio.state==='suspended')audio.resume().catch(()=>{});
  if(!samples){
   samples={};
   for(const [id,data]of Object.entries(CLIPS)){
    const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
    samples[id]=audio.decodeAudioData(bytes.buffer).catch(()=>null)
   }
  }
 }catch{}
}
function playEffect(id){
 unlockAudio();const game=S,t=performance.now();
 samples?.[id]?.then(buffer=>{
  if(!buffer||S!==game||document.hidden||!window.__journeyAudio.canPlayEffects()||performance.now()-t>280)return;
  const node=audio.createBufferSource(),gain=audio.createGain();
  node.buffer=buffer;gain.gain.value=id==='unlock'?.45:id==='merge4'?.5:.48;
  node.connect(gain);gain.connect(audio.destination);node.start();
  S.sounds.push(id);
 })
}
function bestPair(cells, cols, selected = -1) {
  const rows = Math.ceil(cells.length / cols);
  const row = i => Math.floor(i / cols);
  const col = i => i % cols;
  const distance = (a, b) =>
    Math.abs(row(a) - row(b)) + Math.abs(col(a) - col(b));
  const centerDistance = i =>
    Math.abs(2 * row(i) - (rows - 1)) + Math.abs(2 * col(i) - (cols - 1));

  let best = null;
  let bestScore = null;

  for (let source = 0; source < cells.length; source++) {
    const level = cells[source];
    if (level < 1 || level > 3) continue;

    for (let destination = 0; destination < cells.length; destination++) {
      if (source === destination || cells[destination] !== level) continue;

      let nextDistance = Infinity;
      if (level < 3) {
        for (let i = 0; i < cells.length; i++) {
          if (cells[i] === level + 1) {
            nextDistance = Math.min(nextDistance, distance(destination, i));
          }
        }
      }

      const score = [
        source === selected ? 0 : 1,
        -level,
        distance(source, destination),
        centerDistance(destination),
        nextDistance
      ];

      // Keep the first pair on a complete tie.
      const difference = bestScore
        ? score.findIndex((value, i) => value !== bestScore[i])
        : -1;
      if (!bestScore || (difference >= 0 && score[difference] < bestScore[difference])) {
        best = [source, destination];
        bestScore = score;
      }
    }
  }

  return best;
}
const weight=v=>v?1<<(v-1):0;
const toolName=rock?'KEY':tank?'WRENCH':balls?'HOOK':'WHEEL';
const slotCount=balls?3:2;
const tilePoint=i=>({x:S.boardX+(i%S.cols+.5)*S.cell,y:B+(Math.floor(i/S.cols)+.5)*S.cell});
function cellAt(x,y){
 const col=Math.floor((x-S.boardX)/S.cell),row=Math.floor((y-B)/S.cell);
 return col>=0&&col<S.cols&&row>=0&&row<S.rows?row*S.cols+col:-1;
}
function initRescue(){
 // Every action preserves the value of the initial parts, including a tool in flight.
 const parts=balls?[1,3,1,2, 2,1,1,3, 3,1,2,1]:[1,2,1,0, 2,1,1,3, 0,1,2,1];
 Object.assign(S,{cols:4,rows:3,board:parts,used:0,selected:-1,travel:null,effect:null,drains:[false,false],
  water:.4,fire:balls?.74:.8,releases:0,coolQueue:[],room:1,roomTransition:0,waterOpen:false,rockHero:{x:150,y:560},rockSpawn:0,rockDebris:[],flash:0,activeDrain:-1,heroBox:null});
}
function actable(){
 return ready&&S.phase==='play'&&!S.autoPaused&&!S.travel&&!S.waterOpen&&!S.roomTransition&&S.time+1e-6>=S.busy&&S.used<slotCount;
}
function goalPoint(which=-1){
 if(rock)return {x:which===1||which<0&&S.used===1?650:559,y:steps(570)-111};
 if(tank)return {x:(which===1||which<0&&S.drains[0])?526:194,y:B-155};
 return balls?{x:628,y:pinY()}:{x:352,y:valveY()+12};
}
function mergePair(a,b){
 const v=S.board[a];
 if(!actable()||a===b||a<0||b<0||v<1||v>3||v!==S.board[b])return false;
 S.started=true;S.board[a]=0;S.board[b]=v+1;S.selected=-1;S.moves--;
 S.effect={at:S.age,i:b,v:v+1};S.busy=S.time+.145;S.lastTap=S.age;S.tipUntil=0;
 const p=tilePoint(b);puff(p.x,p.y,'#9bfeff',16,1.1);playEffect('merge'+(v+1));record('merge',{from:a,to:b,level:v+1});
 return true;
}
function equip(i,which=-1){
 if(!actable()||S.board[i]!==4)return false;
 if(tank){if(which<0)which=S.drains[0]?1:0;if(S.drains[which])return false}
 S.started=true;S.board[i]=0;S.selected=-1;S.effect=null;S.tipUntil=0;S.lastTap=S.age;
 S.travel={i,which,at:S.age};S.busy=S.time+.38;
 record('use',{i,which,item:toolName});return true;
}
function connect(){
 const {which}=S.travel,p=goalPoint(which);
 S.travel=null;S.used++;S.progress=tank?1:S.used;S.lastTap=S.age;S.busy=S.time+.25;S.triggerAt=S.age;
 record('activate',{item:toolName,count:S.used});puff(p.x,p.y,'#9ef7ff',23);
 playEffect('unlock');
 if(rock){
  if(S.used===2){end(true,'Both locks opened. Sera escaped!');return}
  S.stepAt=S.age;S.stepFrom=140;S.stepDuration=.81;
 }else if(tank){S.drains[which]=true;S.activeDrain=which;}
 else if(balls){
  S.vent=S.age;S.react=S.age+.7;S.releases=S.used;S.coolQueue.push({at:S.time+.69});S.busy=S.time+1.15;
 }else{
  S.waterOpen=true;S.openAt=S.age;
 }
}
function rockFrontAt(x){return 350+S.time*3.2-.18*(x-140)}
function rockHeroBounds(){const h=S.rockHero;return{x:h.x-25,y:h.y-162*.63,w:50,h:162*.63}}
function rockGap(){return rockHeroBounds().y-rockFrontAt(S.rockHero.x)-12}
function updateRocks(dt){
 const h=S.rockHero;h.x=150+185*ease((S.age-(S.stepAt??1e6))/.81);h.y=560+(h.x-150)*.215;
 S.rockSpawn-=dt;
 if(S.rockSpawn<=0){S.rockSpawn+=.19;S.rockDebris.push({x:98+random()*478,vx:18+random()*42,vy:25+random()*40,r:5+random()*8,t:0})}
 for(const p of S.rockDebris){p.t+=dt;p.x+=p.vx*dt;p.vy+=210*dt}
 S.rockDebris=S.rockDebris.filter(p=>p.t<.8);
 if(rockGap()<=0)end(false,'The rocks reached Sera.');
}
function rescueUpdate(dt){
 if(S.travel&&S.age-S.travel.at>=.38-1e-6)connect();
 if(S.phase!=='play')return;
 if(rock)updateRocks(dt);
 if(tank){
   S.water=clamp(S.water+dt*(S.used?-S.used*.0615:.012));
   if(S.water===0){
     end(true,'The water is gone. Sera is safe!');
     // Present the result on the first dry frame, even if the other drain is still closed.
     document.dispatchEvent(new Event('jj:result'));
     return
   }
   if(S.water>=1)end(false,'The water reached the danger line.');
 }
 if(balls){
   S.fire=Math.min(1,S.fire+dt*.005);
   if(S.coolQueue.length&&S.time>=S.coolQueue[0].at){
    S.coolQueue.shift();S.fire=S.used===3?0:Math.max(.16,S.fire-.25);
    if(!S.fire){end(true,'The fire is out!');return}
   }
   if(S.fire>=1&&!S.coolQueue.length)end(false,'The flames reached Sera.');
 }
 if(valves){
   if(S.roomTransition){
    S.roomTransition=Math.max(0,S.roomTransition-dt);
    if(!S.roomTransition){S.room=2;S.roomIntro=S.age;S.fire=.8;S.waterOpen=false;S.lastTap=-10;S.nextAuto=S.time+.58;}
   }else if(S.waterOpen){
    S.fire=Math.max(0,S.fire-dt*.42);
    if(!S.fire){record('room-complete',{room:S.room});
     if(S.room===1)S.roomTransition=.66;else end(true,'Sera crossed the cooled lava!');
    }
   }
 }
}
function committed(){return (tank&&S.used>0)||(balls&&S.used===3)||(valves&&S.room===2&&S.waterOpen)}
function rescueAuto(){
 if(!actable()||(tank&&S.used))return;
 const i=S.board.indexOf(4);if(i>=0){equip(i);return}
 const pair=bestPair(S.board,S.cols);if(pair)mergePair(...pair)
}
