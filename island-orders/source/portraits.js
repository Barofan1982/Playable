(()=>{'use strict';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const configs={
 zuri:{eyes:[.38,.41,.83,.60],mouth:[.49,.565,.78,.735],neck:[.52,.78],blinkOffset:700,period:4380},
 kai:{eyes:[.38,.38,.85,.59],mouth:[.50,.565,.79,.735],neck:[.50,.78],blinkOffset:2000,period:4930},
 chloe:{eyes:[.40,.39,.85,.60],mouth:[.53,.555,.82,.735],neck:[.52,.78],blinkOffset:3100,period:4570}
};
const cueMap={A:7,B:4,C:6,D:6,E:5,F:5,G:4,H:4,X:null};
class PortraitRig{
 constructor(person,atlas){this.person=person;this.atlas=atlas;this.config=configs[person];this.size=atlas.width/4;this.texture=document.createElement('canvas');this.texture.width=this.texture.height=this.size;this.t=this.texture.getContext('2d');this.parts={eyes:[],mouth:[]};for(const part of ['eyes','mouth'])for(let f=0;f<12;f++)this.parts[part].push(this.extract(f,this.config[part]));this.mood='idle';this.fromFrame=0;this.baseFrame=0;this.changed=0;this.eventAt=-10000;this.lastDebug={};this.lookX=0;this.lookY=0;this.grid=[];const nx=4,ny=6;for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)this.grid.push([x/nx*this.size,y/ny*this.size]);this.faces=[];for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const a=y*(nx+1)+x,b=a+1,c=a+nx+1,d=c+1;this.faces.push([a,b,c],[b,d,c])}}
 extract(frame,rect){const S=this.size,[l,t,r,b]=rect,w=Math.round((r-l)*S),h=Math.round((b-t)*S),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(this.atlas,frame%4*S+l*S,Math.floor(frame/4)*S+t*S,w,h,0,0,w,h);g.globalCompositeOperation='destination-in';for(const vertical of [false,true]){const gradient=vertical?g.createLinearGradient(0,0,0,h):g.createLinearGradient(0,0,w,0);gradient.addColorStop(0,'transparent');gradient.addColorStop(.14,'white');gradient.addColorStop(.86,'white');gradient.addColorStop(1,'transparent');g.fillStyle=gradient;g.fillRect(0,0,w,h)}return c}
 setMood(mood,time){if(mood===this.mood)return;this.fromFrame=this.baseFrame;this.mood=mood;this.baseFrame=mood==='happy'?8:mood==='concern'?10:0;this.changed=time;if(mood==='happy')this.eventAt=time}
 base(frame,alpha=1){const s=this.size;this.t.globalAlpha=alpha;this.t.drawImage(this.atlas,frame%4*s,Math.floor(frame/4)*s,s,s,0,0,s,s);this.t.globalAlpha=1}
 part(kind,frame,alpha=1){if(frame==null||alpha<=0)return;const r=this.config[kind];this.t.globalAlpha=alpha;this.t.drawImage(this.parts[kind][frame],r[0]*this.size,r[1]*this.size);this.t.globalAlpha=1}
 viseme(speech){if(!speech)return{frame:null,previous:null,blend:1,cue:'X'};const t=speech.time,cues=speech.mouthCues||[],i=cues.findIndex(c=>t>=c.start&&t<c.end);if(i<0)return{frame:null,previous:null,blend:1,cue:'X'};const cue=cues[i],previous=i?cues[i-1]:null;return{frame:cueMap[cue.value]??null,previous:previous?cueMap[previous.value]??null:null,blend:smooth((t-cue.start)/.045),cue:cue.value}}
 draw(ctx,box,time,{mood='idle',attention=null,speech=null,dt=16}={}){
  this.setMood(mood,time);const S=this.size,g=this.t,z=smooth((time-this.changed)/230);g.clearRect(0,0,S,S);if(z<1){this.base(this.fromFrame);this.base(this.baseFrame,z)}else this.base(this.baseFrame);
  const blinkPhase=((time+this.config.blinkOffset)%this.config.period),half=blinkPhase<48?1:blinkPhase<112?2:blinkPhase<162?3:null;
  if(half!=null){if(mood==='happy')this.part('eyes',9,Math.sin(Math.PI*blinkPhase/162));else this.part('eyes',half)}
  const mouth=this.viseme(speech);if(mouth.frame!=null||mouth.previous!=null){const fallback=this.baseFrame;if(mouth.blend<1)this.part('mouth',mouth.previous??fallback);this.part('mouth',mouth.frame??fallback,mouth.blend)}
  const desiredX=attention?clamp((attention.x-(box.x+box.w*.5))/430,-1,1):0,desiredY=attention?clamp((attention.y-box.y)/900,0,1):0;const follow=1-Math.exp(-dt/190);this.lookX=mix(this.lookX,desiredX,follow);this.lookY=mix(this.lookY,desiredY,follow);
  const age=(time-this.eventAt)/1000,nod=age>=0&&age<1.25?Math.sin(age/1.25*Math.PI*2)*Math.exp(-age*2.0):0;
  const theta=.012*Math.sin(time/1800+this.config.blinkOffset)+this.lookX*.047+nod*.045,breath=Math.sin(time/800+this.config.blinkOffset)*.0025,headX=this.lookX*.013,headY=this.lookY*.008+nod*.012;const [px,py]=this.config.neck,dest=this.grid.map(([u,v])=>{const x=u/S,y=v/S,weight=1-smooth((y-.61)/.24),xx=x-px,yy=y-py,c=Math.cos(theta),s=Math.sin(theta),rx=xx*c-yy*s+px,ry=xx*s+yy*c+py;let dx=mix(x,rx,weight)+headX*weight,dy=mix(y,ry,weight)+headY*weight+(1-y)*breath;const hair=Math.max(0,Math.abs(x-.52)-.28)*(y<.60?1:0);dx+=hair*.012*Math.sin(time/900-1.2);return[box.x+dx*box.w,box.y+dy*box.h]});
  ctx.save();for(const face of this.faces)this.triangle(ctx,face.map(i=>this.grid[i]),face.map(i=>dest[i]));ctx.restore();this.lastDebug={mood,headRotation:theta,mouthFrame:mouth.frame,cue:mouth.cue,blink:half,speaking:!!speech,headX,headY};return this.lastDebug;
 }
 triangle(ctx,s,d){const [s0,s1,s2]=s,[d0,d1,d2]=d,det=s0[0]*(s1[1]-s2[1])+s1[0]*(s2[1]-s0[1])+s2[0]*(s0[1]-s1[1]);if(Math.abs(det)<.0001)return;const coeff=(k)=>[(d0[k]*(s1[1]-s2[1])+d1[k]*(s2[1]-s0[1])+d2[k]*(s0[1]-s1[1]))/det,(d0[k]*(s2[0]-s1[0])+d1[k]*(s0[0]-s2[0])+d2[k]*(s1[0]-s0[0]))/det,(d0[k]*(s1[0]*s2[1]-s2[0]*s1[1])+d1[k]*(s2[0]*s0[1]-s0[0]*s2[1])+d2[k]*(s0[0]*s1[1]-s1[0]*s0[1]))/det],x=coeff(0),y=coeff(1),cx=(d0[0]+d1[0]+d2[0])/3,cy=(d0[1]+d1[1]+d2[1])/3;ctx.save();ctx.beginPath();[d0,d1,d2].forEach((p,i)=>{const dx=p[0]-cx,dy=p[1]-cy,len=Math.hypot(dx,dy)||1,xx=p[0]+dx/len*.3,yy=p[1]+dy/len*.3;if(i)ctx.lineTo(xx,yy);else ctx.moveTo(xx,yy)});ctx.closePath();ctx.clip();ctx.transform(x[0],y[0],x[1],y[1],x[2],y[2]);ctx.drawImage(this.texture,0,0);ctx.restore()}
}
window.PortraitRig=PortraitRig;
})();
