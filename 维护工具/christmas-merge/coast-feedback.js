(() => {
  const raw = atob('COAST_POP_PCM');
  let ctx, buffer, current;

  function unlock() {
    if (document.hidden) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!ctx) {
      ctx = new Audio();
      buffer = ctx.createBuffer(1, raw.length / 2, 24000);
      const data = buffer.getChannelData(0);
      for (let i=0; i<data.length; i++) {
        const sample = raw.charCodeAt(i*2) | (raw.charCodeAt(i*2+1) << 8);
        data[i] = ((sample << 16) >> 16) / 32768;
      }
    }
    if (ctx.state === 'suspended') ctx.resume().catch(()=>{});
  }

  function stop() {
    if (current) { current.stop(); current = null; }
  }

  function play(kind) {
    if (document.hidden || !ctx || ctx.state !== 'running') return;
    stop();
    const source = ctx.createBufferSource();
    const volume = ctx.createGain();
    source.buffer = buffer;
    source.playbackRate.value = kind === 'collect' ? 1.18 : 1;
    volume.gain.value = kind === 'collect' ? .74 : .88;
    source.connect(volume).connect(ctx.destination);
    current = source;
    source.onended = () => {
      source.disconnect(); volume.disconnect();
      if (current === source) current = null;
    };
    source.start();
  }

  window.winterFeedback = {unlock, play, stop};
  addEventListener('pagehide', stop);
  document.addEventListener('visibilitychange', ()=>{if(document.hidden) stop()});
})();
