
// Native order games attach touch listeners to the stage below the modal.
if(theme.id==='pixel-sort')addEventListener('keydown',event=>{
 if(visible&&!event.repeat&&event.code==='Backspace'){
  event.preventDefault();doc.getElementById('retry')?.click();
 }
},true);
let hold;
addEventListener('touchstart',event=>{
 clearTimeout(hold);
 if(!visible||event.touches.length!==2)return;
 hold=setTimeout(()=>{
  if(visible)doc.dispatchEvent(new KeyboardEvent('keydown',{key:'Backspace',code:'Backspace',bubbles:true,cancelable:true}));
 },650);
},{passive:true,capture:true});
for(const event of ['touchend','touchcancel','touchmove'])addEventListener(event,()=>clearTimeout(hold),{capture:true,passive:true});
