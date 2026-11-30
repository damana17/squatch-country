// First-person fishing (stage 1: raise the rod, aim at water, cast, reel in)
const fxLerp=(a,b,t)=>a+(b-a)*t;
// Behind the ?fish=new flag until it replaces the top-down fishing in activities.js.
const NEWFISH=/[?&]fish=new/.test(location.search);
const FX_MIN=2.2,FX_MAX=16;
let fx=null; // {phase:'fly'|'wait', x,y (lure, world), sx,sy (cast origin), u,t,dur, rings:[]}

// Where the crosshair (screen center) meets the ground: a world point on the water, or why not
function fxAim(){
  const dy=RH/2-cam.hz;if(dy<=1)return null;
  const rd=cam.eye*cam.f/(dy+.5);
  if(rd>FX_MAX||rd<FX_MIN)return{ok:false,rd};
  const wx=cam.x+Math.cos(cam.h)*rd,wy=cam.y+Math.sin(cam.h)*rd,t=tAt(wx,wy);
  return{ok:WATER(t)&&!frozen(t),wx,wy,rd,t};
}
function fxWaterAhead(){for(let d=1;d<=FX_MAX+4;d+=.5){const t=tAt(pl.x+pl.dx*d,pl.y+pl.dy*d);if(WATER(t))return !frozen(t)}return false}
function fxRaise(){
  if(frozen(tAt(pl.x+pl.dx*2,pl.y+pl.dy*2)))return toast('Lake\'s froze solid. Darlene sells an ice auger.');
  if(!fxWaterAhead())return toast('Face the water to fish.');
  fx=null;enterFP('fish');
}
function fxCast(){
  const a=fxAim();
  if(!a)return toast('Tilt down to aim at the water.');
  if(a.rd>FX_MAX)return toast('Too far. Step closer or look lower.');
  if(a.rd<FX_MIN)return toast('Too close. Look farther out.');
  if(!a.ok)return toast('Aim at the water.');
  if(!useEnergy(2))return;
  fx={phase:'fly',x:a.wx,y:a.wy,u:0,t:0,dur:.4+.025*a.rd,rings:[]};
}
function fxReel(){fx=null;toast('Reeled in.')}
function fxAction(){
  if(!fx)return{label:'Cast',fn:fxCast};
  if(fx.phase==='wait')return{label:'Reel in',fn:fxReel};
  return null;
}
function fxEnd(){fx=null}
function updFx(dt){
  if(!fx)return;
  fx.t+=dt;
  if(fx.phase==='fly'){fx.u=Math.min(1,fx.t/fx.dur);if(fx.u>=1){fx.phase='wait';fx.t=0;fx.rings.push({t:0});sfx.splash()}}
  for(let i=fx.rings.length-1;i>=0;i--){fx.rings[i].t+=dt;if(fx.rings[i].t>1.4)fx.rings.splice(i,1)}
}

/* ---------- drawing (onto the low-res first-person buffer, so it stays pixel-crisp) ---------- */
function fxPoly(g,pts,col){
  const y0=Math.floor(Math.min(...pts.map(p=>p[1]))),y1=Math.ceil(Math.max(...pts.map(p=>p[1])));
  for(let y=y0;y<=y1;y++){const xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=y+.5&&b[1]>y+.5)||(b[1]<=y+.5&&a[1]>y+.5))xs.push(a[0]+(y+.5-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
    xs.sort((p,q)=>p-q);for(let i=0;i+1<xs.length;i+=2){const x0=Math.round(xs[i]),x1=Math.round(xs[i+1]);for(let x=x0;x<x1;x++){g.fillStyle=typeof col==='function'?col(x,y):col;g.fillRect(x,y,1,1)}}}
}
function fxBez(g,x0,y0,cx,cy,x1,y1,col,a){
  g.fillStyle=col;g.globalAlpha=a;let px=-1,py=-1;const n=Math.max(30,Math.hypot(x1-x0,y1-y0)|0);
  for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=Math.round(u*u*x0+2*u*t*cx+t*t*x1),y=Math.round(u*u*y0+2*u*t*cy+t*t*y1);if(x!==px||y!==py){g.fillRect(x,y,1,1);px=x;py=y}}
  g.globalAlpha=1;
}
function fxRing(g,x,y,r,a,s){g.fillStyle='#e8f6f8';g.globalAlpha=a;const ry=r*.3;for(let i=0;i<24;i++){const an=i/24*6.283;g.fillRect(Math.round(x+Math.cos(an)*r),Math.round(y+Math.sin(an)*ry),1,1)}g.globalAlpha=1}

function drawFishFP(g){
  const T_=typeof T==='number'?T:0,sway=Math.sin(T_*1.3)*RW*.004;
  let tx=RW*.64+sway,ty=RH*.5+Math.cos(T_*1.7)*RH*.004;
  if(fx&&fx.phase==='fly'){const p=Math.sin(Math.min(1,fx.u*1.6)*Math.PI);tx+=RW*.06*p;ty-=RH*.2*p}
  // lure + line
  let ex=null,ey=0,q=null,s=1;
  if(fx){
    q=fpScreen(fx.x,fx.y);
    if(q){
      if(fx.phase==='fly'){const k=fx.u;ex=fxLerp(RW*.64,q.x,k);ey=fxLerp(RH*.5,q.bot,k)-Math.sin(Math.PI*k)*RH*.28}
      else{ex=q.x;ey=q.bot}
      s=q.s;
    }
  }
  if(q){
    for(const r of fx.rings){const k=r.t/1.4;fxRing(g,q.x,q.bot,(1+k*10)*Math.max(.4,q.s/40),1-k,q.s)}
  }
  if(ex!==null){
    const sag=fx.phase==='fly'?.9:.35,mx=(tx+ex)/2,my=(ty+ey)/2+sag*(Math.abs(ex-tx)*.12+Math.abs(ey-ty)*.2+3);
    fxBez(g,tx,ty,mx,my,ex,ey,'#e8f0f0',.9);
    const w=Math.max(2,Math.round(s*.07)),h=Math.max(3,Math.round(s*.1)),bob=fx.phase==='wait'?Math.round(Math.sin(T_*3)*.4):0;
    g.fillStyle='rgba(255,255,255,.45)';g.fillRect(ex-w,ey,w*2,1);
    g.fillStyle='#fff';g.fillRect(ex-(w>>1),Math.round(ey-(h>>1)+bob),w,Math.max(1,h>>1));
    g.fillStyle='#d8382a';g.fillRect(ex-(w>>1),Math.round(ey-h+bob),w,Math.max(1,h>>1));
  }else if(!fx){fxBez(g,tx,ty,tx-2,ty+RH*.08,tx-3,ty+RH*.15,'#e8f0f0',.8)}
  // rod: cork grip, dark blank, red wraps and guides
  const bx=RW*.95,by=RH+8,bend=fx&&fx.phase==='wait'?2:3,cxp=fxLerp(bx,tx,.55)+bend*.3,cyp=fxLerp(by,ty,.55)+bend,u=RW/320;
  for(let i=0;i<=90;i++){
    const t=i/90,k=1-t,x=Math.round(k*k*bx+2*k*t*cxp+t*t*tx),y=Math.round(k*k*by+2*k*t*cyp+t*t*ty),w=Math.max(1,Math.round((t<.2?4:t<.55?3:t<.85?2:1)*u));
    g.fillStyle=t<.2?'#c8a060':t<.55?'#2a2018':'#463426';g.fillRect(x-(w>>1),y,w,w);
    if(t>.04&&t<.8&&i%14===0){g.fillStyle='#c0392b';g.fillRect(x-(w>>1),y,w,1)}
  }
  // reel and flannel arms
  const gx=Math.round(fxLerp(bx,tx,.14)),gy=Math.round(fxLerp(by,ty,.14)),rx=gx-Math.round(12*u),ry=gy+Math.round(4*u),R=Math.max(3,Math.round(8*u));
  g.fillStyle='#1a1a1a';for(let a=-R;a<=R;a++){const w=Math.round(Math.sqrt(R*R-a*a));g.fillRect(rx-w,ry+a,w*2,1)}
  g.fillStyle='#5a5f66';for(let a=-R+2;a<=R-2;a++){const w=Math.round(Math.sqrt((R-2)*(R-2)-a*a));g.fillRect(rx-w,ry+a,w*2,1)}
  const fl=(x,y)=>((x>>2)+(y>>2))%2?((x%6===0||y%6===0)?'#2a0f0c':'#9c2c20'):((x%6===0||y%6===0)?'#2a0f0c':'#7a2018');
  fxPoly(g,[[gx-5*u,gy+16*u],[gx+12*u,gy+16*u],[RW+8,RH],[gx+30*u,RH+4]],fl);
  fxPoly(g,[[rx-26*u,RH+2],[rx-10*u,RH+2],[rx+4*u,ry+14*u],[rx-14*u,ry+12*u]],fl);
  g.fillStyle='#d9a47c';g.fillRect(gx-6*u,gy+5*u,10*u,9*u);g.fillRect(rx-4*u,ry+8*u,9*u,7*u);
  g.fillStyle='#b9825c';g.fillRect(gx-6*u,gy+12*u,10*u,2*u);g.fillRect(rx-4*u,ry+13*u,9*u,2*u);
}
// Crosshair on the real screen: white over water, red when the cast wouldn't land
function drawFishHUD(vw,vh){
  const a=fxAim(),ok=a&&a.ok&&!fx,cx=vw/2,cy=vh/2,r=9*dpr;
  if(fx)return;
  ctx.save();ctx.strokeStyle=ok?'rgba(255,255,255,.95)':'rgba(255,110,90,.9)';ctx.lineWidth=Math.max(1.5,2*dpr);
  ctx.beginPath();ctx.ellipse(cx,cy,r,r*.4,0,0,6.283);ctx.stroke();ctx.fillStyle=ctx.strokeStyle;ctx.fillRect(cx-dpr,cy-dpr,2*dpr,2*dpr);ctx.restore();
}
