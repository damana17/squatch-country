// Rendering setup, watercolor ground, painted sprites
/* ---------- rendering setup ---------- */
let ts=48,p=3,dpr=1,bx=0,by=0,fl=false,fw=16,pc=ctx;
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.max(0,Math.min(r||0,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
// Art is drawn at full resolution. PX is only the thinnest line the world uses, so ink stays bold on every screen.
let PX=1;const pxSnap=Math.round,lnMin=()=>typeof fctx!=='undefined'&&pc===fctx?.9:Math.max(.8,Math.min(PX,p*.46));
const X=x=>bx+(fl?fw-x:x)*p,Y=y=>by+y*p;
const rgbC={};function rgb(h){if(rgbC[h])return rgbC[h];const n=parseInt(h.slice(1),16);return rgbC[h]=[n>>16&255,n>>8&255,n&255]}
const shC={};function sh(h,a){const k=h+a;if(shC[k])return shC[k];const c=rgb(h).map(v=>Math.round(clamp(a<0?v*(1+a):v+(255-v)*a,0,255)));return shC[k]=`rgb(${c[0]},${c[1]},${c[2]})`}
function wash(col,edge=.4){pc.fillStyle=col;pc.fill();if(edge){const a=pc.globalAlpha;pc.globalAlpha=a*Math.min(1,edge*2.2);pc.strokeStyle=col[0]==='#'?sh(col,-.66):col;pc.lineWidth=Math.max(lnMin(),p*.42);pc.lineJoin='round';pc.stroke();pc.globalAlpha=a}}
function E(col,x,y,rx,ry,rot=0,edge){pc.beginPath();pc.ellipse(X(x),Y(y),Math.max(.1,rx*p),Math.max(.1,ry*p),fl?-rot:rot,0,Math.PI*2);wash(col,edge)}
function PG(col,pts,edge){pc.beginPath();for(let i=0;i<pts.length;i++){const[x,y]=pts[i];i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y))}pc.closePath();wash(col,edge)}
function RR(col,x,y,w,h,r=1,edge){const x0=fl?fw-x-w:x;pc.beginPath();pc.roundRect(bx+x0*p,by+y*p,w*p,h*p,Math.max(0,r*p));wash(col,edge)}
function LN(col,w,pts,a=1){const o=pc.globalAlpha;pc.globalAlpha=o*a;pc.strokeStyle=col;pc.lineWidth=Math.max(lnMin()*.85,w*p);pc.lineCap='round';pc.lineJoin='round';pc.beginPath();for(let i=0;i<pts.length;i++){const[x,y]=pts[i];i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y))}pc.stroke();pc.globalAlpha=o}
function SHD(x,y,rx,ry){const a=pc.globalAlpha;pc.globalAlpha=a*.3;pc.fillStyle='#14202a';pc.beginPath();pc.ellipse(X(x),Y(y),rx*p,ry*p,0,0,Math.PI*2);pc.fill();pc.globalAlpha=a}

/* ---------- watercolor ground ---------- */
// Each trail as one smooth, gently wandering path: soft dirt edges, a worn tread down the middle, a few pebbles and roots
// a trail point is wet when it sits on water or a footbridge tile; the dirt stops at the bank and a footbridge carries it across
const trailWet=(x,y)=>{const ix=Math.floor(x),iy=Math.floor(y);return ix>=0&&iy>=0&&ix<W&&iy<H&&(TBR.has(iy*W+ix)||WATER(at(ix,iy)))};
function trailSplit(pts){const runs=[],br=[];let cur=[],last=null,wet=false;
  for(const q of pts){if(trailWet(q[0],q[1])){if(cur.length){runs.push(cur);cur=[]}if(!wet){wet=true;br.push([last,null])}}else{if(wet){wet=false;br[br.length-1][1]=q}cur.push(q);last=q}}
  if(cur.length)runs.push(cur);return{runs,br:br.filter(b=>b[0]&&b[1])}}
function trailPts(pts){const out=[];for(let i=0;i<pts.length-1;i++){const[ax,ay]=pts[i],[bx_,by_]=pts[i+1],L=Math.hypot(bx_-ax,by_-ay)||1,nx=-(by_-ay)/L,ny=(bx_-ax)/L,n=Math.max(2,Math.ceil(L/1.5));
  for(let k=0;k<n;k++){const t=k/n,x=ax+(bx_-ax)*t,y=ay+(by_-ay)*t,w=(vnoise(x*.35,y*.35)-.5)*(pts.camp?.25:.9)*(i===0&&k===0?0:1);out.push([x+.5+nx*w,y+.5+ny*w])}}
  const e=pts[pts.length-1];out.push([e[0]+.5,e[1]+.5]);return out}
let trailCache=null;
function trailPath(gc,pts,tx0,ty0,S_){gc.beginPath();const X=p_=>(p_[0]-tx0)*S_,Y=p_=>(p_[1]-ty0)*S_;gc.moveTo(X(pts[0]),Y(pts[0]));
  for(let i=1;i<pts.length-1;i++){const mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;gc.quadraticCurveTo(X(pts[i]),Y(pts[i]),(mx-tx0)*S_,(my-ty0)*S_)}
  const l=pts[pts.length-1];gc.lineTo(X(l),Y(l))}
function drawTrails(gc,tx0,ty0,S_,snow){
  if(!trailCache||trailCache.src!==TRAILS)trailCache={src:TRAILS,list:TRAILS.map(t=>{const r=trailPts(t);r.w=t.w||1;r.camp=t.camp;const sp=trailSplit(r);r.runs=sp.runs;r.br=sp.br;return r})};
  gc.lineCap='round';gc.lineJoin='round';
  const layers=snow?[[.8,'#9fb0c6',1],[.68,'#dfe6ee',1],[.22,'#c6d2e0',1]]:[[.8,'#33212c',1],[.735,'#c88c4c',1],[.63,'#e0a860',1],[.3,'#e8b46c',1]];
  // camp walks are raked gravel with a timber edge, not dirt
  const gravel=snow?layers:[[1,'#33212c',1],[.92,'#a8987c',1],[.78,'#ccbc9c',1],[.3,'#dacdb0',1]];
  for(const pts of trailCache.list)for(const[w,col,a]of(pts.camp?gravel:layers)){gc.globalAlpha=a;gc.strokeStyle=col;gc.lineWidth=w*S_*pts.w;for(const run of pts.runs){trailPath(gc,run,tx0,ty0,S_);gc.stroke()}}
  if(!snow)for(const pts of trailCache.list)if(pts.camp){for(let i=0;i<pts.length;i++)for(let k=0;k<3;k++){const[x,y]=pts[i],h=hash(Math.floor(x*7)+k*13,Math.floor(y*7)),h2=hash(i+k*31,11);gc.fillStyle=h<.5?'#7e7666':'#d8d0bc';gc.fillRect((x-tx0+(h-.5)*.55*pts.w)*S_,(y-ty0+(h2-.5)*.55*pts.w)*S_,S_*.05,S_*.05)}}
  else for(let i=0;i<pts.length;i++){const[x,y]=pts[i];if(trailWet(x,y))continue;const h=hash(Math.floor(x*3),Math.floor(y*3));if(h<.35){gc.globalAlpha=.7;gc.strokeStyle='#3c2c2c';gc.lineWidth=Math.max(.6,S_*.016);gc.beginPath();gc.ellipse((x-tx0+(h-.17)*.9)*S_,(y-ty0+(hash(i,7)-.5)*.4)*S_,S_*.045,S_*.028,0,h*9,h*9+4.4);gc.stroke()}
    else if(h>.93){gc.globalAlpha=1;gc.globalAlpha=.6;gc.strokeStyle='#5a3424';gc.lineWidth=Math.max(.6,S_*.022);gc.beginPath();gc.moveTo((x-tx0-.3)*S_,(y-ty0)*S_);gc.quadraticCurveTo((x-tx0)*S_,(y-ty0-.12)*S_,(x-tx0+.3)*S_,(y-ty0+.05)*S_);gc.stroke()}}
  gc.globalAlpha=1}
// A footbridge: a narrow plank deck with a rail and posts on each side, running along the trail from bank to bank
function drawFootbridges(gc,tx0,ty0,S_,snow){if(!trailCache)return;
  const C=snow?{ol:'#5a6a82',deck:'#e2e8ef',p1:'#cfd8e2',p2:'#f0f4f8',gap:'#8a98ab',rail:'#b4c0d0',post:'#8a98ab',sh:'rgba(40,60,90,.25)'}:{ol:'#2c1a0e',deck:'#a6764a',p1:'#96683e',p2:'#b48454',gap:'#4a2e18',rail:'#7a5230',post:'#4a2e1a',sh:'rgba(10,30,40,.3)'};
  gc.globalAlpha=1;gc.lineCap='butt';
  for(const t of trailCache.list)for(const[a,b]of t.br){const ax=(a[0]-tx0)*S_,ay=(a[1]-ty0)*S_,bx_=(b[0]-tx0)*S_,by_=(b[1]-ty0)*S_,L=Math.hypot(bx_-ax,by_-ay);if(L<S_*.3)continue;
    const dx=(bx_-ax)/L,dy=(by_-ay)/L,nx=-dy,ny=dx,e=S_*.2,x0=ax-dx*e,y0=ay-dy*e,len=L+2*e,hw=S_*.3,P=(u,v)=>[x0+dx*u+nx*v,y0+dy*u+ny*v];
    const ln=(u0,v0,u1,v1,col,w)=>{const A=P(u0,v0),B=P(u1,v1);gc.strokeStyle=col;gc.lineWidth=Math.max(.6,w);gc.beginPath();gc.moveTo(A[0],A[1]);gc.lineTo(B[0],B[1]);gc.stroke()};
    gc.fillStyle=C.sh;gc.beginPath();for(const[u,v]of[[0,-hw],[len,-hw],[len,hw],[0,hw]]){const q=P(u,v);gc.lineTo(q[0]+S_*.07,q[1]+S_*.11)}gc.closePath();gc.fill();
    ln(0,0,len,0,C.ol,hw*2+S_*.08);ln(0,0,len,0,C.deck,hw*2);
    const n=Math.max(4,Math.round(len/(S_*.16))),pw=len/n;for(let i=0;i<n;i++){ln((i+.5)*pw,-hw,(i+.5)*pw,hw,i%2?C.p1:C.p2,pw*.9);ln(i*pw,-hw,i*pw,hw,C.gap,Math.max(.6,S_*.012))}
    for(const s of[-1,1])ln(0,s*hw,len,s*hw,C.ol,Math.max(1,S_*.04));
    for(const u of[S_*.05,len-S_*.05])ln(u,-hw-S_*.05,u,hw+S_*.05,C.ol,S_*.08);
    for(const s of[-1,1]){const v=s*(hw+S_*.02);ln(S_*.05,v,len-S_*.05,v,C.ol,S_*.075);ln(S_*.05,v,len-S_*.05,v,C.rail,S_*.045);
      const np=Math.max(2,Math.round(len/(S_*.55))+1);gc.fillStyle=C.post;gc.strokeStyle=C.ol;gc.lineWidth=Math.max(.6,S_*.015);for(let k=0;k<np;k++){const q=P(S_*.05+k*(len-S_*.1)/(np-1),v);gc.beginPath();gc.arc(q[0],q[1],S_*.05,0,6.283);gc.fill();gc.stroke()}}}
  gc.lineCap='round'}
function paintPaths(gc,lay,tx0,ty0,S_){
  const snow_=typeof snowOn==='function'&&snowOn();
  if(typeof paintCampGround==='function')paintCampGround(gc,tx0,ty0,S_,snow_);
  gc.globalAlpha=1;
}
const FLOWX=new Float32Array(W*H),FLOWY=new Float32Array(W*H);
function buildFlow(){const lines=[LITTLE_WHITE_SALMON,PANTHER_CREEK,FALLS_CREEK,[[150,76],[130,75],[116,71],[102,70],[90,66],[78,63],[66,58],[56,55],[46,51],[36,47],[24,48],[12,45],[0,47]],[[182,70],[172,74],[162,78],[150,76]],WIND_RIVER,ROCK_CREEK];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=map[y*W+x];if(t===CR){FLOWX[y*W+x]=-1;FLOWY[y*W+x]=0;continue}if(t!==RV&&!(t===BR))continue;let bd=1e9,dx=0,dy=0;for(const L of lines)for(let i=0;i<L.length-1;i++){const[ax,ay]=L[i],[bx_,by_]=L[i+1],vx=bx_-ax,vy=by_-ay,l2=vx*vx+vy*vy,u=clamp(((x+.5-ax)*vx+(y+.5-ay)*vy)/l2,0,1),d=Math.hypot(ax+vx*u-x-.5,ay+vy*u-y-.5);if(d<bd){bd=d;const l=Math.sqrt(l2);dx=vx/l;dy=vy/l}}FLOWX[y*W+x]=dx;FLOWY[y*W+x]=dy}}
function drawFlow(x0,y0,x1,y1,ox,oy){
  ctx.lineCap='round';
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=y*W+x,t=map[i];
    if(t===LK||t===DP){if(hash(x*3,y*5)<.22){const ph=T*.5+hash(x,y)*6,u=(x+.2+Math.sin(ph)*.12)*ts+ox,v=(y+.3+hash(y,x)*.5)*ts+oy;ctx.globalAlpha=.35+Math.sin(ph*1.3)*.15;ctx.strokeStyle='#eaf6fa';ctx.lineWidth=Math.max(PX,p*.3);ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+ts*.22,v);ctx.stroke()}continue}
    if(t!==RV&&t!==CR)continue;const fx=FLOWX[i],fy=FLOWY[i];if(!fx&&!fy)continue;const sp=t===RV?.9:.35;
    for(let k=0;k<(t===RV?2:1);k++){if(hash(x*3+k*17,y*5)>.75)continue;const ph=(T*sp+hash(x+k*9,y*7))%1,off=(ph-.5)*1.1,lat=(hash(y+k,x*3)-.5)*.8,cx=x+.5+fx*off-fy*lat,cy=y+.5+fy*off+fx*lat,L=(t===RV?.38:.5)*ts;
      ctx.globalAlpha=Math.sin(ph*Math.PI)*(t===RV?.7:.45);ctx.strokeStyle=k?'#d8eef4':'#f4fbfd';ctx.lineWidth=Math.max(PX,p*(t===RV?.32:.26));ctx.beginPath();ctx.moveTo(cx*ts+ox-fx*L/2,cy*ts+oy-fy*L/2);ctx.lineTo(cx*ts+ox+fx*L/2,cy*ts+oy+fy*L/2);ctx.stroke()}}
  ctx.globalAlpha=1;
}
const GC={[PZ]:['#b9b2a0','#c3bcaa','#aea796'],[RL]:['#7b705f','#857a68','#6f6556'],[F]:['#4a8458','#4f8a5a','#437c54','#4d875a'],[G]:['#93bd50','#97c054','#8cb84c','#95be52'],[SH]:['#d2bc8e','#b5aa8e','#9c9076'],[LV]:['#423c3b','#4c4544','#383232'],[MD]:['#6b4e33','#76583a','#5e4430'],[TL]:['#8f7250','#9a7c58','#84684a'],[RD]:['#a59b82','#b0a68e','#978d76'],[RK]:['#66666e','#727279','#5a5a62'],[LK]:['#4a9cc0','#58a8c8','#4494b8'],[DP]:['#2f78a6','#3884b0','#2a6e9a'],[RV]:['#56a8cc','#66b4d4','#4c9ec4'],[CR]:['#2c74a4','#3680ae','#286a98'],[BR]:['#8a6038','#94683e','#7e5832'],[DK]:['#9a6a3a','#a2723f','#8c6034']};
const GR={[PZ]:.72,[RL]:.7,[F]:.8,[G]:.8,[SH]:.78,[LV]:.8,[MD]:.8,[TL]:.62,[RD]:.75,[RK]:.75,[LK]:.8,[DP]:.82,[RV]:.78,[CR]:.82,[BR]:.7,[DK]:.7};
const GA={[PZ]:.95,[RL]:.9,[F]:1,[G]:1,[SH]:.75,[LV]:.8,[MD]:.85,[TL]:.32,[RD]:.45,[RK]:.85,[LK]:.92,[DP]:.88,[RV]:.95,[CR]:.95,[BR]:1,[DK]:1};
const GF={[PZ]:.7,[RL]:.6,[F]:.9,[G]:.9,[SH]:.55,[LV]:.55,[MD]:.55,[RK]:.5,[CR]:.65,[LK]:.62,[DP]:.6,[RV]:.62,[BR]:.62,[DK]:.62,[RD]:.3,[TL]:.0};
const LAYERS=[F,G,SH,LV,MD,LK,DP,RV,CR,BR,DK,TL,RD,RK,PZ,RL];
const h3=(x,y,k)=>hash(x*7+k*131+3,y*13-k*71+5);
const gT=t=>t===TR||t===TL?F:t===BU||t===BD||t===OR?G:t===CV?LV:t;
const rgbaS=(h,a)=>{const c=rgb(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
/* Each kind of ground is one region with a clean edge. A kind's region covers its own tiles and every tile
   higher in GORD, so there are never gaps; the tile grid is smoothed and wobbled a little, then traced. */
const GORD=[F,G,SH,LV,MD,RK,PZ,RL,DK,RV,CR,LK,DP],GORI=new Int8Array(NTILE).fill(0);GORD.forEach((t,i)=>GORI[t]=i);GORI[RD]=GORI[TL]=0;
const GRIM={[SH]:'#2e2030',[LV]:'#171018',[MD]:'#2a1a1c',[RK]:'#241c2c',[PZ]:'#4a3c40',[RL]:'#2e2030',[DK]:'#2a1a1c',[RV]:'#1e2c52',[CR]:'#182448',[LK]:'#1e2c52',};
const GPAT={[SH]:['#c4ac7c','#e0cc9e'],[LV]:['#383231','#4e4745'],[MD]:['#5c422c','#7a5a3a'],[RK]:['#58585f','#76767e'],[RV]:['#4898c0','#78c0da'],[CR]:['#266696','#3e88b4'],[LK]:['#3e8eb4','#66b2ce'],[DP]:['#286c9a','#3c86b2']};
const GSNOW=t=>t===LK?'#d9e7ef':t===DP?'#c9dde8':t===RV||t===CR?null:t===PZ||t===RL||t===DK?'#e6e9ee':t===RK||t===LV?'#dfe4ea':'#f1f5f9';
const gMix=(a,b,k)=>{const x=rgb(a),y=rgb(b),c=[0,1,2].map(i=>Math.round(x[i]+(y[i]-x[i])*k));return'#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
function groundField(x0,y0,n,m,q,f){// f at tile corners of a (n*q+1) x (m*q+1) grid
  const A=new Float32Array((n*q+1)*(m*q+1));for(let j=0;j<=m*q;j++)for(let i=0;i<=n*q;i++)A[j*(n*q+1)+i]=f(x0+i/q,y0+j/q);return A}
// trace everything above zero into the current path; edges:1 traces only the outline
function groundTrace(gc,A,n,m,q,ox,oy,S_,edges){
  const w=n*q+1,c=S_/q;
  for(let j=0;j<m*q;j++){const y0=oy+j*c;let run=-1;
    for(let i=0;i<=n*q;i++){let full=0,a,b,d,e;if(i<n*q){a=A[j*w+i];b=A[j*w+i+1];d=A[(j+1)*w+i+1];e=A[(j+1)*w+i];full=a>0&&b>0&&d>0&&e>0}
      if(full){if(run<0)run=i;continue}
      if(run>=0){if(!edges)gc.rect(ox+run*c,y0,(i-run)*c,c);run=-1}
      if(i===n*q||(a<=0&&b<=0&&d<=0&&e<=0))continue;
      const x0=ox+i*c,P=[[x0,y0,a],[x0+c,y0,b],[x0+c,y0+c,d],[x0,y0+c,e]],poly=[],cr=[];
      for(let k=0;k<4;k++){const u=P[k],v=P[(k+1)&3];if(u[2]>0)poly.push(u);if(u[2]>0!==v[2]>0){const t=u[2]/(u[2]-v[2]),pt=[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t];poly.push(pt);cr.push(pt)}}
      if(edges){for(let k=0;k+1<cr.length;k+=2){gc.moveTo(cr[k][0],cr[k][1]);gc.lineTo(cr[k+1][0],cr[k+1][1])}}
      else{gc.moveTo(poly[0][0],poly[0][1]);for(let k=1;k<poly.length;k++)gc.lineTo(poly[k][0],poly[k][1]);gc.closePath()}}}}
const GWOB=(x,y)=>(vnoise(x*1.35+9,y*1.35+31)-.5)*.46+(vnoise(x*3.1+70,y*3.1+5)-.5)*.2;
function paintGround(c,tx0,ty0,tw,th,S_){
  const gc=c.getContext('2d'),snow=typeof snowOn==='function'&&snowOn(),q=S_<20?3:6;gc.globalAlpha=1;
  const col=(t,k)=>{const b=snow&&GSNOW(t);return b?gMix(k,b,t===LK||t===DP?.94:.9):k};
  gc.fillStyle=col(F,GC[F][0]);gc.fillRect(0,0,c.width,c.height);
  const lay=[];for(let y=ty0-2;y<ty0+th+2;y++)for(let x=tx0-2;x<tx0+tw+2;x++){if(x<0||y<0||x>=W||y>=H)continue;lay.push(x,y,gT(map[y*W+x]))}
  // kind of ground under a tile; roads, trails and bridges take whatever is around them
  const mem=new Map(),kind=(x,y)=>{x=clamp(x,0,W-1);y=clamp(y,0,H-1);const id=y*W+x;let v=mem.get(id);if(v!==undefined)return v;const t=gT(map[id]);
    if(t===RD||t===TL||t===BR){let best=0,bn=-1;const cnt={};for(let r=1;r<3&&bn<0;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const X_=x+dx,Y_=y+dy;if(X_<0||Y_<0||X_>=W||Y_>=H)continue;const u=gT(map[Y_*W+X_]);if(u===RD||u===TL||u===BR||u===PZ||u===DK||u===RL)continue;const wt=t===BR&&(u===RV||u===CR||u===LK||u===DP)?9:1;cnt[u]=(cnt[u]||0)+wt;if(cnt[u]>bn){bn=cnt[u];best=GORI[u]}}v=best}
    else v=GORI[t];mem.set(id,v);return v};
  // chunks of the whole map are traced in blocks so nothing gets too big
  const B=10;for(let by0=0;by0<th;by0+=B)for(let bx0=0;bx0<tw;bx0+=B){const n=Math.min(B,tw-bx0),m=Math.min(B,th-by0),ax=tx0+bx0,ay=ty0+by0,has=new Set();
    for(let y=ay-1;y<=ay+m;y++)for(let x=ax-1;x<=ax+n;x++)has.add(kind(x,y));
    const hardK=(x,y)=>{const g=GORD[kind(x,y)];return g===PZ||g===RL||g===DK};
    // pavement, rails and docks have straight edges: no wobble next to them
    let anyHard=false;for(const k of has){const g=GORD[k];if(g===PZ||g===RL||g===DK)anyHard=true}
    const calm=(x,y)=>{if(!anyHard)return 1;const u=Math.floor(x-.5),v=Math.floor(y-.5);return hardK(u,v)||hardK(u+1,v)||hardK(u,v+1)||hardK(u+1,v+1)?0:1};
    const wob=groundField(ax,ay,n,m,q,(x,y)=>GWOB(x,y)*calm(x,y)+.02),w=n*q+1,ox=bx0*S_,oy=by0*S_;gc.save();if(tw>B||th>B){gc.beginPath();gc.rect(ox,oy,n*S_,m*S_);gc.clip()}
    const top=Math.max(...has);
    for(let k=1;k<=top;k++){if(!has.has(k))continue;const t=GORD[k];
      const A=groundField(ax,ay,n,m,q,(x,y)=>{const u=x-.5,v=y-.5,iu=Math.floor(u),iv=Math.floor(v),fu=u-iu,fv=v-iv,g=(a,b)=>kind(a,b)>=k?1:0;return(g(iu,iv)*(1-fu)+g(iu+1,iv)*fu)*(1-fv)+(g(iu,iv+1)*(1-fu)+g(iu+1,iv+1)*fu)*fv-.5}),hard=t===PZ||t===DK||t===RL;
      for(let i=0;i<A.length;i++)A[i]+=wob[i];
      const wat=t===RV||t===CR||t===LK||t===DP;gc.lineCap='round';gc.lineJoin='round';
      gc.fillStyle=col(t,GC[t][0]);gc.beginPath();groundTrace(gc,A,n,m,q,ox,oy,S_);gc.fill();
      // two flat tones inside, as clean shapes
      const pat=GPAT[t];if(pat)for(const z of[0,1]){const A2=new Float32Array(A.length);for(let j=0;j<=m*q;j++)for(let i=0;i<=n*q;i++){const x=ax+i/q,y=ay+j/q;A2[j*w+i]=Math.min(A[j*w+i]-(wat?.12:.06),wat?(vnoise(x*.55+z*50,y*1.7+z*20)-.64)*2:(vnoise(x*.42+z*50+t*7,y*.42+z*20)-.6)*2)}gc.fillStyle=col(t,pat[z]);gc.beginPath();groundTrace(gc,A2,n,m,q,ox,oy,S_);gc.fill()}
      if(wat&&t!==DP){// a bright line just inside the bank
        const A3=A.map(v=>v-.17);gc.strokeStyle=snow?'#eef5fa':t===RV?'#c8ecf4':'#9cd4e4';gc.lineWidth=Math.max(S_===chunkS?PX:.7,S_*.035);gc.beginPath();groundTrace(gc,A3,n,m,q,ox,oy,S_,1);gc.stroke()}
      if(GRIM[t]){gc.strokeStyle=snow?gMix(GRIM[t],'#7f93ad',.5):GRIM[t];gc.lineWidth=Math.max(S_===chunkS?PX:.8,S_*.034);gc.beginPath();groundTrace(gc,A,n,m,q,ox,oy,S_,1);gc.stroke()}
      // grass: blades hang over the edge
      if(t===G&&!snow&&S_>=16){gc.strokeStyle='#2f7a44';gc.lineWidth=Math.max(S_===chunkS?PX*.8:.8,S_*.026);gc.beginPath();for(let j=0;j<m*q;j++)for(let i=0;i<n*q;i++){const a=A[j*w+i],b=A[(j+1)*w+i];if(a>0!==b>0&&h3(ax*q+i,ay*q+j,3)<.8){const x=ox+(i+.5)/q*S_,y=oy+(j+.5)/q*S_,L=S_*(.07+h3(ax*q+i,ay*q+j,4)*.07);gc.moveTo(x,y+S_*.02);gc.lineTo(x+(h3(ax*q+i,ay*q+j,5)-.5)*S_*.08,y-L)}}gc.stroke()}}
    gc.restore()}
  // trails: one smooth winding dirt path per trail route, under the roads and bridges
  drawTrails(gc,tx0,ty0,S_,snow);
  // roads: one smooth gravel bed with a hard shoulder, traced from how much road is close by
  if(lay.some((t,i)=>i%3===2&&(t===RD||t===BR))){const isR=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&(map[y*W+x]===RD||(map[y*W+x]===BR&&!TBR.has(y*W+x)));
    for(let by0=0;by0<th;by0+=B)for(let bx0=0;bx0<tw;bx0+=B){const n=Math.min(B,tw-bx0),m=Math.min(B,th-by0),ax=tx0+bx0,ay=ty0+by0,R_=[];for(let y=ay-2;y<ay+m+2;y++)for(let x=ax-2;x<ax+n+2;x++)if(isR(x,y))R_.push(x,y);if(!R_.length)continue;
      const set_=new Set();for(let i=0;i<R_.length;i+=2)set_.add(R_[i+1]*4096+R_[i]);
      const A=groundField(ax,ay,n,m,q,(x,y)=>{let g=0;const fx=Math.floor(x),fy=Math.floor(y);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(set_.has((fy+dy)*4096+fx+dx)){const u=x-fx-dx-.5,v=y-fy-dy-.5;g+=Math.exp(-(u*u+v*v)*1.39)}let pv=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(at(fx+dx,fy+dy)===PZ)pv=1;return(g-.84)*.8+(pv?0:GWOB(x*.7,y*.7)*.42)}),ox=bx0*S_,oy=by0*S_,lay_=(d,c)=>{gc.fillStyle=c;gc.beginPath();groundTrace(gc,A.map(v=>v+d),n,m,q,ox,oy,S_);gc.fill()};
      gc.globalAlpha=1;lay_(.062,snow?'#6a7898':'#2e2030');lay_(.03,snow?'#dfe5ec':'#bfa884');lay_(-.05,snow?'#e9edf2':'#d4be98');
      // bridges: a plank deck across the water, boards running with the river, a rail on each side
      let fx_=0,fy_=0,nb=0;for(let y=ay-5;y<ay+m+5;y++)for(let x=ax-5;x<ax+n+5;x++)if(at(x,y)===BR&&!TBR.has(y*W+x)){nb++;fx_+=Math.abs(FLOWX[y*W+x]);fy_+=Math.abs(FLOWY[y*W+x])}
      if(nb){const D=groundField(ax,ay,n,m,q,(x,y)=>{let g=0;const fx=Math.floor(x),fy=Math.floor(y);for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const t=at(fx+dx,fy+dy);if((t!==BR&&t!==RD)||(t===BR&&TBR.has((fy+dy)*W+fx+dx)))continue;const u=x-fx-dx-.5,v=y-fy-dy-.5;g+=Math.exp(-(u*u+v*v)*1.39)*(t===BR?1:-1)}return g}),mn=(d,e)=>A.map((v,i)=>Math.min(v+d,D[i]*.6+e)),tr=(F_,c_)=>{gc.fillStyle=c_;gc.beginPath();groundTrace(gc,F_,n,m,q,ox,oy,S_);gc.fill()};
        tr(mn(.14,.1),'#2c1a0e');tr(mn(.08,.06),snow?'#e6ebf0':'#8a5c34');tr(mn(-.04,.03),'#3a2414');const dk=mn(-.1,0);gc.save();gc.beginPath();groundTrace(gc,dk,n,m,q,ox,oy,S_);gc.clip();gc.fillStyle=snow?'#dde3ea':'#a6764a';gc.fillRect(ox,oy,n*S_,m*S_);
        const hz=fx_>fy_;for(let k=0;k<(hz?m:n)*4;k++){const u=(hz?oy:ox)+k*S_/4,id=(hz?ay:ax)*4+k;gc.fillStyle=snow?(h3(id,7,1)<.4?'#eef2f6':'#d2dae4'):['#a6764a','#96683e','#b48454'][Math.floor(h3(id,3,2)*3)];hz?gc.fillRect(ox,u,n*S_,S_/4):gc.fillRect(u,oy,S_/4,m*S_);gc.fillStyle=snow?'#9aa8ba':'#5a3a20';const lw=Math.max(S_===chunkS?PX:1,S_*.03);hz?gc.fillRect(ox,u,n*S_,lw):gc.fillRect(u,oy,lw,m*S_)}
        gc.restore()}}}
  drawFootbridges(gc,tx0,ty0,S_,snow);
  paintPaths(gc,lay,tx0,ty0,S_);
  for(let i=0;i<lay.length;i+=3){const x=lay[i],y=lay[i+1];if(x<tx0-1||y<ty0-1||x>tx0+tw||y>ty0+th)continue;const raw=map[y*W+x],t=lay[i+2],ox=(x-tx0)*S_,oy=(y-ty0)*S_,hh=k=>h3(x,y,k+20);
    const dab=(c,u,v,r,a)=>{gc.globalAlpha=a;gc.fillStyle=c;gc.beginPath();gc.arc(ox+u*S_,oy+v*S_,Math.max(S_===chunkS?PX*.6:0,r*S_),0,6.283);gc.fill()};
    const st=(c,u,v,u2,v2,w,a)=>{gc.globalAlpha=a;gc.strokeStyle=c;gc.lineWidth=Math.max(S_===chunkS?PX:.6,w*S_);gc.lineCap='round';gc.beginPath();gc.moveTo(ox+u*S_,oy+v*S_);gc.lineTo(ox+u2*S_,oy+v2*S_);gc.stroke()};
    // crisp details instead of smudges: grass tufts, clover, and real little flowers
    const tuft=(u,v,q,a)=>{gc.globalAlpha=.85;gc.strokeStyle=a;gc.lineCap='round';gc.lineWidth=Math.max(.6,S_*.02);const n=3+Math.floor(hh(51)*3);gc.beginPath();for(let k=0;k<n;k++){const e=k-(n-1)/2,l=(.07+hh(52+k)*.08)*q;gc.moveTo(ox+(u+e*.028)*S_,oy+v*S_);gc.quadraticCurveTo(ox+(u+e*.038)*S_,oy+(v-l*.6)*S_,ox+(u+e*.062)*S_,oy+(v-l)*S_)}gc.stroke()};
    const flower=(u,v,c,m)=>{st('#3c6a3c',u,v,u+.01,v+.12,.014,.85);for(let k=0;k<5;k++)dab(c,u+Math.cos(k*1.257)*.03,v+Math.sin(k*1.257)*.026,.022,1);dab(m,u,v,.016,1)};
    if(snow&&t!==RK&&t!==DK&&t!==RL){}else if(t===G){if(hh(1)<.5)tuft(.15+hh(2)*.7,.3+hh(3)*.6,.9+hh(4)*.5,'#2f7a44');if(hh(5)<.22)tuft(.15+hh(6)*.7,.3+hh(7)*.6,.8,'#2f7a44');
      const fl=h3(x>>2,y>>2,61);if(fl<.3&&hh(30)<.4){const c=[['#fbf8ee','#e8c030'],['#e8d24a','#c8962a'],['#b493e0','#f0e08a'],['#ee8a5a','#7a3a2a']][Math.floor(h3(x>>2,y>>2,62)*4)];flower(.2+hh(31)*.6,.2+hh(32)*.6,c[0],c[1]);if(hh(33)<.5)flower(.2+hh(34)*.6,.2+hh(35)*.6,c[0],c[1])}
      else if(hh(36)<.06)for(let k=0;k<3;k++)dab('#5c9c48',.4+Math.cos(k*2.1)*.06+hh(37)*.2,.4+Math.sin(k*2.1)*.06+hh(38)*.2,.055,1)}
    else if(t===F){if(hh(1)<.3)tuft(.15+hh(2)*.7,.35+hh(3)*.55,.8,'#1f5a44');if(hh(4)<.4){const u=.2+hh(5)*.6,v=.2+hh(6)*.6;for(let k=0;k<3;k++)st('#22182a',u+k*.05,v+k*.014,u+k*.05+.07,v+k*.014-.05,.014,.5)}if(hh(8)<.06)dab('#d8743a',.2+hh(9)*.6,.2+hh(10)*.6,.03,.85);if(hh(11)<.1){const u=.2+hh(12)*.6,v=.3+hh(13)*.5;dab('#6fa452',u,v,.06,.9);dab('#8cbc60',u+.08,v+.02,.05,.9)}}
    else if(t===RD){gc.globalAlpha=.65;gc.strokeStyle='#4a3a40';gc.lineWidth=Math.max(.6,S_*.016);for(let k=0;k<3;k++){const h_=hh(k+14);gc.beginPath();gc.ellipse(ox+(hh(k)*.9+.05)*S_,oy+(hh(k+6)*.9+.05)*S_,S_*(.028+h_*.03),S_*(.018+h_*.022),0,h_*2,h_*2+4.6);gc.stroke()}if(hh(20)<.12){const u=.3+hh(21)*.4,v=.3+hh(22)*.4;dab('#bda684',u,v,.11,1);dab('#c8b290',u-.015,v+.025,.085,1)}}
    else if(t===MD){if(hh(0)<.55){const u=.2+hh(1)*.6,v=.2+hh(2)*.6;gc.globalAlpha=1;gc.fillStyle='#3f2c1c';gc.beginPath();gc.ellipse(ox+u*S_,oy+v*S_,.26*S_,.13*S_,0,0,6.283);gc.fill();gc.fillStyle='#7f8a88';gc.beginPath();gc.ellipse(ox+u*S_,oy+(v+.02)*S_,.21*S_,.09*S_,0,0,6.283);gc.fill();st('#c6d2d2',u-.1,v,u+.04,v-.01,.025,1)}}
    else if(t===LK||t===DP||t===RV||t===CR){const u=hh(1),v=hh(2);if(at(x-1,y)===t&&at(x+1,y)===t&&hh(5)<.4)st(t===RV?'#a9d6e4':t===LK?'#7fb2c6':'#5c93ac',.3+u*.2,.2+v*.6,.5+u*.3,.2+v*.6,.03,1)}
    else if(t===RK){const u=.5+(hh(1)-.5)*.2,v=.56+(hh(2)-.5)*.2,q2=.3+hh(3)*.14,pt=(a,b)=>[ox+(u+a*q2)*S_,oy+(v+b*q2)*S_],poly=(c_,P)=>{gc.globalAlpha=1;gc.fillStyle=c_;gc.beginPath();P.forEach((k,i_)=>{const z=pt(k[0],k[1]);i_?gc.lineTo(z[0],z[1]):gc.moveTo(z[0],z[1])});gc.closePath();gc.fill()},out=[[-1.1,.7],[-1.15,-.1],[-.5,-.9],[.4,-1],[1.1,-.2],[1.2,.7],[.3,1],[-.5,.95]];
      poly('#5a5a62',out);poly('#85858d',[[-1.15,-.1],[-.5,-.9],[.4,-1],[.2,-.2],[-.5,.1]]);poly('#707078',[[-1.1,.7],[-1.15,-.1],[-.5,.1],[-.4,.95]]);gc.strokeStyle='#2a2a30';gc.lineWidth=Math.max(.8,S_*.035);gc.lineJoin='round';gc.beginPath();out.forEach((k,i_)=>{const z=pt(k[0],k[1]);i_?gc.lineTo(z[0],z[1]):gc.moveTo(z[0],z[1])});gc.closePath();gc.stroke();if(snow){poly('#f4f8fb',[[-1.12,-.1],[-.5,-.95],[.4,-1.05],[1.1,-.25],[.5,-.35],[.1,-.1],[-.4,-.3],[-.8,.05]])}else if(hh(6)<.5){const z=pt(-.35,-.5);gc.fillStyle='#7d9a48';gc.beginPath();gc.ellipse(z[0],z[1],S_*.08,S_*.045,0,0,6.283);gc.fill()}}
    else if(t===LV){for(let k=0;k<4;k++)dab(hh(k+9)<.5?'#5c5553':'#262222',hh(k),hh(k+4),.03+hh(k+12)*.02,1)}
    else if(t===TL){for(let k=0;k<2;k++)dab('#7e6342',.35+hh(k)*.3,.35+hh(k+3)*.3,.022,1)}
    else if(t===PZ){gc.globalAlpha=1;gc.strokeStyle='#a39b86';gc.lineWidth=Math.max(.6,.03*S_);gc.strokeRect(ox+.02*S_,oy+.02*S_,S_*.96,S_*.96);if(hh(3)<.3)dab('#cfc8b4',.15+hh(1)*.7,.15+hh(2)*.7,.03,1)}
    else if(t===RL){const hz=at(x-1,y)===RL||at(x+1,y)===RL||at(x-1,y)===BR||at(x+1,y)===BR;for(let k=0;k<3;k++){const u=.17+k*.33;hz?st('#4a3320',u,.18,u,.82,.09,.9):st('#4a3320',.18,u,.82,u,.09,.9)}for(const v of[.33,.67])hz?st('#b8bcc0',-.02,v,1.02,v,.045,.95):st('#b8bcc0',v,-.02,v,1.02,.045,.95)}
    else if(t===DK){for(let k=0;k<4;k++){const v=.12+k*.25;st('#5e3e22',.05,v,.95,v,.03,1)}}
    if(raw===CV){gc.globalAlpha=1;gc.fillStyle='#0d0b0b';gc.beginPath();gc.ellipse(ox+.5*S_,oy+.6*S_,.42*S_,.36*S_,0,0,6.283);gc.fill()}
    const gsh=(u,v,a,b)=>{gc.globalAlpha=.3;gc.fillStyle='#14202a';gc.beginPath();gc.ellipse(ox+u*S_,oy+v*S_,a*S_,b*S_,0,0,6.283);gc.fill();gc.globalAlpha=1};
    if(raw===OR){gsh(.55,.88,.46,.13);gc.fillStyle='#2a1a12';gc.fillRect(ox+.42*S_,oy+.5*S_,.17*S_,.39*S_);gc.fillStyle='#6a4628';gc.fillRect(ox+.455*S_,oy+.5*S_,.1*S_,.37*S_);const B_=[];for(let k=0;k<5;k++)B_.push([ox+(.5+Math.cos(k*1.257+hh(1))*.24)*S_,oy+(.36+Math.sin(k*1.257+hh(1))*.17)*S_,S_*.22]);B_.push([ox+.5*S_,oy+.34*S_,S_*.26]);leafMass(gc,B_,snow?['#9aa9a0','#dfe6ea','#ffffff']:['#386628','#568c3a','#82b454'],'#1c2a14',Math.max(1,S_*.035),x*31+y);
      if(!snow){const fr=hh(40)<.5?['#c8402a','#f08a6a']:['#d8b830','#f8e880'];for(let k=0;k<6;k++){const a=k*1.05+hh(20),fx=ox+(.5+Math.cos(a)*.26)*S_,fy=oy+(.36+Math.sin(a)*.2)*S_;gc.fillStyle='#2a1a12';gc.beginPath();gc.arc(fx,fy,S_*.058,0,6.283);gc.fill();gc.fillStyle=fr[0];gc.beginPath();gc.arc(fx,fy,S_*.042,0,6.283);gc.fill();gc.fillStyle=fr[1];gc.beginPath();gc.arc(fx-S_*.013,fy-S_*.015,S_*.014,0,6.283);gc.fill()}}}
    if(raw===BU){gsh(.55,.84,.44,.12);const B_=[];for(let k=0;k<5;k++)B_.push([ox+(.2+k*.15)*S_,oy+(.62-Math.sin(k/4*3.14)*.2+hh(k)*.06)*S_,S_*(.17+hh(k+6)*.05)]);B_.push([ox+.5*S_,oy+.6*S_,S_*.22]);leafMass(gc,B_,snow?['#8f9e98','#d6dfe4','#ffffff']:['#2f5a28','#4a7c38','#74a850'],'#16240f',Math.max(1,S_*.035),x*17+y*5)}
  }
  gc.globalAlpha=1;
  if(S_>=16)sbWash(gc,tx0,ty0,tw,th,S_,snow);
  if(typeof snowOn==='function'&&snowOn())paintSnow(gc,lay,tx0,ty0,S_,tw,th);
}
const CH=8;let chunkS=24;const chunks=new Map();
function getChunk(cx,cy){const k=cx+','+cy+(snowOn()?'s':'');let c=chunks.get(k);if(c){chunks.delete(k);chunks.set(k,c);return c}c=document.createElement('canvas');c.width=c.height=CH*chunkS;paintGround(c,cx*CH,cy*CH,CH,CH,chunkS);chunks.set(k,c);if(chunks.size>30)chunks.delete(chunks.keys().next().value);return c}
let paperPat=null;
function makePaper(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);const r=mulberry(42);
  for(let i=0;i<26;i++){const x=r()*256,y=r()*256,R=20+r()*60,gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,`rgba(${150+r()*40|0},${130+r()*30|0},${100+r()*30|0},${.05+r()*.07})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-R,y-R,R*2,R*2)}
  for(let i=0;i<5000;i++){g.fillStyle=`rgba(90,75,55,${r()*.12})`;g.fillRect(r()*256,r()*256,1,1)}
  for(let i=0;i<60;i++){g.strokeStyle=`rgba(120,100,80,${.04+r()*.05})`;g.lineWidth=.6;g.beginPath();const x=r()*256,y=r()*256;g.moveTo(x,y);g.quadraticCurveTo(x+r()*20-10,y+r()*20-10,x+r()*30-15,y+r()*30-15);g.stroke()}
  paperPat=ctx.createPattern(c,'repeat')}
// Just a light vignette. The old stained-paper texture read as dirt on the screen.
let paperOv=null;
function paperOverlay(vw,vh){if(!paperOv||paperOv.width!==vw||paperOv.height!==vh){paperOv=document.createElement('canvas');paperOv.width=vw;paperOv.height=vh;const g=paperOv.getContext('2d'),gr=g.createRadialGradient(vw/2,vh/2,Math.min(vw,vh)*.55,vw/2,vh/2,Math.max(vw,vh)*.8);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(176,150,120,.2)');g.fillStyle=gr;g.fillRect(0,0,vw,vh)}ctx.save();ctx.globalCompositeOperation='multiply';ctx.drawImage(paperOv,0,0);ctx.restore()}
const FPB=[],FPR=[];
function buildCaches(){
  chunks.clear();chunkS=ts;
  if(!FPB.length){for(let b=0;b<2;b++)FPB[b]=fpBush(!b);FPR[0]=fpBoulder()}
}
function resize(){
  const iw=innerWidth||360,ih=innerHeight||640; // a hidden tab can report no size at all
  dpr=Math.max(1,Math.min(window.devicePixelRatio||1,2,Math.sqrt(2.2e6/(iw*ih)))); // pixel budget: big/hi-DPI desktop screens render fewer pixels
  cv.width=Math.floor(iw*dpr);cv.height=Math.floor(ih*dpr);dk.width=cv.width;dk.height=cv.height;
  const zoom=clamp(Math.min(iw,ih)/(11*16),1.5,3.4);
  ts=Math.max(16,Math.floor(16*zoom*dpr/4)*4);PX=Math.max(1,Math.round(ts/38));p=ts/16;buildCaches();if(!paperPat)makePaper();fpResize();
  const tc=$('#tc');tc.width=Math.floor(iw*dpr/2);tc.height=Math.floor(ih*dpr/2);paintVista(tc,'title');
}

/* ---------- sprites (painted) ---------- */
function facing(dx,dy){return Math.abs(dx)>=Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'u':'d')}
function drawPlayer(sx,sy){
  const d=facing(pl.dx,pl.dy),b=pl.moving&&Math.floor(pl.anim*7)%2;
  drawPerson(sx,sy,d,b,lookOpts());
  bx=sx-6*p;by=sy-22*p;fl=d==='l';fw=12;
  if(toolIs('Rifle')&&mode==='foot'){if(d==='l'||d==='r'){LN(INK,2,[[3,11.6],[8,11.4]]);LN(INK,1.4,[[8,11.2],[14,11]]);LN('#7a4c2a',1.3,[[3,11.6],[8,11.4]]);LN('#55585c',.7,[[8,11.2],[14,11]]);LN('#a8703c',.3,[[3.4,11.2],[7.4,11]])}else{LN(INK,1.4,[[9.6,13],[9.8,4]]);LN('#55585c',.7,[[9.6,9],[9.8,4]]);LN('#7a4c2a',.9,[[9.6,13],[9.65,9.4]])}}
  if(pl.swing>0&&mode==='foot'){const up=pl.swing>.12;const h=up?[[8.5,10],[9.5,2]]:[[8.5,10],[11,17]],ax=up?9.6:11,ay=up?2:17;LN(INK,1.6,h);LN('#b07c44',.9,h);PG('#b8c0c6',[[ax-.6,ay-1],[ax+2,ay-1.5],[ax+2.4,ay+1.3],[ax-.6,ay+.8]],.9);LN('#eef4f6',.3,[[ax+2,ay-1.2],[ax+2.3,ay+1]])}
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
  if(sbStore(sx,sy))return; // baked (js/storybook.js)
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
    case'tent':if(campTentGone())break;if(sbProp(act()===1&&!ST().tentUp?'tentpack':'tent',sx,sy))break;if(act()===1&&!ST().tentUp){bx=sx-8*p;by=sy-5*p;fl=false;fw=16;SHD(8,4.6,7,1);RR('#3f7a3a',1,0,14,5,2.4);LN('#2c5c2c',.4,[[5,0],[5,5]]);LN('#2c5c2c',.4,[[10,0],[10,5]]);break}bx=sx-14*p;by=sy-17*p;fl=false;fw=28;SHD(14,16.4,14,2);PG('#3f7a3a',[[14,1.4],[27.4,16.4],[.6,16.4]]);PG('#2c5c2c',[[14,1.4],[.6,16.4],[8,16.4]],0);PG('#1d3a1d',[[14,6.4],[17.6,16.4],[10.4,16.4]]);LN('#5c9a4c',.5,[[14,1.4],[14,6.4]]);break;
    case'fire':{bx=sx-8*p;by=sy-14*p;fl=false;fw=16;const sbF=sbProp(act()===1&&!ST().fireLit?'fire':'firelit',sx,sy);if(act()===1&&!ST().fireLit){if(sbF)break;SHD(8,12.6,7,1.4);for(const[x,y]of[[2.2,11.6],[5,13],[9,13.2],[12.6,11.8],[7.5,10.2]])E('#8a8a8a',x,y,1.6,1.1);break}
      const fv=fireLv(),fs=.55+fv*.13,fk=Math.sin(T*11)*.6,fk2=Math.cos(T*7.3)*.5;
      if(!sbF){SHD(8,12.6,7,1.4);E('#2a1a10',8,11.6,5.6,1.6,0,0);for(const[x,y]of[[2.2,11.6],[5,13],[9,13.2],[12.6,11.8],[7.5,10.2]])E('#8a8a8a',x,y,1.6,1.1)}
      const nl=sbF?0:Math.min(6,2+Math.floor(fv/2));for(let i=0;i<nl;i++){const a_=i/nl*3.14;LN(i%2?'#4a2e1a':'#5a3a22',1.2,[[8-Math.cos(a_)*4.6,11.4+Math.sin(a_)*.6],[8+Math.cos(a_)*4.6,10.6-Math.sin(a_)*.6]])}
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
    case'pump':if(sbProp('pump',sx,sy))break;bx=sx-4*p;by=sy-19*p;fl=false;fw=8;SHD(4,18.4,5,1.2);RR('#c43b2a',0,3.6,8,14.6,1.4);RR('#efefef',0,1.4,8,3.4,1.2);RR('#222',2,6,4,3,.5,0);E('#ffb040',3,7.4,.4,.4,0,0);LN('#222',.6,[[8,7],[9.2,9],[9,15]]);break;
    case'board':if(sbProp('board',sx,sy))break;bx=sx-8*p;by=sy-16*p;fl=false;fw=16;SHD(8,15.6,7,1.2);RR('#5a3a22',2,8,1.6,8,.5);RR('#5a3a22',12.4,8,1.6,8,.5);RR('#a8804a',-.4,1,16.8,10,1);RR('#f4ecd8',1.2,2.4,4,3.4,.2,0);RR('#f4ecd8',6.4,3,4,3.4,.2,0);RR('#ffe08a',11.4,2.2,3.4,3,.2,0);break;
    case'sign':case'view':bx=sx-8*p;by=sy-16*p;fl=false;fw=16;if(sbProp(o.t,sx,sy)){if(o.t==='view'&&S&&S.st.views[o.id])E('#8bc34a',13,-1.4,1.1,1.1);break}SHD(8,15.6,7,1.2);RR('#5a3a22',2,8,1.6,8,.5);RR('#5a3a22',12.4,8,1.6,8,.5);RR('#6b4423',-.4,1.4,16.8,9,1.2);
      if(o.t==='view'){E('#f3dc8f',5.4,5.6,1.7,1.7,0,0);E('#f3dc8f',10.6,5.6,1.7,1.7,0,0);RR('#f3dc8f',6.6,4.8,2.8,1.4,.4,0);if(S&&S.st.views[o.id])E('#8bc34a',14,3,1,1,0,0)}else{LN('#f3dc8f',.6,[[2,4.2],[14,4.2]]);LN('#f3dc8f',.6,[[2,6.8],[11,6.8]])}break;
    case'cave':if(sbProp('cave',sx,sy))break;bx=sx-12*p;by=sy-15*p;fl=false;fw=24;E('#3a3434',12,9,12,6.4);E('#4a4444',9,5,7,3.4,0,0);E('#0c0a0a',12,10.4,6,4.8,0,0);E('#000',12,11.6,4.2,3.4,0,0);break;
    case'log':if(mode==='sit')break;if(sbProp('log',sx,sy))break;bx=sx-9*p;by=sy-6*p;fl=false;fw=18;SHD(9,5.6,9,1.2);RR('#6b4423',0,0,18,5,2.2);LN('#8a5a33',.5,[[1,1.2],[17,1.2]],.7);E('#c9a060',.9,2.5,.9,2.5);break;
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

