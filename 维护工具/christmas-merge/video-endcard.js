(() => {
  'use strict';
  const host=document.querySelector('HOST_SELECTOR');
  const overlay=document.createElement('section');
  overlay.id='jj-brand-end';
  overlay.hidden=true;
  overlay.setAttribute('aria-label','Juicy Journey Christmas video');
  overlay.style.cssText='position:fixed;z-index:10000;background:#241512;overflow:hidden';
  const video=document.createElement('video');
  video.id='jj-end-video';
  video.preload='auto';
  video.playsInline=true;
  video.disablePictureInPicture=true;
  video.setAttribute('webkit-playsinline','');
  video.style.cssText='display:block;width:100%;height:100%;object-fit:contain';
  const bytes=Uint8Array.from(atob('VIDEO_DATA'),c=>c.charCodeAt(0));
  video.src=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}));
  const download=document.createElement('a');
  download.setAttribute('aria-label','Download Juicy Journey');
  const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  download.href=apple?'https://apps.apple.com/app/id6790619552':'https://play.google.com/store/apps/details?id=com.quzizi.juicyjourney.google';
  download.target='_blank';download.rel='noopener noreferrer';
  download.style.cssText='position:absolute;z-index:1;border-radius:2em;cursor:pointer;touch-action:manipulation';
  download.addEventListener('click',e=>{
    if(typeof window.mraid?.open==='function'){e.preventDefault();window.mraid.open(download.href)}
  });
  overlay.append(video,download);
  document.body.append(overlay);
  let active=false, kind=null, showCount=0, generation=0, wasDisabled=false;
  let adHidden=window.mraid?.isViewable?.()===false, away=false;
  const auto=document.querySelector('#auto');
  const hidden=()=>document.hidden||adHidden||away;
  function bounds(){
    if(!active)return;
    const r=host.getBoundingClientRect();
    const w=Math.min(r.width,r.height*9/16),h=w*16/9;
    Object.assign(download.style,{left:((r.width-w)/2+w*.17)+'px',top:((r.height-h)/2+h*.775)+'px',width:(w*.66)+'px',height:(h*.145)+'px'});
    Object.assign(overlay.style,{left:r.x+'px',top:r.y+'px',width:r.width+'px',height:r.height+'px'});
  }
  function sync(){
    if(!active||hidden()){video.pause();return}
    if(video.ended||!video.paused)return;
    const epoch=generation;
    video.play().catch(error=>{
      if(epoch!==generation||!active||hidden()||error.name!=='NotAllowedError')return;
      video.muted=true;
      video.play().catch(()=>{});
    });
  }
  function show(value='success'){
    if(active)return false;
    active=true;kind=value;showCount++;generation++;
    overlay.hidden=false;
    bounds();
    window.winterFeedback?.end();
    sync();
    const engine=document.querySelector('iframe')?.contentWindow?.__JJ;
    engine?.setHidden?.(true);
    if(auto&&engine){wasDisabled=auto.disabled;auto.disabled=true}
    document.dispatchEvent(new CustomEvent('jj:result',{detail:{kind}}));
    return true;
  }
  function hide(){
    if(!active)return;
    generation++;active=false;kind=null;overlay.hidden=true;
    video.pause();video.currentTime=0;video.muted=false;
    if(auto&&document.querySelector('iframe'))auto.disabled=wasDisabled;
  }
  overlay.addEventListener('click',()=>{if(active&&video.muted){video.muted=false;sync()}});
  addEventListener('resize',bounds);
  if(window.ResizeObserver)new ResizeObserver(bounds).observe(host);
  document.addEventListener('visibilitychange',sync);
  addEventListener('pagehide',()=>{away=true;sync()});
  addEventListener('pageshow',()=>{away=false;sync()});
  window.mraid?.addEventListener?.('viewableChange',v=>{adHidden=!v;sync()});
  window.__JJEndcard={show,hide,state:()=>({active,settling:false,kind,ended:video.ended,playing:active&&!video.paused,showCount})};
})();
