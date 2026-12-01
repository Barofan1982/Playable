/* JJPerformance: Canvas sprite-sheet crops, patches and transforms; not Live2D or Spine. */
(()=>{
'use strict';
const people=['zuri','chloe'], lines={arrival:'Hi!',ready:'My order is ready!',thanks:'Thank you!',wrong:'That’s not my order.'};
const now=()=>performance.now(), clamp=x=>Math.max(0,Math.min(1,x));
function limit(p,ms){return new Promise(resolve=>{const t=setTimeout(()=>resolve(null),ms);Promise.resolve(p).then(v=>{clearTimeout(t);resolve(v);},()=>{clearTimeout(t);resolve(null);});});}
class JJPerformance{
 constructor({atlases={},audio={},captions,onState}={}){
  this.atlases={...atlases};this.clips=new Map();this.cache=new WeakMap();this.caption=captions;this.onState=onState;
  this.s=document.createElement('canvas');this.g=this.s.getContext('2d');this.unlocked=false;this.hidden=false;this.paused=0;this.q=[];
  for(const [k,v] of Object.entries(audio))this.replaceClip(k,v);
  this.reset();
 }
 tell(fn,value){try{if(typeof fn==='function')fn(value);}catch(_){}}
 emit(){this.tell(this.onState,this.state());}
 wall(){return (this.hidden?this.hiddenAt:now())-this.paused;}
 unlock(){
  this.unlocked=true;
  if(!this.ac)try{const C=window.AudioContext||window.webkitAudioContext;if(C)this.ac=new C();}catch(_){}
  if(!this.hidden)this.resume();this.pump();this.emit();return this.run||Promise.resolve(false);
 }
 resume(){const a=this.ac;if(!a)return;try{this.run=Promise.resolve(a.resume()).then(()=>a.state==='running',()=>false);}catch(_){this.run=Promise.resolve(false);}}
 reset(){
  const j=this.j;this.j=null;clearTimeout(this.timer);this.q.length=0;this.seen=new Map();this.pose={};this.flags={};this.frames={};this.lastFrame=0;this.epoch=(this.epoch||0)+1;
  if(j&&j.source){j.source.onended=null;try{j.source.stop();}catch(_){}j.source.disconnect();}
  this.cutFx();this.tell(this.caption,'');this.emit();
 }
 setHidden(hidden){
  hidden=!!hidden;if(hidden===this.hidden)return;
  const a=this.ac;
  if(hidden){this.hiddenTime=this.time();this.hiddenAt=now();this.hidden=true;clearTimeout(this.timer);if(a)try{a.suspend().catch(()=>{});}catch(_){}}
  else{this.paused+=now()-this.hiddenAt;this.hidden=false;if(this.unlocked)this.resume();if(this.j)this.kick(this.j);else this.pump();}
  this.emit();
 }
 replaceAtlas(person,image){if(people.includes(person))this.atlases[person]=image;}
 replaceClip(key,clip){if(typeof clip==='string')clip={src:clip};if(clip&&typeof clip==='object')this.clips.set(key,{...clip});else this.clips.delete(key);}
 setEffectsAdapter(adapter){this.cutFx();this.epoch++;this.adapter=adapter;}
 speak(person,event,{priority=0}={}){
  if(!people.includes(person)||!Object.prototype.hasOwnProperty.call(lines,event))return false;
  if(!this.unlocked&&(event!=='arrival'||this.q.length))return false;
  const k=person+'.'+event,t=now();if(t-(this.seen.get(k)??-Infinity)<4000)return false;
  if(event==='thanks')this.q=this.q.filter(x=>x.person!==person||!['ready','arrival'].includes(x.event));
  this.seen.set(k,t);const j={person,event,priority:Number.isFinite(priority)?priority:0,clip:this.clips.get(k)||{}};
  const i=this.q.findIndex(x=>x.priority<j.priority);this.q.splice(i<0?this.q.length:i,0,j);this.pump();this.emit();return true;
 }
 load(c){
  const a=this.ac;if(!a||typeof c.src!=='string'||!/^data:/i.test(c.src))return Promise.resolve(null);
  if(!this.cache.has(c))this.cache.set(c,limit((async()=>{const r=await fetch(c.src);return a.decodeAudioData(await r.arrayBuffer());})(),2500));
  return this.cache.get(c);
 }
 pump(){
  if(this.j||!this.unlocked||this.hidden||!this.q.length)return;
  const j=this.j=this.q.shift();this.hiddenTime=0;this.tell(this.caption,typeof j.clip.text==='string'?j.clip.text:lines[j.event]);
  this.load(j.clip).then(b=>{if(this.j===j){j.buffer=b;this.kick(j);}});
 }
 kick(j){
  if(this.j!==j||this.hidden||j.source||j.buffer===undefined)return;
  if(j.fallback!==undefined){clearTimeout(this.timer);this.timer=setTimeout(()=>this.finish(j),Math.max(0,j.duration-this.time())*1000);return;}
  const a=this.ac;
  if(j.buffer&&a.state!=='running'&&this.run){
   const p=this.run;if(j.wait===p)return;j.wait=p;
   limit(p,900).then(()=>{if(j.wait!==p)return;j.wait=null;if(this.j!==j||this.hidden)return;if(this.run!==p||a.state==='running')this.kick(j);else this.fallback(j);});return;
  }
  if(j.buffer&&a.state==='running'){
   let s,g;
   try{s=a.createBufferSource();g=a.createGain();s.buffer=j.buffer;g.gain.value=.72;s.connect(g);g.connect(a.destination);
    s.onended=()=>{s.disconnect();g.disconnect();this.finish(j);};j.start=a.currentTime;s.start(j.start);j.source=s;j.gain=g;j.duration=j.buffer.duration;
   }catch(_){if(s)s.disconnect();if(g)g.disconnect();return this.fallback(j);}
   this.react(j);this.emit();return;
  }
  this.fallback(j);
 }
 fallback(j){j.duration=Number.isFinite(j.clip.duration)&&j.clip.duration>0?j.clip.duration:1.35;j.fallback=this.wall();this.react(j);this.kick(j);this.emit();}
 react(j){if(j.event==='thanks'||j.event==='wrong')this.mark(j.person,j.event);}
 mark(person,kind){const t=this.wall(),p=this.pose[person];if(!p||p.kind!==kind||t-p.t>=800)this.pose[person]={kind,t};}
 finish(j){if(this.j!==j)return;if(this.hidden&&j.fallback!==undefined)return;clearTimeout(this.timer);this.j=null;if(this.q.length&&!this.hidden)this.pump();else this.tell(this.caption,'');this.emit();}
 time(){const j=this.j;if(!j)return 0;if(this.hidden)return this.hiddenTime;return Math.min(j.duration||0,Math.max(0,j.source?this.ac.currentTime-j.start:j.fallback!==undefined?(this.wall()-j.fallback)/1000:0));}
 state(){const j=this.j;return {person:j?j.person:null,event:j?j.event:null,time:this.time(),speaking:!!(j&&j.source&&!this.hidden&&this.ac.state==='running'),unlocked:this.unlocked,hidden:this.hidden,queue:this.q.map(({person,event,priority})=>({person,event,priority})),frame:j?(this.frames[j.person]??0):this.lastFrame};}
 level(j,t){const e=j.clip.envelope;if(e&&e.length)return clamp(Number(e[Math.min(e.length-1,Math.floor(t*30))])||0);
  const d=j.buffer.getChannelData(0),r=j.buffer.sampleRate,i=Math.floor(t*r),end=Math.min(d.length,i+Math.ceil(r/30));let sum=0,n=0;for(let k=i;k<end;k+=16){sum+=d[k]*d[k];n++;}return n?clamp(3*Math.sqrt(sum/n)):0;
 }
 tile(img,f,sw,sh,x,y,w,h){this.g.drawImage(img,f%4*sw,Math.floor(f/4)*sh,sw,sh,x,y,w,h);}
 patch(img,f,sw,sh,w,h,l,t,r,b){
  const g=this.g,x=l*w,y=t*h,p=(r-l)*w,q=(b-t)*h;
  g.save();g.beginPath();g.rect(w+x,y,p,q);g.clip();g.clearRect(w,0,w,h);this.tile(img,f,sw,sh,w,0,w,h);
  g.globalCompositeOperation='destination-in';
  for(const vertical of [false,true]){const grad=vertical?g.createLinearGradient(0,y,0,y+q):g.createLinearGradient(w+x,0,w+x+p,0);grad.addColorStop(0,'transparent');grad.addColorStop(.15,'white');grad.addColorStop(.85,'white');grad.addColorStop(1,'transparent');g.fillStyle=grad;g.fillRect(w+x,y,p,q);}
  g.restore();g.drawImage(this.s,w+x,y,p,q,x,y,p,q);
 }
 draw(ctx,person,{x,y,w,h},clockMs,{ready=false,thanks=false}={}){
  if(!people.includes(person))return this.state();
  if(thanks&&!this.flags[person])this.mark(person,'thanks');this.flags[person]=!!thanks;
  const img=this.atlases[person],sw=(img?.naturalWidth||0)/4,sh=(img?.naturalHeight||0)/3;
  const t=Number.isFinite(clockMs)?clockMs:this.wall(),z=person==='zuri',period=z?3790:4630;
  const phase=((t+(z?610:1480))%period+period)%period;
  const blink=phase<50?1:phase<115?2:phase<165?3:0;
  const p=this.pose[person],age=p?this.wall()-p.t:Infinity,active=age>=0&&age<800;
  const base=active?(p.kind==='wrong'?10:8):0;
  const j=this.j;let mouth=0,level=0;
  if(j&&j.person===person&&j.source){const k=Math.floor(this.time()*8);level=this.level(j,k/8);if(level>.11)mouth=[4,6,7,5,6,4,5,7][(k+(z?0:3))%8];}
  const eyes=base?0:blink,frame=mouth||eyes||base;this.frames[person]=this.lastFrame=frame;
  const debug={...this.state(),person,event:j&&j.person===person?j.event:null,time:j&&j.person===person?this.time():0,speaking:!!(j&&j.person===person&&j.source&&!this.hidden&&this.ac.state==='running'),frame,base,mouth,blink:eyes,level};
  if(!sw||!sh||!(w>0&&h>0)||!this.g)return debug;
  const W=Math.ceil(sw),H=Math.ceil(sh),g=this.g;if(this.s.width!==2*W||this.s.height!==H){this.s.width=2*W;this.s.height=H;}
  g.clearRect(0,0,2*W,H);this.tile(img,base,sw,sh,0,0,W,H);
  if(eyes)this.patch(img,eyes,sw,sh,W,H,z?.39:.40,.40,.85,.60);
  if(mouth)this.patch(img,mouth,sw,sh,W,H,z?.49:.54,.57,z?.76:.81,.73);
  g.save();g.globalCompositeOperation='destination-in';const fade=g.createLinearGradient(0,.83*H,0,H);fade.addColorStop(0,'white');fade.addColorStop(1,'transparent');g.fillStyle=fade;g.fillRect(0,0,W,H);g.restore();
  const breath=Math.sin(t/590+(z?0:1.7)),nod=active&&p.kind==='thanks'?.015*h*Math.sin(Math.PI*age/800)**2:0;
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x+w*.5,y+h*.91);ctx.scale(1+.003*breath,1+.006*breath+(ready?.003:0));
  const dx=-w*.5,dy=-h*.91,split=Math.round(.68*H),head=h*split/H;
  if(nod&&split<H){ctx.drawImage(this.s,0,0,W,split,dx,dy+nod,w,head-nod);ctx.drawImage(this.s,0,split,W,H-split,dx,dy+head,w,h-head);}else ctx.drawImage(this.s,0,0,W,H,dx,dy,w,h);
  ctx.restore();return debug;
 }
 cutFx(){if(this.fx){this.fx.disconnect();this.fx=null;}}
 effect(kind){
  const tones={pick:[650,980],merge:[440,660,990],serve:[520,780,1040],coin:[1050,1580],bad:[320,190],unlock:[480,720,960],cash:[740,990,1320,1760]};
  const a=this.ac;if(!this.unlocked||this.hidden||!a||!Object.prototype.hasOwnProperty.call(tones,kind))return false;
  const epoch=this.epoch,play=()=>{
   if(epoch!==this.epoch||this.hidden||a.state!=='running')return;
   this.cutFx();const bus=this.fx=a.createGain();bus.gain.value=.22;bus.connect(a.destination);
   try{if(typeof this.adapter==='function'){this.adapter(kind,a,bus);return;}
    const t=a.currentTime;
    const voice=(s,start,dur,peak)=>{const g=a.createGain();g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(peak,start+.007);g.gain.exponentialRampToValueAtTime(.0001,start+dur);s.connect(g);g.connect(bus);s.onended=()=>{s.disconnect();g.disconnect();};s.start(start);s.stop(start+dur);};
    tones[kind].forEach((hz,i)=>{const s=a.createOscillator();s.type=i%2?'sine':'triangle';s.frequency.value=hz;voice(s,t+i*.025,.105,.19);});
    if(!this.noise){this.noise=a.createBuffer(1,Math.ceil(a.sampleRate*.045),a.sampleRate);const d=this.noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);}
    const s=a.createBufferSource();s.buffer=this.noise;voice(s,t,.04,kind==='bad'?.12:.045);
   }catch(_){if(this.fx===bus)this.cutFx();}
  };
  if(a.state==='running')play();else if(this.run)limit(this.run,900).then(ok=>{if(ok)play();});else return false;
  return true;
 }
}
window.JJPerformance=JJPerformance;
})();
