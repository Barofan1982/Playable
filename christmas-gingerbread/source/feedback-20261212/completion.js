(()=>{'use strict';
 const family=/^(shousi|yurou|cishen|biandang)[1-4]$/,final=/^(shousi|yurou|cishen|biandang)4$/;
 const J=()=>window.__JJ,scene=()=>window.cc?.director?.getScene(),board=g=>(g?.qiziArray||[]).flat().filter(Boolean);
 let root,gm,s,run=0;const wrapped=new WeakSet();
 function* walk(n){if(!n)return;yield n;for(const c of n.children||[])yield* walk(c)}
 function frame(n){for(const c of walk(n)){const f=c.getComponent?.(cc.Sprite)?.spriteFrame?.name;if(family.test(f||''))return f}return ''}
 function fresh(){return {families:[],served:new Set(),accepted:new WeakSet(),pending:new Map(),orders:0,requests:0,blocked:0,invoked:false,settled:false,stable:0,last:0,coin:null,highCoins:0,highClicks:0,label:null,nativeEndUnlockRequest:null,releasedEndLocks:0}}
 s=fresh();
 function reset(){s=fresh();run++;J()?.endcard?.resetSushi?.()}
 function initial(){if(!s.families.length){const names=[...new Set(board(gm).map(n=>family.exec(frame(n))?.[1]).filter(Boolean))];if(names.length===4)s.families=names}}
 function removed(a,p,b){if(b.includes(a))return false;s.pending.delete(a);if(!s.accepted.has(a)){s.accepted.add(a);s.served.add(p.family);s.orders++}return true}
 function selectPairs(gm) {
  var board = gm.qiziArray.map(function (row) {
    return row.map(function (node) {
      var q = node && node.getComponent('Qizi');
      return q && !q.isLocked.active && !q.isExecutingAnim && (q.Level === 2 || q.Level === 3)
        ? { node: node, level: q.Level, line: q.CraftingLine }
        : null;
    });
  });

  var best = null;
  var bestScore = -1;

  function at(r, c) {
    return board[r] && board[r][c];
  }


  function center(r) {
    return r >= 4 && r <= 7 ? 1 : 0;
  }

  function nextToThree(r, c, line) {
    function matches(q) {
      return q && q.level === 3 && q.line === line;
    }
    return matches(at(r - 1, c)) || matches(at(r + 1, c)) ||
           matches(at(r, c - 1)) || matches(at(r, c + 1));
  }

  function consider(src, sr, dst, dr, dc) {
    var score = (src.level === 3 ? 4 : 0) + 2 * center(dr) + center(sr);
    if (score <= bestScore) return;
    if (src.level === 2 && !nextToThree(dr, dc, src.line)) return;
    best = [src.node, dst.node];
    bestScore = score;
  }

  function check(a, r, c, rr, cc) {
    var b = at(rr, cc);
    if (!b || a.level !== b.level || a.line !== b.line) return;
    consider(a, r, b, rr, cc);
    consider(b, rr, a, r, c);
  }

  for (var r = 0; r < board.length; r++) {
    for (var c = 0; c < board[r].length; c++) {
      var a = board[r][c];
      if (!a) continue;
      check(a, r, c, r, c + 1);
      check(a, r, c, r + 1, c);
      if (bestScore === 7) return best;
    }
  }

  return best;
}
 // Two LV4 hand-ins. Seed five real, unlocked pieces once before the first hint.
 function seed(g){
  if(s.seeded||s.orders||g.coins||g.level4Clicked||!g.qiziArray?.[8]?.[4])return;
  const bank=g.QS?.getComponent('QiziStorage')?.qiziStore;
  if(!bank?.length)return;
  const spec=[[6,2,3,3],[6,3,3,3],[8,2,1,2],[8,3,1,2],[8,4,1,3]];
  const batch=spec.map(([r,c,f,l])=>[g.qiziArray[r][c]?.getComponent('Qizi'),bank.find(v=>v.craftingLine==f&&v.level==l)]);
  if(batch.some(([q,z])=>!q||q.isLocked.active||!q.qiziSprite||!z?.spriteFrame))return;
  s.seeded=batch.map(([q,z])=>{
   q.Level=Number(z.level);q.CraftingLine=Number(z.craftingLine);
   q.qiziSprite.getComponent(cc.Sprite).spriteFrame=z.spriteFrame;
   return q.node;
  });
 }
 function bind(g){if(wrapped.has(g))return;wrapped.add(g);const native=g.clickLevel4Qizi;
  const find=g.searchCraftingPair;
  g.searchCraftingPair=function(...args){
   if(g===gm){
    seed(g);
    const b=board(g);
    const [a,z,c,d,e]=s.seeded||[];
    const ready=n=>n&&b.includes(n)&&!n.getComponent('Qizi').isLocked.active;
    if(ready(a)&&ready(z)&&frame(a)===frame(z))return [a,z];
    if(ready(c)&&ready(d)&&frame(c)===frame(d))return [c,d];
    if(ready(e)){const mate=b.find(n=>n!==e&&ready(n)&&frame(n)===frame(e));if(mate)return [mate,e]}
    const pair=selectPairs(g);if(pair)return pair;
   }
   return find.apply(this,args);
  };
  g.clickLevel4Qizi=function(a,...args){sync();if(s.orders>=2)return;if(this!==gm)return native.call(this,a,...args);initial();const state=s,b=board(this),f=b.includes(a)&&!s.accepted.has(a)?final.exec(frame(a)):null;
   if(f&&s.families.includes(f[1]))s.pending.set(a,{family:f[1],checks:0});
   try{return native.call(this,a,...args)}finally{if(state===s&&this===gm&&root===scene()){const p=s.pending.get(a);if(p)removed(a,p,board(this))}}
  };
 }
 function sync(){if(!J()?.ready)return;const next=scene();if(next!==root||gm?.node?.isValid===false){const had=!!gm;root=next;gm=null;if(had)reset()}
  if(!gm){for(const n of walk(root)){gm=(n._components||[]).find(c=>cc.js.getClassName(c)==='GameManager'&&typeof c.clickLevel4Qizi==='function');if(gm){bind(gm);break}}}
  if(!gm)return;seed(gm);if((gm.coins===0&&s.highCoins>0)||(gm.level4Clicked===0&&s.highClicks>0))reset();
  s.highCoins=Math.max(s.highCoins,gm.coins||0);s.highClicks=Math.max(s.highClicks,gm.level4Clicked||0);initial();
 }
 function displayed(){if(!gm)return null;if(!s.label||s.label.isValid===false){const bar=cc.find('Canvas/Layer_1/ziyuanlan',root);for(const n of walk(bar)){const label=n.getComponent?.(cc.Label);if(label){s.label=label;break}}}return s.label?String(s.label.string):null}
 const paused=()=>document.hidden||J()?.hidden||window.cc?.director?.isPaused?.()||window.cc?.game?.isPaused?.();
 function pause(){if(J()?.endLocked)return;s.settled=false;s.stable=0;s.last=0;s.coin=null}
 function coinsMatch(){return !!gm&&!s.pending.size&&Number.isFinite(gm.coins)&&gm.coins>=1000*s.orders&&displayed()===String(gm.coins)}
 function matches(){return !!gm&&s.orders>=2&&!gm.isExecutingAnim&&coinsMatch()}
 function blockedEnd(g){sync();if(g&&g===gm&&root===scene()&&g.isExecutingAnim&&!J()?.endLocked&&!s.nativeEndUnlockRequest){pause();s.nativeEndUnlockRequest={gm:g,root,run}}}
 function canFinish(){sync();return s.settled&&!paused()&&gm?.coins===s.coin&&matches()}
 window.__JJSushiGate={canFinish,pause,blockedEnd,run:()=>run,ordersComplete:()=>s.orders>=2,request(){const allow=canFinish();s.requests++;if(!allow)s.blocked++;return allow},snapshot(){sync();return {families:s.families.slice(),served:[...s.served],coins:gm?.coins??null,displayed:displayed(),settled:J()?.endLocked?s.settled:canFinish(),requests:s.requests,blocked:s.blocked,acceptedOrders:s.orders,releasedEndLocks:s.releasedEndLocks}}};
 document.addEventListener('visibilitychange',pause);
 function tick(){sync();const req=s.nativeEndUnlockRequest;
  if(req&&(req.gm!==gm||req.root!==root||root!==scene()||req.run!==run||!gm?.isExecutingAnim||J()?.endLocked)){s.nativeEndUnlockRequest=null;pause()}
  if(!gm||J()?.endLocked)return;if(paused()){pause();return}
  if(s.pending.size){const b=board(gm);for(const [a,p] of s.pending)if(!removed(a,p,b)&&++p.checks>=25)s.pending.delete(a)}
  const unlocking=!!s.nativeEndUnlockRequest;
  if(!(unlocking?coinsMatch():matches())){pause();return}const now=performance.now();
  if(s.coin!==gm.coins){pause();s.coin=gm.coins}else if(s.last)s.stable+=Math.min(now-s.last,40);s.last=now;
  if(unlocking){
   if(s.stable>=250&&!paused()&&!J()?.endLocked&&root===scene()&&gm.isExecutingAnim&&coinsMatch()){
    s.nativeEndUnlockRequest=null;gm.isExecutingAnim=false;s.releasedEndLocks++;pause();
   }
   return;
  }
  if(s.stable>=250&&gm.FinalEnd&&!s.invoked&&typeof gm.FinalEnd==='function'){
   s.settled=true;
   if(!canFinish())return;
   s.invoked=true;
   gm.FinalEnd();
  }
 }
 setInterval(tick,80);
})();