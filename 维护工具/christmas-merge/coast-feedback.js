(() => {
  const raw = atob('COAST_POP_PCM');
  const musicData = 'HOLIDAY_MUSIC_MP3';
  const backingLevel = HOLIDAY_MIX_GAIN;
  let ctx, buffer, current;
  let backing, musicGain, musicVoice, loading;
  let offset=0, startedAt=0, wantsMusic=false, adHidden=false, ended=false;

  function quiet() { return document.hidden || adHidden || ended; }

  function startMusic() {
    if (!wantsMusic || quiet() || !backing || !ctx || ctx.state!=='running' || musicVoice) return;
    const source=ctx.createBufferSource();
    source.buffer=backing;
    source.loop=true;
    source.connect(musicGain);
    musicGain.gain.cancelScheduledValues(ctx.currentTime);
    musicGain.gain.setValueAtTime(0,ctx.currentTime);
    musicGain.gain.linearRampToValueAtTime(backingLevel,ctx.currentTime+.16);
    musicVoice=source;
    startedAt=ctx.currentTime;
    source.start(0,offset);
  }

  function pauseLoop() {
    if (!musicVoice) return;
    offset=(offset+ctx.currentTime-startedAt)%backing.duration;
    musicVoice.stop();
    musicVoice.disconnect();
    musicVoice=null;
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
      ctx.addEventListener('statechange',startMusic);
    }
    if (ctx.state==='suspended') ctx.resume().then(startMusic).catch(()=>{});
    if (!backing && !loading) {
      const mp3=atob(musicData), bytes=new Uint8Array(mp3.length);
      for(let i=0;i<bytes.length;i++) bytes[i]=mp3.charCodeAt(i);
      loading=ctx.decodeAudioData(bytes.buffer).then(decoded=>{
        backing=decoded;
        startMusic();
      }).catch(()=>{loading=null});
    } else startMusic();
  }

  function stop() {
    if (current) { current.stop(); current=null; }
  }

  function play(kind) {
    if (quiet() || !ctx || ctx.state!=='running') return;
    stop();
    if (musicVoice) {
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
  function reset() { pause();offset=0;ended=false;adHidden=false; }
  function end() { pause();ended=true; }
  function visibility() { if(quiet()){pauseLoop();stop()} else startMusic(); }
  function setHidden(value) { adHidden=!!value;visibility(); }

  window.winterFeedback={unlock,play,stop,pause,reset,end,setHidden};
  document.addEventListener('visibilitychange',visibility);
  addEventListener('pagehide',()=>{pauseLoop();stop()});
  addEventListener('pageshow',visibility);
})();
