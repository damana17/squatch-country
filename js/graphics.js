// Rendering setup, watercolor ground, painted sprites
/* ---------- rendering setup ---------- */
let ts=48,p=3,dpr=1,bx=0,by=0,fl=false,fw=16,pc=ctx;
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.max(0,Math.min(r||0,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
const X=x=>bx+(fl?fw-x:x)*p,Y=y=>by+y*p;
const rgbC={};function rgb(h){if(rgbC[h])return rgbC[h];const n=parseInt(h.slice(1),16);return rgbC[h]=[n>>16&255,n>>8&255,n&255]}
const shC={};function sh(h,a){const k=h+a;if(shC[k])return shC[k];const c=rgb(h).map(v=>Math.round(clamp(a<0?v*(1+a):v+(255-v)*a,0,255)));return shC[k]=`rgb(${c[0]},${c[1]},${c[2]})`}
function wash(col,edge=.4){pc.fillStyle=col;pc.fill();if(edge){const a=pc.globalAlpha;pc.globalAlpha=a*edge;pc.strokeStyle=col[0]==='#'?sh(col,-.4):col;pc.lineWidth=Math.max(.8,p*.45);pc.stroke();pc.globalAlpha=a}}
function E(col,x,y,rx,ry,rot=0,edge){pc.beginPath();pc.ellipse(X(x),Y(y),Math.max(.1,rx*p),Math.max(.1,ry*p),fl?-rot:rot,0,Math.PI*2);wash(col,edge)}
function PG(col,pts,edge){pc.beginPath();for(let i=0;i<pts.length;i++){const[x,y]=pts[i];i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y))}pc.closePath();wash(col,edge)}
function RR(col,x,y,w,h,r=1,edge){const x0=fl?fw-x-w:x;pc.beginPath();pc.roundRect(bx+x0*p,by+y*p,w*p,h*p,Math.max(0,r*p));wash(col,edge)}
function LN(col,w,pts,a=1){const o=pc.globalAlpha;pc.globalAlpha=o*a;pc.strokeStyle=col;pc.lineWidth=Math.max(.6,w*p);pc.lineCap='round';pc.lineJoin='round';pc.beginPath();for(let i=0;i<pts.length;i++){const[x,y]=pts[i];i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y))}pc.stroke();pc.globalAlpha=o}
function SHD(x,y,rx,ry){const a=pc.globalAlpha;pc.globalAlpha=a*.26;pc.fillStyle='#1c2a40';pc.beginPath();pc.ellipse(X(x),Y(y),rx*p,ry*p,0,0,Math.PI*2);pc.fill();pc.globalAlpha=a}

/* ---------- watercolor ground ---------- */
// Each trail as one smooth, gently wandering path: soft dirt edges, a worn tread down the middle, a few pebbles and roots
function trailPts(pts){const out=[];for(let i=0;i<pts.length-1;i++){const[ax,ay]=pts[i],[bx_,by_]=pts[i+1],L=Math.hypot(bx_-ax,by_-ay)||1,nx=-(by_-ay)/L,ny=(bx_-ax)/L,n=Math.max(2,Math.ceil(L/1.5));
  for(let k=0;k<n;k++){const t=k/n,x=ax+(bx_-ax)*t,y=ay+(by_-ay)*t,w=(vnoise(x*.35,y*.35)-.5)*(pts.camp?.25:.9)*(i===0&&k===0?0:1);out.push([x+.5+nx*w,y+.5+ny*w])}}
  const e=pts[pts.length-1];out.push([e[0]+.5,e[1]+.5]);return out}
let trailCache=null;
function trailPath(gc,pts,tx0,ty0,S_){gc.beginPath();const X=p_=>(p_[0]-tx0)*S_,Y=p_=>(p_[1]-ty0)*S_;gc.moveTo(X(pts[0]),Y(pts[0]));
  for(let i=1;i<pts.length-1;i++){const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;gc.quadraticCurveTo(X(pts[i]),Y(pts[i]),(mx-tx0)*S_,(my-ty0)*S_)}
  const l=pts[pts.length-1];gc.lineTo(X(l),Y(l))}
function drawTrails(gc,tx0,ty0,S_,snow){
  if(!trailCache||trailCache.src!==TRAILS)trailCache={src:TRAILS,list:TRAILS.map(t=>{const r=trailPts(t);r.w=t.w||1;return r})};
  gc.lineCap='round';gc.lineJoin='round';
  const layers=snow?[[1.05,'#c8d0da',.35],[.62,'#dde3ea',.6],[.28,'#eef1f5',.5]]:[[1.25,'#6e5a3e',.16],[.95,'#8f7250',.28],[.66,'#a2835c',.55],[.4,'#b39470',.6],[.14,'#c4a77e',.45]];
  for(const pts of trailCache.list)for(const[w,col,a]of layers){gc.globalAlpha=a;gc.strokeStyle=col;gc.lineWidth=w*S_*pts.w;trailPath(gc,pts,tx0,ty0,S_);gc.stroke()}
  if(!snow)for(const pts of trailCache.list)for(let i=0;i<pts.length;i++){const[x,y]=pts[i],h=hash(Math.floor(x*3),Math.floor(y*3));if(h<.35){gc.globalAlpha=.55;gc.fillStyle=h<.12?'#5a4630':'#d8c8a8';gc.beginPath();gc.arc((x-tx0+(h-.17)*.5)*S_,(y-ty0+(hash(i,7)-.5)*.3)*S_,S_*.035,0,6.283);gc.fill()}
    else if(h>.93){gc.globalAlpha=.5;gc.strokeStyle='#4a3420';gc.lineWidth=S_*.05;gc.beginPath();gc.moveTo((x-tx0-.3)*S_,(y-ty0)*S_);gc.quadraticCurveTo((x-tx0)*S_,(y-ty0-.12)*S_,(x-tx0+.3)*S_,(y-ty0+.05)*S_);gc.stroke()}}
  gc.globalAlpha=1}
function paintPaths(gc,lay,tx0,ty0,S_){
  const isR=t=>t===RD||t===BR,isT=t=>t===TL;const N=[[1,0],[0,1],[1,1],[-1,1]];
  const seg=(test,w,col,a)=>{gc.globalAlpha=a;gc.strokeStyle=col;gc.lineWidth=w*S_;gc.lineCap='round';gc.beginPath();for(let i=0;i<lay.length;i+=3){const x=lay[i],y=lay[i+1];if(!test(map[y*W+x]))continue;const cx=(x-tx0+.5)*S_,cy=(y-ty0+.5)*S_;let any=false;for(const[dx,dy]of N){const X2=x+dx,Y2=y+dy;if(X2<0||Y2<0||X2>=W||Y2>=H||!test(map[Y2*W+X2]))continue;any=true;gc.moveTo(cx,cy);gc.lineTo(cx+dx*S_,cy+dy*S_)}if(!any){gc.moveTo(cx,cy);gc.lineTo(cx+.01,cy)}}gc.stroke()};
  // trails: one smooth winding dirt path per trail route
  drawTrails(gc,tx0,ty0,S_);
  // roads: dark shoulder, crisp gravel bed, light crown
  seg(isR,1.35,'#5a5240',.55);seg(isR,1.12,'#9a907a',1);seg(isR,.85,'#ada38b',1);seg(isR,.3,'#bdb39b',.6);
  // bridges in wood on top
  seg(t=>t===BR,1.12,'#7a5230',1);seg(t=>t===BR,.9,'#94683e',1);
  gc.globalAlpha=1;
}
const FLOWX=new Float32Array(W*H),FLOWY=new Float32Array(W*H);
function buildFlow(){const lines=[LITTLE_WHITE_SALMON,PANTHER_CREEK,FALLS_CREEK,[[150,76],[130,75],[116,71],[102,70],[90,66],[78,63],[66,58],[56,55],[46,51],[36,47],[24,48],[12,45],[0,47]],[[182,70],[172,74],[162,78],[150,76]],WIND_RIVER,ROCK_CREEK];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=map[y*W+x];if(t===CR){FLOWX[y*W+x]=-1;FLOWY[y*W+x]=0;continue}if(t!==RV&&!(t===BR))continue;let bd=1e9,dx=0,dy=0;for(const L of lines)for(let i=0;i<L.length-1;i++){const[ax,ay]=L[i],[bx_,by_]=L[i+1],vx=bx_-ax,vy=by_-ay,l2=vx*vx+vy*vy,u=clamp(((x+.5-ax)*vx+(y+.5-ay)*vy)/l2,0,1),d=Math.hypot(ax+vx*u-x-.5,ay+vy*u-y-.5);if(d<bd){bd=d;const l=Math.sqrt(l2);dx=vx/l;dy=vy/l}}FLOWX[y*W+x]=dx;FLOWY[y*W+x]=dy}}
function drawFlow(x0,y0,x1,y1,ox,oy){
  ctx.lineCap='round';
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x,t=map[i];
    if(t===LK||t===DP){if(hash(x*3,y*5)<.22){const ph=T*.5+hash(x,y)*6,u=(x+.2+Math.sin(ph)*.12)*ts+ox,v=(y+.3+hash(y,x)*.5)*ts+oy;ctx.globalAlpha=.35+Math.sin(ph*1.3)*.15;ctx.strokeStyle='#eaf6fa';ctx.lineWidth=Math.max(1,p*.3);ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+ts*.22,v);ctx.stroke()}continue}
    if(t!==RV&&t!==CR)continue;const fx=FLOWX[i],fy=FLOWY[i];if(!fx&&!fy)continue;const sp=t===RV?.9:.35;
    for(let k=0;k<(t===RV?2:1);k++){if(hash(x*3+k*17,y*5)>.75)continue;const ph=(T*sp+hash(x+k*9,y*7))%1,off=(ph-.5)*1.1,lat=(hash(y+k,x*3)-.5)*.8,cx=x+.5+fx*off-fy*lat,cy=y+.5+fy*off+fx*lat,L=(t===RV?.38:.5)*ts;
      ctx.globalAlpha=Math.sin(ph*Math.PI)*(t===RV?.7:.45);ctx.strokeStyle=k?'#d8eef4':'#f4fbfd';ctx.lineWidth=Math.max(1,p*(t===RV?.32:.26));ctx.beginPath();ctx.moveTo(cx*ts+ox-fx*L/2,cy*ts+oy-fy*L/2);ctx.lineTo(cx*ts+ox+fx*L/2,cy*ts+oy+fy*L/2);ctx.stroke()}}
  ctx.globalAlpha=1;
}
const GC={[PZ]:['#b9b2a0','#c3bcaa','#aea796'],[RL]:['#7b705f','#857a68','#6f6556'],[F]:['#5a7040','#5e7443','#566c3d','#5c7141'],[G]:['#84ad4e','#87b051','#81aa4c','#86ae50'],[SH]:['#a89c80','#b5aa8e','#9c9076'],[LV]:['#423c3b','#4c4544','#383232'],[MD]:['#6b4e33','#76583a','#5e4430'],[TL]:['#8f7250','#9a7c58','#84684a'],[RD]:['#a59b82','#b0a68e','#978d76'],[RK]:['#66666e','#727279','#5a5a62'],[LK]:['#4f8ba3','#5a94aa','#4a849c'],[DP]:['#386c88','#3f7490','#336480'],[RV]:['#5b9bb5','#66a4bc','#5294ae'],[CR]:['#336a88','#3a7290','#2e6280'],[BR]:['#8a6038','#94683e','#7e5832'],[DK]:['#9a6a3a','#a2723f','#8c6034']};
const GR={[PZ]:.72,[RL]:.7,[F]:.8,[G]:.8,[SH]:.78,[LV]:.8,[MD]:.8,[TL]:.62,[RD]:.75,[RK]:.75,[LK]:.8,[DP]:.82,[RV]:.78,[CR]:.82,[BR]:.7,[DK]:.7};
const GA={[PZ]:.95,[RL]:.9,[F]:1,[G]:1,[SH]:.75,[LV]:.8,[MD]:.85,[TL]:.32,[RD]:.45,[RK]:.85,[LK]:.92,[DP]:.88,[RV]:.95,[CR]:.95,[BR]:1,[DK]:1};
const GF={[PZ]:.7,[RL]:.6,[F]:.9,[G]:.9,[SH]:.55,[LV]:.55,[MD]:.55,[RK]:.5,[CR]:.65,[LK]:.62,[DP]:.6,[RV]:.62,[BR]:.62,[DK]:.62,[RD]:.3,[TL]:.0};
const LAYERS=[F,G,SH,LV,MD,LK,DP,RV,CR,BR,DK,TL,RD,RK,PZ,RL];
const h3=(x,y,k)=>hash(x*7+k*131+3,y*13-k*71+5);
const gT=t=>t===TR||t===TL?F:t===BU||t===BD||t===OR?G:t===CV?LV:t;
const rgbaS=(h,a)=>{const c=rgb(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
function paintGround(c,tx0,ty0,tw,th,S_){
  const gc=c.getContext('2d');gc.globalAlpha=1;gc.fillStyle='#4f5d36';gc.fillRect(0,0,c.width,c.height);
  const blob=(px,py,r,col,a,flat)=>{const g=gc.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,rgbaS(col,a));g.addColorStop(flat,rgbaS(col,a*.92));g.addColorStop(1,rgbaS(col,0));gc.fillStyle=g;gc.fillRect(px-r,py-r,r*2,r*2)};
  const lay=[];for(let y=ty0-2;y<ty0+th+2;y++)for(let x=tx0-2;x<tx0+tw+2;x++){if(x<0||y<0||x>=W||y>=H)continue;lay.push(x,y,gT(map[y*W+x]))}
  for(let i=0;i<lay.length;i+=3){const t=lay[i+2];if(t===RD||t===BR||t===TL)continue;gc.fillStyle=GC[t][0];gc.fillRect((lay[i]-tx0)*S_,(lay[i+1]-ty0)*S_,S_+.5,S_+.5)}
  for(const t0 of LAYERS){const cols=GC[t0],R=GR[t0],A=GA[t0],fl_=GF[t0]||.3;
    for(let i=0;i<lay.length;i+=3){if(lay[i+2]!==t0)continue;const x=lay[i],y=lay[i+1];
      for(let k=0;k<2;k++){const px=(x-tx0+.5+(h3(x,y,k)-.5)*.3)*S_,py=(y-ty0+.5+(h3(x,y,k+5)-.5)*.3)*S_,r=S_*(R+(h3(x,y,k+9)-.5)*.25);blob(px,py,r,cols[Math.floor(h3(x,y,k+2)*cols.length)],A,fl_)}}}
  paintPaths(gc,lay,tx0,ty0,S_);
  for(let i=0;i<lay.length;i+=3){const x=lay[i],y=lay[i+1];if(x<tx0-1||y<ty0-1||x>tx0+tw||y>ty0+th)continue;const raw=map[y*W+x],t=lay[i+2],ox=(x-tx0)*S_,oy=(y-ty0)*S_,hh=k=>h3(x,y,k+20);
    const dab=(c,u,v,r,a)=>{gc.globalAlpha=a;gc.fillStyle=c;gc.beginPath();gc.arc(ox+u*S_,oy+v*S_,r*S_,0,6.283);gc.fill()};
    const st=(c,u,v,u2,v2,w,a)=>{gc.globalAlpha=a;gc.strokeStyle=c;gc.lineWidth=Math.max(.6,w*S_);gc.lineCap='round';gc.beginPath();gc.moveTo(ox+u*S_,oy+v*S_);gc.lineTo(ox+u2*S_,oy+v2*S_);gc.stroke()};
    // crisp details instead of smudges: grass tufts, clover, and real little flowers
    const tuft=(u,v,q,a,b)=>{for(let k=-1;k<=1;k++)st(k?a:b,u+k*.03,v,u+k*.085*q,v-.13*q*(k?.8:1),.035,.95)};
    const flower=(u,v,c,m)=>{for(let k=0;k<5;k++)dab(c,u+Math.cos(k*1.257)*.042,v+Math.sin(k*1.257)*.042,.028,1);dab(m,u,v,.024,1)};
    if(t===G){if(hh(1)<.5)tuft(.15+hh(2)*.7,.3+hh(3)*.6,.9+hh(4)*.5,'#6c9540','#98c262');if(hh(5)<.22)tuft(.15+hh(6)*.7,.3+hh(7)*.6,.8,'#6c9540','#a6cc6e');
      const fl=h3(x>>2,y>>2,61);if(fl<.3&&hh(30)<.4){const c=[['#fbf8ee','#e8c030'],['#e8d24a','#c8962a'],['#b493e0','#f0e08a'],['#ee8a5a','#7a3a2a']][Math.floor(h3(x>>2,y>>2,62)*4)];flower(.2+hh(31)*.6,.2+hh(32)*.6,c[0],c[1]);if(hh(33)<.5)flower(.2+hh(34)*.6,.2+hh(35)*.6,c[0],c[1])}
      else if(hh(36)<.06)for(let k=0;k<3;k++)dab('#6a9a44',.4+Math.cos(k*2.1)*.06+hh(37)*.2,.4+Math.sin(k*2.1)*.06+hh(38)*.2,.055,1)}
    else if(t===F){if(hh(1)<.3)tuft(.15+hh(2)*.7,.35+hh(3)*.55,.8,'#4a6236','#7c9c56');if(hh(4)<.16){const u=.2+hh(5)*.6,v=.2+hh(6)*.6;st('#7a6040',u-.1,v,u+.1,v+.04*(hh(7)-.5),.035,.9)}if(hh(8)<.12)dab('#8a7248',.2+hh(9)*.6,.2+hh(10)*.6,.04,.95);if(hh(11)<.1){const u=.2+hh(12)*.6,v=.3+hh(13)*.5;dab('#6f9448',u,v,.06,.95);dab('#82a858',u+.08,v+.02,.05,.95)}}
    else if(t===RD){for(let k=0;k<4;k++)dab(hh(k+10)<.5?'#857b66':'#c8bea6',hh(k)*.8+.1,hh(k+6)*.8+.1,.03,.55)}
    else if(t===MD){gc.globalAlpha=.4;gc.fillStyle='#52402f';gc.beginPath();gc.ellipse(ox+hh(1)*S_,oy+hh(2)*S_,.28*S_,.14*S_,0,0,6.283);gc.fill();st('#b8c4c4',hh(1)-.1,hh(2)-.04,hh(1)+.08,hh(2)-.05,.025,.5)}
    else if(t===LK||t===DP||t===RV||t===CR){const u=hh(1),v=hh(2);st(t===RV?'#d8eef4':'#a9d0de',u-.15,v,u+.15,v,.03,.35);if(t===RV)st('#eef8fb',hh(3)-.1,hh(4),hh(3)+.12,hh(4)+.02,.025,.4)}
    else if(t===RK){gc.globalAlpha=.45;gc.fillStyle='#8a8a92';gc.beginPath();gc.moveTo(ox+.2*S_,oy+.3*S_);gc.lineTo(ox+.6*S_,oy+.15*S_);gc.lineTo(ox+.7*S_,oy+.55*S_);gc.closePath();gc.fill();gc.fillStyle='#45454c';gc.beginPath();gc.moveTo(ox+.3*S_,oy+.7*S_);gc.lineTo(ox+.85*S_,oy+.6*S_);gc.lineTo(ox+.6*S_,oy+.9*S_);gc.closePath();gc.fill()}
    else if(t===LV){for(let k=0;k<4;k++)dab(hh(k+9)<.5?'#57504e':'#2c2828',hh(k),hh(k+4),.05,.45)}
    else if(t===TL){for(let k=0;k<2;k++)dab('#7a6040',.3+hh(k)*.4,.3+hh(k+3)*.4,.03,.3)}
    else if(t===PZ){gc.globalAlpha=.28;gc.strokeStyle='#8a8372';gc.lineWidth=Math.max(.6,.03*S_);gc.strokeRect(ox+.02*S_,oy+.02*S_,S_*.96,S_*.96);dab('#d6cfbd',hh(1),hh(2),.05,.4)}
    else if(t===RL){const hz=at(x-1,y)===RL||at(x+1,y)===RL||at(x-1,y)===BR||at(x+1,y)===BR;for(let k=0;k<3;k++){const u=.17+k*.33;hz?st('#4a3320',u,.18,u,.82,.09,.9):st('#4a3320',.18,u,.82,u,.09,.9)}for(const v of[.33,.67])hz?st('#b8bcc0',-.02,v,1.02,v,.045,.95):st('#b8bcc0',v,-.02,v,1.02,.045,.95)}
    else if(t===BR||t===DK){for(let k=0;k<4;k++){const v=.12+k*.25;st('#5e3e22',.05,v,.95,v,.03,.45)}}
    if(raw===CV){gc.globalAlpha=1;gc.fillStyle='#0d0b0b';gc.beginPath();gc.ellipse(ox+.5*S_,oy+.6*S_,.42*S_,.36*S_,0,0,6.283);gc.fill()}
    if(raw===OR){gc.globalAlpha=.26;gc.fillStyle='#1c2a40';gc.beginPath();gc.ellipse(ox+.55*S_,oy+.86*S_,.46*S_,.15*S_,0,0,6.283);gc.fill();gc.globalAlpha=1;gc.fillStyle='#5a3a22';gc.fillRect(ox+.46*S_,oy+.55*S_,.1*S_,.32*S_);for(let k=0;k<7;k++){gc.fillStyle=['#4f7e3c','#5f9046','#6a9a4a'][k%3];gc.beginPath();gc.arc(ox+(.28+hh(k)*.44)*S_,oy+(.22+hh(k+6)*.34)*S_,(.17+hh(k+12)*.08)*S_,0,6.283);gc.fill()}for(let k=0;k<4;k++){gc.fillStyle=hh(40)<.5?'#c8402a':'#d8c040';gc.beginPath();gc.arc(ox+(.3+hh(k+20)*.4)*S_,oy+(.25+hh(k+24)*.35)*S_,.045*S_,0,6.283);gc.fill()}}
    if(raw===BU){gc.globalAlpha=.24;gc.fillStyle='#1c2a40';gc.beginPath();gc.ellipse(ox+.55*S_,oy+.82*S_,.42*S_,.14*S_,0,0,6.283);gc.fill();for(let k=0;k<6;k++){gc.globalAlpha=.85;gc.fillStyle=['#3f6a32','#4f7e3c','#5f9046'][k%3];gc.beginPath();gc.arc(ox+(.25+hh(k)*.5)*S_,oy+(.3+hh(k+6)*.4)*S_,(.16+hh(k+12)*.08)*S_,0,6.283);gc.fill()}}
  }
  gc.globalAlpha=1;
  if(typeof snowOn==='function'&&snowOn())paintSnow(gc,lay,tx0,ty0,S_,tw,th);
}
const CH=8;let chunkS=24;const chunks=new Map();
function getChunk(cx,cy){const k=cx+','+cy+(snowOn()?'s':'');let c=chunks.get(k);if(c){chunks.delete(k);chunks.set(k,c);return c}c=document.createElement('canvas');c.width=c.height=CH*chunkS;paintGround(c,cx*CH,cy*CH,CH,CH,chunkS);chunks.set(k,c);if(chunks.size>48)chunks.delete(chunks.keys().next().value);return c}
let paperPat=null;
function makePaper(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);const r=mulberry(42);
  for(let i=0;i<26;i++){const x=r()*256,y=r()*256,R=20+r()*60,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(${150+r()*40|0},${130+r()*30|0},${100+r()*30|0},${.05+r()*.07})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}
  for(let i=0;i<5000;i++){g.fillStyle=`rgba(90,75,55,${r()*.12})`;g.fillRect(r()*256,r()*256,1,1)}
  for(let i=0;i<60;i++){g.strokeStyle=`rgba(120,100,80,${.04+r()*.05})`;g.lineWidth=.6;g.beginPath();const x=r()*256,y=r()*256;g.moveTo(x,y);g.quadraticCurveTo(x+r()*20-10,y+r()*20-10,x+r()*30-15,y+r()*30-15);g.stroke()}
  paperPat=ctx.createPattern(c,'repeat')}
// Just a light vignette. The old stained-paper texture read as dirt on the screen.
function paperOverlay(vw,vh){ctx.save();ctx.globalCompositeOperation='multiply';const gr=ctx.createRadialGradient(vw/2,vh/2,Math.min(vw,vh)*.55,vw/2,vh/2,Math.max(vw,vh)*.8);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(176,150,120,.2)');ctx.fillStyle=gr;ctx.fillRect(0,0,vw,vh);ctx.restore()}
function paintFir(c,v,bare){
  const g=c.getContext('2d'),w=c.width,h=c.height,r=mulberry(v*71+(bare?5:1)+7);
  const pal=[['#24533b','#326c4b','#4f8c60','#163626'],['#204a37','#2d6146','#4a8061','#13301f'],['#2d573a','#3b6d46','#5d915f','#1a3623']][v%3];
  const cx=w/2,base=h*.985,top=h*.015;
  if(!bare){g.globalAlpha=.25;g.fillStyle='#1c2a40';g.beginPath();g.ellipse(cx+w*.05,base-h*.012,w*.36,h*.035,0,0,6.283);g.fill()}
  const cb=bare?base-(base-top)*bare:base-(base-top)*.07,tw=bare?w*.07:w*.08;
  g.globalAlpha=1;g.fillStyle='#5a3e2b';g.beginPath();g.moveTo(cx-tw*.6,base);g.lineTo(cx-tw*.35,cb-h*.1);g.lineTo(cx+tw*.35,cb-h*.1);g.lineTo(cx+tw*.6,base);g.closePath();g.fill();
  g.fillStyle='#3e2a1c';g.fillRect(cx-tw*.45,cb-h*.1,tw*.3,base-cb+h*.1);
  if(bare){g.strokeStyle='rgba(30,20,12,.5)';g.lineWidth=1;for(let i=0;i<9;i++){const y=cb+(base-cb)*r();g.beginPath();g.moveTo(cx-tw*.4,y);g.lineTo(cx+tw*.3,y+r()*6);g.stroke()}}
  const n=bare?8:6;
  for(let i=0;i<n;i++){
    const f=(i+1)/n,ya=top+(cb-top)*(i/n)*.92,yb=top+(cb-top)*Math.min(1,(i+1.6)/n),hw=w*.47*Math.pow(f,.85);
    const pts=[];for(let k=0;k<=7;k++){const t=k/7;pts.push([cx+hw-2*hw*t,yb-((k%2)?(yb-ya)*.16:0)+(r()-.5)*h*.008])}
    g.globalAlpha=.94;g.fillStyle=pal[1];g.beginPath();g.moveTo(cx,ya);for(const[x,y]of pts)g.lineTo(x,y);g.closePath();g.fill();
    g.globalAlpha=.5;g.fillStyle=pal[3];g.beginPath();g.moveTo(cx,ya);g.lineTo(cx-hw,yb);g.lineTo(cx-hw*.1,yb-(yb-ya)*.1);g.closePath();g.fill();
    g.globalAlpha=.45;g.fillStyle=pal[2];for(let k=0;k<4;k++){g.beginPath();g.ellipse(cx+hw*(.15+r()*.6),ya+(yb-ya)*(.35+r()*.5),hw*.12,(yb-ya)*.07,-.5,0,6.283);g.fill()}
    g.globalAlpha=.35;g.strokeStyle=pal[3];g.lineWidth=Math.max(1,w*.012);g.beginPath();pts.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
  }
  g.globalAlpha=1;
}
function paintBush(c,berries){const g=c.getContext('2d'),w=c.width,h=c.height,r=mulberry(berries?3:4);for(let k=0;k<9;k++){g.globalAlpha=.88;g.fillStyle=['#3f6a32','#4f7e3c','#5f9046'][k%3];g.beginPath();g.arc(w*(.2+r()*.6),h*(.4+r()*.42),w*(.14+r()*.08),0,6.283);g.fill()}if(berries){g.globalAlpha=1;for(let k=0;k<16;k++){g.fillStyle=r()<.5?'#3a2f6b':'#5b4a9c';g.beginPath();g.arc(w*(.15+r()*.7),h*(.35+r()*.55),w*.03,0,6.283);g.fill()}}g.globalAlpha=1}
function paintBoulder(c){const g=c.getContext('2d'),w=c.width,h=c.height;g.fillStyle='#5e5e66';g.beginPath();g.moveTo(w*.05,h);g.lineTo(w*.12,h*.4);g.lineTo(w*.4,h*.08);g.lineTo(w*.75,h*.15);g.lineTo(w*.95,h*.55);g.lineTo(w*.98,h);g.closePath();g.fill();g.fillStyle='#7a7a82';g.globalAlpha=.7;g.beginPath();g.moveTo(w*.4,h*.1);g.lineTo(w*.75,h*.17);g.lineTo(w*.7,h*.5);g.lineTo(w*.45,h*.45);g.closePath();g.fill();g.fillStyle='#3e3e46';g.globalAlpha=.6;g.beginPath();g.moveTo(w*.05,h);g.lineTo(w*.12,h*.4);g.lineTo(w*.35,h*.5);g.lineTo(w*.3,h);g.closePath();g.fill();g.globalAlpha=1}
const TRC=[],FPT=[],FPB=[],FPR=[];
function buildCaches(){
  chunks.clear();chunkS=Math.max(8,Math.round(ts/2));TRC.length=0;
  for(let v=0;v<3;v++){const c=document.createElement('canvas');c.width=ts*2;c.height=ts*3;paintFir(c,v,0);TRC[v]=c}
  if(!FPT.length){for(let v=0;v<3;v++){const c=document.createElement('canvas');c.width=90;c.height=320;paintFir(c,v,.4);FPT[v]=c}for(let b=0;b<2;b++){const c=document.createElement('canvas');c.width=80;c.height=56;paintBush(c,!b);FPB[b]=c}const c=document.createElement('canvas');c.width=70;c.height=50;paintBoulder(c);FPR[0]=c}
}
function resize(){
  dpr=Math.min(window.devicePixelRatio||1,2);
  cv.width=Math.floor(innerWidth*dpr);cv.height=Math.floor(innerHeight*dpr);dk.width=cv.width;dk.height=cv.height;
  const zoom=clamp(Math.min(innerWidth,innerHeight)/(11*16),1.5,3.4);
  ts=Math.max(16,Math.round(16*zoom*dpr));p=ts/16;buildCaches();if(!paperPat)makePaper();fpResize();
  const tc=$('#tc');tc.width=Math.floor(innerWidth*dpr/2);tc.height=Math.floor(innerHeight*dpr/2);paintVista(tc,'title');
}

/* ---------- sprites (painted) ---------- */
function facing(dx,dy){return Math.abs(dx)>=Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d')}
function drawPerson(sx,sy,d,b,o={}){
  bx=sx-6*p;by=sy-22*p;fl=d==='l';fw=12;
  const has=k=>Object.prototype.hasOwnProperty.call(o,k);
  const skin=o.skin||'#e3b08a',hair=o.hair||'#6b4a2b',beard=has('beard')?o.beard:hair,shirt=o.shirt||'#b4352c',plaid=has('plaid')?o.plaid:'#6e1c18',pants=o.pants||'#3f5c86',cap=o.cap||'#f07a22',boot='#3b2a1d',hat=o.nocap?'none':o.bun?'bun':(o.hat||'cap');
  SHD(6,21.2,4.6,1.3);
  const l1=b?-.9:0,l2=b?0:-.9,side=d==='l'||d==='r';
  if(o.long&&d==='u')RR(hair,3,4,6,6.4,2);
  if(side){RR(sh(pants,-.15),5.4,13.4,2.8,6.6+l2,1.2);RR(pants,3.9,13.4,3,6.6+l1,1.2);E(boot,6.3,20.2+l1,2.2,1.1)}
  else{RR(pants,3,13.4,2.9,6.6+l1,1.2);RR(pants,6.1,13.4,2.9,6.6+l2,1.2);E(boot,4.4,20.2+l1,1.7,1);E(boot,7.6,20.2+l2,1.7,1)}
  RR(shirt,2.2,7.6,7.6,7.4,2.4);
  if(plaid){LN(plaid,.4,[[2.6,10],[9.4,10]],.7);LN(plaid,.4,[[2.6,12.6],[9.4,12.6]],.7);LN(plaid,.4,[[4.6,8],[4.6,14.8]],.6);LN(plaid,.4,[[7.4,8],[7.4,14.8]],.6)}
  if(o.camo){E(sh(shirt,-.25),4,10,1.6,1,0,0);E(sh(shirt,.2),7.6,9.2,1.4,.9,0,0);E('#3a3020',6.4,12.8,1.8,.9,0,0);E(sh(shirt,.15),3.6,13.4,1,.8,0,0)}
  if(o.overalls){RR(o.overalls,3,10.4,6,4.8,1);LN(o.overalls,.6,[[3.6,10.6],[3.8,7.8]]);LN(o.overalls,.6,[[8.4,10.6],[8.2,7.8]]);E('#d0b060',3.8,8.2,.35,.35,0,0);E('#d0b060',8.2,8.2,.35,.35,0,0)}
  if(o.vest){RR(o.vest,2.4,7.8,2.6,7,1);RR(o.vest,7,7.8,2.6,7,1)}
  if(o.logo&&d!=='u'){E('#d8d0b8',6,10.8,1.5,1.7,0,0);E('#2a1a10',6,10.6,.7,1.1,0,0);E('#2a1a10',6,9.3,.45,.45,0,0)}
  if(o.apron)RR(o.apron,3.2,9.6,5.6,7.6,1);
  if(side){RR(sh(shirt,-.1),5,8.6,2.6,5.6,1.2);E(skin,6.3,14.5,1,.9)}else{RR(shirt,.9,8.6,1.9,5.6,.9);RR(shirt,9.2,8.6,1.9,5.6,.9);E(skin,1.85,14.5,.9,.8);E(skin,10.15,14.5,.9,.8)}
  if(o.long&&d!=='u'){if(side)RR(hair,2.6,3.6,3,6.6,1.4);else{RR(hair,2.4,3.6,1.8,6.4,.9);RR(hair,7.8,3.6,1.8,6.4,.9)}}
  E(skin,6,5.4,3,3.1);
  if(d==='d'){E('#2a1a10',4.8,5,.32,.38,0,0);E('#2a1a10',7.2,5,.32,.38,0,0);if(!o.bun&&beard)PG(beard,[[3.1,5.7],[8.9,5.7],[8.6,8],[6,9.7],[3.4,8]]);E(sh(skin,-.12),6,6.1,.5,.4,0,0);if(o.bun||!beard)LN('#a0503a',.35,[[5.2,7.2],[6.8,7.2]]);if(o.stache)PG(o.stache,[[4.4,7.2],[5.2,6.5],[6,6.7],[6.8,6.5],[7.6,7.2],[7.2,7.5],[6,7.1],[4.8,7.5]])}
  else if(d==='u'){E(hair,6,5.7,3,2.8)}
  else{E('#2a1a10',7.5,5,.32,.38,0,0);if(!o.bun&&beard)PG(beard,[[4.4,6],[9,5.8],[8.7,8.2],[6.5,9.3],[4.6,8]]);PG(hair,[[3,3.6],[5,3.6],[4.6,7.4],[3,7]]);if(o.stache&&!(!o.bun&&beard))PG(o.stache,[[7.6,6.7],[8.9,6.5],[9.1,7.3],[8,7.4]])}
  if(hat==='none'){E(hair,6,3.1,3.2,1.9)}
  else if(hat==='bun'){E(hair,6,2.9,3.3,1.9);E(hair,6,1.1,1.7,1.4)}
  else if(hat==='beanie'){E(cap,6,2.8,3.3,2.3);RR(sh(cap,-.2),2.7,3.2,6.6,1.2,.6);E('#e8e0d0',6,.5,.9,.8,0,0)}
  else if(hat==='cowboy'){E(sh(cap,-.15),6,3.6,5.6,1.1);PG(cap,[[3.4,3.6],[3.8,.8],[6,1.4],[8.2,.8],[8.6,3.6]]);LN(sh(cap,-.35),.5,[[3.5,3.1],[8.5,3.1]])}
  else if(hat==='bucket'){PG(cap,[[3,3.6],[3.6,1],[8.4,1],[9,3.6]]);E(sh(cap,-.12),6,3.8,4.6,1)}
  else{PG(cap,[[2.9,3.8],[3.4,1.6],[6,.8],[8.6,1.6],[9.1,3.8]]);const bc=sh(cap,-.18);if(d==='d')E(bc,6,3.9,3.9,.9);else if(d==='u')E(bc,6,3.6,3,.5);else E(bc,8.7,3.6,2.5,.75)}
  fl=false;
}
function drawPlayer(sx,sy){
  const d=facing(pl.dx,pl.dy),b=pl.moving&&Math.floor(pl.anim*7)%2;
  drawPerson(sx,sy,d,b,lookOpts());
  bx=sx-6*p;by=sy-22*p;fl=d==='l';fw=12;
  if(toolIs('Rifle')&&mode==='foot'){if(d==='l'||d==='r'){LN('#5a3a22',1.4,[[3,11.4],[8,11.4]]);LN('#3a3a3a',.8,[[8,11.2],[14,11]])}else LN('#3a3a3a',.8,[[9.6,13],[9.8,4]])}
  if(pl.swing>0&&mode==='foot'){const up=pl.swing>.12;LN('#8a5a2e',.9,up?[[8.5,10],[9.5,2]]:[[8.5,10],[11,17]]);E('#a0a6ae',up?9.8:11.2,up?2:17.2,1.6,1)}
  fl=false;
}
function drawTruck(sx,sy,h,dirt){
  if(sledOn())return drawSled(sx,sy,h);
  const dx=Math.cos(h),dy=Math.sin(h),side=Math.abs(dx)>=Math.abs(dy)*.8;
  const red='#a33a2e',dr='#83291f',prim='#9a988c',glass='#8fb6c8';
  if(side){bx=sx-16*p;by=sy-19*p;fl=dx<0;fw=32;
    SHD(16,18.4,14.5,1.9);RR('#262626',4,11,24,1.6,.6,0);RR(red,1.4,7.4,29.2,5.4,1.6);RR(dr,1.8,5.4,10.6,2.8,.6);LN(sh(red,-.3),.4,[[2,6.2],[12,6.2]],.6);
    PG(red,[[11.6,8],[12.4,1.6],[19.6,1.2],[23.2,6.8],[23.2,8]]);PG(glass,[[13.4,6.5],[13.9,2.6],[19.2,2.4],[21.7,6.5]],.3);LN('#eaf6fa',.5,[[15,3.1],[16.4,5.6]],.8);
    RR(prim,22.4,6.2,8.4,2.8,1.2);RR('#d8d8d8',29.6,7.8,2,4.2,.7);RR('#6a6a6a',.1,8.6,1.8,3,.6);E('#fff2c0',30.2,8.1,.7,.8,0,0);E('#e0782a',1.4,8.3,.5,.6,0,0);
    if(S&&S.canoeOnTruck){PG('#2e7a4c',[[-4,2.4],[22,2.4],[20,5.2],[-2,5.2]]);LN('#b8925a',.5,[[-4,2.4],[22,2.4]]);LN('#333',.35,[[4,2.4],[5,7]]);LN('#333',.35,[[16,2.4],[15,6]])}
    for(const wx of[7,24.8]){E('#1d1d1d',wx,15,3.9,3.9);E('#3a3a3a',wx,15,2.6,2.6,0,0);E('#a2a2a2',wx,15,1.4,1.4,0,0)}
    if(dirt>.05){const a=pc.globalAlpha;pc.globalAlpha=a*Math.min(.9,dirt);E('#5e4128',16,11.5,14,1.6,0,0);E('#5e4128',7,14,4.2,3.4,0,0);E('#5e4128',24.8,14,4.2,3.4,0,0);E('#6e4e30',5,8.6,2.4,1,0,0);E('#6e4e30',20,9.4,3,1,0,0);pc.globalAlpha=a}
  }else{bx=sx-10*p;by=sy-26*p;fl=false;fw=20;
    SHD(10,25.4,10,2);for(const[wx,wy]of[[1.2,7],[18.8,7],[1.2,20],[18.8,20]])RR('#1d1d1d',wx-1.6,wy-3.6,3.2,7.2,1.2);
    RR(red,2,1,16,25,3);
    if(S&&S.canoeOnTruck){const cy0=dy>0?-4:6;PG('#2e7a4c',[[10,cy0],[13,cy0+3],[13,cy0+20],[10,cy0+23],[7,cy0+20],[7,cy0+3]])}
    if(dy>0){RR(dr,4,1.8,12,6.4,1);RR(sh(red,.08),4,8.6,12,4.6,1.4);RR(glass,4.2,13,11.6,3,1);RR(prim,3.2,16.6,13.6,8.6,2);E('#fff2c0',4.6,25,1.4,.7,0,0);E('#fff2c0',15.4,25,1.4,.7,0,0)}
    else{RR(prim,3.2,1,13.6,8.6,2);RR(glass,4.2,9.8,11.6,3,1);RR(sh(red,.08),4,12.8,12,4.6,1.4);RR(dr,4,17.8,12,6.8,1);E('#e05030',4.6,25.4,1.4,.6,0,0);E('#e05030',15.4,25.4,1.4,.6,0,0)}
    if(dirt>.05){const a=pc.globalAlpha;pc.globalAlpha=a*Math.min(.9,dirt);E('#5e4128',10,21,8,3.4,0,0);E('#5e4128',3,8,1.6,4,0,0);E('#5e4128',17,14,1.6,4,0,0);pc.globalAlpha=a}
  }
  fl=false;
}
function drawCanoe(sx,sy,dx,dy,rider){
  const side=Math.abs(dx)>=Math.abs(dy),pa=Math.sin(T*6)*(pl.moving&&rider?2:0);
  if(side){bx=sx-13*p;by=sy-6*p;fl=dx<0;fw=26;
    const a=pc.globalAlpha;pc.globalAlpha=a*.3;pc.fillStyle='#1d4a60';pc.beginPath();pc.ellipse(X(13),Y(6.2),13*p,1.6*p,0,0,6.283);pc.fill();pc.globalAlpha=a;
    PG('#2e7a4c',[[0,2.6],[26,2.6],[23,5.6],[3,5.6]]);LN('#b8925a',.6,[[0,2.6],[26,2.6]]);RR('#205a38',3.5,2.9,19,1.2,.5,0);
    if(rider){RR('#b4352c',10.8,-4,5.2,6.4,1.6);E('#e3b08a',13.4,-6.6,2,2.1);PG('#6b4a2b',[[11.8,-6],[15,-6],[14.6,-4.2],[12.2,-4.2]]);PG('#f07a22',[[11.4,-7.4],[12,-9],[14.8,-9],[15.4,-7.4]]);LN('#8a5a2e',.7,[[8+pa,-5],[8+pa*.6,5]]);E('#8a5a2e',8+pa*.6,5.4,.9,1.6);if(pl.sip>0){RR('#c9d0d8',15.4,pl.sip>1.8?-9:-3,1.6,2.6,.4);RR('#2e5fa8',15.4,pl.sip>1.8?-8.4:-2.4,1.6,.9,.2,0)}}
  }else{bx=sx-4*p;by=sy-14*p;fl=false;fw=8;
    PG('#2e7a4c',[[4,0],[7.4,4],[7.4,22],[4,26],[.6,22],[.6,4]]);LN('#b8925a',.5,[[4,0],[7.4,4],[7.4,22],[4,26],[.6,22],[.6,4],[4,0]]);
    if(rider){E('#b4352c',4,13,2.8,3.2);E('#e3b08a',4,10,1.9,1.9);E('#f07a22',4,9.2,1.9,1.2);LN('#8a5a2e',.7,[[-2,12+pa],[10,12+pa]])}
  }
  fl=false;
}
function drawDeer(a,sx,sy){
  const elk=a.k==='elk',sc=elk?1.3:1,op=p;p=op*sc;
  bx=sx-8*p;by=sy-13*p;fl=a.fx<0;fw=16;
  const body=elk?'#a87c4c':'#87603a',back=sh(body,-.22),leg=elk?'#4a3220':'#6a4a2c',belly=elk?'#d8bf8c':'#c8ab84',mane=elk?'#4a3020':body,hoof='#1e1610';
  SHD(7.6,12.7,6.6,1.2);
  if(a.dead){PG(body,[[2,9.6],[4,8.2],[9,8],[11.4,9],[11,11],[6,11.6],[2.4,11]]);E(belly,6.6,10.8,3.6,.7,0,0);LN(leg,.5,[[4,10.8],[2.4,12.6]]);LN(leg,.5,[[5,11],[3.8,12.9]]);LN(leg,.5,[[9.4,10.8],[11,12.7]]);LN(leg,.5,[[10.2,10.6],[12,12.4]]);PG(mane,[[10.6,9],[12.4,8.6],[14.6,10],[13,11]]);PG(elk?'#5a3e26':body,[[13.6,9.4],[16.2,10.2],[16.4,11],[14,11]]);E('#1a120c',16.3,10.6,.35,.3,0,0);if(a.buck){LN('#e8dcb8',.38,[[13.8,9.4],[13,7],[14.6,5.4]]);LN('#e8dcb8',.3,[[13.3,7.6],[12,6.4]])}p=op;fl=false;return}
  const mv=a.sp>.3,ph=a.anim*8,s1=mv?Math.sin(ph)*1.1:0,s2=mv?Math.sin(ph+Math.PI)*1.1:0,bob=mv?Math.abs(Math.sin(ph))*.25:0;
  by-=bob*p;
  // far legs
  const hind=(x,s,c)=>{LN(c,.75,[[x,8.2],[x-.9+s*.3,10.4]]);LN(c,.45,[[x-.9+s*.3,10.4],[x-.5+s,12.7]]);E(hoof,x-.4+s,12.75,.35,.22,0,0)};
  const fore=(x,s,c)=>{LN(c,.55,[[x,8.6],[x+.2+s*.4,10.7]]);LN(c,.42,[[x+.2+s*.4,10.7],[x+s*.9,12.7]]);E(hoof,x+.1+s*.9,12.75,.35,.22,0,0)};
  hind(4.2,s2,sh(leg,-.2));fore(10.6,s1,sh(leg,-.2));
  // body
  PG(body,[[1.8,5.6],[3.2,4.6],[6.4,4.9],[9.4,4.6],[11,5],[12,6.6],[11.6,8.6],[10,9.2],[7.4,9.3],[5,9],[3,8.8],[1.8,7.6],[1.4,6.4]]);
  PG(back,[[1.8,5.6],[3.2,4.6],[6.4,4.9],[9.4,4.6],[11,5],[10.6,5.9],[6.4,5.8],[3,5.7]],0);
  E(belly,7,8.7,3.2,.55,0,0);E(sh(body,-.08),3.4,6.8,2.2,2.3,0,0);E(sh(body,.06),10.2,6.6,1.6,2,0,0);
  if(elk){E('#e2cda0',2.3,6.6,1.5,2,0,0);E('#6a4a30',1.5,5.6,.5,.6,0,0)}else{E('#2a1e16',1.6,5.8,.65,1.1,.3,0);E('#efe6d2',1.8,7,.45,.6,0,0)}
  // near legs
  hind(3.4,s1,leg);fore(9.8,s2,leg);
  // neck & head
  if(elk){PG(mane,[[9.6,5.2],[11.2,1.8],[13,1.4],[13.4,3.8],[12.4,7.8],[10.6,7.4]]);for(let i=0;i<4;i++)LN(sh(mane,-.2),.25,[[11+i*.5,6.6+i*.3],[11.4+i*.5,8+i*.2]],.7)}
  else PG(body,[[9.8,5],[11.4,2],[13,1.6],[13,3.8],[12.2,6.8]]);
  const hc=elk?'#5a3e26':sh(body,.04);
  PG(hc,[[12,.9],[13.8,.9],[16.2,2.3],[16.2,3.1],[14.4,3.3],[12.6,3]]);
  E(elk?'#3a2818':'#2a2a2a',16.1,2.8,.45,.38,0,0);E(elk?'#7a5a3a':'#e8e0cc',14.8,3.15,.9,.3,0,0);
  E('#0e0a08',13.7,1.7,.32,.3,0,0);E('#ffffff',13.6,1.6,.08,.08,0,0);
  if(!elk)E('#efe6d2',12.8,4,.7,.5,0,0);
  // ears
  const ear=elk?'#5a3e26':sh(body,-.05);PG(ear,[[12.4,1.1],[10.4,-.3],[11,-.8],[13,.6]]);PG('#c8a888',[[12.2,1],[11,-.2],[11.3,-.4],[12.6,.7]],0);
  // antlers
  const ant='#e4d6b2';
  if(elk&&a.buck!==false){LN(ant,.5,[[12.8,.7],[12,-1.6],[10.6,-3.4],[9,-5.6]]);LN(ant,.45,[[13.4,.6],[13.6,-1.8],[12.6,-3.8],[11.2,-6]]);for(const[x,y,dx,dy]of[[12.4,-.6,1.4,-.6],[11.4,-2.4,1.4,-.8],[10.2,-4,.8,-1.2],[13.6,-.8,1.4,-.4],[13.2,-2.6,1.4,-.9],[12.2,-4.4,1,-1.2]])LN(ant,.3,[[x,y],[x+dx,y+dy]])}
  else if(!elk&&a.buck){const n=a.pts||1;LN(ant,.38,[[13.1,.7],[12.7,-.9],[13.4,-2.4],[14.8,-3]]);if(n>1)LN(ant,.3,[[12.9,-.4],[11.8,-1.6]]);if(n>2)LN(ant,.3,[[13.6,-2.4],[13.6,-3.8]]);if(n>3)LN(ant,.28,[[14.4,-2.8],[15,-4]]);LN(sh(ant,-.15),.32,[[13.6,.6],[13.6,-.8],[14.4,-2]],.8)}
  p=op;fl=false;
}
function drawSquatch(s,sx,sy){
  bx=sx-8*p;by=sy-32*p;fl=s.fx<0;fw=16;
  const fur='#4b3526',dkf='#33241a',lt='#7a5a3e',mv=s.sp>.2,ph=s.anim*5,sw=mv?Math.sin(ph)*1.4:0,st=mv?Math.sin(ph):0;
  SHD(8,31.2,6.2,1.5);
  RR(dkf,3.8,20,3.6,11-(st>0?1:0),1.7);RR(dkf,8.6,20,3.6,11-(st<0?1:0),1.7);E('#2a1d14',5.4,31-(st>0?1:0),2.4,.9);E('#2a1d14',10.6,31-(st<0?1:0),2.4,.9);
  RR(fur,.7,9.6+sw,3,15.4,1.5);PG(fur,[[3,9.2],[13,9.2],[12.6,22.6],[3.4,22.6]]);E(fur,8,9.4,5.6,3.2);E(sh(fur,-.15),4.6,15,1.8,6,0,0);
  RR(fur,12.3,9.6-sw,3,15.4,1.5);E('#2a1d14',2.2,25+sw,1.4,1.1);E('#2a1d14',13.8,25-sw,1.4,1.1);
  E(fur,8,4.8,3.1,3.5);E(dkf,8,2.2,2.1,1.4);E('#2c2018',8.9,5.4,1.9,1.8);E('#1a120c',9.4,4.7,.9,.35,0,0);
  for(let i=0;i<9;i++){const x=3.6+hash(i,3)*8.6,y=10+hash(i,7)*11;LN(lt,.25,[[x,y],[x+.3,y+1.6]],.6)}
  if(s.eat)RR('#f2a0c0',10,16,4.4,3,.6);
  fl=false;
}
function drawStore(sx,sy){
  if(typeof drawStoreArt==='function')return drawStoreArt(sx,sy); // js/mountain-towns.js
  bx=sx-56*p;by=sy-80*p;fl=false;fw=112;const night=dark()>.3;
  RR('#5a3a24',-3,72,118,8,1);RR('#8c5c36',0,14,112,60,1);for(let y=18;y<74;y+=4)LN('#6e4528',.35,[[0,y],[112,y]],.6);
  PG('#4a2618',[[-5,15],[56,-3],[117,15]]);for(let i=1;i<5;i++)LN('#5e3322',.5,[[-5+i*15.25,15-i*4.5],[117-i*15.25,15-i*4.5]],.5);
  RR('#2f4b30',22,18,68,15,1.5);LN('#f3dc8f',.4,[[24,20],[88,20]],.8);LN('#f3dc8f',.4,[[24,31],[88,31]],.8);
  pc.fillStyle='#f3dc8f';pc.font=`${Math.max(5,Math.round(8.4*p))}px 'Alfa Slab One',serif`;pc.textAlign='center';pc.textBaseline='middle';pc.fillText('COUGAR STORE',bx+56*p,by+25.8*p);
  const wc=night?'#ffd97a':'#a8cad8';for(const wx of[13,75]){RR('#3a2412',wx,40,26,20,1);RR(wc,wx+2,42,22,16,.5,0);LN('#3a2412',.8,[[wx+13,42],[wx+13,58]])}
  RR('#3a2412',48,40,16,34,1);RR('#5c3c22',50,42,12,32,.5);E('#d8b070',59.2,58,.7,.7,0,0);
  RR('#5a3a22',-2,46,3,28,.5);RR('#5a3a22',111,46,3,28,.5);RR('#b73a2c',88,60,10,13,1);RR('#eeeeee',89.2,62,7.6,2.6,.5,0);
}
function drawObj(o,sx,sy){
  if(o.draw){o.draw(o,sx,sy);return}
  if(drawObjX(o,sx,sy))return;
  switch(o.t){
    case'tent':if(campTentGone())break;if(act()===1&&!ST().tentUp){bx=sx-8*p;by=sy-5*p;fl=false;fw=16;SHD(8,4.6,7,1);RR('#3f7a3a',1,0,14,5,2.4);LN('#2c5c2c',.4,[[5,0],[5,5]]);LN('#2c5c2c',.4,[[10,0],[10,5]]);break}bx=sx-14*p;by=sy-17*p;fl=false;fw=28;SHD(14,16.4,14,2);PG('#3f7a3a',[[14,1.4],[27.4,16.4],[.6,16.4]]);PG('#2c5c2c',[[14,1.4],[.6,16.4],[8,16.4]],0);PG('#1d3a1d',[[14,6.4],[17.6,16.4],[10.4,16.4]]);LN('#5c9a4c',.5,[[14,1.4],[14,6.4]]);break;
    case'fire':{bx=sx-8*p;by=sy-14*p;fl=false;fw=16;if(act()===1&&!ST().fireLit){SHD(8,12.6,7,1.4);for(const[x,y]of[[2.2,11.6],[5,13],[9,13.2],[12.6,11.8],[7.5,10.2]])E('#8a8a8a',x,y,1.6,1.1);break}
      const fv=fireLv(),fs=.55+fv*.13,fk=Math.sin(T*11)*.6,fk2=Math.cos(T*7.3)*.5;
      SHD(8,12.6,7,1.4);E('#2a1a10',8,11.6,5.6,1.6,0,0);for(const[x,y]of[[2.2,11.6],[5,13],[9,13.2],[12.6,11.8],[7.5,10.2]])E('#8a8a8a',x,y,1.6,1.1);
      const nl=Math.min(6,2+Math.floor(fv/2));for(let i=0;i<nl;i++){const a_=i/nl*3.14;LN(i%2?'#4a2e1a':'#5a3a22',1.2,[[8-Math.cos(a_)*4.6,11.4+Math.sin(a_)*.6],[8+Math.cos(a_)*4.6,10.6-Math.sin(a_)*.6]])}
      E('#e8501a',8,11,3.6,.9,0,0);
      const op=p,ox_=sx,oy_=sy-1.4*op;p=op*fs;bx=ox_-8*p;by=oy_-13*p;
      PG('#f08a2a',[[4.2,12.6],[5.4,7+fk],[7,9],[8+fk2,4.2],[9.4,8.6],[10.8,6.6-fk],[11.8,12.6]],.2);PG('#ffcf5a',[[5.8,12.6],[7,9.6],[8.2+fk*.5,6.6],[9.6,10],[10.4,12.6]],0);E('#fff2b0',8.2,11.6,1.1,.9,0,0);
      if(fv>6){PG('rgba(240,110,30,.85)',[[3,12.6],[3.6,8.4+fk2],[5,10]],0);PG('rgba(240,110,30,.85)',[[13,12.6],[12.2,8+fk],[11,10]],0)}
      if(Math.sin(T*5)>.6-fv*.05)E('#ffcf6a',9+fk*2,2-fv*.2,.3,.3,0,0);p=op;break}
    case'dale':if(ST())break;bx=sx-8*p;by=sy-18*p;fl=false;fw=16;RR('#3a6fb0',2,9,12,2.2,.6);LN('#d8d8d8',.5,[[2.4,9],[2.4,18]]);LN('#d8d8d8',.5,[[13.6,9],[13.6,18]]);RR('#3a6fb0',3,3.8,10,1.6,.4);RR('#3a6fb0',3,6,10,1.6,.4);drawPerson(sx,sy-1,'d',0,{shirt:'#c8b98c',plaid:'#a8986c',pants:'#3f5f8f',beard:'#ececec',hair:'#d0d0d0',cap:'#2e5a2e'});break;
    case'darlene':drawPerson(sx,sy,'d',0,{shirt:'#d06a98',plaid:'#b25484',pants:'#3f5c86',hair:'#c24e2c',bun:1,apron:'#3a7a4a'});break;
    case'store':drawStore(sx,sy);break;
    case'bldg':drawBldg(o.b,sx,sy);break;
    case'lodgedoor':break;
    case'pump':bx=sx-4*p;by=sy-19*p;fl=false;fw=8;SHD(4,18.4,5,1.2);RR('#c43b2a',0,3.6,8,14.6,1.4);RR('#efefef',0,1.4,8,3.4,1.2);RR('#222',2,6,4,3,.5,0);E('#ffb040',3,7.4,.4,.4,0,0);LN('#222',.6,[[8,7],[9.2,9],[9,15]]);break;
    case'board':bx=sx-8*p;by=sy-16*p;fl=false;fw=16;SHD(8,15.6,7,1.2);RR('#5a3a22',2,8,1.6,8,.5);RR('#5a3a22',12.4,8,1.6,8,.5);RR('#a8804a',-.4,1,16.8,10,1);RR('#f4ecd8',1.2,2.4,4,3.4,.2,0);RR('#f4ecd8',6.4,3,4,3.4,.2,0);RR('#ffe08a',11.4,2.2,3.4,3,.2,0);break;
    case'sign':case'view':bx=sx-8*p;by=sy-16*p;fl=false;fw=16;SHD(8,15.6,7,1.2);RR('#5a3a22',2,8,1.6,8,.5);RR('#5a3a22',12.4,8,1.6,8,.5);RR('#6b4423',-.4,1.4,16.8,9,1.2);
      if(o.t==='view'){E('#f3dc8f',5.4,5.6,1.7,1.7,0,0);E('#f3dc8f',10.6,5.6,1.7,1.7,0,0);RR('#f3dc8f',6.6,4.8,2.8,1.4,.4,0);if(S&&S.st.views[o.id])E('#8bc34a',14,3,1,1,0,0)}else{LN('#f3dc8f',.6,[[2,4.2],[14,4.2]]);LN('#f3dc8f',.6,[[2,6.8],[11,6.8]])}break;
    case'cave':bx=sx-12*p;by=sy-15*p;fl=false;fw=24;E('#3a3434',12,9,12,6.4);E('#4a4444',9,5,7,3.4,0,0);E('#0c0a0a',12,10.4,6,4.8,0,0);E('#000',12,11.6,4.2,3.4,0,0);break;
    case'log':if(mode==='sit')break;bx=sx-9*p;by=sy-6*p;fl=false;fw=18;SHD(9,5.6,9,1.2);RR('#6b4423',0,0,18,5,2.2);LN('#8a5a33',.5,[[1,1.2],[17,1.2]],.7);E('#c9a060',.9,2.5,.9,2.5);break;
  }
}
function drawEvidence(e,sx,sy){
  bx=sx-8*p;by=sy-8*p;fl=false;fw=16;const a=pc.globalAlpha;pc.globalAlpha=a*.85;
  if(e.k==='print'){for(const[x,y]of[[4.6,5.6],[10.8,9.6]]){E('#2f2416',x,y,1.6,3,0,0);for(let i=0;i<5;i++)E('#2f2416',x-1.6+i*.8,y-3.6-(i===0?.4:0),.4,.4,0,0)}}
  else if(e.k==='hair'){for(let i=0;i<6;i++)LN(i%2?'#4a3424':'#6a4c34',.35,[[5+i,7],[6+i*1.1,9.6]])}
  else if(e.k==='branch'){LN('#6b4a2b',.9,[[2,9],[10,8]]);LN('#6b4a2b',.6,[[10,8],[13,5]]);E('#e0c49a',10,8,.8,.8,0,0)}
  else{E('#4a3218',8,9,3,1.6);E('#5a3d22',8,7.6,2.2,1.2);E('#3a2612',8,6.6,1,.8)}
  pc.globalAlpha=a;if((T+e.ph)%2.4<.3){LN('#ffffff',.3,[[8,-2],[8,3]]);LN('#ffffff',.3,[[5.5,.5],[10.5,.5]])}fl=false;
}

