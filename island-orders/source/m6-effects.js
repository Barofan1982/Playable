/* Per-sample offline effect player. Music and voice routing remain with their original owners. */
(()=>{'use strict';
 const media=__M6_MEDIA__,states=new Map(),history=[],errors=[],sdk=window.mraid;let activated=false,enabled=true,hidden=document.hidden,away=false,adHidden=sdk?.isViewable?.()===false||sdk?.getState?.()==='hidden',sdkReady=sdk?.getState?.()!=='loading';
 const allowed=()=>activated&&enabled&&sdkReady&&!hidden&&!away&&!adHidden&&!document.hidden;
 function remember(e){history.push(e);if(history.length>500)history.shift()}
 function stopVoice(v,fade=.025){if(v.retiring&&fade)return;v.retiring=true;const t=v.ctx.currentTime;try{if(fade&&v.ctx.state==='running'){v.gain.gain.cancelScheduledValues(t);v.gain.gain.setTargetAtTime(.0001,t,.006);v.node.stop(t+fade)}else v.node.stop()}catch{}}
 function stop(){for(const s of states.values()){s.pending=[];for(const v of s.voices)stopVoice(v)}}
 function state(ctx,bus){
  let s=states.get(ctx);if(s)return s;
  s={ctx,buffers:{},outputs:new Map(),failed:new Set(),pending:[],voices:new Set(),last:{},ready:false};states.set(ctx,s);
  s.promise=Promise.all(Object.entries(media).map(async([key,spec])=>{try{const raw=atob(spec.uri.split(',')[1]),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));s.buffers[key]=await ctx.decodeAudioData(bytes.buffer);flush(s)}catch(e){s.failed.add(key);s.pending=s.pending.filter(p=>p.key!==key);errors.push(key+': '+String(e))}})).then(()=>{s.ready=true;flush(s)});
  ctx.addEventListener('statechange',()=>flush(s));return s;
 }
 function output(s,bus){const destination=bus||s.ctx.destination;if(s.outputs.has(destination))return s.outputs.get(destination);const gain=s.ctx.createGain(),limiter=s.ctx.createDynamicsCompressor();gain.gain.value=1;limiter.threshold.value=-2.5;limiter.knee.value=3;limiter.ratio.value=6;limiter.attack.value=.003;limiter.release.value=.12;gain.connect(limiter);limiter.connect(destination);s.outputs.set(destination,gain);return gain}
 function resolve(kind,detail){return kind==='merge'?'merge'+Math.min(12,Math.max(2,Math.floor(detail.level||2))):kind}
 function emit(s,key,detail={}){
  if(!allowed()||s.ctx.state!=='running')return false;
  const spec=media[key],buffer=s.buffers[key];if(!spec||!buffer)return false;
  const t=s.ctx.currentTime;if(t-(s.last[key]??-100)<(spec.cooldown??.035))return false;
  const family=key.startsWith('merge')?'merge':key,same=[...s.voices].filter(v=>v.family===family&&!v.retiring);
  if(same.length>=(family==='merge'?4:2))stopVoice(same[0]);
  const tails=[...s.voices].filter(v=>v.retiring);if(tails.length>2)stopVoice(tails[0],0);
  const node=s.ctx.createBufferSource(),gain=s.ctx.createGain();node.buffer=buffer;gain.gain.value=spec.gain*(detail.gain??1);node.connect(gain);gain.connect(output(s,detail.bus));
  const v={node,gain,family,ctx:s.ctx};s.voices.add(v);node.onended=()=>{s.voices.delete(v);node.disconnect();gain.disconnect()};s.last[key]=t;node.start();
  remember({kind:detail.kind||key,key,id:spec.id,resultLevel:detail.level??null,at:t,duration:buffer.duration,gain:gain.gain.value});return true;
 }
 function flush(s){if(!allowed()||s.ctx.state!=='running')return;const p=s.pending;s.pending=[];for(const x of p)if(performance.now()-x.at<600){if(s.buffers[x.key])emit(s,x.key,x.detail);else s.pending.push(x)}}
 function play(ctx,bus,kind,detail={}){
  if(!ctx||!allowed())return false;const s=state(ctx,bus),key=resolve(kind,detail);if(!media[key]||s.failed.has(key))return false;
  const d={...detail,kind,bus};if(!s.buffers[key]||ctx.state!=='running'){s.pending=s.pending.filter(p=>performance.now()-p.at<600);s.pending.push({key,detail:d,at:performance.now()});if(s.pending.length>64)s.pending.splice(0,s.pending.length-64);return false}return emit(s,key,d);
 }
 function unlock(){activated=true;for(const s of states.values())flush(s)}
 for(const name of ['pointerdown','touchend','keydown'])addEventListener(name,e=>{if(e.isTrusted&&(name!=='keydown'||e.code==='Space'||e.code==='Enter'))unlock()},{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(hidden)stop()});addEventListener('pagehide',()=>{away=true;stop()});addEventListener('pageshow',()=>{away=false});
 if(sdk?.addEventListener){const ready=()=>{sdkReady=true;adHidden=sdk.isViewable?.()===false||sdk.getState?.()==='hidden';if(adHidden)stop()};sdk.addEventListener('ready',ready);sdk.addEventListener('viewableChange',v=>{adHidden=!v;if(adHidden)stop()});sdk.addEventListener('stateChange',s=>{adHidden=s==='hidden'||sdk.isViewable?.()===false;if(adHidden)stop()})}
 window.__m6={play,prime:(ctx,bus)=>state(ctx,bus).promise,unlock,stop,pause(){enabled=false;stop()},resume(){enabled=true;for(const s of states.values())flush(s)},reset(){stop();history.length=0;for(const s of states.values())s.last={};enabled=true},finish(){enabled=false;stop()},setHidden(v){adHidden=!!v||sdk?.isViewable?.()===false;if(adHidden)stop()},snapshot:()=>({activated,enabled,hidden,away,adHidden,sdkReady,history:history.slice(),errors:errors.slice(),contexts:[...states.values()].map(s=>({state:s.ctx.state,decoded:Object.keys(s.buffers),ready:s.ready,active:s.voices.size,pending:s.pending.length,outputs:s.outputs.size}))})};
})();
