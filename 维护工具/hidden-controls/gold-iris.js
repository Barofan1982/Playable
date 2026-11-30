(() => {
  'use strict';
  const transitions = new WeakMap();
  window.jjGoldIris = function reveal(layer) {
    transitions.get(layer)?.();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ring = document.createElement('div');
    ring.setAttribute('aria-hidden','true');
    Object.assign(ring.style, {position:'fixed',pointerEvents:'none',zIndex:'2147483646'});
    document.body.append(ring);
    const start = performance.now();
    let frame;
    function finish() {
      cancelAnimationFrame(frame);
      layer.style.removeProperty('mask-image');
      layer.style.removeProperty('-webkit-mask-image');
      ring.remove();
      transitions.delete(layer);
    }
    transitions.set(layer,finish);
    function draw(now) {
      const rect = layer.getBoundingClientRect();
      const t = Math.min(1,(now-start)/750);
      if (t >= 1 || !rect.width || !rect.height || !layer.isConnected) { finish(); return; }
      const extent = Math.hypot(rect.width*.5,rect.height*.53);
      const feather = rect.height*.035;
      const radius = (extent+feather*3)*t*t*(3-2*t)-feather;
      const center = 'circle at 50% 53%';
      const mask = 'radial-gradient('+center+', black '+(radius-feather)+'px, transparent '+(radius+feather)+'px)';
      layer.style.maskImage = mask;
      layer.style.webkitMaskImage = mask;
      const band = rect.height*.023;
      Object.assign(ring.style,{left:rect.x+'px',top:rect.y+'px',width:rect.width+'px',height:rect.height+'px',
        background:'radial-gradient('+center+', transparent '+(radius-band)+'px, rgba(255,210,128,.45) '+radius+'px, transparent '+(radius+band)+'px)'});
      frame = requestAnimationFrame(draw);
    }
    draw(start);
  };
})();
