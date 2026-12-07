(() => {
  const raw = atob('COAST_POP_PCM');
  const sharedTrack = '../media/cozy-christmas-swing.m4a';
  const offlineTrack = 'data:audio/mp4;base64,HOLIDAY_MUSIC_AAC';
  const backingLevel = HOLIDAY_MIX_GAIN;
  const tempo = HOLIDAY_MUSIC_RATE;
  let ctx, buffer, current, backing, musicGain;
  let wantsMusic=false, adHidden=false, sdkHidden=false, sdkReady=!window.mraid?.addEventListener, ended=false, away=false;

  function quiet() { return document.hidden || adHidden || sdkHidden || !sdkReady || ended || away; }

  function startMusic() {
    if (!wantsMusic || quiet() || !backing || ctx?.state!=='running' || !backing.paused) return;
    backing.play().catch(()=>{});
  }

  function pauseLoop() { backing?.pause(); }

  function initBacking() {
    backing = new window.Audio();
    backing.loop = true;
    backing.preload = 'auto';
    backing.preservesPitch = true;
    backing.defaultPlaybackRate = backing.playbackRate = tempo;
    musicGain.gain.value = backingLevel;
    ctx.createMediaElementSource(backing).connect(musicGain);
    backing.addEventListener('error', () => {
      if (backing.getAttribute('src') === offlineTrack) return;
      backing.src = offlineTrack;
      backing.playbackRate = tempo;
      startMusic();
    });
    backing.src = offlineTrack;
    backing.addEventListener('canplay', startMusic);
  }

  function unlock() {
    if (quiet()) return;
    const Audio=window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    wantsMusic=true;
    if (!ctx) {
      ctx=new Audio();
      buffer=ctx.createBuffer(1,raw.length/2,24000);
      const data=buffer.getChannelData(0);
      for (let i=0;i<data.length;i++) {
        const s=raw.charCodeAt(2*i)|(raw.charCodeAt(2*i+1)<<8);
        data[i]=((s<<16)>>16)/32768;
      }
      musicGain=ctx.createGain();
      musicGain.connect(ctx.destination);
      initBacking();
      ctx.addEventListener('statechange',startMusic);
    }
    if (ctx.state==='suspended') ctx.resume().then(startMusic).catch(()=>{});
    startMusic();
  }

  function stop() {
    if (current) { current.stop(); current=null; }
  }

  function play(kind) {
    if (quiet() || !ctx || ctx.state!=='running') return;
    stop();
    if (backing && !backing.paused) {
      const t=ctx.currentTime;
      musicGain.gain.cancelScheduledValues(t);
      musicGain.gain.setValueAtTime(musicGain.gain.value,t);
      musicGain.gain.linearRampToValueAtTime(backingLevel*.45,t+.018);
      musicGain.gain.setValueAtTime(backingLevel*.45,t+.14);
      musicGain.gain.linearRampToValueAtTime(backingLevel,t+.36);
    }
    const source=ctx.createBufferSource(), volume=ctx.createGain();
    source.buffer=buffer;
    source.playbackRate.value=kind==='collect' ? 1.18 : 1;
    volume.gain.value=kind==='collect' ? .74 : .88;
    source.connect(volume).connect(ctx.destination);
    current=source;
    source.onended=()=>{
      source.disconnect();volume.disconnect();
      if (current===source) current=null;
    };
    source.start();
  }

  function pause() { wantsMusic=false;pauseLoop();stop(); }
  function reset() { pause();if(backing)backing.currentTime=0;ended=false; }
  function end() { pause();ended=true; }
  function visibility() { if(quiet()){pauseLoop();stop()} else startMusic(); }
  function setHidden(value) { adHidden=!!value;visibility(); }

  const sdk=window.mraid;
  if(sdk?.addEventListener){
    sdkReady=false;
    const ready=()=>{
      sdkReady=true;
      sdk.addEventListener('viewableChange',shown=>{sdkHidden=!shown;visibility()});
      sdk.addEventListener('stateChange',state=>{if(state==='hidden')sdkHidden=true;else if(sdk.isViewable)sdkHidden=!sdk.isViewable();visibility()});
      sdkHidden=sdk.isViewable?.()===false;visibility();
    };
    if(sdk.getState?.()==='loading')sdk.addEventListener('ready',ready);else ready();
  }
  window.winterFeedback={unlock,play,stop,pause,reset,end,setHidden};
  document.addEventListener('visibilitychange',visibility);
  addEventListener('pagehide',()=>{away=true;visibility()});
  addEventListener('pageshow',()=>{away=false;visibility()});
})();
