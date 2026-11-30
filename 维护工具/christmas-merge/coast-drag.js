function halo(piece, result=false) {
  const ring = new cc.Node('move-highlight');
  piece.addChild(ring);
  ring.zIndex = 20;
  const pen = ring.addComponent(cc.Graphics);
  pen.lineWidth = result ? 5 : 4;
  pen.strokeColor = result ? cc.color(255,218,113) : cc.color(255,250,222);
  pen.roundRect(-41,-41,82,82,12);
  pen.stroke();
  return ring;
}

async function drag(a,b) {
  if (!visible(a)||!visible(b)) return false;
  busy=true;
  J.userEffects=true;
  const autoplay=J.auto;
  const from=world(a), to=world(b);
  const first=halo(a), second=halo(b);
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const cancelled=()=>J.hidden || (autoplay&&!J.auto) || !cc.isValid(a) || !cc.isValid(b);
  let previous=from;
  try {
    await wait(320);
    if (cancelled()) return false;
    a.dispatchEvent(ev(a,cc.Node.EventType.TOUCH_START,from,from));
    for (let i=1;i<=16;i++) {
      if (cancelled()) {
        if (cc.isValid(a)) {
          const piece=a.getComponent('Piece');
          if (piece) piece._isTryingClick=false;
          a.dispatchEvent(ev(a,cc.Node.EventType.TOUCH_MOVE,from,previous));
          a.dispatchEvent(ev(a,cc.Node.EventType.TOUCH_END,from,from));
        }
        return false;
      }
      const t=i/16, ease=t*t*(3-2*t);
      const p=cc.v2(from.x+(to.x-from.x)*ease,from.y+(to.y-from.y)*ease);
      a.dispatchEvent(ev(a,cc.Node.EventType.TOUCH_MOVE,p,previous));
      previous=p;
      await wait(38);
    }
    a.dispatchEvent(ev(a,cc.Node.EventType.TOUCH_END,to,previous));
    record('drag',a,from,to);
    return true;
  } finally {
    if (cc.isValid(first)) first.destroy();
    if (cc.isValid(second)) second.destroy();
    busy=false;
  }
}
