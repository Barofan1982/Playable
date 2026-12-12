function boulder(c,x,y,r,angle,variant){
  if(!(r>0))return;
  c.save();
  try{
    c.translate(x,y);c.rotate(angle);c.scale(r,r);
    const v=variant&7;
    const p=Array.from({length:9},(_,i)=>{
      const a=(i+.45)*Math.PI*2/9+.075*Math.sin(i*8+v*3);
      const d=.93+.12*Math.sin(i*13.7+v*2.31);
      return [Math.cos(a)*d,Math.sin(a)*d];
    });
    const poly=(pts)=>{
      c.beginPath();c.moveTo(...pts[0]);
      for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);
      c.closePath();
    };
    const ramp=(x,y,X,Y,a,b)=>{
      const g=c.createLinearGradient(x,y,X,Y);
      g.addColorStop(0,a);g.addColorStop(1,b);return g;
    };
    poly(p);c.clip();
    c.fillStyle=ramp(-.65,-.8,.65,.9,"#788399","#26354b");
    c.fillRect(-1.1,-1.1,2.2,2.2);
    const q=p.map(([a,b])=>[a*.66-.13,b*.66-.06]);
    const tones=["#465069","#3c485f","#50516b","#62627b","#6d748a","#8090a5","#728099","#576880","#495971"];
    p.forEach((a,i)=>{
      const j=(i+1)%9;
      poly([a,p[j],q[j],q[i]]);
      c.fillStyle=tones[i];c.fill();
    });
    poly(q);
    c.fillStyle=ramp(-.53,-.55,.48,.65,"#8995ab","#54546d");
    c.fill();
    const g=c.createRadialGradient(-.37,-.26,0,-.37,-.26,.79);
    g.addColorStop(0,"rgba(177,216,246,.43)");
    g.addColorStop(1,"rgba(177,216,246,0)");
    c.fillStyle=g;c.fillRect(-1.1,-1.1,2.2,2.2);
    const h=.045*Math.sin(v*2.7);
    function snow(d){
      c.beginPath();c.moveTo(-1.16,-1.13);c.lineTo(1.16,-1.13);
      c.lineTo(1.16,-.36+d);
      c.bezierCurveTo(.91,-.38+d,.73,-.29+d,.60,-.37+d);
      c.bezierCurveTo(.41,-.53+d,.28,-.12+d,.06,-.21+d);
      c.bezierCurveTo(-.19,-.33+d,-.24+h,-.01+d,-.49,-.09+d);
      c.bezierCurveTo(-.68,-.17+d,-.77,-.05+d,-1.16,-.15+d);
      c.closePath();
    }
    snow(.065);c.fillStyle="#7791ac";c.fill();
    snow(0);
    const s=c.createLinearGradient(-.18,-.93,.15,.03);
    s.addColorStop(0,"#fcfeff");
    s.addColorStop(.48,"#edf6fc");
    s.addColorStop(.83,"#c9deee");
    s.addColorStop(1,"#a8c3db");
    c.fillStyle=s;c.fill();
  }finally{c.restore();}
}
function cascade(c,x0,y0,x1,y1,width,t,amt){
  let a=Math.max(0,Math.min(1,amt));
  if(!a||width<=0)return;
  let dx=x1-x0,dy=y1-y0,w=width*.5*Math.sqrt(a),now=t*1.7;
  function point(u,s,move){
    let v=dy*(.24+1.52*u),h=Math.hypot(dx,v)||1,
        r=w*(1-.25*u+.095*Math.sin(27*u-15*t)+.067*Math.sin(48*u-24*t));
    c[move?'moveTo':'lineTo'](x0+dx*u+(v/h||(!dx&&!dy?1:0))*r*s,
      y0+dy*u*(.24+.76*u)-dx/h*r*s);
  }
  c.save();
  c.globalAlpha*=Math.min(1,a*3);
  c.lineCap='round';
  let h=Math.hypot(dx,dy)||1,nx=dy/h||(!dx?1:0),ny=-dx/h,
      g=c.createLinearGradient(x0+dx*.5-nx*w,y0+dy*.31-ny*w,
                               x0+dx*.5+nx*w,y0+dy*.31+ny*w);
  g.addColorStop(0,'#0987c0f2');
  g.addColorStop(.19,'#2ae0fffa');
  g.addColorStop(.39,'#9bffeeeb');
  g.addColorStop(.57,'#32e1ded9');
  g.addColorStop(.85,'#0ba2c9e8');
  g.addColorStop(1,'#0a98d2');
  c.beginPath();
  for(let i=0;i<=16;i++)point(i/16,-1,!i);
  for(let i=16;i>=0;i--)point(i/16,1,false);
  c.closePath();c.fillStyle=g;c.fill();
  for(let j=0;j<6;j++){
    let p=now*(1+j%2*.19)+j*.397,u=p-Math.floor(p),
        s=-.72+j*.28,L=.12+(j%3)*.035;
    c.beginPath();
    for(let k=0;k<=5;k++){
      let q=Math.min(1,u+k*L/5);
      point(q,s+.055*Math.sin(q*28-t*8+j),!k);
    }
    c.strokeStyle=j%2?'#e6ffffbf':'#f4ffff72';
    c.lineWidth=Math.max(.55,w*(j%2?.085:.045));c.stroke();
  }
  function oval(x,y,rx,ry,color){
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);
    c.fillStyle=color;c.fill();
  }
  oval(x1,y1+w*.08,w*1.38,w*.33,'#087da88c');
  oval(x1,y1,w*1.17,w*.23,'#79ffffc9');
  for(let i=0;i<7;i++){
    let s=(i-3)/3,b=.5+.5*Math.sin(t*14+i*2.4);
    oval(x1+s*w*.99,y1-w*(.09+b*.2)*(1-.5*Math.abs(s)),
         w*(.12+.08*b),w*(.085+.09*b),'#eaffffe0');
  }
  let alpha=c.globalAlpha;
  for(let i=0;i<12;i++){
    let f=t*(1.3+i%4*.17)+i*.618034,p=f-Math.floor(f),
        v=((i*7)%13-6)/6,r=Math.max(.55,w*(.035+i%3*.018)*(1-.45*p));
    c.globalAlpha=alpha*(1-p)*.95;
    oval(x1+w*(v*(.38+3*p)+.22*dx/h*p),
         y1+w*(3.4*p*p-(3.4+i%5*.57)*p),
         r,r*(1+.7*Math.abs(2*p-.8)),i%3?'#edffff':'#7bffed');
  }
  c.restore();
}
function wheel(c,x,y,r,a,col){
  c.save();c.translate(x,y);c.scale(r,r);
  const disk=(r,y=0)=>{c.beginPath();c.arc(0,y,r,0,7);};
  const grad=(t,b,s)=>{let g=c.createLinearGradient(0,t,0,b);s.forEach(([p,k])=>g.addColorStop(p,k));return g;};
  for(let i=5;i;i--){
    c.fillStyle="#2417240b";c.beginPath();
    c.ellipse(0,1.01,.27+i*.025,.022+i*.011,0,0,7);c.fill();
  }
  c.rotate(a);
  const enamel=grad(-1,1,[[0,"#fff"],[.18,col],[.65,col],[1,"#381c31"]]);
  for(let i=0;i<5;i++){
    c.save();c.rotate(i*Math.PI*2/5);
    c.beginPath();c.roundRect(-.103,-.88,.206,.84,.095);
    c.fillStyle=grad(0,1,[[0,col],[1,col]]);c.fill();
    let g=c.createLinearGradient(-.1,0,.1,0);
    [[0,"#0007"],[.29,"#fff9"],[.58,"#fff0"],[1,"#0008"]].forEach(([p,k])=>g.addColorStop(p,k));
    c.fillStyle=g;c.fill();
    c.beginPath();c.roundRect(-.021,-.69,.042,.41,.021);
    c.fillStyle="#fff5";c.fill();c.restore();
  }
  disk(1);c.moveTo(.745,0);c.arc(0,0,.745,0,Math.PI*2);
  c.fillStyle=enamel;c.fill("evenodd");
  for(const [q,w,k] of [[.985,.023,"#fff7"],[.765,.039,"#0005"],[.833,.028,"#fff6"]]){
    disk(q);c.lineWidth=w;c.strokeStyle=k;c.stroke();
  }
  disk(.26);c.fillStyle=enamel;c.fill();
  c.beginPath();
  for(let i=0;i<6;i++){let t=(i+.5)*Math.PI/3;c.lineTo(.188*Math.cos(t),.188*Math.sin(t));}
  c.closePath();c.fillStyle=grad(-.18,.18,[[0,"#fff3aa"],[.47,"#efb943"],[1,"#92501b"]]);c.fill();
  c.lineWidth=.017;c.strokeStyle="#683913";c.stroke();
  disk(.063);c.fillStyle="#754417";c.fill();
  c.translate(-.096,-.09);c.beginPath();
  for(let i=0;i<8;i++){let t=i*Math.PI/4,q=i%2?.015:.072;c.lineTo(q*Math.cos(t),q*Math.sin(t));}
  c.fillStyle="#fffbe5";c.fill();c.restore();
}
