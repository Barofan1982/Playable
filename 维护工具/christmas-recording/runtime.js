(() => {
'use strict';
const nativeNow=performance.now.bind(performance);
const start=nativeNow();
const rate=RECORD_RATE;
const nativeRAF=window.requestAnimationFrame.bind(window);
const nativeTimeout=window.setTimeout.bind(window);
const nativeInterval=window.setInterval.bind(window);
window.__realNow=nativeNow;
window.__realRAF=nativeRAF;
Object.defineProperty(performance,'now',{value:()=>start+(nativeNow()-start)*rate});
window.requestAnimationFrame=fn=>nativeRAF(()=>fn(performance.now()));
window.setTimeout=(fn,ms,...args)=>nativeTimeout(fn,ms/rate,...args);
window.setInterval=(fn,ms,...args)=>nativeInterval(fn,ms/rate,...args);
let ctx,pop,backing,gain,playing=false,ending=false,epoch=0,hidden=false,adHidden=false,away=false,lastHit=-999;
let recordStart=null,ctaAt=null,doneAt=null;
const hits=[];
const offlineTrack='data:audio/mp4;base64,RECORD_TRACK';
const track=new Audio();
track.src=offlineTrack;
track.loop=true;track.preload='auto';track.playbackRate=1.3;track.preservesPitch=true;
track.addEventListener('error',()=>{if(!track.src.startsWith('data:'))track.src=offlineTrack});
const quiet=()=>hidden||adHidden||away||document.hidden;
function unlock(){
 if(ending||quiet())return;
 if(!ctx){
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  gain=ctx.createGain();gain.gain.value=.34;gain.connect(ctx.destination);
  ctx.createMediaElementSource(track).connect(gain);
  const bytes=Uint8Array.from(atob('RECORD_POP'),c=>c.charCodeAt(0));
  ctx.decodeAudioData(bytes.buffer).then(b=>{pop=b});
 }
 ctx.resume();
 playing=true;
 track.play().catch(()=>{});
 if(recordStart===null)recordStart=nativeNow();
}
function sound(){
 if(!ctx||!pop||quiet()||ending)return;
 const t=nativeNow();
 if(t-lastHit<85)return;lastHit=t;
 const source=ctx.createBufferSource(),v=ctx.createGain();source.buffer=pop;v.gain.value=.78;
 source.connect(v).connect(ctx.destination);source.start();source.onended=()=>{source.disconnect();v.disconnect()};
 hits.push((t-recordStart)/1000);
 gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setValueAtTime(.23,ctx.currentTime);
 gain.gain.linearRampToValueAtTime(.34,ctx.currentTime+.18);
}
function pause(){if(ending)return;playing=false;track.pause()}
function syncVisibility(){
 if(quiet()){track.pause();if(ctx?.state==='running')ctx.suspend().catch(()=>{});return}
 if(!playing)return;
 const resume=()=>{if(!quiet()&&playing)track.play().catch(()=>{})};
 if(ctx?.state==='suspended')ctx.resume().then(resume).catch(()=>{});else resume();
}
function setHidden(v){hidden=!!v;syncVisibility()}
function reset(){epoch++;ending=false;playing=false;track.pause();track.currentTime=0;recordStart=ctaAt=doneAt=null;hits.length=0;if(gain)gain.gain.value=.34}
function end(){/* CTA owns the fade so music remains continuous. */}
function transition(){
 if(ending)return;ending=true;playing=true;hidden=false;ctaAt=nativeNow();
 const v=document.querySelector('#jj-end-video');
 if(!v)return;
 v.muted=false;v.defaultMuted=false;v.volume=.65;v.playbackRate=1.3;v.preservesPitch=true;
 if(!quiet()){track.play().catch(()=>{});v.play().catch(()=>{if(!quiet()){v.muted=true;v.play().catch(()=>{})}})}else syncVisibility();
 const version=epoch;
 function fade(){
  if(version!==epoch)return;
  if(quiet()){nativeRAF(fade);return}
  const remaining=(v.duration-v.currentTime)/1.3;
  const multiplier=Number.isFinite(remaining)?Math.min(1,Math.max(0,remaining/.9)):1;
  if(gain)gain.gain.setValueAtTime(.34*multiplier,ctx.currentTime);
  v.volume=.65*multiplier;
  if(v.ended||v.currentTime>=v.duration-.025){track.pause();if(gain)gain.gain.value=0;v.volume=0;doneAt=nativeNow();playing=false;return}
  nativeRAF(fade);
 }nativeRAF(fade);
}
window.winterFeedback={unlock,play:sound,pause,stop(){},reset,end,setHidden};
window.recordAudio={unlock,play:sound,transition,state:()=>({started:recordStart!==null,playing,ending,trackPlaying:!track.paused,rate:track.playbackRate,volume:gain?.gain.value||0,elapsed:recordStart===null?0:(nativeNow()-recordStart)/1000,ctaAt:ctaAt===null?null:(ctaAt-recordStart)/1000,doneAt:doneAt===null?null:(doneAt-recordStart)/1000,hits:hits.slice()})};
document.addEventListener('jj:result',transition);
for(const name of ['pointerdown','keydown'])addEventListener(name,e=>{if(e.isTrusted&&(name==='pointerdown'||e.code==='Space'))unlock()},{capture:true});
document.addEventListener('visibilitychange',syncVisibility);
addEventListener('pagehide',()=>{away=true;syncVisibility()});
addEventListener('pageshow',()=>{away=false;syncVisibility()});
const sdk=window.mraid;
if(sdk?.addEventListener){
 adHidden=true;
 const ready=()=>{
  sdk.addEventListener('viewableChange',shown=>{adHidden=!shown;syncVisibility()});
  sdk.addEventListener('stateChange',state=>{if(state==='hidden')adHidden=true;else if(sdk.isViewable)adHidden=!sdk.isViewable();syncVisibility()});
  adHidden=sdk.isViewable?.()===false;syncVisibility();
 };
 if(sdk.getState?.()==='loading')sdk.addEventListener('ready',ready);else ready();
}
})();
