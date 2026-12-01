(()=>{'use strict';
class IslandAudio{
 constructor(clips){this.clips=clips;this.buffers=new Map;this.queue=[];this.active=null;this.epoch=0;this.hidden=false;this.started=false;this.played=new Set;this.nodes=new Set;this.log=[]}
 unlock(){if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C;this.master=this.ctx.createGain();this.master.gain.value=.78;this.master.connect(this.ctx.destination);this.fx=this.ctx.createGain();this.fx.gain.value=.24;this.fx.connect(this.master);this.voice=this.ctx.createGain();this.voice.gain.value=.85;this.voice.connect(this.master);this.recorder=this.ctx.createMediaStreamDestination();this.master.connect(this.recorder);this.started=true}if(!this.hidden)this.ctx.resume().then(()=>this.flush()).catch(()=>{});return this.ctx}
 decode(key){if(!this.buffers.has(key)){const clip=this.clips[key];this.buffers.set(key,clip?.src?fetch(clip.src).then(r=>r.arrayBuffer()).then(b=>this.ctx.decodeAudioData(b)).catch(()=>null):Promise.resolve(null))}return this.buffers.get(key)}
 say(person,event){const key=person+'.'+event;if(!this.clips[key]||this.played.has(key))return;this.played.add(key);if(event==='thanks')this.queue=this.queue.filter(x=>x!==person+'.request');this.queue.push(key);this.flush()}
 async flush(){if(!this.ctx||this.hidden||this.ctx.state!=='running'||this.active||!this.queue.length||this.loading)return;const key=this.queue.shift(),epoch=this.epoch;this.loading=true;const buffer=await this.decode(key);this.loading=false;if(epoch!==this.epoch)return this.flush();if(this.hidden){this.queue.unshift(key);return}if(!buffer){this.log.push({kind:'voice-error',key});return this.flush()}const source=this.ctx.createBufferSource();source.buffer=buffer;source.connect(this.voice);const [person,event]=key.split('.');this.active={key,person,event,started:this.ctx.currentTime,source,duration:buffer.duration};this.log.push({kind:'voice',key,duration:buffer.duration});this.fx.gain.setTargetAtTime(.12,this.ctx.currentTime,.03);source.onended=()=>{source.disconnect();if(this.active?.source!==source)return;this.active=null;this.fx.gain.setTargetAtTime(.24,this.ctx.currentTime,.08);this.flush()};source.start()}
 speech(person){const a=this.active;if(!a||a.person!==person)return null;return{...this.clips[a.key],person,event:a.event,time:Math.max(0,Math.min(a.duration,this.ctx.currentTime-a.started)),key:a.key}}
 setPaused(value){this.hidden=!!value;if(!this.ctx)return;if(value)this.ctx.suspend().catch(()=>{});else this.ctx.resume().then(()=>this.flush()).catch(()=>{})}
 reset(){this.epoch++;this.queue=[];this.played.clear();if(this.active){this.active.source.onended=null;try{this.active.source.stop()}catch{}this.active.source.disconnect();this.active=null}for(const n of this.nodes){try{n.stop()}catch{}n.disconnect()}this.nodes.clear();if(this.ctx)this.fx.gain.setValueAtTime(.24,this.ctx.currentTime)}
 replaceVoice(key,clip){this.clips[key]=clip;this.buffers.delete(key)}
 setEffectsAdapter(fn){this.adapter=fn}
 effect(kind){if(!this.ctx||this.hidden||this.ctx.state!=='running')return;const a=this.ctx,t=a.currentTime;if(this.adapter){this.adapter(kind,a,this.fx);return}const tone=(freq,duration,volume,type='sine',delay=0,end=freq)=>{const o=a.createOscillator(),g=a.createGain(),start=t+delay;o.type=type;o.frequency.setValueAtTime(freq,start);o.frequency.exponentialRampToValueAtTime(end,start+duration);g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume,start+.005);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(this.fx);this.nodes.add(o);o.onended=()=>{this.nodes.delete(o);o.disconnect();g.disconnect()};o.start(start);o.stop(start+duration+.01)};
  if(kind==='merge'){tone(205,.08,.45,'sine',0,90);tone(720,.16,.16,'triangle',.018,1120);tone(1440,.21,.075,'sine',.07,1760);this.noise(.025,.09,1200)}
  else if(kind==='serve'){[660,880,1320].forEach((f,i)=>tone(f,.23,.14,'sine',i*.055));tone(180,.1,.18,'sine',0,100)}
  else if(kind==='coin'){tone(1670,.075,.105,'sine',0,1800);tone(2240,.07,.04,'sine',.025)}
  else if(kind==='claim'){tone(520,.16,.15,'triangle',0,900);tone(1300,.22,.1,'sine',.07)}
  else if(kind==='wrong'){tone(260,.12,.12,'triangle',0,190)}
  else if(kind==='win'){[660,880,1100,1320].forEach((f,i)=>tone(f,.3,.14,'sine',i*.09))}
  else if(kind==='generate'){tone(310,.07,.22,'sine',0,620);tone(1000,.13,.1,'sine',.05)}
  else tone(480,.045,.09,'sine',0,650);
  this.log.push({kind:'effect',name:kind,at:t});if(this.log.length>200)this.log.shift()
 }
 noise(duration,volume,freq){const a=this.ctx;if(!this.noiseBuffer){this.noiseBuffer=a.createBuffer(1,Math.ceil(a.sampleRate*.08),a.sampleRate);const d=this.noiseBuffer.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)}const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=this.noiseBuffer;f.type='highpass';f.frequency.value=freq;g.gain.setValueAtTime(volume,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+duration);s.connect(f);f.connect(g);g.connect(this.fx);this.nodes.add(s);s.onended=()=>{this.nodes.delete(s);s.disconnect();f.disconnect();g.disconnect()};s.start();s.stop(a.currentTime+duration)}
 state(){return{unlocked:this.started,paused:this.hidden,active:this.active?{person:this.active.person,event:this.active.event,time:this.ctx.currentTime-this.active.started,duration:this.active.duration}:null,queue:this.queue.slice(),log:this.log.slice()}}
}
window.IslandAudio=IslandAudio;
})();
