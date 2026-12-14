// Main render
/* ---------- main render ---------- */
let view={ox:0,oy:0};
function render(){
  const vw=cv.width,vh=cv.height,vtw=vw/ts,vth=vh/ts;
  const cx=clamp(pl.x-pxSnap(vw/2)/ts,0,W-vtw),cy=clamp(pl.y-pxSnap(.6*ts+vh/2)/ts,0,H-vth);
  const ox=pxSnap(-cx*ts),oy=pxSnap(-cy*ts);view={ox,oy};pc=ctx;
  const sway=buzz>=3?Math.min(1,(buzz-2)/3):0;ctx.save();if(sway){ctx.translate(vw/2,vh/2);ctx.rotate(Math.sin(T*1.1)*.018*sway);ctx.translate(-vw/2+Math.sin(T*.7)*8*sway*dpr,-vh/2)}
  const x0=Math.max(0,Math.floor(cx)),y0=Math.max(0,Math.floor(cy)),x1=Math.min(W-1,Math.ceil(cx+vtw)),y1=Math.min(H-1,Math.ceil(cy+vth));
  ctx.fillStyle='#4a5a32';ctx.fillRect(-vw,-vh,vw*3,vh*3);ctx.imageSmoothingEnabled=true;
  const cs=CH*ts;for(let gy=Math.floor(y0/CH);gy<=Math.floor(y1/CH);gy++)for(let gx=Math.floor(x0/CH);gx<=Math.floor(x1/CH);gx++)ctx.drawImage(getChunk(gx,gy),gx*cs+ox,gy*cs+oy);
  drawFlow(x0,y0,x1,y1,ox,oy);
  sbShadows(x0,y0,x1,y1,ox,oy);
  if(S){
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(map[y*W+x]===BU&&!S.picked[x+','+y]){bx=x*ts+ox;by=y*ts+oy;fl=false;fw=16;for(let i=0;i<7;i++){const hx=3+hash(x*5+i,y)*10,hy=4+hash(x,y*5+i)*8;E('#3a2f6b',hx,hy,.8,.8,0,0);E('#8a7ad0',hx-.25,hy-.25,.28,.28,0,0)}}
    for(const e of evid)if(e.x>x0-1&&e.x<x1+1&&e.y>y0-1&&e.y<y1+1)drawEvidence(e,e.x*ts+ox,e.y*ts+oy);
    for(const m of shrooms)if(m.x>x0-1&&m.x<x1+1&&m.y>y0-1&&m.y<y1+1)drawShroom(m,m.x*ts+ox,m.y*ts+oy);for(const m of sheds)if(m.x>x0-1&&m.x<x1+1&&m.y>y0-1&&m.y<y1+1)drawShed(m,m.x*ts+ox,m.y*ts+oy);
    drawSnowPrints(x0,y0,x1,y1,ox,oy);
    for(const b of blood)if(b.x>x0-1&&b.x<x1+1&&b.y>y0-1&&b.y<y1+1)drawBlood(b,b.x*ts+ox,b.y*ts+oy);
    for(const c of chains)for(const m of c.m)if(m[0]>x0-1&&m[0]<x1+1&&m[1]>y0-1&&m[1]<y1+1)drawChainMark(c.k,m[0]*ts+ox,m[1]*ts+oy);
    if(bait){bx=bait.x*ts+ox-5*p;by=bait.y*ts+oy-6*p;fl=false;fw=10;RR('#f2a0c0',0,0,10,6,.8);E('#c9893a',3,3,1.3,1.3,0,0);E('#c9893a',7,3,1.3,1.3,0,0)}
  }
  const L=[],px=pl.x,py=pl.y;
  // A walker beside a building (not behind it) is in front of its porch, stairs and eaves, even level with its upper rows
  const sortY=(x,y)=>{let r=y;for(const b of BLDGS){const by=b.y+b.h;if(y>b.y+.4&&y<by&&x>b.x-3&&x<b.x+b.w+3&&(x<b.x-.1||x>b.x+b.w+.1)&&by+.02>r)r=by+.02}return r};
  for(let y=Math.max(0,y0-1);y<=Math.min(H-1,y1+6);y++)for(let x=Math.max(0,x0-2);x<=Math.min(W-1,x1+2);x++){const u_=UND[y*W+x];if(u_||map[y*W+x]===TR)L.push({y:y+(map[y*W+x]===TR?1:.8),tr:1,x,ty:y})}
  if(S){
    for(const o of OBJ)if(o.x>x0-8&&o.x<x1+8&&o.y>y0-3&&o.y<y1+(o.t==='bldg'?9:6)){if(o.layers)o.layers().forEach((ly,k)=>L.push({y:ly,f:()=>o.draw(o,o.x*ts+ox,o.y*ts+oy,k)}));else L.push({y:o.y,f:()=>drawObj(o,o.x*ts+ox,o.y*ts+oy)})}
    for(const c_ of S.cams||[])if(c_.x>x0-2&&c_.x<x1+2&&c_.y>y0-2&&c_.y<y1+3)L.push({y:c_.y+.05,f:()=>{const sx=c_.x*ts+ox,sy=c_.y*ts+oy;bx=sx-3*p;by=sy-12*p;fl=false;fw=6;RR('#3a4a2a',0,0,6,7,1);RR('#5a6a3a',.6,.6,4.8,5.8,.8,0);E('#111',3,3,1.3,1.3,0,0);E('#6a8ab0',2.7,2.7,.4,.4,0,0);if(Math.floor(T*2)%3===0)E('#ff3030',5,.9,.35,.35,0,0);LN('#2a2a2a',.4,[[0,2],[-1,2.4]])}});
    if(questsOn()){for(const n of npcs)if(n.x>x0-2&&n.x<x1+2&&n.y>y0-2&&n.y<y1+3)L.push({y:sortY(n.x,n.y),f:()=>drawNPC(n,n.x*ts+ox,n.y*ts+oy)});for(const m of qMarks)if(m.x>x0-2&&m.x<x1+2&&m.y>y0-2&&m.y<y1+3)L.push({y:m.y,f:()=>drawQMark(m,m.x*ts+ox,m.y*ts+oy)});for(const m of rqMarks)if(m.x>x0-2&&m.x<x1+2&&m.y>y0-2&&m.y<y1+3)L.push({y:m.y,f:()=>drawLost(m,m.x*ts+ox,m.y*ts+oy)});if(biscuit)L.push({y:biscuit.y,f:()=>drawBiscuit(biscuit.x*ts+ox,biscuit.y*ts+oy)})}
    for(const o of PROPS)if(o.x>x0-2&&o.x<x1+2&&o.y>y0-2&&o.y<y1+3)L.push({y:o.y,f:()=>drawProp(o,o.x*ts+ox,o.y*ts+oy)});
    for(const o of storyObjs())if(o.x>x0-3&&o.x<x1+3&&o.y>y0-3&&o.y<y1+4)L.push({y:o.y,f:()=>drawStoryObj(o,o.x*ts+ox,o.y*ts+oy)});
    for(const a of animals)if(a.x>x0-2&&a.x<x1+2&&a.y>y0-2&&a.y<y1+3)L.push({y:a.y,f:()=>{drawAnimal(a,a.x*ts+ox,a.y*ts+oy);drawAlert(a,a.x*ts+ox,a.y*ts+oy)}});
    if(dogActive())L.push({y:sortY(dogP.x,dogP.y),f:()=>drawDog(dogP.x*ts+ox,dogP.y*ts+oy)});
    if(rivalOn()&&S.rival&&S.rival.away<=0){const R_=S.rival;L.push({y:R_.y,f:()=>{drawRival(R_.x*ts+ox,R_.y*ts+oy);if(R_.down<=0)drawDrone(R_.x*ts+ox,R_.y*ts+oy)}})}
    if(FL&&FL.stage==='warn')for(const[fx,fy,sc]of[[24,19,1],[25.6,19.6,.6],[22.6,20,.55]])L.push({y:fy,f:()=>{const op=p;p=op*sc;drawSquatch({fx:1,sp:0,anim:0},fx*ts+ox,fy*ts+oy);p=op}});
    if(sq)L.push({y:sq.y,f:()=>drawSquatch(sq,sq.x*ts+ox,sq.y*ts+oy)});
    if(mode!=='truck'&&act()!==1)L.push({y:S.truck.y,f:()=>drawTruck(S.truck.x*ts+ox,S.truck.y*ts+oy,S.truck.h,S.dirt)});
    if(mode!=='canoe'&&!S.canoeOnTruck&&act()!==1)L.push({y:S.canoe.y-.5,f:()=>drawCanoe(S.canoe.x*ts+ox,S.canoe.y*ts+oy,1,0,false)});
    L.push({y:sortY(px,py),f:()=>{const sx=px*ts+ox,sy=py*ts+oy;
      if(mode==='truck')drawTruck(sx,sy,S.truck.h,S.dirt);
      else if(mode==='canoe')drawCanoe(sx,sy,pl.dx,pl.dy,true);
      else if(mode==='sit'){drawPerson(sx,sy+5*p,'r',0,lookOpts());if(pl.burn)drawBurnStick(sx,sy,ox,oy);bx=sx-9*p;by=sy-5*p;fl=false;fw=18;RR('#6b4423',0,0,18,5,2.2);LN('#8a5a33',.5,[[1,1.2],[17,1.2]],.7);E('#c9a060',.9,2.5,.9,2.5);if(pl.sip>0){bx=sx-6*p;by=sy-17*p;fw=12;RR('#c9d0d8',8,pl.sip>1.8?-3:4,2.2,3.6,.6);RR('#2e5fa8',8,pl.sip>1.8?-2:5,2.2,1.2,.3,0)}}
      else drawPlayer(sx,sy)}});
    for(const r of rocks)L.push({y:r.y,f:()=>{bx=r.x*ts+ox;by=(r.y-r.z)*ts+oy;fl=false;if(r.stick){LN('#6b4423',.7,[[-2.4,-.8+Math.sin(r.t*12)],[2.4,.8-Math.sin(r.t*12)]])}else{E('#8a8a8a',0,0,1.2,1);E('#b8b8b8',-.4,-.3,.4,.3,0,0)}}});
  }
  L.sort((a,b)=>a.y-b.y);
  for(const it of L){if(it.tr)drawMapTree(it.x,it.ty,ox,oy,px,py);else it.f()}
  for(const pt of parts){ctx.globalAlpha=Math.min(1,pt.life*2)*.85;ctx.fillStyle=pt.c;ctx.beginPath();ctx.arc(pt.x*ts+ox,pt.y*ts+oy,pt.s*p*.6,0,6.283);ctx.fill()}ctx.globalAlpha=1;
  ctx.restore();
  sbGrade(vw,vh);
  if(!S)return;
  duskTint(vw,vh);
  const a=Math.max(0,dark()-flash*2);
  if(a>.01){
    dctx.globalCompositeOperation='source-over';dctx.clearRect(0,0,vw,vh);dctx.fillStyle=`rgba(8,12,35,${a})`;dctx.fillRect(0,0,vw,vh);dctx.globalCompositeOperation='destination-out';
    const light=(x,y,r,k=.85)=>{const sx=x*ts+ox,sy=y*ts+oy,R=r*ts;if(sx<-R||sy<-R||sx>vw+R||sy>vh+R)return;const g=dctx.createRadialGradient(sx,sy,0,sx,sy,R);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.45,`rgba(0,0,0,${k*.75})`);g.addColorStop(1,'rgba(0,0,0,0)');dctx.fillStyle=g;dctx.fillRect(sx-R,sy-R,R*2,R*2)};
    light(pl.x,pl.y-.6,mode==='truck'?3:lightR(0),lightStr());
    if(mode==='truck'){light(pl.x+S.truck.dx*4,pl.y+S.truck.dy*4-.3,4.5);light(pl.x+S.truck.dx*7,pl.y+S.truck.dy*7-.3,3.5)}
    light(fireAt()[0],fireAt()[1]-.3,(2.6+fireLv()*.5)+Math.sin(T*9)*.25);if(typeof campLights==="function")campLights(light);light(64.5,101,4.5);light(72.8,100,2.2);for(const b of BLDGS)light(b.x+b.w/2,b.y+b.h+.3,b.kind==='house'?2.6:4.2);
    ctx.drawImage(dk,0,0);
    const fR=(2.2+fireLv()*.4)*ts,fx=fireAt()[0]*ts+ox,fy=(fireAt()[1]-.3)*ts+oy,gr=ctx.createRadialGradient(fx,fy,0,fx,fy,fR);gr.addColorStop(0,`rgba(255,140,40,${.14+fireLv()*.016})`);gr.addColorStop(1,'rgba(255,140,40,0)');ctx.fillStyle=gr;ctx.fillRect(fx-fR,fy-fR,fR*2,fR*2);
    if(sq&&a>.3&&Math.floor(T*1.3)%7!==0){const ey=sqEyes(sq,ts),X0=sq.x*ts+ox,Y0=sq.y*ts+oy;if(ey){ctx.fillStyle='#ffa040';for(const[ex,ey2]of ey){ctx.beginPath();ctx.ellipse(X0+ex,Y0+ey2,Math.max(1.5,ts*.035),Math.max(1,ts*.022),0,0,6.283);ctx.fill()}}else{bx=X0-8*p;by=Y0-32*p;fl=sq.fx<0;fw=16;E('#ffa040',8.9,4.6,.5,.3,0,0);E('#ffa040',10.4,4.6,.5,.3,0,0);fl=false}}
  }
  if(flash>0){ctx.fillStyle=`rgba(255,255,240,${Math.min(.8,flash*2)})`;ctx.fillRect(0,0,vw,vh)}
}
function sepia(vw,vh){ctx.save();ctx.globalCompositeOperation='saturation';ctx.globalAlpha=.6;ctx.fillStyle='hsl(0,0%,50%)';ctx.fillRect(0,0,vw,vh);ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.38;ctx.fillStyle='#e8c890';ctx.fillRect(0,0,vw,vh);ctx.restore()}
function frame(){
  const vw=cv.width,vh=cv.height;
  if(act()===1&&!(S&&S.scene)){if(pov==='fp'){updCam();renderFP();ctx.imageSmoothingEnabled=false;ctx.drawImage(fp,0,0,vw,vh);ctx.imageSmoothingEnabled=true;paperOverlay(vw,vh);if(fpKind==='aim')drawScope(vw,vh);else if(fpKind==='cam')drawViewfinder(vw,vh);else if(fpKind==='fish')drawFishHUD(vw,vh)}else render();sepia(vw,vh);drawMini(vw,vh);return}
  if(S&&S.scene){renderScene();return}
  if(pov==='fp'&&S){updCam();renderFP();ctx.imageSmoothingEnabled=false;ctx.drawImage(fp,0,0,vw,vh);ctx.imageSmoothingEnabled=true;paperOverlay(vw,vh);
    if(fpKind==='aim'){drawScope(vw,vh);drawScopeHUD(vw,vh)}else if(fpKind==='cam')drawViewfinder(vw,vh);else if(fpKind==='fish')drawFishHUD(vw,vh);else drawCab(vw,vh);
    if(flash>0){ctx.fillStyle=`rgba(255,255,240,${Math.min(.85,flash*2.4)})`;ctx.fillRect(0,0,vw,vh)}}
  else render();
  if(S)seasonFX(vw,vh);
  if(S&&started&&!(fpKind==='drive')){drawMini(vw,vh);drawWindHUD(vw,vh)}
}

