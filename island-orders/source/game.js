(()=>{'use strict';
const R=window.IslandRules,canvas=document.querySelector('#game'),c=canvas.getContext('2d'),autoButton=document.querySelector('#auto'),retryButton=document.querySelector('#retry'),W=720,H=1280,BX=27.5,C=95,BOARD_FRAME=9,BOTTOM_MARGIN=18,BASE_BY=294,PLAY_OFFSET=H-(BASE_BY+C*9+BOARD_FRAME)-BOTTOM_MARGIN,BY=BASE_BY+PLAY_OFFSET,images={},audio=new IslandAudio(window.ISLAND_VOICES),rigs={};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>1-(1-clamp(t))**3,smooth=t=>{t=clamp(t);return t*t*(3-2*t)},P=i=>({x:BX+(i%7+.5)*C,y:BY+(Math.floor(i/7)+.5)*C}),key=i=>i.kind+i.level,same=(a,b)=>a&&b&&a.kind===b.kind&&a.level===b.level;
const orders=Object.values(R.orders);
let S,clock=0,last=0,ready=false,hidden=document.hidden,paused=false,auto=false,autoJob=null,autoNext=0,handLast={x:365,y:1000+PLAY_OFFSET},pointer=null,selected=null,lastTap=null,motion=null,serving=null,rewards=[],bursts=[],notes=[],lastCoinSound=-100,trace=[],firstGesture=false,guide=null,guideAt=0,finishedAt=null,concerns={},focused=0,lastRender=0,reviewActor=null,frameCosts=[];
const touches=new Map;let holdTimer=null,touchBlocked=false,extension=0,sizeDirty=true;
function markSizeDirty(){sizeDirty=true}
if(typeof ResizeObserver==='function')new ResizeObserver(markSizeDirty).observe(canvas);
addEventListener('resize',markSizeDirty);
function resizeCanvas(){if(!sizeDirty)return;sizeDirty=false;const {width,height}=canvas.getBoundingClientRect();if(!width||!height)return;extension=Math.max(0,Math.round(height*W/width)-H);if(canvas.height!==H+extension)canvas.height=H+extension}
function clearHold(){clearTimeout(holdTimer);holdTimer=null}
function cancelTouch(){clearHold();if(touches.size){touchBlocked=true;pointer=null;lastTap=null}}
function box(x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.stroke()}}
function oval(x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
function gradient(x,y,w,h,a,b){const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function text(s,x,y,size=22,color='#41665f',weight=800,align='center'){c.font=`${weight} ${size}px Arial,Helvetica,sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(s,x,y)}
function outlined(s,x,y,size,color,stroke='#315a55',width=5){c.save();c.lineJoin='round';c.miterLimit=2;c.lineWidth=width;c.font=`900 ${size}px Arial,Helvetica,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.strokeStyle=stroke;c.strokeText(s,x,y);c.fillStyle=color;c.fillText(s,x,y);c.restore()}
function art(id,x,y,w=86,h=82,scale=1,alpha=1){const im=images[id];if(!im)return;const z=Math.min(w/im.width,h/im.height)*scale;c.save();c.globalAlpha=alpha;c.drawImage(im,x-im.width*z/2,y-im.height*z/2,im.width*z,im.height*z);c.restore()}
function shadow(x,y,r=29){oval(x,y,r,5,'#2b5a5219')}
function orderState(id){return S.orders[id]}
function status(id){return orderState(id)?.status||'open'}
function orderX(id){return 10+236*id}
function customerBox(o){const w=o.person==='chloe'?166:201;return{x:orderX(o.id)+114-w/2,y:222-w,w,h:w}}
function orderPoint(id){return{x:orderX(id)+114,y:240+PLAY_OFFSET}}
function setAnnouncement(t){document.querySelector('#announce').textContent=t}
function controls(){autoButton.disabled=!ready;autoButton.textContent=finishedAt!=null?'AUTO REPLAY':auto?(paused?'RESUME':'PAUSE'):'AUTO PLAY'}
function isBusy(){return !!motion||!!serving||rewards.length>0}
function leading(){return orders.find(o=>status(o.id)==='open')?.id??2}
function activate(e){audio.unlock(e?.isTrusted===true);if(!firstGesture){firstGesture=true;audio.say(orders[leading()].person,'request')}}
function bindIslandEndcard(btn, canOpen) {
  let lockedUntil = -Infinity;

  btn.addEventListener('click', function (event) {
    if (event.isTrusted !== true || btn.disabled ||
        performance.now() < lockedUntil || !canOpen()) return;

    const android = /android/i.test(navigator.userAgent) ||
      navigator.userAgentData?.platform === 'Android';
    const url = android
      ? 'https://play.google.com/store/apps/details?id=com.quzizi.juicyjourney.google'
      : 'https://apps.apple.com/app/id6790619552';

    if ('mraid' in window) {
      try {
        const api = window.mraid;
        if (!api) return;

        if (typeof api.getState === 'function') {
          const state = api.getState();
          if (state === 'loading' || state === 'hidden') return;
        }

        if (typeof api.isViewable === 'function' && !api.isViewable()) return;
        if (typeof api.open !== 'function') return;

        lockedUntil = performance.now() + 1200;
        api.open(url);
      } catch {
        // Never fall back to a browser open when MRAID is present.
      }
      return;
    }

    lockedUntil = performance.now() + 1200;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  return function resetLock() {
    lockedUntil = -Infinity;
  };
}
const endPanel=document.getElementById('complete'),download=document.getElementById('download');
for(const art of endPanel.querySelectorAll('[data-food]'))art.src=window.ISLAND_ASSETS[art.dataset.food];
endPanel.querySelector('.finish-tray').style.backgroundImage='url("'+window.ISLAND_ASSETS.cafe+'")';
let engaged=false;
function noteInteraction(e){if(e.isTrusted&&!hidden&&ready&&finishedAt===null)engaged=true}
canvas.addEventListener('pointerdown',noteInteraction,true);
addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat)noteInteraction(e)},true);
const resetLock=bindIslandEndcard(download,()=>engaged&&finishedAt!==null&&!endPanel.hidden&&!hidden&&!paused&&!document.hidden&&S.phase==='success'&&!isBusy());
function clearFinish(){
 endPanel.hidden=true;download.disabled=true;
 canvas.tabIndex=0;canvas.removeAttribute('aria-hidden');resetLock();engaged=false;
}
function drawFinish(){
 if(finishedAt===null||clock-finishedAt<460)return;
 if(endPanel.hidden){
  document.getElementById('earned').textContent='+'+S.coins;
  if(document.activeElement===canvas)canvas.blur();
  canvas.tabIndex=-1;canvas.setAttribute('aria-hidden','true');endPanel.hidden=false;
 }
 if(download.disabled&&clock-finishedAt>=890)download.disabled=false;
}
function reset(){clearFinish();cancelTouch();audio.reset();S=R.create(617);clock=0;last=performance.now();paused=false;auto=false;autoJob=null;autoNext=0;pointer=null;selected=null;lastTap=null;motion=serving=null;rewards=[];bursts=[];notes=[];trace=[];concerns={};firstGesture=false;finishedAt=null;focused=0;handLast={x:365,y:1000+PLAY_OFFSET};for(const rig of Object.values(rigs)){rig.mood='idle';rig.baseFrame=rig.fromFrame=0;rig.changed=0;rig.eventAt=-10000;rig.lookX=rig.lookY=0}audio.setPaused(hidden);refreshGuide();controls();setAnnouncement('Three customers, two items each. Merge the highlighted drinks.')}
let pageHidden=false,mraidHidden=false;
function setHidden(value){pageHidden=!!value;syncHidden()}
function syncHidden(){hidden=pageHidden||document.hidden||mraidHidden;endPanel.classList.toggle('rest',hidden);if(hidden){cancelTouch();touches.clear();pointer=null;lastTap=null}audio.setPaused(hidden||paused);last=performance.now()}
function stopAuto(){auto=false;autoJob=null;paused=false;audio.setPaused(hidden);controls()}
function toggleAuto(e){cancelTouch();const replay=finishedAt!=null;if(replay){reset();engaged=!!e?.isTrusted}activate(e);if(replay){auto=true;autoNext=clock+350}else if(auto){paused=!paused;audio.setPaused(hidden||paused)}else{auto=true;paused=false;selected=pointer=null;autoNext=clock+200;audio.setPaused(hidden)}controls()}
function sparkle(x,y,color='#f8de87',count=18){for(let i=0;i<count;i++){const a=i/count*Math.PI*2,v=55+Math.random()*90;bursts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-25,age:0,life:450+Math.random()*250,r:2+Math.random()*3,color})}}
function wrong(index,reason=''){const p=index>=0?P(index):{x:360,y:370+PLAY_OFFSET};notes.push({kind:'wrong',...p,start:clock});audio.effect('wrong');if(reason)setAnnouncement(reason)}
function findByUid(uid){return S.board.findIndex(i=>i?.uid===uid)}
function findNeed(kind,level){return S.board.findIndex(i=>i?.kind===kind&&i.level===level)}
function performMove(from,to,fromPoint=null){if(!ready||motion||serving||finishedAt!=null||paused||hidden)return false;const before=structuredClone(S.board),a=R.move(S,from,to);if(!a.ok){if(from!==to)wrong(to,'These items cannot merge.');return false}const dest=P(to),source=fromPoint||P(from);motion={...a,oldA:before[from],oldB:before[to],start:clock,duration:a.kind==='merge'?330:240,source,dest};selected=null;lastTap=null;trace.push({kind:a.kind,from,to,item:a.item?key(a.item):null,at:clock});audio.effect(a.kind==='merge'?'merge':'tap',{level:a.item?.level});if(a.kind==='merge')sparkle(dest.x,dest.y,'#fff0af');refreshGuide();return true}
function performClaim(index){if(motion||serving||finishedAt!=null||paused||hidden)return false;const item=S.board[index],a=R.claim(S,index);if(!a.ok)return false;const p=P(index),dest=item.kind==='energy'?{x:211,y:33}:{x:564,y:33};motion={kind:'claim',oldA:item,source:p,dest,start:clock,duration:550};selected=null;lastTap=null;audio.effect(item.kind==='gem'?'diamond':'energy');notes.push({kind:'plus',...p,amount:item.level===1?15:30,start:clock});trace.push({kind:'claim',item:key(item),at:clock});refreshGuide();return true}
function performGenerate(index){if(motion||serving||finishedAt!=null||paused||hidden)return false;const a=R.generate(S,index);if(!a.ok){wrong(index,a.reason==='full'?'Merge items to make space.':'This maker has no needed ingredients.');return false}motion={kind:'generate',oldA:a.item,item:a.item,to:a.to,source:P(index),dest:P(a.to),start:clock,duration:430};selected=null;audio.effect('generate');trace.push({kind:'generate',from:index,to:a.to,item:key(a.item),at:clock});refreshGuide();return true}
function performServe(id){if(motion||serving||finishedAt!=null||paused||hidden)return false;const a=R.serve(S,id);if(!a.ok){concerns[id]=clock;audio.effect('tap');for(const need of orders[id].needs){const i=findNeed(need.kind,need.level);if(i>=0)notes.push({kind:'ring',...P(i),start:clock})}setAnnouncement('Merge both requested products first.');return false}serving={...a,start:clock,duration:2100,spawned:false};selected=null;lastTap=null;audio.say(orders[id].person,'thanks');audio.effect('serve');trace.push({kind:'serve',orderId:id,at:clock});focused=id;refreshGuide();setAnnouncement('Order served. '+a.reward+' coins.');return true}
function tapCell(index){const item=S.board[index];if(!item){if(selected!=null)performMove(selected,index);else selected=null;lastTap=null;return}if(item.kind.startsWith('gen-')){performGenerate(index);return}const isDouble=lastTap?.uid===item.uid&&clock-lastTap.time<=360;lastTap={uid:item.uid,time:clock};if(isDouble){lastTap=null;if(['energy','gem'].includes(item.kind)){performClaim(index);return}const order=orders.find(o=>status(o.id)==='open'&&o.needs.some(n=>n.kind===item.kind&&n.level===item.level)&&R.ready(S,o.id));if(order){performServe(order.id);return}}
 if(selected!=null&&selected!==index){if(performMove(selected,index))return}selected=selected===index?null:index;audio.effect('tap')}
function refreshGuide(){if(!S||status(0)!=='open'){guide=null;return}const o=orders[0];let next=null;for(let step=0;step<2;step++){const need=o.needs[step];if(findNeed(need.kind,need.level)<0){const candidates=[];for(let a=0;a<63;a++)for(let b=a+1;b<63;b++)if(S.board[a]?.kind===need.kind&&same(S.board[a],S.board[b])&&S.board[a].level<need.level){const score=Math.abs(a%7-b%7)+Math.abs(Math.floor(a/7)-Math.floor(b/7))+Math.abs(Math.floor(a/7)-4)*2;candidates.push({a,b,score})}candidates.sort((a,b)=>a.score-b.score);if(candidates[0])next={kind:'merge',from:candidates[0].a,to:candidates[0].b,step,orderId:0};break}}
 if(!next&&R.ready(S,0)){const n=o.needs[1];next={kind:'double',index:findNeed(n.kind,n.level),step:2,orderId:0}}
 if(JSON.stringify(next)!==JSON.stringify(guide)){guide=next;guideAt=clock}}
function pointerPoint(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*canvas.height/r.height-extension}}
function cellAt(p){const x=Math.floor((p.x-BX)/C),y=Math.floor((p.y-BY)/C);return x>=0&&x<7&&y>=0&&y<9?y*7+x:-1}
function orderAt(p){const y=p.y-PLAY_OFFSET;for(const o of orders){const x=orderX(o.id),b=customerBox(o);if((y>=65&&y<=284&&p.x>=x&&p.x<=x+228)||(y>=b.y&&y<=b.y+b.h&&p.x>=b.x&&p.x<=b.x+b.w))return o.id}return-1}
function finishPointer(p,end){pointer=null;if(!p.dragged){tapCell(p.index);return}lastTap=null;const oid=orderAt(end),index=findByUid(p.uid);if(oid>=0){const item=S.board[index];if(item&&orders[oid].needs.some(n=>same(n,item)))performServe(oid);else wrong(p.index,'This product is not part of that order.')}else{const target=cellAt(end);if(index>=0&&target>=0)performMove(index,target,p.p);else wrong(p.index)}}
function moveTouch(t,p){if(!t.moved&&Math.hypot(p.x-t.origin.x,p.y-t.origin.y)>10){t.moved=true;clearHold();if(touchBlocked)return;stopAuto();lastTap=null;if(t.uid!=null&&S.board[t.index]?.uid===t.uid&&!motion&&!serving&&finishedAt==null)pointer={...t,p,dragged:true}}if(!touchBlocked&&pointer?.id===t.id)pointer.p=p}
canvas.addEventListener('pointerdown',e=>{if(!ready||hidden)return;e.preventDefault();const id=e.pointerId,p=pointerPoint(e),i=cellAt(p),item=S.board[i];if(e.pointerType==='touch'){activate(null);if(!touches.size){touchBlocked=false;pointer=null}const canArm=!touchBlocked;touches.set(id,{id,index:i,origin:p,uid:item&&!item.kind.startsWith('gen-')?item.uid:null,moved:false});canvas.setPointerCapture(id);clearHold();const count=touches.size;if(count>1){touchBlocked=true;pointer=null;lastTap=null}if(canArm&&count<=2&&[...touches.values()].every(t=>!t.moved))holdTimer=setTimeout(()=>{holdTimer=null;if(hidden||touches.size!==count)return;cancelTouch();if(count===2)reset();else toggleAuto(e)},650);return}if(touches.size)return;activate(e.pointerType==='mouse'?e:null);stopAuto();if(motion||serving||finishedAt!=null)return;const oid=orderAt(p);if(oid>=0){performServe(oid);return}if(i<0)return;if(!item||item.kind.startsWith('gen-')){tapCell(i);return}pointer={id,index:i,uid:item.uid,origin:p,p,dragged:false};canvas.setPointerCapture(id)});
canvas.addEventListener('pointermove',e=>{const t=touches.get(e.pointerId);if(t){e.preventDefault();moveTouch(t,pointerPoint(e));return}if(!pointer||e.pointerId!==pointer.id)return;e.preventDefault();pointer.p=pointerPoint(e);if(Math.hypot(pointer.p.x-pointer.origin.x,pointer.p.y-pointer.origin.y)>10)pointer.dragged=true});
canvas.addEventListener('pointerup',e=>{if(ready&&!hidden&&e.isTrusted&&e.pointerType!=='mouse')activate(e);const id=e.pointerId;if(e.pointerType==='touch'){const t=touches.get(id);if(!t)return;e.preventDefault();clearHold();touches.delete(id);if(hidden||touchBlocked)return;const end=pointerPoint(e);moveTouch(t,end);if(pointer?.id===id){finishPointer(pointer,end);return}if(t.moved)return;stopAuto();if(motion||serving||finishedAt!=null)return;const oid=orderAt(t.origin);if(oid>=0)performServe(oid);else if(t.index>=0)tapCell(t.index);return}if(pointer?.id!==id)return;e.preventDefault();finishPointer(pointer,pointerPoint(e))});
function cancelPointer(e){if(touches.has(e.pointerId)){cancelTouch();touches.delete(e.pointerId)}else if(pointer?.id===e.pointerId){pointer=null;lastTap=null}}
canvas.addEventListener('pointercancel',cancelPointer);canvas.addEventListener('lostpointercapture',cancelPointer);autoButton.onclick=toggleAuto;retryButton.onclick=reset;addEventListener('keydown',e=>{if(e.repeat)return;if(e.code==='Space'){e.preventDefault();toggleAuto(e)}if(e.code==='Backspace'){e.preventDefault();reset()}if(e.code==='Escape'){cancelTouch();pointer=null;selected=null;stopAuto()}});
document.addEventListener('visibilitychange',syncHidden);addEventListener('pagehide',()=>setHidden(true));addEventListener('pageshow',()=>setHidden(false));
const mraid = window.mraid;
if (mraid) {
  let state = mraid.getState?.() ?? 'default';
  let ready = false;
  let viewable = false;

  const syncMraid = () => {
    mraidHidden = !ready || state === 'loading' || state === 'hidden' || !viewable;
    syncHidden();
  };

  const startMraid = () => {
    if (ready || state === 'loading') return;
    ready = true;
    viewable = typeof mraid.isViewable !== 'function' || mraid.isViewable() === true;

    mraid.addEventListener?.('viewableChange', value => {
      viewable = value === true;
      syncMraid();
    });

    mraid.addEventListener?.('stateChange', value => {
      state = value;
      syncMraid();
    });

    syncMraid();
  };

  if (state === 'loading') {
    syncMraid();
    mraid.addEventListener?.('ready', () => {
      if (ready) return;
      state = mraid.getState?.() ?? 'default';
      startMraid();
    });
  } else {
    startMraid();
  }
}
function planAuto(){if(!auto||paused||isBusy()||autoJob||clock<autoNext||finishedAt!=null)return;const a=R.nextAction(S);if(!a){R.check?.(S);return}let source,target;if(a.kind==='merge'){source=P(a.from);target=P(a.to)}else if(a.kind==='serve'){const o=orders[a.orderId],n=o.needs.find(n=>findNeed(n.kind,n.level)>=0);a.index=findNeed(n.kind,n.level);source=target=P(a.index);a.kind='submit-double'}else{source=target=P(a.index)}autoJob={...a,source,target,fromHand:{...handLast},start:clock,travel:clamp(Math.hypot(source.x-handLast.x,source.y-handLast.y)*1.05,280,680),duration:a.kind==='merge'?650:['claim','submit-double'].includes(a.kind)?530:220,committed:false,tapped:false};}
function autoPose(){if(!autoJob)return null;const a=autoJob,elapsed=clock-a.start;if(elapsed<a.travel){const t=clamp(elapsed/a.travel);return{x:mix(a.fromHand.x,a.source.x,t),y:mix(a.fromHand.y,a.source.y,t),press:0,drag:false,job:a}}const t=elapsed-a.travel;if(a.kind==='merge'){const z=clamp((t-110)/420);return{x:mix(a.source.x,a.target.x,z),y:mix(a.source.y,a.target.y,z),press:t<110?t/110:t>530?1-(t-530)/120:1,drag:t>=110&&t<560,job:a}}const p=t>=40&&t<150?Math.sin((t-40)/110*Math.PI):t>=245&&t<355?Math.sin((t-245)/110*Math.PI):0;return{...a.source,press:p,drag:false,job:a}}
function updateAuto(){if(!autoJob||paused)return;const a=autoJob,t=clock-a.start-a.travel,isDouble=['claim','submit-double'].includes(a.kind);if(isDouble&&t>=95&&!a.tapped){tapCell(a.index);a.tapped=true}if(isDouble&&t>=300&&!a.committed){a.committed=true;tapCell(a.index)}if(t>=a.duration){if(!a.committed){a.committed=true;if(a.kind==='merge')performMove(a.from,a.to,a.target);else if(a.kind==='generate')performGenerate(a.index)}handLast={...a.target};autoJob=null;autoNext=clock+300}}
function updateRewards(){if(serving){const elapsed=clock-serving.start;if(elapsed>=620&&!serving.spawned){serving.spawned=true;const n=12,base=Math.floor(serving.reward/n),rest=serving.reward-base*n,origin=orderPoint(serving.orderId);for(let i=0;i<n;i++)rewards.push({from:{x:origin.x+(Math.random()-.5)*60,y:origin.y+28},to:{x:368,y:32},start:clock+i*38,duration:580+(i%3)*35,amount:base+(i<rest?1:0),transaction:serving.transaction,done:false,side:i%2?1:-1});sparkle(origin.x,origin.y-15,'#ffe5a0',20)}if(elapsed>=serving.duration&&rewards.every(r=>r.done)){serving=null;focused=leading();if(status(focused)==='open')audio.say(orders[focused].person,'request');autoNext=clock+400}}
 for(const r of rewards)if(!r.done&&clock>=r.start+r.duration){r.done=true;R.settleReward(S,r.transaction,r.amount);if(clock-lastCoinSound>450){audio.effect('coin');lastCoinSound=clock}notes.push({kind:'wallet',x:368,y:32,start:clock})}rewards=rewards.filter(r=>!r.done||clock-r.start<r.duration+40);
 if(S.phase==='success'&&!serving&&!rewards.length&&finishedAt==null&&!audio.active&&!audio.queue.length){finishedAt=clock;auto=false;autoJob=null;audio.finishMusic();audio.effect('win');sparkle(360,244+PLAY_OFFSET,'#ffe4a3',32);controls();setAnnouncement('Good job! All three orders served.')}
}
function drawBackground(){const im=images.cafe,h=canvas.height,z=Math.max(W/im.width,h/im.height),dw=im.width*z,dh=im.height*z;c.drawImage(im,(W-dw)/2,(h-dh)/2,dw,dh);c.fillStyle=gradient(0,0,0,290,'#123e4228','#fff8e800');c.fillRect(0,0,W,290)}
function wallet(x,w,id,value){c.save();c.shadowColor='#28575025';c.shadowBlur=6;c.shadowOffsetY=3;box(x,13,w,39,20,gradient(0,13,0,39,'#fffdf0','#f8e7c6'),'#ffffffb0');c.restore();art(id,x+17,31,49,49);text(String(value),x+w*.59,33,27,'#426b62',900)}
function drawHUD(){art('logo',85,31,148,64);wallet(176,151,'energy1',S.energy);wallet(349,162,'coin',S.coins);wallet(533,162,'gem1',S.gems)}
function drawOrders(dt){const target=pointer?.dragged?pointer.p:(autoPose()||(guide&&!auto?P(guide.from??guide.index):null)),attention=target?{x:target.x,y:target.y-PLAY_OFFSET}:null;
 for(const o of orders){const x=orderX(o.id),st=status(o.id),all=st!=='open'||R.ready(S,o.id),isConcern=concerns[o.id]!=null&&clock-concerns[o.id]<1000;let mood=st==='complete'||st==='serving'&&serving&&clock-serving.start>370?'happy':isConcern?'concern':'idle';const active=o.id===focused;const speech=audio.speech(o.person);c.save();c.globalAlpha=st==='complete'?.94:1;shadow(x+114,229,61);rigs[o.person].draw(c,customerBox(o),clock,{mood,attention:active?attention:null,speech,dt});c.restore();
  c.save();c.shadowColor='#245a5430';c.shadowBlur=8;c.shadowOffsetY=4;c.lineWidth=active&&!all?3:2;box(x,208,228,76,18,all?gradient(0,208,0,284,'#d9f5bb','#a5d486'):gradient(0,208,0,284,'#fffcf1','#f0ead7'),all?'#f5ffde':active?'#dfb868':'#fffdf0');c.restore();
  for(let j=0;j<2;j++){const need=o.needs[j],has=st!=='open'||findNeed(need.kind,need.level)>=0,px=x+61+j*102;oval(px,250,34,5,'#506c6017');if(has){c.save();c.globalAlpha=.55+.08*Math.sin(clock/330);box(px-38,211,76,50,12,'#95c9695c');c.restore()}art(need.kind+need.level,px,235,69,58);if(has){oval(px+31,248,10,10,'#faffed');text('✓',px+31,249,15,'#4c8955')}}
  art('coin',x+93,272,21,21);text('+'+o.reward,x+130,272,20,'#80683c',900);if(all){box(x+75,188,78,27,12,st==='complete'?'#4b9a7d':'#63a64e','#f5ffde');text(st==='complete'?'SERVED':'SERVE',x+114,202,16,'#fffef0')}
 }
}
function drawBoard(){c.save();c.shadowColor='#174e493e';c.shadowBlur=12;c.shadowOffsetY=7;c.lineWidth=2;box(BX-BOARD_FRAME,BY-BOARD_FRAME,C*7+2*BOARD_FRAME,C*9+2*BOARD_FRAME,20,gradient(0,BY,0,BY+C*9,'#f9f6dc','#b9d3c7'),'#fff9df');c.restore();c.save();c.beginPath();c.roundRect(BX,BY,C*7,C*9,12);c.clip();for(let i=0;i<63;i++){const p=P(i),row=Math.floor(i/7),col=i%7;c.fillStyle=(row+col)%2?'#d7e7e3':'#c8ddd9';c.fillRect(p.x-C/2,p.y-C/2,C,C);c.strokeStyle='#ffffff22';c.lineWidth=1;c.strokeRect(p.x-C/2,p.y-C/2,C,C);const item=S.board[i];if(!item)continue;const wanted=R.needed(S,item);if(wanted){box(p.x-43,p.y-43,86,86,12,gradient(0,p.y-43,0,86,'#bfdf88','#97c46f'));}if(selected===i||selected!=null&&same(S.board[selected],item)){c.lineWidth=3;box(p.x-45,p.y-45,90,90,12,null,selected===i?'#fff9d5':'#6aaf9a')}
  if(pointer?.dragged&&pointer.index===i||autoPose()?.drag&&autoJob?.from===i||motion&&(['merge','swap','move'].includes(motion.kind)&&(i===motion.from||i===motion.to)||motion.kind==='generate'&&i===motion.to))continue;
  shadow(p.x,p.y+32,24);const pop=notes.find(n=>n.kind==='pop'&&n.uid===item.uid&&clock-n.start<420),scale=pop?1+.1*Math.sin((clock-pop.start)/420*Math.PI):1;art(key(item),p.x,p.y,86,82,scale);if(item.kind.startsWith('gen-')){oval(p.x+30,p.y+29,12,12,'#539d8f');text('+',p.x+30,p.y+29,20,'#fff8dc')}if(wanted){oval(p.x+31,p.y+30,10,10,'#faffec');text('✓',p.x+31,p.y+30,15,'#4c8955')}
 }c.restore();}
function drawMotion(){if(pointer?.dragged){const item=S.board[pointer.index];if(item){shadow(pointer.p.x,pointer.p.y+37,29);art(key(item),pointer.p.x,pointer.p.y-6,94,90)}}const pose=autoPose();if(pose?.drag&&autoJob?.kind==='merge'){const item=S.board[autoJob.from];if(item)art(key(item),pose.x,pose.y-5,91,87)}
 if(motion){const m=motion,t=clamp((clock-m.start)/m.duration),z=smooth(t);if(m.kind==='merge'){art(key(m.oldB),m.dest.x,m.dest.y,86,82,1-t*.7,1-t);art(key(m.oldA),m.dest.x,m.dest.y,86,82,1-t*.7,1-t);if(t>.13)art(key(m.item),m.dest.x,m.dest.y,86,82,Math.min(1.12,.6+t*.75),clamp((t-.13)/.3))}else{if(m.oldB)art(key(m.oldB),mix(m.dest.x,P(m.from).x,z),mix(m.dest.y,P(m.from).y,z),86,82);art(key(m.oldA),mix(m.source.x,m.dest.x,z),mix(m.source.y,m.dest.y-(m.kind==='claim'?extension:0),z)-Math.sin(t*Math.PI)*(m.kind==='claim'?28:18),86,82,m.kind==='claim'?1-t*.6:1,1)}}
 if(serving){const s=serving,e=clock-s.start;for(let j=0;j<s.items.length;j++){const t=clamp((e-j*70)/610);if(t>=1)continue;const a=P(s.items[j].index),b={x:orderX(s.orderId)+61+j*102,y:235+PLAY_OFFSET},z=smooth(t);art(key(s.items[j].item),mix(a.x,b.x,z),mix(a.y,b.y,z)-Math.sin(t*Math.PI)*85,86,82,1+.12*Math.sin(t*Math.PI))}}
 for(const r of rewards){const t=clamp((clock-r.start)/r.duration);if(t<=0||r.done)continue;const z=smooth(t),x=mix(r.from.x,r.to.x,z)+Math.sin(t*Math.PI)*r.side*45,y=mix(r.from.y,r.to.y-extension,z)-Math.sin(t*Math.PI)*35;art('coin',x,y,32,32,1+.1*Math.sin(t*Math.PI))}
}
function drawHand(x,y,press=0,alpha=1){const p=clamp(press),px=6*p,py=-10*p,kx=18+9*p,ky=32-10*p;c.save();c.translate(x,y);c.rotate(-.48);c.scale(.73,.73);c.globalAlpha=alpha;c.lineJoin='round';c.lineCap='round';c.shadowColor='#183f5050';c.shadowBlur=6;c.shadowOffsetY=3;c.save();c.translate(px,py);c.rotate(.13*p);c.beginPath();c.ellipse(25,87,24,13,.15,0,Math.PI*2);c.fillStyle='#e1f0f6';c.strokeStyle='#788b96';c.lineWidth=3;c.fill();c.stroke();c.restore();c.shadowColor='transparent';c.beginPath();c.moveTo(-10,13);c.bezierCurveTo(-15,-3,9,-9,13,8);c.bezierCurveTo(13+10*p,16+3*p,kx+2,23-3*p,kx,ky);c.bezierCurveTo(18+px,16+py+8*p,35+px,17+py+8*p,36+px,32+py+5*p);c.bezierCurveTo(41+px,19+py+10*p,56+px,27+py+8*p,54+px,42+py+4*p);c.bezierCurveTo(65+px,31+py+9*p,74+px,43+py+8*p,68+px,56+py);c.lineTo(64+px,69+py);c.bezierCurveTo(59+px,83+py,48+px,88+py,33+px,87+py);c.bezierCurveTo(12+px,91+py,-5+px,82+py,-13+px,68+py);c.bezierCurveTo(-27+px,48+py,-18+px+11*p,35+py,-9+px+11*p,44+py);c.lineTo(-4+px+7.7*p,51+py);c.bezierCurveTo(-8+7*p,35-7*p,-10+6*p,23-6*p,-10,13);c.closePath();const g=gradient(-16,14,77,74,'#ffffff','#d5e7f2');c.fillStyle=g;c.strokeStyle='#7e8d94';c.lineWidth=3.4;c.fill();c.stroke();c.strokeStyle='#afc3d0';c.lineWidth=2.7;c.beginPath();c.moveTo(kx,ky);c.quadraticCurveTo(24+px,39+py,20+px,44+py);c.moveTo(36+px,32+py+5*p);c.lineTo(38+px,45+py);c.moveTo(54+px,43+py+4*p);c.lineTo(53+px,53+py);c.moveTo(-7+px+11*p,49+py);c.quadraticCurveTo(1+px,53+py,6+px,61+py);c.stroke();c.restore()}
function drawGuide(){if(auto){const p=autoPose();if(p)drawHand(p.x,p.y,p.press);return}if(!guide||pointer||motion||serving||finishedAt!=null||paused)return;const t=(clock-guideAt)%2300,a=P(guide.from??guide.index),b=guide.kind==='merge'?P(guide.to):a,points=guide.kind==='merge'?[a,b]:[a];c.save();c.lineWidth=3;c.shadowColor='#fff6a7';c.shadowBlur=11;for(const p of points)box(p.x-44,p.y-44,88,88,12,null,'#fff8ce');c.shadowColor='transparent';const label=guide.kind==='merge'?'MERGE':'DOUBLE TAP',lx=clamp((a.x+b.x)/2,100,620),ly=Math.min(a.y,b.y)-67;box(lx-(guide.kind==='merge'?66:103),ly-18,guide.kind==='merge'?132:206,38,18,'#285f5bf0','#ffffff');text(label,lx,ly+1,25,'#fff9dd',900);if(guide.kind==='merge'){const z=clamp((t-250)/850);drawHand(mix(a.x,b.x,z),mix(a.y,b.y,z),t>=250&&t<1100?.8:0,t>1780?clamp((2300-t)/520):1)}else{let p=0;for(const at of [450,700]){const age=t-at;if(age>=0&&age<160)p=Math.max(p,Math.sin(age/160*Math.PI));if(age>=0&&age<310){c.globalAlpha=1-age/310;c.strokeStyle='#fff9dc';c.beginPath();c.arc(a.x,a.y,16+age*.09,0,Math.PI*2);c.stroke();c.globalAlpha=1}}drawHand(a.x,a.y,p)}c.restore()}
function drawEffects(){for(const b of bursts){c.save();c.globalAlpha=clamp((b.life-b.age)/180);c.translate(b.x,b.y);c.rotate(b.age*.004);c.fillStyle=b.color;c.fillRect(-b.r,-b.r,b.r*2,b.r*2);c.restore()}for(const n of notes){const age=clock-n.start;if(n.kind==='wrong'){c.save();c.globalAlpha=1-age/480;outlined('×',n.x,n.y-age*.03,49,'#d86b5d','#fff8e8',4);c.restore()}else if(n.kind==='ring'){c.save();c.globalAlpha=1-age/650;c.strokeStyle='#fff9d4';c.lineWidth=4;c.beginPath();c.arc(n.x,n.y,35+age*.025,0,Math.PI*2);c.stroke();c.restore()}else if(n.kind==='plus'){c.save();c.globalAlpha=1-age/650;outlined('+'+n.amount,n.x,n.y-age*.06,28,'#fff6c5','#477a71',3);c.restore()}}
 if(S.phase==='failure'){box(150,555+PLAY_OFFSET,420,145,30,'#fff9ebf5','#c4d8c9');outlined('OUT OF ENERGY',360,605+PLAY_OFFSET,34,'#aa685b','#fff9eb',2);text('RETRY',360,655+PLAY_OFFSET,25,'#54796b')}
}
function frame(t){const dt=Math.min(50,(t-last)||16);last=t;if(ready&&!hidden&&!paused){resizeCanvas();clock+=dt;if(motion&&clock-motion.start>=motion.duration){if(motion.kind==='merge')notes.push({kind:'pop',uid:motion.item.uid,start:clock});motion=null;R.check?.(S);refreshGuide()}updateRewards();drawFinish();planAuto();updateAuto();for(const b of bursts){b.age+=dt;b.x+=b.vx*dt/1000;b.y+=b.vy*dt/1000;b.vy+=75*dt/1000}bursts=bursts.filter(b=>b.age<b.life);notes=notes.filter(n=>clock-n.start<700);if(!reviewActor){drawBackground();drawHUD();c.save();c.translate(0,extension);c.save();c.translate(0,PLAY_OFFSET);drawOrders(dt);c.restore();drawBoard();drawMotion();drawGuide();drawEffects();c.restore()}if(reviewActor){c.fillStyle='#f3f3e8';c.fillRect(0,0,W,canvas.height);rigs[reviewActor].draw(c,{x:110,y:220,w:500,h:500},clock,{mood:clock%9000>5200?'happy':'idle',speech:audio.speech(reviewActor),attention:{x:clock%9000<4500?580:250,y:1000},dt})}lastRender=clock}requestAnimationFrame(frame)}
const clientPoint=p=>{const r=canvas.getBoundingClientRect();return{x:r.left+p.x/W*r.width,y:r.top+(p.y+extension)/canvas.height*r.height}};
window.__JJ={getState:()=>({...structuredClone(S||{}),ready,auto,paused,hidden,clock,finished:finishedAt!=null,serving:!!serving,motion:!!motion,guide:guide?{...guide}:null,trace:trace.slice(),touch:{count:touches.size,holding:holdTimer!==null,blocked:touches.size>0&&touchBlocked},audio:audio.state(),portraits:Object.fromEntries(Object.entries(rigs).map(([k,v])=>[k,v.lastDebug]))}),cellPoint:i=>clientPoint(P(i)),orderPoint:i=>clientPoint(orderPoint(i)),find:(kind,level)=>findNeed(kind,level),retry:reset,toggleAuto,setHidden,legalNext:()=>R.nextAction(S),replacePortrait:(person,img)=>{rigs[person]=new PortraitRig(person,img)},replaceVoice:(key,clip)=>audio.replaceVoice(key,clip),setEffectsAdapter:fn=>audio.setEffectsAdapter(fn)};
if(new URLSearchParams(location.search).has('review'))window.__JJReview={snapshot:()=>structuredClone(S),restore:s=>{stopAuto();audio.reset();S=structuredClone(s);motion=serving=null;rewards=[];finishedAt=null;clearFinish();refreshGuide()},study:person=>{reviewActor=person;activate();audio.say(person,'request')},speak:(person,event)=>audio.say(person,event),normal:()=>reviewActor=null,capture:()=>{if(!audio.init())throw Error('Web Audio unavailable');const stream=canvas.captureStream(30);audio.recorder.stream.getAudioTracks().forEach(t=>stream.addTrack(t.clone()));const recorder=new MediaRecorder(stream,{mimeType:MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')?'video/webm;codecs=vp9,opus':'video/webm',videoBitsPerSecond:6000000}),parts=[];recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};recorder.start(200);return window.__stopCapture=()=>new Promise(resolve=>{recorder.onstop=async()=>{const data=Array.from(new Uint8Array(await new Blob(parts,{type:'video/webm'}).arrayBuffer()));stream.getTracks().forEach(t=>t.stop());resolve(data)};recorder.stop()})}};
Promise.all(Object.entries(window.ISLAND_ASSETS).map(([id,src])=>new Promise((resolve,reject)=>{const img=new Image;img.onload=()=>{images[id]=img;resolve()};img.onerror=()=>reject(Error(id));img.src=src}))).then(()=>{for(const person of ['zuri','kai','chloe'])rigs[person]=new PortraitRig(person,images[person+'-atlas']);ready=true;document.querySelector('#loading').hidden=true;reset();requestAnimationFrame(frame)}).catch(e=>{console.error(e);document.querySelector('#loading').textContent='Please reload to prepare the café.'});
})();
