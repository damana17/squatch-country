// First-person view
/* ---------- first person ---------- */
const fp=document.createElement('canvas'),fctx=fp.getContext('2d'),skyC=document.createElement('canvas'),sctx=skyC.getContext('2d');
let truckV={x:0,y:0};let RW=320,RH=240,fpImg=null,fpBuf=null,GT=14,groundPx=null,GW=0,pov='top',fpKind=null,fpTrees=[],tv=0,mmCanvas=null;
const cam={x:0,y:0,h:0,pitch:0,kick:0,eye:1.25,f:300,hz:120,steer:0};
function fpResize(){let k=PX;while(cv.width/k>700)k++;RW=Math.max(160,Math.round(cv.width/k));RH=Math.max(160,Math.round(RW*(cv.height/cv.width||.75)));fp.width=RW;fp.height=RH;skyC.width=RW;skyC.height=RH;fpImg=fctx.createImageData(RW,RH);fpBuf=new Uint32Array(fpImg.data.buffer)}
function buildGroundTex(){const c=document.createElement('canvas');c.width=W*GT;c.height=H*GT;paintGround(c,0,0,W,H,GT);groundPx=new Uint32Array(c.getContext('2d').getImageData(0,0,c.width,c.height).data.buffer);GW=c.width}
const lerp3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const css3=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
function envCols(){const hr=S.time/60,t=clamp(dark()/.86,0,1),dusk=hr>=17.5&&hr<21.5?Math.max(0,1-Math.abs(hr-19.3)/1.8):0,dawn=hr<7.5?Math.max(0,1-Math.abs(hr-6.3)/1.2):0,w=Math.max(dusk,dawn);
  let top=lerp3([126,170,204],[8,12,30],t),hor=lerp3([226,232,222],[28,36,56],t),fog=lerp3([206,214,204],[14,18,30],t);
  if(w>0){top=lerp3(top,[92,96,150],w*.6);hor=lerp3(hor,[244,178,128],w*.8);fog=lerp3(fog,[208,170,148],w*.6)}
  return{top,hor,fog,t}}
const PEAKS=[{x:215,y:-70,w:.62,h:.16,k:'adams'},{x:-80,y:-20,w:.55,h:.11,k:'helens'}];
function drawPeak(g,cx,base,w,hgt,k,env){
  const rock=css3(lerp3([126,140,164],[22,28,44],env.t)),snow=css3(lerp3([244,246,250],[70,80,100],env.t));
  const P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(cx+a*w,base-b*hgt):g.moveTo(cx+a*w,base-b*hgt));g.closePath();g.fill()};
  if(k==='adams'){P([[-.5,0],[-.12,.82],[-.03,1],[.06,.97],[.18,.78],[.5,0]],rock);P([[-.17,.7],[-.03,1],[.06,.97],[.22,.68],[.12,.72],[.05,.62],[-.04,.74],[-.1,.64]],snow)}
  else{P([[-.5,0],[-.14,.9],[-.07,1],[0,.86],[.09,.97],[.17,.85],[.5,0]],rock);P([[-.18,.8],[-.07,1],[0,.86],[.09,.97],[.2,.78],[.08,.82],[0,.74],[-.1,.8]],snow)}
}
function litAt(x,y,d,lat){const dk_=dark();if(dk_<.02)return 1;const amb=1-dk_;let L=0;if(fpKind==='drive'||(fpKind==='aim'&&typeof spotOn==='function'&&spotOn())){if(d<18&&Math.abs(lat)<d*.32+.6)L=(1-d/18)*.95}else{const LR=lightR(1);if(d<LR)L=(1-d/LR)*lightStr()}const fd=dist(x,y,fireAt()[0],fireAt()[1]);if(fd<5)L=Math.max(L,(1-fd/5)*.9);return amb+(1-amb)*Math.min(1,L)}
function updCam(){const baseF=Math.max(RW*.72,RH*.5);cam.x=pl.x;cam.y=pl.y;
  if(fpKind==='aim'){cam.f=baseF*gunNow().zoom;cam.eye=inStand()?2.2:mode==='truck'?1.55:1.15;cam.hz=RH*(.5+cam.pitch)+cam.kick*RH*3}
  else if(fpKind==='cam'){cam.f=baseF*1.3;cam.eye=1.3;cam.hz=RH*(.5+cam.pitch)}
  else if(fpKind==='fish'){cam.f=baseF*1.05;cam.eye=1.45;cam.hz=RH*(.5+cam.pitch)}
  else{cam.f=baseF*.95;cam.eye=1.7;cam.h=S.truck.h;const t=tAt(pl.x,pl.y),sp=Math.abs(tv);cam.kick*=.9;cam.hz=RH*.47+cam.kick*RH*4+(t===MD?Math.sin(T*23)*Math.min(1,sp/5)*RH*.008:Math.sin(T*31)*Math.min(1,sp/10)*RH*.002)}}
function fpScreen(wx,wy){const dx=Math.cos(cam.h),dy=Math.sin(cam.h),ox=wx-cam.x,oy=wy-cam.y,d=ox*dx+oy*dy,lat=-ox*dy+oy*dx;if(d<.3)return null;const s=cam.f/d;return{d,lat,s,x:RW/2+lat*s,bot:cam.hz+cam.eye*s}}
function fpBlocked(D,L){if(f3Blocked(D,L))return true;for(const t of fpTrees){if(t.d>=D-.3)continue;if(Math.abs(t.lat-L*t.d/D)<.28)return true}return false}
// Distance and darkness tint a picture toward the fog color instead of making it see-through
const fpTints=new Map();let fpTintN=0;
function fpTint(img,k,fog){const z=Math.round(clamp(k,0,1)*6);if(!z)return img;if(!img.tid)img.tid=++fpTintN;const c=fog.map(v=>Math.round(v/14)*14),key=img.tid+'_'+z+'_'+c;let o=fpTints.get(key);
  if(o){fpTints.delete(key);fpTints.set(key,o);return o}
  o=document.createElement('canvas');o.width=img.width;o.height=img.height;const g=o.getContext('2d');g.drawImage(img,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(${c},${z/6})`;g.fillRect(0,0,o.width,o.height);fpTints.set(key,o);if(fpTints.size>70)fpTints.delete(fpTints.keys().next().value);return o}
function renderFP(){
  if(!groundPx||groundSnow!==snowOn()){groundSnow=snowOn();buildGroundTex()}
  const f=cam.f,hz=cam.hz,eye=cam.eye,h=cam.h,dx=Math.cos(h),dy=Math.sin(h),rx=-dy,ry=dx,cx=cam.x,cy=cam.y;
  const env=envCols(),dk_=dark(),night=dk_>.02,amb=1-dk_,fr=env.fog[0],fgc=env.fog[1],fb=env.fog[2],drive=fpKind==='drive',LR=lightR(1),LS=lightStr();
  const buf=fpBuf,gp=groundPx,FMAX=34,half=RW/2,hzI=clamp(Math.ceil(hz),0,RH);
  buf.fill(0,0,hzI*RW);
  const fogPx=(0xff000000|((fb|0)<<16)|((fgc|0)<<8)|(fr|0))>>>0;
  for(let y=hzI;y<RH;y++){
    const rd=eye*f/(y-hz+.5);let o=y*RW;
    if(rd>FMAX){buf.fill(fogPx,o,o+RW);continue}
    const fog=clamp((rd-5)/(FMAX-5),0,1),iv=1-fog,ffr=fr*fog,ffg=fgc*fog,ffb=fb*fog;
    let wx=cx+dx*rd-rx*rd*half/f,wy=cy+dy*rd-ry*rd*half/f;const sx=rx*rd/f,sy=ry*rd/f;
    const lan=night&&!drive&&rd<LR?(1-rd/LR)*LS:0,cone=rd*.32+.6,hl=drive&&rd<18?(1-rd/18)*.95:0;
    for(let x=0;x<RW;x++,o++){
      let r,g,b;
      if(wx>=0&&wy>=0&&wx<W&&wy<H){const c=gp[((wy*GT)|0)*GW+((wx*GT)|0)];r=c&255;g=(c>>8)&255;b=(c>>16)&255}else{r=60;g=76;b=44}
      if(night){let L=lan;if(hl){const lat=(x-half)/f*rd;if(lat<cone&&lat>-cone)L=hl}const ex=wx-fireAt()[0],ey=wy-fireAt()[1],fd=ex*ex+ey*ey;if(fd<25){const q2=(1-Math.sqrt(fd)/5)*.9;if(q2>L)L=q2}const k=amb+(1-amb)*(L>1?1:L);r*=k;g*=k;b*=k}
      buf[o]=0xff000000|((b*iv+ffb)<<16)|((g*iv+ffg)<<8)|(r*iv+ffr);
      wx+=sx;wy+=sy;
    }
  }
  fctx.putImageData(fpImg,0,0);
  // sky layer
  sctx.clearRect(0,0,RW,RH);
  const sg=sctx.createLinearGradient(0,hz-RH*.8,0,hz);sg.addColorStop(0,css3(env.top));sg.addColorStop(1,css3(env.hor));sctx.fillStyle=sg;sctx.fillRect(0,0,RW,Math.max(0,hz+2));
  const angX=a=>{let r=a-h;r=Math.atan2(Math.sin(r),Math.cos(r));return Math.abs(r)<1.3?half+Math.tan(r)*f:null};
  if(env.t>.4){sctx.fillStyle=`rgba(255,255,240,${Math.min(1,(env.t-.4)*1.6)})`;for(let i=0;i<90;i++){const x=angX(hash(i,1)*6.283);if(x===null)continue;const yy=hz-(.05+hash(i,2)*.7)*f,s=hash(i,3)<.2?1.6:1;if(yy>0&&yy<hz)sctx.fillRect(x,yy,s,s)}const mx=angX(-.9);if(mx!==null){sctx.fillStyle='rgba(250,246,226,.95)';sctx.beginPath();sctx.arc(mx,hz-.45*f,Math.max(3,f*.03),0,6.283);sctx.fill()}}
  for(const pk of PEAKS){const x=angX(Math.atan2(pk.y-cy,pk.x-cx));if(x!==null)drawPeak(sctx,x,hz+1,pk.w*f,pk.h*f,pk.k,env)}
  for(const L of[0,1]){sctx.fillStyle=css3(lerp3(L?[164,182,164]:[184,199,194],L?[12,18,24]:[18,24,36],env.t));sctx.beginPath();sctx.moveTo(0,hz+2);for(let x=0;x<=RW+4;x+=4){const a=h+Math.atan((x-half)/f),n=vnoise(Math.cos(a)*5+L*30+40,Math.sin(a)*5+40)*.7+vnoise(Math.cos(a)*13+L*9+3,Math.sin(a)*13+3)*.3;sctx.lineTo(x,hz-((L?.012:.03)+n*(L?.05:.08))*f)}sctx.lineTo(RW,hz+2);sctx.closePath();sctx.fill()}
  fctx.globalCompositeOperation='destination-over';fctx.drawImage(skyC,0,0);fctx.globalCompositeOperation='source-over';
  // billboards
  const items=[],R=30,ht=half/f+.05;
  const x0=Math.max(0,Math.floor(cx-R)),x1=Math.min(W-1,Math.ceil(cx+R)),y0=Math.max(0,Math.floor(cy-R)),y1=Math.min(H-1,Math.ceil(cy+R));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=map[y*W+x];const tr_=t===TR||UND[y*W+x]>0;if(!tr_&&t!==RK&&t!==BU)continue;const wx=x+.5+(tr_?tjx(x,y):0),wy=y+.5+(tr_?tjy(x,y):0),ox=wx-cx,oy=wy-cy,d=ox*dx+oy*dy;if(d<.35||d>R)continue;const lat=ox*rx+oy*ry;if(Math.abs(lat)>d*ht+4)continue;items.push({d,lat,t,x,y,wx,wy,tree:tr_})}
  fpTrees=items.filter(i=>i.t===TR);
  const add=(wx,wy,fn)=>{const ox=wx-cx,oy=wy-cy,d=ox*dx+oy*dy;if(d<.3||d>R+6)return;const lat=ox*rx+oy*ry;if(Math.abs(lat)>d*ht+8)return;items.push({d,lat,fn,wx,wy})};
  for(const o of storyObjs())add(o.x,o.y,(sxp,bot,s)=>{p=s/16;drawStoryObj(o,sxp,bot)});
  for(const o of OBJ)if(!(o.t==='dale'&&ST())&&o.t!=='bldg'&&o.t!=='store'&&!(o.t==='campb'&&o.cb.left<=0))add(o.x,o.y,(sxp,bot,s)=>{p=s/16*(o.t==='tent'?1.3:o.t==='cave'?1.5:1);drawObj(o,sxp,bot)});
  for(const a of animals)add(a.x,a.y,(sxp,bot0,s)=>{const bot=bot0-(a.alt||0)*s;p=s/16;const vl=a.vx*rx+a.vy*ry;if(Math.abs(vl)>.05)a.fxs=vl;drawAnimal({k:a.k,dead:a.dead,sp:a.sp,anim:a.anim,fx:a.fxs||1,buck:a.buck,pts:a.pts,src:a},sxp,bot);p=s/16;drawAlert(a,sxp,bot)});
  if(questsOn())for(const n of npcs)add(n.x,n.y,(sxp,bot,s)=>{p=s/16;drawNPC(n,sxp,bot)});
  if(dogActive())add(dogP.x,dogP.y,(sxp,bot,s)=>{p=s/16;drawDog(sxp,bot)});
  if(rivalOn()&&S.rival&&S.rival.away<=0){const R_=S.rival;add(R_.x,R_.y,(sxp,bot,s)=>{p=s/16;drawRival(sxp,bot);if(R_.down<=0)drawDrone(sxp,bot)})}
  if(sq)add(sq.x,sq.y,(sxp,bot,s)=>{p=s/16;const vl=sq.state==='flee'?((sq.x-pl.x)*rx+(sq.y-pl.y)*ry):((sq.tx-sq.x)*rx+(sq.ty-sq.y)*ry);drawSquatch(Object.assign({},sq,{fx:vl||1}),sxp,bot)});
  if(mode!=='truck'&&act()!==1)add(S.truck.x,S.truck.y,(sxp,bot,s)=>{p=s/16*1.25;const rel=S.truck.h-h;drawTruck(sxp,bot,Math.atan2(-Math.cos(rel),Math.sin(rel)),S.dirt)});
  if(mode!=='canoe'&&!S.canoeOnTruck&&act()!==1)add(S.canoe.x,S.canoe.y,(sxp,bot,s)=>{p=s/16;drawCanoe(sxp,bot,1,0,false)});
  if(bait)add(bait.x,bait.y,(sxp,bot,s)=>{p=s/16;bx=sxp-5*p;by=bot-6*p;fl=false;fw=10;RR('#f2a0c0',0,0,10,6,.8);E('#c9893a',3,3,1.3,1.3,0,0);E('#c9893a',7,3,1.3,1.3,0,0)});
  items.sort((a,b)=>b.d-a.d);
  // buildings are solid (js/fp3d.js): each one goes in after everything behind it
  const sols=f3Collect(ht),seq=f3Order(items,sols);
  const op=p;pc=fctx;fctx.imageSmoothingEnabled=false;
  for(const it of seq){
    if(it.solid){const s=it.solid,nd=Math.max(.3,s.near);f3Draw(s,{f,hz,eye,half,dx,dy,cx,cy,near:nd},env,clamp((nd-5)/(FMAX-5),0,1),night?clamp(litAt(s.px,s.py,nd,-(s.px-cx)*dy+(s.py-cy)*dx)*1.15,0,1):1);pc=fctx;continue}
    const s=f/it.d,sxp=half+it.lat*s,bot=hz+eye*s,fog=clamp((it.d-5)/(FMAX-5),0,1);
    const al=(1-fog*.92)*(night?Math.min(1,litAt(it.wx,it.wy,it.d,it.lat)*1.15):1);if(al<.03)continue;fctx.globalAlpha=al;
    if(it.fn)it.fn(sxp,bot,s);
    else if(it.tree){const ti=treeKind(it.x,it.y),tk=TKINDS[ti],hh=tk.fh*(.85+hash(it.x,it.y*11)*.3)*s,ww=hh*tk.fw/tk.fh;if(sxp+ww/2<0||sxp-ww/2>RW)continue;fctx.globalAlpha=!tk.solid&&it.d<1.8?clamp((it.d-.5)/1.3,.12,1):Math.min(1,al*8);fctx.drawImage(fpTint(treeImg(treePic(ti,1,Math.floor(hash(it.x*7,it.y*3)*2))),1-al,env.fog),Math.round(sxp-ww/2),Math.round(bot-hh*.985),Math.round(ww),Math.round(hh))}
    else if(it.t===BU){fctx.globalAlpha=Math.min(1,al*8);const img=fpTint(FPB[S.picked[it.x+','+it.y]?1:0],1-al,env.fog),hh=.95*s,ww=hh*img.width/img.height;fctx.drawImage(img,sxp-ww/2,bot-hh,ww,hh)}
    else{fctx.globalAlpha=Math.min(1,al*8);const img=fpTint(FPR[0],1-al,env.fog),hh=(.8+hash(it.x,it.y)*.7)*s,ww=hh*1.4;fctx.drawImage(img,sxp-ww/2,bot-hh*.95,ww,hh)}
  }
  fctx.globalAlpha=1;pc=ctx;p=op;
  if(fpKind==='fish')drawFishFP(fctx);
  if(sq&&dk_>.3){const q=fpScreen(sq.x,sq.y);if(q&&!f3Blocked(q.d,q.lat)&&Math.floor(T*1.3)%7!==0){const u=q.s/16;fctx.fillStyle='#ffa040';fctx.fillRect(q.x+.3*u,q.bot-27.4*u,Math.max(1,.9*u),Math.max(1,.5*u));fctx.fillRect(q.x+2*u,q.bot-27.4*u,Math.max(1,.9*u),Math.max(1,.5*u))}}
}
function buildMM(){mmCanvas=document.createElement('canvas');mmCanvas.width=W;mmCanvas.height=H;const g=mmCanvas.getContext('2d'),id=g.createImageData(W,H);for(let i=0;i<W*H;i++){const c=rgb(MMC[map[i]]);id.data[i*4]=c[0];id.data[i*4+1]=c[1];id.data[i*4+2]=c[2];id.data[i*4+3]=255}g.putImageData(id,0,0)}
function drawRadar(vw,vh){
  if(!mmCanvas)buildMM();const R=Math.min(vw,vh)*.12,cx=vw-R-14*dpr,cy=R+(isTouch?118:96)*dpr,k=R/14;
  ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,6.283);ctx.clip();ctx.fillStyle='#1d452a';ctx.fillRect(cx-R,cy-R,R*2,R*2);ctx.imageSmoothingEnabled=false;ctx.translate(cx,cy);ctx.rotate(-cam.h-Math.PI/2+compassSpin());ctx.drawImage(mmCanvas,-cam.x*k,-cam.y*k,W*k,H*k);ctx.restore();ctx.imageSmoothingEnabled=true;
  ctx.strokeStyle='#2e1c0d';ctx.lineWidth=3*dpr;ctx.beginPath();ctx.arc(cx,cy,R,0,6.283);ctx.stroke();
  ctx.fillStyle='#ff7a1a';ctx.beginPath();ctx.moveTo(cx,cy-7*dpr);ctx.lineTo(cx+5*dpr,cy+5*dpr);ctx.lineTo(cx-5*dpr,cy+5*dpr);ctx.closePath();ctx.fill();
  const na=-cam.h-Math.PI+compassSpin();ctx.fillStyle='#f3dc8f';ctx.strokeStyle='#2e1c0d';ctx.lineWidth=3*dpr;ctx.font=`${Math.round(12*dpr)}px 'Alfa Slab One',serif`;ctx.textAlign='center';ctx.textBaseline='middle';const nx=cx+Math.cos(na)*R*.8,ny=cy+Math.sin(na)*R*.8;ctx.strokeText('N',nx,ny);ctx.fillText('N',nx,ny);
}
function drawScope(vw,vh){
  const R=Math.min(vw,vh)*.44,cx=vw/2,cy=vh/2;ctx.save();
  if(!gunNow().scope)drawSights(vw,vh,cx,cy);else{
  const gr=ctx.createRadialGradient(cx,cy,R*.72,cx,cy,R);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.75)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(cx,cy,R,0,6.283);ctx.fill();
  ctx.fillStyle='#070707';ctx.beginPath();ctx.rect(0,0,vw,vh);ctx.arc(cx,cy,R,0,6.283);ctx.fill('evenodd');
  ctx.strokeStyle='#111';ctx.lineWidth=Math.max(1,1.3*dpr);ctx.beginPath();ctx.moveTo(cx-R,cy);ctx.lineTo(cx-R*.05,cy);ctx.moveTo(cx+R*.05,cy);ctx.lineTo(cx+R,cy);ctx.moveTo(cx,cy-R);ctx.lineTo(cx,cy-R*.05);ctx.moveTo(cx,cy+R*.05);ctx.lineTo(cx,cy+R);ctx.stroke();
  ctx.lineWidth=Math.max(2,5*dpr);ctx.beginPath();ctx.moveTo(cx-R,cy);ctx.lineTo(cx-R*.45,cy);ctx.moveTo(cx+R*.45,cy);ctx.lineTo(cx+R,cy);ctx.moveTo(cx,cy+R*.45);ctx.lineTo(cx,cy+R);ctx.stroke();
  ctx.fillStyle='#111';for(let i=1;i<5;i++){const o=R*.08*i;for(const[x,y]of[[cx-o,cy],[cx+o,cy],[cx,cy+o]])ctx.fillRect(x-1.5*dpr,y-1.5*dpr,3*dpr,3*dpr)}
  ctx.strokeStyle='#1c1c1c';ctx.lineWidth=R*.05;ctx.beginPath();ctx.arc(cx,cy,R+R*.025,0,6.283);ctx.stroke();
  }
  ctx.fillStyle='#f3dc8f';ctx.font=`${Math.round(15*dpr)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillText(`${gunName()}: ${ammoCount()} ${activeAmmo()?ammoWord(activeAmmo()):'rounds'}${activeAmmo()==='Premium Ammo'||activeAmmo()==='Match Ammo'?' ('+activeAmmo()+')':''}${Object.keys(GUNS).filter(ownsGun).length>1?(isTouch?'':'  [G] swap'):''}`,16*dpr,vh-(isTouch?236:24)*dpr);
  ctx.restore();
}
function drawViewfinder(vw,vh){
  const m=Math.min(vw,vh)*.06,L=m*1.3,x0=m,y0=m+80*dpr,x1=vw-m,y1=vh-m-(isTouch?240:30)*dpr;ctx.save();
  ctx.strokeStyle='rgba(255,255,255,.92)';ctx.lineWidth=Math.max(2,2.5*dpr);ctx.beginPath();for(const[x,y,sx,sy]of[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){ctx.moveTo(x,y+sy*L);ctx.lineTo(x,y);ctx.lineTo(x+sx*L,y)}ctx.stroke();
  const cx=vw/2,cy=vh/2,s=m*.55;ctx.lineWidth=Math.max(1,1.5*dpr);ctx.strokeRect(cx-s,cy-s,s*2,s*2);
  ctx.fillStyle='rgba(255,255,255,.92)';ctx.font=`${Math.round(13*dpr)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textBaseline='alphabetic';ctx.textAlign='left';ctx.fillText('F2.8  1/60  ISO 1600',x0+L*.25,y1-L*.35);ctx.textAlign='right';ctx.fillText(dark()>.3?'FLASH ON':'AUTO',x1-L*.25,y1-L*.35);
  ctx.fillStyle='#e33';ctx.beginPath();ctx.arc(x0+L*.55,y0+L*.6,4*dpr,0,6.283);ctx.fill();ctx.restore();
}
const SPL=[...Array(16)].map((_,i)=>({x:hash(i,11),y:hash(i,12)*.55+.06,r:.02+hash(i,13)*.05}));
function drawCab(vw,vh){
  const u=Math.min(vw,vh)/100;ctx.save();
  if(S.dirt>.05){ctx.fillStyle='#5e4128';for(const s of SPL){ctx.globalAlpha=Math.min(.85,S.dirt)*.75;ctx.beginPath();ctx.ellipse(s.x*vw,s.y*vh,s.r*vw,s.r*vw*.7,0,0,6.283);ctx.fill()}ctx.globalAlpha=1}
  ctx.fillStyle='#9a3328';ctx.beginPath();ctx.moveTo(vw*.04,vh*.79);ctx.quadraticCurveTo(vw*.5,vh*.62,vw*.96,vh*.79);ctx.lineTo(vw,vh);ctx.lineTo(0,vh);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.ellipse(vw*.45,vh*.7,vw*.2,vh*.012,0,0,6.283);ctx.fill();
  ctx.fillStyle='#9a988c';ctx.beginPath();ctx.ellipse(vw*.64,vh*.735,vw*.13,vh*.02,0,0,6.283);ctx.fill();
  if(S.dirt>.05){ctx.fillStyle=`rgba(94,65,40,${Math.min(.8,S.dirt)})`;ctx.beginPath();ctx.ellipse(vw*.3,vh*.75,vw*.13,vh*.022,0,0,6.283);ctx.fill()}
  ctx.fillStyle='#2e2622';ctx.beginPath();ctx.moveTo(0,vh*.8);ctx.quadraticCurveTo(vw*.5,vh*.75,vw,vh*.8);ctx.lineTo(vw,vh);ctx.lineTo(0,vh);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#4a3e36';ctx.lineWidth=u*.8;ctx.beginPath();ctx.moveTo(0,vh*.805);ctx.quadraticCurveTo(vw*.5,vh*.755,vw,vh*.805);ctx.stroke();
  const gr=u*5.5,gy=isTouch?vh*.79:vh*.845;[[vw*.5-gr*1.25,Math.abs(tv)/11,'MPH'],[vw*.5+gr*1.25,S.gas/100,'GAS']].forEach(([x,val,lab])=>{ctx.fillStyle='#e8e0c8';ctx.beginPath();ctx.arc(x,gy,gr,0,6.283);ctx.fill();ctx.strokeStyle='#1a1410';ctx.lineWidth=u*.6;ctx.stroke();const a=Math.PI*.8+clamp(val,0,1)*Math.PI*1.4;ctx.strokeStyle='#c03020';ctx.lineWidth=u*.5;ctx.beginPath();ctx.moveTo(x,gy);ctx.lineTo(x+Math.cos(a)*gr*.8,gy+Math.sin(a)*gr*.8);ctx.stroke();ctx.fillStyle='#1a1410';ctx.font=`${Math.round(gr*.45)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lab,x,gy+gr*.55)});
  ctx.fillStyle='#3a302a';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(vw*.09,0);ctx.lineTo(vw*.03,vh*.8);ctx.lineTo(0,vh*.8);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(vw,0);ctx.lineTo(vw*.91,0);ctx.lineTo(vw*.97,vh*.8);ctx.lineTo(vw,vh*.8);ctx.closePath();ctx.fill();
  ctx.fillStyle='#4a4038';ctx.fillRect(0,0,vw,vh*.045);
  const mx=vw*.5,my=vh*.065;ctx.fillStyle='#222';ctx.fillRect(mx-u*.5,vh*.04,u,vh*.03);ctx.beginPath();ctx.roundRect(mx-u*13,my,u*26,u*6,u*2);ctx.fill();ctx.fillStyle='#6f8a9a';ctx.beginPath();ctx.roundRect(mx-u*12,my+u*.8,u*24,u*4.4,u*1.6);ctx.fill();
  const sw=Math.sin(T*2.2)*.25-cam.steer*.4;for(const k of[-1,1]){const ax=mx+k*u*4,ay=my+u*6,l=u*7,ex=ax+Math.sin(sw)*l,ey=ay+Math.cos(sw)*l;ctx.strokeStyle='#ddd';ctx.lineWidth=u*.3;ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(ex,ey);ctx.stroke();ctx.save();ctx.translate(ex,ey+u*1.6);ctx.rotate(sw+k*.3);ctx.fillStyle=k<0?'#f2a0c0':'#fafafa';ctx.fillRect(-u*1.7,-u*1.7,u*3.4,u*3.4);ctx.fillStyle='#222';ctx.fillRect(-u*.4,-u*.4,u*.8,u*.8);ctx.restore()}
  const wx=vw*.3,wy=vh*1.0,wr=Math.min(vw*.24,vh*.2);ctx.save();ctx.translate(wx,wy);ctx.rotate(cam.steer*1.4);ctx.strokeStyle='#1c1714';ctx.lineWidth=wr*.13;ctx.beginPath();ctx.arc(0,0,wr,0,6.283);ctx.stroke();ctx.lineWidth=wr*.09;ctx.beginPath();ctx.moveTo(-wr,0);ctx.lineTo(wr,0);ctx.moveTo(0,0);ctx.lineTo(0,wr);ctx.stroke();ctx.fillStyle='#2a221e';ctx.beginPath();ctx.arc(0,0,wr*.22,0,6.283);ctx.fill();ctx.restore();
  ctx.restore();drawRadar(vw,vh);
}

