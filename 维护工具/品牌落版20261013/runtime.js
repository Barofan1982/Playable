(() => {
'use strict';
const config=__JJ_ENDCARD_CONFIG__, poster=__JJ_ENDCARD_POSTER__;
let active=false, kind=null, ended=false, hiddenAd=false, showCount=0;
let settling=false, settleElapsed=0, settleTimer=null, settleLast=0;
const overlay=document.createElement('section');
overlay.id='jj-brand-end';
overlay.hidden=true;
overlay.setAttribute('role','dialog');
overlay.setAttribute('aria-label','Juicy Journey result');
overlay.innerHTML='<img id="jj-end-final" alt="Juicy Journey holiday celebration. Download Now."><div id="jj-end-failure" hidden><div><h1>Try Again</h1></div></div>';
document.body.append(overlay);
const still=overlay.querySelector('img'), failure=overlay.querySelector('#jj-end-failure');
const auto=document.querySelector(config.autoSelector||'#auto');
let wasAutoDisabled=false;
const engineWindows=()=>[window,...Array.from(document.querySelectorAll('iframe')).map(f=>{try{return f.contentWindow}catch{return null}})].filter(Boolean);
function stopEngines(){for(const w of engineWindows()){try{if(w.__JJ){w.__JJ.auto=false;w.__JJ.setHidden?.(true);}w.cc?.game?.pause?.();w.cc?.director?.pause?.();w.cc?.audioEngine?.stopAll?.();const ctx=w.cc?.sys?.__audioSupport?.context;if(ctx?.state==='running')ctx.suspend().catch(()=>{});}catch{}}}
function bounds(){if(!active&&!settling)return;const host=document.querySelector(config.hostSelector),r=host?.getBoundingClientRect();if(!r)return;Object.assign(overlay.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});}
function notVisible(){return document.hidden||hiddenAd;}
function animating(){for(const w of engineWindows())try{const C=w.cc,scene=C?.director?.getScene?.();if(!scene)continue;const nodes=[scene];while(nodes.length){const n=nodes.pop();nodes.push(...n.children||[]);if(!n.activeInHierarchy)continue;for(const c of n.components||n._components||[]){if(!/Skeleton$/.test(C.js.getClassName(c)))continue;const t=c.getCurrent?.(0);let visible=true;for(let p=n;p;p=p.parent)if(p.opacity===0)visible=false;if(visible&&t&&!t.loop&&t.trackTime+.08<(t.animationEnd||t.animation?.duration||0))return true;}}}catch{}return false;}
function present(value) {
  if(active) return;
  settling=false; clearInterval(settleTimer);
  active=true; ended=true; kind=value; showCount++;
  still.src=poster; still.hidden=false; failure.hidden=kind!=='failure';
  overlay.hidden=false; overlay.dataset.kind=kind; overlay.dataset.phase='held';
  bounds(); stopEngines();
  window.jjGoldIris?.(overlay);
  for(const selector of ['#result','#status','#paused']) {
    const node=document.querySelector(selector);
    if(node) node.style.display='none';
  }
  document.dispatchEvent(new CustomEvent('jj:result',{detail:{id:config.id,kind}}));
}
function show(value='success'){if(active||settling)return false;settling=true;still.src=poster;kind=value==='failure'?'failure':'success';settleElapsed=0;settleLast=performance.now();overlay.hidden=false;overlay.style.background='transparent';overlay.dataset.phase='settling';still.hidden=true;failure.hidden=true;bounds();if(auto){wasAutoDisabled=auto.disabled;auto.disabled=true;auto.textContent='AUTO PLAY';}document.dispatchEvent(new CustomEvent('jj:settlement',{detail:{id:config.id,kind}}));settleTimer=setInterval(()=>{const now=performance.now(),delta=now-settleLast;settleLast=now;if(notVisible())return;settleElapsed+=Math.min(delta,250);if(settleElapsed>=2600&&(!animating()||settleElapsed>=7000))present(kind);},100);return true;}
function hide(){
  clearInterval(settleTimer); settling=false; settleElapsed=0; active=false; ended=false; kind=null;
  overlay.hidden=true; failure.hidden=true;
  for(const a of overlay.getAnimations()) a.cancel();
  if(auto) auto.disabled=wasAutoDisabled;
}
document.addEventListener('visibilitychange',()=>{if(active)stopEngines()});
window.addEventListener('pagehide',()=>{hiddenAd=true});
window.addEventListener('pageshow',()=>{hiddenAd=false});
const ad=window.mraid;
ad?.addEventListener?.('viewableChange',v=>{hiddenAd=!v});
window.addEventListener('resize',bounds);const host=document.querySelector(config.hostSelector);if(host&&typeof ResizeObserver!=='undefined')new ResizeObserver(bounds).observe(host);
window.__JJEndcard={show,hide,state:()=>({active,settling,settleElapsed,kind,ended,playing:false,hidden:notVisible(),showCount,videoBytes:0,frame:overlay.getBoundingClientRect().toJSON()})};
})();