// Building art toolkit: one-of-a-kind outsides and room finishes (floors, walls, decor, furniture)
/* ---------- how it works ----------
   OUTSIDES. Give a building art:'some_id' in js/town-maps.js, then add a
   painter: BLDG_ART.some_id=u=>{...}. A building with no art id (or no
   painter) gets the plain town-style look from drawBldg in js/towns.js.
   Painter units: 16 per map tile. x runs 0..u.W, y runs down to u.B (the
   ground). The footprint starts around y=10; chimneys, steeples and signs can
   go up to about y=-28. The door belongs at the bottom middle (u.W/2).
   u: W, B (ground), b (the building), night, snow, glow (window color)

   ROOMS. A room (SCN entry) can have:
     fin:{floor,floorCol:[a,b],wall,wallCol,trim,decor:[[kind,x,y,w,...]]}
     furn:{letter:(x,y,r,sc)=>{...}}   its own furniture painters, 16 units/tile
   Floors: plank wide check checker tile hex stone carpet concrete brick parquet
   Walls:  plank panel brick plaster paper log stone tile chrome clap canvas wainscot
   Decor:  see ROOM_DECOR. y=0 hangs on the back wall, others lie on the floor.
*/
const BLDG_ART={};
function drawBldgArt(b,sx,sy){
  const f=b.art&&BLDG_ART[b.art];if(!f)return false;
  const W_=b.w*16,B=b.h*16+10,night=dark()>.3;
  bx=sx-W_/2*p;by=sy-B*p;fl=false;fw=W_;SHD(W_/2,B,W_/2+3,2.4);
  f({b,W:W_,B,night,snow:typeof snowOn==='function'&&snowOn(),glow:night?'#ffd97a':'#a8cad8'});
  return true;
}
// Many line segments in one stroke: segs is [[x1,y1,x2,y2],...]
function baLines(col,w,segs,a=1){const o=pc.globalAlpha;pc.globalAlpha=o*a;pc.strokeStyle=col;pc.lineWidth=Math.max(lnMin()*.85,w*p);pc.lineCap='butt';pc.beginPath();for(const[x1,y1,x2,y2]of segs){pc.moveTo(X(x1),Y(y1));pc.lineTo(X(x2),Y(y2))}pc.stroke();pc.globalAlpha=o}
function baText(txt,cx,cy,maxW,h,col='#f3dc8f',font="'Alfa Slab One',serif"){let fs=h*p;pc.font=`${fs}px ${font}`;const w=pc.measureText(txt).width;if(w>maxW*p){fs*=maxW*p/w;pc.font=`${fs}px ${font}`}pc.fillStyle=col;pc.textAlign='center';pc.textBaseline='middle';pc.fillText(txt,X(cx),Y(cy)+fs*.04)}
function baSign(txt,x,y,w,h,bg,o={}){RR(o.trim||sh(bg,-.35),x-1,y-1,w+2,h+2,o.r||1);RR(bg,x,y,w,h,o.r||.8,0);baText(txt,x+w/2,y+h/2,w-4,h*.72,o.col||'#f3dc8f',o.font)}
function baBrick(x,y,w,h,col,o={}){RR(col,x,y,w,h,.3);const s=[],m=o.course||3.4,c=o.len||7;let k=0;for(let yy=y+m;yy<y+h-.4;yy+=m,k++){s.push([x,yy,x+w,yy])}k=0;for(let yy=y;yy<y+h-.4;yy+=m,k++)for(let xx=x+(k%2?c/2:c);xx<x+w-.5;xx+=c)s.push([xx,yy,xx,Math.min(y+h,yy+m)]);baLines(sh(col,-.22),.3,s,.6)}
function baClap(x,y,w,h,col,step=2.6){RR(col,x,y,w,h,.3);const s=[];for(let yy=y+step;yy<y+h-.4;yy+=step)s.push([x,yy,x+w,yy]);baLines(sh(col,-.2),.35,s,.6)}
function baBatten(x,y,w,h,col,step=3.4){RR(col,x,y,w,h,.3);const s=[];for(let xx=x+step;xx<x+w-.4;xx+=step)s.push([xx,y,xx,y+h]);baLines(sh(col,-.24),.4,s,.65)}
function baStone(x,y,w,h,col,seed=1){RR(sh(col,-.18),x,y,w,h,.5);const r=mulberry(seed*131+Math.round(x*7+y*3));let k=0;for(let yy=y+1.6;yy<y+h-.6;yy+=3.4,k++)for(let xx=x+(k%2?3.4:1.8);xx<x+w-.8;xx+=5)E(sh(col,(r()-.5)*.35),Math.min(xx,x+w-2),yy,2.2,1.5,0,0)}
function baShingle(pts,col,o={}){PG(col,pts);pc.save();pc.beginPath();pts.forEach(([x,y],i)=>i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y)));pc.closePath();pc.clip();const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=[];let k=0;for(let yy=y0+3;yy<y1;yy+=3,k++){s.push([x0,yy,x1,yy]);for(let xx=x0+(k%2?2:4);xx<x1;xx+=4)s.push([xx,yy,xx,yy+1.4])}baLines(sh(col,o.light?.2:-.25),.35,s,.6);pc.restore()}
// Glazed window. o: trim, mull (panes across), rows, arch, sill, shut (shutter color), box (flower box), bars
function baWin(u,x,y,w,h,o={}){const t=o.trim||'#f2ede0';
  if(o.arch){E(t,x+w/2,y,w/2+1,w/2.4+1);E(u.glow,x+w/2,y,w/2,w/2.4,0,0)}
  RR(t,x-1,y-1+(o.arch?1:0),w+2,h+2-(o.arch?1:0),.4);RR(o.glass||u.glow,x,y,w,h,.3,0);
  if(!u.night)PG('rgba(255,255,255,.28)',[[x+w*.12,y+h],[x+w*.42,y],[x+w*.62,y],[x+w*.32,y+h]],0);
  const s=[],m=o.mull===undefined?2:o.mull,rw=o.rows||1;for(let i=1;i<m;i++)s.push([x+w*i/m,y,x+w*i/m,y+h]);for(let i=1;i<rw;i++)s.push([x,y+h*i/rw,x+w,y+h*i/rw]);if(s.length)baLines(t,.6,s);
  if(o.bars){const q=[];for(let xx=x+1.6;xx<x+w;xx+=2.2)q.push([xx,y-1,xx,y+h+1]);baLines('#2a2a2a',.7,q)}
  if(o.shut){RR(o.shut,x-4,y-1,2.8,h+2,.3);RR(o.shut,x+w+1.2,y-1,2.8,h+2,.3)}
  if(o.sill)RR(t,x-2,y+h+.8,w+4,1.4,.3);
  if(o.box){RR(o.box,x-1,y+h+1,w+2,2.4,.4);if(u.snow)RR('#f4f6fa',x-1,y+h-.2,w+2,1.4,.7,0);else for(let i=0;i<w/2;i++)E(['#d8603e','#e8c030','#d86a9a','#f0f0f0'][(i*7+Math.round(x))%4],x+1+i*2,y+h+.6,1.1,1,0,0)}
  if(u.snow&&!o.box)RR('#f4f6fa',x-1.4,y+h+.4,w+2.8,1,.5,0)}
// Door standing on the ground line. o: glass, dbl (double), arch, trim, up (raise off the ground)
function baDoor(u,cx,w,h,col,o={}){const t=o.trim||'#f2ede0',x=cx-w/2,y=u.B-h-(o.up||0);
  if(o.arch){E(t,cx,y,w/2+1.2,w/2.2+1.2);E(o.glass?u.glow:sh(col,.15),cx,y,w/2,w/2.2,0,0)}
  RR(t,x-1.2,y-1.2+(o.arch?1.2:0),w+2.4,h+1.2-(o.arch?1.2:0),.5);RR(col,x,y,w,h,.3);
  const pane=(px_,pw)=>{if(o.glass)RR(o.glass===true?u.glow:o.glass,px_+1.2,y+1.6,pw-2.4,h*(o.full?.82:.5),.3,0);else{RR(sh(col,-.15),px_+1.4,y+2,pw-2.8,h*.34,.3,0);RR(sh(col,-.15),px_+1.4,y+h*.52,pw-2.8,h*.36,.3,0)}};
  if(o.dbl){pane(x,w/2);pane(x+w/2,w/2);LN(sh(col,-.4),.5,[[cx,y],[cx,y+h]]);E('#d8b070',cx-1.4,y+h*.55,.5,.5,0,0);E('#d8b070',cx+1.4,y+h*.55,.5,.5,0,0)}
  else{pane(x,w);E('#d8b070',x+w-1.6,y+h*.55,.55,.55,0,0)}}
function baAwning(x,y,w,h,a,c2='#f4f0e4',n=0){n=n||Math.max(4,Math.round(w/4));for(let i=0;i<n;i++){const x0=x+w*i/n,x1=x+w*(i+1)/n;PG(i%2?c2:a,[[x0+1,y],[x1+1,y],[x1,y+h],[x0,y+h]].map(([q,v],k)=>[k<2?x+1+(q-1-x)*((w-2)/w):q,v]),0);E(i%2?c2:a,(x0+x1)/2,y+h,(x1-x0)/2,1.1,0,0)}LN('rgba(0,0,0,.3)',.4,[[x,y+h],[x+w,y+h]])}
function baChimney(u,x,y,w,h,col,smoke=1){baBrick(x,y,w,h,col,{course:2.6,len:4});RR(sh(col,-.25),x-.8,y-1,w+1.6,1.8,.3);if(u.snow)RR('#f4f6fa',x-.6,y-1.8,w+1.2,1.2,.6,0);if(smoke)for(let i=0;i<3;i++){const t=(T*.5+i/3)%1;E(`rgba(214,214,214,${.42*(1-t)})`,x+w/2+Math.sin(T+i*2)*1.6+t*3,y-2-t*12,1.4+t*2.4,1.1+t*1.8,0,0)}}
// Snow lying along a roof edge: pts run along the top of the roof
function baSnow(u,pts,d=2.4){if(!u.snow)return;const q=pts.map(([x,y])=>[x,y-.6]);for(let i=pts.length-1;i>=0;i--)q.push([pts[i][0],pts[i][1]+d+(i%2?.8:0)]);PG('#f4f6fa',q,0)}
function baLamp(u,x,y,col='#ffe6a0'){LN('#2a2a2a',.7,[[x,y-2.4],[x,y]]);E(u.night?col:'#e8e0c8',x,y+1.2,1.5,1.6);if(u.night)E('rgba(255,220,130,.28)',x,y+1.6,5,4.6,0,0)}
function baNeon(u,pts,col,w=.8){if(u.night){LN(col,w*3.4,pts,.28);LN(col,w*1.4,pts,.9);LN('#ffffff',w*.5,pts,.7)}else LN(sh(col,-.12),w,pts)}
function baFlag(x,y,h,kind='us'){LN('#b8b8b8',.8,[[x,y],[x,y-h]]);E('#e8c030',x,y-h-.6,.8,.8,0,0);const wv=i=>Math.sin(T*3-i*.9)*.7;for(let i=0;i<6;i++)for(let r=0;r<(kind==='us'?5:1);r++){const x0=x+.4+i*1.9,yy=y-h+.8+(kind==='us'?r*1.4:0)+wv(i);RR(kind==='us'?(i<3&&r<3?'#2a3a6a':r%2?'#f4f0e8':'#b8302a'):kind,x0,yy,2,kind==='us'?1.5:6.6,0,0)}}
function baPosts(col,x0,x1,n,y0,y1,w=1.8){for(let i=0;i<n;i++){const x=n>1?x0+(x1-x0)*i/(n-1):x0;RR(col,x-w/2,y0,w,y1-y0,.3)}}
function baRail(col,x0,x1,y,h=6,step=2.6){const s=[];for(let x=x0;x<=x1+.01;x+=step)s.push([x,y,x,y+h]);baLines(col,.6,s);RR(col,x0-.6,y-.8,x1-x0+1.2,1.3,.3,0)}
function baBush(u,x,y,s=3,col='#3f6a3a'){E(u.snow?'#e8eef0':col,x,y-s*.6,s,s*.75);if(!u.snow){E(sh(col,.2),x-s*.3,y-s*.9,s*.4,s*.3,0,0)}}

/* ---------- rooms ---------- */
function roomFloor(sc,c,x,y,X0,Y0){
  const f=sc.fin,[a,b2]=f.floorCol,fillc=q=>{ctx.fillStyle=q;ctx.fillRect(X0,Y0,ts+1,ts+1)};bx=X0;by=Y0;fl=false;fw=16;
  const r=mulberry(x*53+y*97);
  switch(f.floor){
    // real floorboards: three to a tile, six tiles long, butt joints staggered row to row with two nails at each end
    case'plank':{fillc(a);for(let k=0;k<3;k++){const row=y*3+k,off=(row%3)*2+(row%2),seg=Math.floor((x+off)/6),yy=k*5.34;pc.fillStyle=sh(hash(seg*7+row,row*3)<.5?a:b2,(hash(seg,row*5+1)-.5)*.12);pc.fillRect(X(0),Y(yy),16*p+1,5.34*p+1);baLines('rgba(24,12,6,.42)',.35,[[0,yy+5.2,16.1,yy+5.2]]);baLines('rgba(255,220,180,.10)',.3,[[0,yy+.3,16.1,yy+.3]]);if((x+off)%6===0){baLines('rgba(24,12,6,.5)',.4,[[0,yy,0,yy+5.2]]);for(const q of[1.2,3.9]){E('rgba(20,10,6,.6)',1.1,yy+q,.28,.28,0,0)}}if((x+off)%6===5)for(const q of[1.2,3.9])E('rgba(20,10,6,.6)',14.9,yy+q,.28,.28,0,0)}break}
    case'wide':{for(let k=0;k<2;k++){const col=x*2+k,off=(col%3)*2,seg=Math.floor((y+off)/5);pc.fillStyle=sh(hash(col*3,seg*7+2)<.5?a:b2,(hash(col,seg)-.5)*.1);pc.fillRect(X(k*8),Y(0),8*p+1,16*p+1);baLines('rgba(24,12,6,.4)',.4,[[k*8,0,k*8,16]]);if((y+off)%5===0){baLines('rgba(24,12,6,.5)',.4,[[k*8,0,k*8+8,0]]);for(const q of[2,6])E('rgba(20,10,6,.55)',k*8+q,1.2,.3,.3,0,0)}}break}
    case'tile':fillc(a);baLines(b2,.5,[[0,0,16,0],[0,8,16,8],[0,0,0,16],[8,0,8,16]],.9);break;
    case'hex':fillc(a);ctx.save();ctx.beginPath();ctx.rect(X0,Y0,ts+1,ts+1);ctx.clip();for(const[qx,qy]of[[4,4],[12,4],[0,12],[8,12],[16,12]])E((Math.round((x*16+qx)/8)+y)%3?b2:sh(a,-.12),qx,qy,3.4,3.4,0,0);ctx.restore();break;
    case'stone':fillc(sh(a,-.14));for(const[qx,qy,w,h]of[[.6,.6,8,6.6],[9.4,.6,6,9],[.6,8,5,7.4],[6.4,8.2,9,7.2]])RR(sh(r()<.5?a:b2,(r()-.5)*.14),qx,qy,w,h,1.6,0);break;
    case'carpet':fillc(a);for(let i=0;i<4;i++)E(b2,(i%2)*8+4,Math.floor(i/2)*8+4,1.5,1.5,0,0);break;
    // waxed tiles, two to a side, each with a lit edge
    case'checker':for(let j=0;j<2;j++)for(let i=0;i<2;i++){pc.fillStyle=(x*2+i+y*2+j)%2?a:b2;pc.fillRect(X(i*8),Y(j*8),8*p+1,8*p+1);baLines('rgba(255,255,255,.22)',.35,[[i*8,j*8+.2,i*8+8,j*8+.2],[i*8+.2,j*8,i*8+.2,j*8+8]]);baLines('rgba(10,16,26,.28)',.35,[[i*8,j*8+7.8,i*8+8,j*8+7.8],[i*8+7.8,j*8,i*8+7.8,j*8+8]])}break;
    case'concrete':fillc(a);if(r()<.3)E(sh(b2,-.12),r()*16,r()*16,2+r()*3,1+r()*2,0,0);if(x%3===0)LN(sh(b2,-.2),.4,[[0,0],[0,16]],.5);if(y%3===0)LN(sh(b2,-.2),.4,[[0,0],[16,0]],.5);break;
    case'brick':fillc(a);baLines(b2,.5,[[0,4,16,4],[0,8,16,8],[0,12,16,12],[0,16,16,16],[8,0,8,4],[0,4,0,8],[8,8,8,12],[0,12,0,16]],.8);break;
    case'parquet':fillc(a);{const h=(x+y)%2,s=[];for(let i=1;i<4;i++)s.push(h?[i*4,0,i*4,16]:[0,i*4,16,i*4]);s.push([0,0,16,0],[0,0,0,16]);baLines(b2,.5,s,.8)}break;
    default:fillc((x+y)%2?a:b2)}
  if(c==='E'){ctx.fillStyle=f.mat||'#7a5a3a';ctx.fillRect(X0,Y0+ts*.5,ts+1,ts*.5)}
}
function roomWall(sc,x,y,X0,Y0){
  const f=sc.fin,w=f.wallCol,t=f.trim||sh(w,-.35),R_=sc.rows;
  // side and front walls are seen from above: just their top edge, lit along the room side
  if(!(R_[y+1]&&R_[y+1][x]!=='#')){ctx.fillStyle=sh(w,-.62);ctx.fillRect(X0,Y0,ts+1,ts+1);ctx.fillStyle=sh(w,-.2);const e=ts*.14;if(R_[y][x+1]&&R_[y][x+1]!=='#')ctx.fillRect(X0+ts-e,Y0,e+1,ts+1);if(x>0&&R_[y][x-1]!=='#')ctx.fillRect(X0,Y0,e,ts+1);if(y>0&&R_[y-1][x]!=='#')ctx.fillRect(X0,Y0,ts+1,e);return}
  ctx.fillStyle=w;ctx.fillRect(X0,Y0,ts+1,ts+1);bx=X0;by=Y0;fl=false;fw=16;
  const r=mulberry(x*61+y*17);
  switch(f.wall){
    case'plank':baLines(sh(w,-.28),.4,[[0,4,16,4],[0,8,16,8],[0,12,16,12]],.7);baLines(sh(w,.16),.3,[[0,.5,16,.5],[0,4.5,16,4.5],[0,8.5,16,8.5]],.5);if(x%5===2)baLines(sh(w,-.35),.5,[[0,0,0,12.6]],.7);break;
    // papered above, paneled below, with a chair rail
    case'wainscot':RR(sh(w,-.42),0,7.6,16.2,5.4,0,0);RR(sh(w,-.3),1.6,8.8,12.8,3.6,.3,0);RR(sh(w,-.5),2.8,9.6,10.4,2,.2,0);RR(sh(w,-.2),0,6.6,16.2,1.3,0,0);RR(sh(w,.05),0,6.6,16.2,.4,0,0);for(const q of[4,12]){E(sh(w,.16),q,2.2,.8,1.1,0,0);LN(sh(w,.16),.3,[[q,3.2],[q,5]]);E(sh(w,.1),q-1.2,4.2,.6,.4,.6,0);E(sh(w,.1),q+1.2,4.2,.6,.4,-.6,0)}break;
    case'clap':baLines(sh(w,-.18),.4,[[0,3,16,3],[0,6,16,6],[0,9,16,9],[0,12,16,12]],.7);break;
    case'panel':RR(sh(w,-.12),1.5,1.5,13,10,.4,0);RR(sh(w,.08),2.5,2.5,11,8,.3,0);break;
    case'brick':baLines(sh(w,-.25),.4,[[0,3,16,3],[0,6,16,6],[0,9,16,9],[0,12,16,12],[8,0,8,3],[0,3,0,6],[8,6,8,9],[0,9,0,12]],.75);break;
    case'stone':lavStones(-.2,-.2,16.6,13,x*31+7,w);break;
    // round logs with pale chinking between
    case'log':for(let i=0;i<3;i++){RR(sh(w,(i%2?.04:-.05)),0,i*4.4,16.2,4,0,0);RR(sh(w,.2),0,i*4.4+.4,16.2,.7,0,0);RR(sh(w,-.3),0,i*4.4+3.1,16.2,.9,0,0);RR('#cfc0a0',0,i*4.4+4,16.2,.45,0,0);if((x+i*2)%6===3){E(sh(w,-.4),8,i*4.4+2,1.1,.6,0,0);E(sh(w,-.55),8,i*4.4+2,.5,.25,0,0)}}break;
    case'tile':baLines(sh(w,-.16),.4,[[0,3.2,16,3.2],[0,6.4,16,6.4],[0,9.6,16,9.6],[4,0,4,13],[8,0,8,13],[12,0,12,13],[0,0,0,13]],.8);break;
    case'canvas':baLines(sh(w,-.1),.5,[[0,0,0,14],[8,0,8,14]],.8);baLines(sh(w,-.3),.9,[[8,0,10,3]],.7);break;
    case'chrome':baLines(sh(w,.35),.7,[[0,2,16,2],[0,6,16,6],[0,10,16,10]],.8);baLines(sh(w,-.25),.5,[[0,4,16,4],[0,8,16,8]],.7);break;
    case'paper':for(let i=0;i<4;i++)baLines(sh(w,i%2?.14:-.1),1.1,[[2+i*4,0,2+i*4,11]],.6);if(x%2)E(sh(w,-.2),8,5,1.2,1.6,0,0);break;
  }
  if(sc.rows[y+1]&&sc.rows[y+1][x]!=='#'){RR(t,0,12.6,16.2,3.6,0,0);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(X0,Y0+ts*.94,ts+1,ts*.08)}
}
/* Decor painters get (w, extra...) and draw with 0,0 at their tile's top-left */
const ROOM_DECOR={
  rug:(w,h,c1,c2)=>{RR(c1,1,1,w*16-2,h*16-2,2);RR(c2,3,3,w*16-6,h*16-6,1.4,0);RR(c1,5,5,w*16-10,h*16-10,1,0);const s=[];for(let x=2;x<w*16;x+=3)s.push([x,-.4,x,1],[x,h*16-1,x,h*16+.4]);baLines(c2,.5,s)},
  runner:(w,h,c1,c2)=>{RR(c1,2,0,w*16-4,h*16,.4,0);RR(c2,4,0,1.2,h*16,0,0);RR(c2,w*16-5.2,0,1.2,h*16,0,0)},
  window:(w,trim,view)=>{const W_=w*16,n=dark()>.3;RR(trim,1,0,W_-2,11.6,.5);RR(n?'#16243e':'#a8d0e4',2.4,1.2,W_-4.8,9.2,.2,0);
    if(!n){if(view==='river'){PG('#6a8a7a',[[2.4,6],[W_*.3,3.6],[W_*.55,5.4],[W_*.8,3],[W_-2.4,5.6],[W_-2.4,7],[2.4,7]],0);RR('#5a90a8',2.4,6.8,W_-4.8,3.6,0,0)}else if(view==='trees'){for(let x=5;x<W_-4;x+=5)PG('#3a6a44',[[x-2.6,10.4],[x,3+(x*7%3)],[x+2.6,10.4]],0)}else if(view==='street'){RR('#8a8478',2.4,8,W_-4.8,2.4,0,0)}}
    else{E('#f4f0d8',W_-6,3.2,1,1,0,0)}
    const s=[];for(let x=16;x<W_-2;x+=16)s.push([x,1,x,11]);s.push([2,5,W_-2,5]);baLines(trim,.6,s)},
  stained:(w,c)=>{RR('#3a3a3a',3,-1,w*16-6,13,5);const cs=c||['#c8402a','#2a6ad8','#e8c030','#3a8a4a','#7a3a9a'],n=4;for(let i=0;i<n;i++)for(let j=0;j<3;j++)RR(cs[(i*2+j*3)%cs.length],4+(w*16-8)/n*i,.4+j*3.8,(w*16-8)/n-.5,3.3,.3,0);E('#fff2c0',w*8,5.4,2,2,0,0)},
  pic:(w,c1,c2,kind)=>{const W_=w*16-4;RR('#6a4a2a',2,1,W_,10,.4);RR(c1,3.2,2.2,W_-2.4,7.6,.2,0);if(kind==='boat'){RR(c2,W_*.25,6,W_*.55,2,.6,0);RR('#f0f0e8',W_*.35,4.2,W_*.3,2,.3,0);RR('#3a3a3a',W_*.45,2.4,1.2,2,0,0)}else if(kind==='mtn')PG(c2,[[3.2,9.8],[W_*.5,3.4],[W_+.8,9.8]],0);else if(kind==='fish')E(c2,W_/2+1.5,6,W_*.3,1.6,0,0);else if(kind==='face'){E(c2,W_/2+2,5.4,2,2.4,0,0)}else if(kind==='squatch'){RR(c2,W_/2,3.6,3,5.6,1.2,0);E(c2,W_/2+1.5,3.4,1.5,1.5,0,0)}else for(let i=0;i<3;i++)LN(c2,.5,[[4.4,4+i*2],[W_-.4,4+i*2]])},
  sign:(w,txt,bg,col)=>{RR(sh(bg,-.35),1,1.6,w*16-2,8.8,1);RR(bg,1.8,2.4,w*16-3.6,7.2,.7,0);baText(txt,w*8,6,w*16-6,5,col||'#f3dc8f')},
  neon:(w,txt,col)=>{if(dark()>.3||Math.sin(T*9)>-.97){const a=pc.globalAlpha;pc.globalAlpha=.25;E(col,w*8,6,w*8-2,5,0,0);pc.globalAlpha=a}baText(txt,w*8,6,w*16-4,7,col)},
  clock:()=>{E('#4a3420',8,6,5,5);E('#f4f0e4',8,6,4,4,0,0);const t=S.time/60;LN('#2a2a2a',.7,[[8,6],[8+Math.sin(t/12*6.283)*2.2,6-Math.cos(t/12*6.283)*2.2]]);LN('#2a2a2a',.5,[[8,6],[8+Math.sin(t*6.283)*3.2,6-Math.cos(t*6.283)*3.2]])},
  trophy:(w,c)=>{E('#5a3a22',8,7,4,4.6);E(c||'#8a6238',8,6,2.6,3.4);LN('#d8c8a0',.9,[[6.6,3.6],[4,0],[2,-2]]);LN('#d8c8a0',.9,[[9.4,3.6],[12,0],[14,-2]]);LN('#d8c8a0',.7,[[4,0],[5,-2.6]]);LN('#d8c8a0',.7,[[12,0],[11,-2.6]]);E('#1a1a1a',8,8.2,1,.8,0,0)},
  fish:(w,c)=>{RR('#5a3a22',1,3,14,6,2.6);E(c||'#8aa0a8',7.4,6,4.8,1.9);PG(c||'#8aa0a8',[[11.6,6],[14.4,3.8],[14.4,8.2]]);E('#1a1a1a',4.4,5.5,.4,.4,0,0)},
  tools:(w)=>{RR('#a88a5a',.5,.6,w*16-1,11,.4);for(let i=0;i<w*3;i++){const x=3+i*5.2;i%3===0?(LN('#6a4424',.9,[[x,4],[x,10]]),RR('#7a7a7a',x-1.6,2,3.2,2.2,.4)):i%3===1?LN('#8a8a8a',1,[[x,2],[x,9.6]]):(E('#c8402a',x,3.4,1.5,1.5),LN('#8a8a8a',.8,[[x,5],[x,10]]))}},
  shelf:(w,cols)=>{RR('#6a4a2a',0,9,w*16,1.6,.2);const r=mulberry(w*17);for(let x=1.6;x<w*16-2;x+=2.9){const h=3+r()*4;RR(cols[Math.floor(r()*cols.length)],x,9-h,2.3,h,.4,0)}},
  flag:(w,kind)=>{LN('#8a6a3a',.8,[[3,0],[3,14]]);if(kind==='us'){for(let i=0;i<5;i++)RR(i%2?'#f4f0e8':'#b8302a',3.4,1+i*1.6,10,1.6,0,0);RR('#2a3a6a',3.4,1,4.4,4,0,0)}else{RR('#2a6a4a',3.4,1,10,8,0,0);E('#e8c030',8.4,5,2,2,0,0)}},
  lamp:()=>{E('rgba(255,220,140,.25)',8,6,8,7,0,0);RR('#8a6a3a',7,5,2,5,.3);E('#ffe6a0',8,4,2.4,2.6,0)},
  candles:()=>{for(const x of[4,8,12]){RR('#f4f0e4',x-.6,5,1.2,5,.2,0);E('#ffd060',x,4+Math.sin(T*7+x)*.2,.7,1.2,0,0)}},
  garland:(w,c1,c2)=>{const pts=[];for(let i=0;i<=w*4;i++)pts.push([i*4,2+Math.sin(i*Math.PI/4)**2*3]);LN(c1,1,pts);pts.forEach(([x,y],i)=>E(i%2?c2:c1,x,y+1,1,1.2,0,0))},
  stain:(w,h,col)=>E(col||'rgba(30,28,26,.22)',w*8,h*8,w*7,h*6,0,0),
  stripe:(w,h,col)=>RR(col,0,0,w*16,h*16,0,0),
  posters:(w,cols)=>{for(let i=0;i<w*2;i++){RR('#f0e8d0',1+i*8,1+(i%2),6.4,9,.2);RR(cols[i%cols.length],2+i*8,2.2+(i%2),4.4,4,.2,0);LN('#6a6a6a',.4,[[2+i*8,8+(i%2)],[6+i*8,8+(i%2)]])}}
};
function roomDecor(sc,ox,oy){for(const[k,x,y,w,...a]of sc.fin.decor||[]){const f=ROOM_DECOR[k];if(!f)continue;bx=x*ts+ox;by=y*ts+oy;fl=false;fw=16;f(w,...a)}}
// Room lighting: fin.dim darkens the room, fin.glow lists pools of lamplight [x,y,radius,'r,g,b']
const roomLC=document.createElement('canvas'),roomLG=roomLC.getContext('2d');
function roomLight(sc,ox,oy,vw,vh){const f=sc.fin;if(!f.glow)return;const q=4,w=Math.ceil(vw/q),h=Math.ceil(vh/q);if(roomLC.width!==w||roomLC.height!==h){roomLC.width=w;roomLC.height=h}
  roomLG.globalCompositeOperation='source-over';roomLG.clearRect(0,0,w,h);roomLG.fillStyle=`rgba(18,8,10,${f.dim||.3})`;roomLG.fillRect(0,0,w,h);roomLG.globalCompositeOperation='destination-out';
  for(const[x,y,r]of f.glow){const X_=(x*ts+ox)/q,Y_=(y*ts+oy)/q,R=r*ts/q,g=roomLG.createRadialGradient(X_,Y_,0,X_,Y_,R);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.5,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');roomLG.fillStyle=g;roomLG.fillRect(X_-R,Y_-R,R*2,R*2)}
  ctx.drawImage(roomLC,0,0,vw,vh);ctx.save();ctx.globalCompositeOperation='soft-light';for(const[x,y,r,c]of f.glow){const X_=x*ts+ox,Y_=y*ts+oy,R=r*ts*.9,g=ctx.createRadialGradient(X_,Y_,0,X_,Y_,R);g.addColorStop(0,`rgba(${c||'255,196,110'},.5)`);g.addColorStop(1,`rgba(${c||'255,196,110'},0)`);ctx.fillStyle=g;ctx.fillRect(X_-R,Y_-R,R*2,R*2)}ctx.restore()}
// Somebody sitting: the seat hides their legs
function drawSitter(n,sx,sy){const cut=sy-5.6*p;ctx.save();ctx.beginPath();ctx.rect(sx-20*p,sy-60*p,40*p,60*p-5.6*p);ctx.clip();drawPerson(sx,sy,n.d,0,n.o);ctx.restore()}
