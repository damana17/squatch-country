// Animals and Bigfoot, in the same ink-and-flat-color hand as people (js/people.js)
/* ---------- how it works ----------
   Every animal faces right in its own box of units and X() mirrors it. The rifle reads the painted pixels and the
   zones in js/hunt.js and js/shot.js use these same units, so a head, heart or leg has to stay where it is:
     deer, elk  16 x 13   head x 12+ y 0-3.6, heart x 6.4-12 y 4.6-9.3, legs below 9.2
     bear       18 x 13   head x 13+, heart x 8-13 y 4-9, legs below 9.4
     cougar     18 x 10   head x 13.4+, heart x 8-13.4 y 3.8-7.3, legs below 7.4
   Walks have eight poses so they step instead of sliding. */
const cPx=()=>pc===ctx?PX:p/2.25;
function cDot(col,x,y,w,h){const u=cPx();pc.fillStyle=col;pc.fillRect(Math.round((X(x)-(fl?w*u:0))/u)*u,Math.round(Y(y)/u)*u,w*u,h*u)}
// inked limb: [width, points] pieces share one outline
function cLimb(col,pieces){const e=Math.max(lnMin(),.3*p)/p;for(const[w,pts]of pieces)LN(INK,w+e*1.7,pts);for(const[w,pts]of pieces)LN(col,w,pts)}
const cStep=v=>Math.round(v/.7854)*.7854;
const cSnap=(sx,sy)=>pc===ctx?[pxSnap(sx),pxSnap(sy)]:[sx,sy];
// fur edge: teeth of length a along a polygon, leaning down
function cFur(pts,a,gap=1.1){const out=[];for(let i=0;i<pts.length;i++){const[x,y]=pts[i],[x2,y2]=pts[(i+1)%pts.length],L=Math.hypot(x2-x,y2-y),n=Math.max(1,Math.round(L/gap)),nx=(y2-y)/L,ny=-(x2-x)/L;for(let k=0;k<n;k++){const t=k/n,t2=(k+.62)/n;out.push([x+(x2-x)*t,y+(y2-y)*t],[x+(x2-x)*t2+nx*a,y+(y2-y)*t2+ny*a+a*.5])}}return pPg(out)}

/* ---------- deer and elk ---------- */
function drawDeer(a,sx,sy){
  [sx,sy]=cSnap(sx,sy);
  const elk=a.k==='elk',sc=elk?1.3:1,op=p;p=op*sc;bx=sx-8*p;by=sy-13*p;fl=a.fx<0;fw=16;
  const win=season()==='Winter',body=elk?(win?'#b08c60':'#b5834c'):win?'#7f6c58':'#9a6a3c',back=sh(body,-.26),lit=sh(body,.24),leg=elk?'#4c3424':sh(body,-.24),belly=elk?'#d8b882':'#dcc6a0',mane=elk?'#4e3222':body,hoof='#1e1610',cream='#f2e8d0',ant='#e8d8ae',head=elk?'#6a4a30':body;
  SHD(7.6,12.6,6.8,1.15);
  if(a.dead){// on its side: legs stretched out toward you, neck laid forward, head on the ground
    cLimb(sh(leg,-.3),[[.55,[[3.4,10],[1,11.2],[-.8,10.9]]],[.55,[[9.6,10.2],[11.4,11.6],[13,11.3]]]]);
    if(a.buck)cLimb(ant,elk?[[.5,[[14,9.6],[12.6,7.6],[12.4,5.2],[13.4,3.4]]],[.4,[[12.5,7],[14.2,6.2]]],[.4,[[12.4,5.4],[14,4.6]]]]:[[.42,[[14.2,9.8],[13.2,8],[13.6,6.2],[15,5.4]]],[.36,[[13.3,7.4],[14.6,6.9]]],[.34,[[13.8,6],[13.2,4.8]]]]);
    psh(body,pCv([[.6,8.8],[2.6,7.2],[5.4,8],[9,7.2],[11.8,8.2],[12,10.4],[9.2,11.8],[6.2,11.2],[3,12],[.8,10.8]]),{ink:.42,dark:0,inside:()=>{PG(back,[[0,6.6],[12,6.6],[11.4,8.6],[9,8.2],[5.6,8.8],[2.4,8.1],[.6,9.4]],0);E(belly,6.4,11.2,3.8,1,0,0);E(lit,10.2,9.4,1.1,.8,.2,0);E(lit,2.9,9.2,1.3,.9,0,0);if(elk)E(cream,.9,9.4,1.3,1.7,0,0);else E(cream,.8,10,.8,1,0,0)}});
    cLimb(leg,[[.95,[[3,10.8],[2.2,11.8]]],[.6,[[2.2,11.8],[.2,12.6],[-1.4,12.4]]]]);cLimb(leg,[[.8,[[9.8,10.8],[10.8,11.9]]],[.55,[[10.8,11.9],[12.6,12.7],[14,12.5]]]]);for(const[x,y]of[[-1.7,12.2],[13.9,12.3]])cDot(hoof,x,y,2,1);
    psh(mane,elk?cFur([[10.4,8],[12.6,8.6],[14.4,10],[14,11.6],[12,11.4],[10.4,10.4]],.4,.95):pCv([[9.8,8],[12.4,8.6],[14.4,10],[14,11.4],[11.8,11],[10.2,10]]),{ink:.36,dark:.5});
    psh(head,pCv([[13.2,10],[14.4,9.4],[16.2,10.6],[17.4,11.4],[17.2,12.4],[15.2,12.2],[13.4,11.6]]),{ink:.4,dark:.3});if(!elk)E(cream,16,12,.7,.28,.2,0);cDot('#15100c',16.7,11.4,2,1);LN(INK,.34,[[14.7,10.8],[15.5,11]]);psh(sh(head,-.14),pCv([[13.8,10.2],[12.4,9],[12.2,8.2],[13.4,8.4],[14.6,9.6]]),{ink:.32,dark:0});
    p=op;fl=false;return}
  const mv=a.sp>.3,ph=cStep(a.anim*8),s1=mv?Math.sin(ph)*1.25:0,s2=-s1,bob=mv&&Math.abs(Math.sin(ph))>.5?.28:0,run=a.sp>2.4;
  by-=bob*p;
  const hind=(x,s,c)=>{cLimb(c,[[1,[[x+.1,8],[x-.7+s*.35,10.2]]],[.55,[[x-.7+s*.35,10.2],[x-.3+s,12.3]]]]);PG(hoof,[[x-.7+s,12.1],[x+.1+s,12.1],[x+.4+s,13],[x-.8+s,13]],0)};
  const fore=(x,s,c)=>{cLimb(c,[[.8,[[x,8.2],[x+.2+s*.45,10.5]]],[.5,[[x+.2+s*.45,10.5],[x+s*.95,12.3]]]]);PG(hoof,[[x-.4+s*.95,12.1],[x+.4+s*.95,12.1],[x+.7+s*.95,13],[x-.5+s*.95,13]],0)};
  hind(4.4,s2,sh(leg,-.3));fore(10.5,s1,sh(leg,-.3));
  // the far antler sits behind the head
  const antler=(ox,c)=>{if(elk&&a.buck!==false)cLimb(c,[[.55,[[12.7+ox,.9],[11.8+ox,-1.6],[10.2+ox,-3.6],[8.6+ox,-5.6]]],[.4,[[12.3+ox,-.4],[14+ox,-1.1],[14.4+ox,-2]]],[.4,[[11.6+ox,-2],[13.2+ox,-3],[13.5+ox,-3.8]]],[.4,[[10.4+ox,-3.4],[11.6+ox,-4.8]]],[.36,[[9.4+ox,-4.6],[9.6+ox,-6.2]]]]);
    else if(!elk&&a.buck){const n=a.pts||1,l=[[.42,[[13+ox,.9],[12.5+ox,-.8],[13.2+ox,-2.4],[14.8+ox,-3.2]]]];if(n>1)l.push([.36,[[12.6+ox,-.5],[13.5+ox,-1.1]]]);if(n>2)l.push([.36,[[13.1+ox,-2.2],[12.9+ox,-3.8]]]);if(n>3)l.push([.34,[[14.1+ox,-2.9],[14.3+ox,-4.2]]]);cLimb(c,l)}};
  antler(elk?1.1:.9,sh(ant,-.28));
  // tail: a whitetail's goes up like a flag when it runs
  if(!elk){if(run)psh(cream,pCv([[2,5.8],[.4,4.6],[-.2,2.4],[1.2,2.6],[2.8,4.8]]),{ink:.34,dark:.2});else{psh('#3a2a1e',pCv([[2.4,5],[.8,5.4],[.4,7.6],[1.4,8],[2.4,6.6]]),{ink:.34,dark:0});cDot(cream,.9,7,1,2)}}
  const bodyP=pCv([[1,5.2],[3,4],[6.4,4.7],[9.2,4.1],[11.6,4.6],[12.7,6.6],[12.2,9],[9.8,9.8],[7.2,9.3],[4.8,9.6],[2.4,9.4],[1.1,7.6]]);
  psh(body,bodyP,{ink:.42,dark:0,inside:()=>{
    PG(back,[[.6,3.6],[12.4,3.6],[11.6,5.4],[9,5.2],[6.4,5.6],[3.4,5.1],[1,6.4]],0);
    PG(sh(body,-.16),[[4.6,8],[6.6,8.6],[9.4,8.4],[12.8,7.4],[12.6,10],[4,10]],0);E(belly,7.4,9.5,3.4,.75,0,0);
    // shoulder and haunch catch the light
    E(lit,10.1,6.3,1.3,1.1,.3,0);E(lit,3.6,6.5,1.6,1.1,-.2,0);LN(back,.3,[[5.4,6.4],[5.7,7.8],[5,8.8]]);LN(back,.3,[[8.8,6],[8.9,7.4],[9.4,8.6]]);
    if(elk){E(cream,1.8,6.6,1.7,2.4,0,0);cDot('#7a5a3a',1.1,5.6,1,2)}else E(cream,1.6,7.4,.8,1.3,0,0)}});
  hind(3.3,s1,leg);fore(9.7,s2,leg);
  psh(body,pCv([[2,6],[4.6,5.8],[5,8],[4,9.6],[2.6,9.4],[1.6,7.8]]),{ink:0,dark:.5});
  // neck
  if(elk){psh(mane,cFur([[9.4,5.4],[11,1.8],[13,1.2],[13.7,3.6],[12.9,7.8],[10.8,8.4]],.5,.95),{ink:.4,dark:.7,tone:-.35});LN(sh(mane,.24),.3,[[11,3],[10.4,5.4]]);LN(sh(mane,.24),.3,[[11.9,2.8],[11.4,5.6]])}
  else{psh(body,pCv([[9,5.6],[10.6,3.6],[11.6,1.2],[13.2,1.2],[13.2,4],[12.6,7.4],[10.6,7.8]]),{ink:0,dark:.5});LN(INK,.36,[[9.9,4.4],[11.1,2.8],[11.7,1.6]]);LN(INK,.36,[[13,3.4],[12.7,5.4]]);LN(back,.34,[[10.6,4.2],[11.7,2.2]]);E(cream,12.75,4,.5,.8,.1,0)}
  // far ear, head, near ear
  psh(sh(head,-.28),pCv([[13,1.2],[12.8,-.6],[13.6,-.9],[14,.8]]),{ink:.3,dark:0});
  psh(head,pCv([[11.6,1],[13.4,.4],[14.8,1.1],[16.8,2.3],[16.6,3.4],[14.6,3.5],[12.4,3.4],[11.6,2.2]]),{ink:.4,dark:.3});
  E(elk?'#8a6a4a':cream,15.2,3.05,.9,.35,.1,0);cDot('#15100c',15.9,2.2,2,2);
  if(!elk)E(cream,13.7,1.75,.62,.55,0,0);cDot('#120c08',13.5,1.45,2,2);cDot('#ffffff',13.5,1.45,1,1);
  psh(sh(head,-.1),pCv([[12.8,1.6],[10.6,.6],[9.8,-.8],[11.4,-.8],[13,.6]]),{ink:.34,dark:0});LN('#d8b090',.3,[[11,-.2],[12.2,.8]]);
  antler(0,ant);
  p=op;fl=false;
}

/* ---------- black bear ---------- */
function drawBear(a,sx,sy){
  [sx,sy]=cSnap(sx,sy);const op=p;p=op*1.25;bx=sx-9*p;by=sy-13*p;fl=a.fx<0;fw=18;
  const fur='#2c2420',dk_='#17120f',hi='#54443a',muz='#b98a5c',mv=a.sp>.3,ph=cStep(a.anim*7),s1=mv?Math.sin(ph)*1.1:0,s2=-s1,bob=mv&&Math.abs(Math.sin(ph))>.5?.3:0;
  SHD(9,12.6,7.8,1.3);
  if(a.dead){// flopped on its belly, paws out front, chin on the ground
    for(const[x,w]of[[12.6,2.6],[2.2,-1.8]])psh(dk_,pCv([[x-1.2,10.4],[x+1.4,10.4],[x+w,11.6],[x+w,12.7],[x-1,12.6]]),{ink:.36,dark:0});
    psh(fur,cFur([[1,10.4],[2.6,8],[5.8,6.6],[9,7.2],[11.6,6.2],[14,7.6],[14.8,10],[13.4,12],[9,12.2],[3.4,12.2]],.34),{ink:.42,dark:0,inside:()=>{PG(dk_,[[0,11],[4,10.8],[8,11.2],[14,10.4],[15,13],[0,13]],0);PG(hi,[[2.6,8],[5.8,6.4],[9,7],[11.6,6],[13.4,7.2],[11.6,7.6],[9,8.2],[6,7.8],[3.4,8.8]],0);for(const[x,y]of[[4.4,9.4],[6.6,9],[8.8,9.4],[10.8,8.8]])LN(hi,.26,[[x,y],[x+.35,y+.9]])}});
    psh(fur,pCv([[12.6,11.6],[14,11],[17,11.6],[17.6,12.4],[17,13],[13,12.9]]),{ink:.36,dark:.3,tone:-.35});for(let i=0;i<3;i++)cDot('#d8ccb4',16.4+i*.5,12.5,1,1);
    psh(dk_,pEl(15.8,8,.8,.8),{ink:.34,dark:0});psh(fur,pCv([[13.2,8.6],[14.6,7.6],[16.4,8],[17.8,9.2],[18.8,10.4],[18.2,11.6],[15.6,11.8],[13.6,11]]),{ink:.42,dark:.5,tone:-.35});psh(fur,pEl(14.3,8.1,.95,.95),{ink:.36,dark:0});E('#6a5040',14.3,8.2,.42,.42,0,0);psh(muz,pCv([[16.6,9.8],[18,9.9],[19,10.7],[18.6,11.6],[17,11.7],[16.2,10.8]]),{ink:0,dark:.3});cDot('#0c0a08',18.1,10,2,2);LN('#0a0806',.34,[[15.6,9.6],[16.4,9.8]]);p=op;fl=false;return}
  by-=bob*p;
  const lg=(x,s,c)=>{psh(c,pCv([[x-1.7,7],[x+1.7,7],[x+1.5+s*.4,9.6],[x+1.3+s*.8,12],[x+2+s,13],[x-1.4+s,13],[x-1.3+s*.5,10]]),{ink:.36,dark:.5,tone:-.35});for(let i=0;i<3;i++)cDot('#d8ccb4',x+.1+i*.62+s,12.55,1,1)};
  lg(5,s2,dk_);lg(12.4,s1,dk_);
  psh(fur,cFur([[1.4,7.6],[2.6,4.8],[5.6,3.6],[8.8,4],[11.2,2.8],[13.6,3.6],[14.8,6.2],[13.8,9.4],[10.6,9.8],[6,9.9],[2.6,9.6]],.34),{ink:.42,dark:0,inside:()=>{
    PG(dk_,[[0,8.2],[4,8.6],[8,8.2],[12,8.8],[16,7.4],[16,11],[0,11]],0);PG(hi,[[2.6,4.6],[5.6,3.4],[8.8,3.8],[11.2,2.6],[13.2,3.4],[11.6,4.4],[9,5],[6,4.6],[3.4,5.4]],0);
    for(const[x,y]of[[3.4,6.4],[5.4,5.8],[7.4,6.4],[9.4,6],[11.2,5.4],[6.2,7.6],[10.2,7.4]])LN(hi,.26,[[x,y],[x+.35,y+.95]])}});
  E(dk_,1.6,6.2,.8,.7,0,.5);
  lg(3.5,s1,fur);lg(11.2,s2,fur);
  // head low, ears round
  psh(dk_,pEl(15.6,3.2,.85,.85),{ink:.34,dark:0});
  psh(fur,pCv([[12.4,4],[14,2.8],[16,3.4],[17.4,4.6],[18.8,5.8],[18.4,7.4],[16,7.9],[13.6,8],[12.4,6.4]]),{ink:.42,dark:.5,tone:-.35});
  psh(fur,pEl(13.9,3.3,1,1),{ink:.36,dark:0});E('#6a5040',13.9,3.4,.45,.45,0,0);
  psh(muz,pCv([[16.4,5.2],[17.8,5.3],[18.9,6.1],[18.6,7.3],[16.8,7.5],[16,6.4]]),{ink:0,dark:.3});cDot('#0c0a08',18.1,5.5,2,2);LN('#5a3a24',.26,[[16.9,7],[18.2,6.9]]);
  cDot('#0c0a08',15.7,4.8,2,2);cDot('#e8dcc4',15.7,4.8,1,1);LN(hi,.3,[[14.6,4.2],[16,4]]);
  p=op;fl=false}

/* ---------- cougar ---------- */
function drawCougar(a,sx,sy){
  [sx,sy]=cSnap(sx,sy);const op=p;bx=sx-9*p;by=sy-10*p;fl=a.fx<0;fw=18;
  const fur='#c89458',dk_='#946436',lt='#e8bc84',wh='#f4e6cc',tip='#2c2018',mv=a.sp>.3,ph=cStep(a.anim*8),s1=mv?Math.sin(ph)*1.35:0,s2=-s1;
  SHD(9,9.6,7.8,1);
  if(a.dead){cLimb(fur,[[.85,[[3,8],[.8,8.4],[-1,7.4],[-1.8,7.8]]]]);LN(tip,.85,[[-1.4,7.5],[-1.8,7.8]]);cLimb(dk_,[[.85,[[4.6,8.4],[3,9.2],[1.6,9.2]]],[.85,[[11.4,8.4],[13.2,9.2],[14.8,9.2]]]]);
    psh(fur,pCv([[1.8,7.6],[3.6,5.6],[6.6,6.4],[10,5.4],[12.8,6],[14,7.6],[12.6,9],[8.6,8.6],[5,9.2],[2.4,8.8]]),{ink:.42,dark:0,inside:()=>{PG(dk_,[[1,5],[14,4.6],[12.8,6.4],[10,6.2],[6.6,7],[3,6.6]],0);E(lt,11.2,7.2,1.1,.7,0,0);E(lt,4,7.3,1.2,.7,0,0);E(wh,8.2,8.6,3,.6,0,0)}});
    cLimb(fur,[[.9,[[4.2,8.6],[3.4,9.4],[1.8,9.6]]],[.9,[[11.8,8.6],[13,9.4],[15,9.6]]]]);
    psh(fur,pCv([[13,6.2],[14,5],[15.8,4.8],[17.4,5.8],[17.9,7.4],[16.8,8.7],[14.6,8.8],[13,7.8]]),{ink:.42,dark:.4});psh(fur,pEl(14.3,5.2,.75,.7),{ink:.36,dark:0});E(wh,16.9,7.7,.8,.65,0,0);cDot('#b8604a',17.1,6.7,1,1);LN(tip,.34,[[15.3,6.7],[16.1,6.9]]);p=op;fl=false;return}
  const lg=(x,s,c,f)=>{const k=f?.15:-.6;cLimb(c,[[f?1:1.35,[[x,5.6],[x+k+s*.4,7.6]]],[.8,[[x+k+s*.4,7.6],[x+s*.95,9.2]]],[.75,[[x+s*.95,9.35],[x+.7+s*.95,9.45]]]])};
  // the long tail, black at the tip
  const tw=Math.round(Math.sin(T*1.6)*2)*.35;cLimb(fur,[[.85,[[3,5],[.6,6],[-1.4,7.8+tw*.3],[-1.6,9+tw],[-.2,9.2+tw]]]]);LN(tip,.85,[[-1.2,9.1+tw],[-.2,9.2+tw]]);
  lg(5.2,s2,dk_,0);lg(12.4,s1,dk_,1);
  psh(fur,pCv([[2,5.6],[3.4,3.8],[6.4,4.2],[9.4,3.6],[12.4,3.4],[14.4,4.8],[13.8,7.2],[11,7.8],[8,7.4],[5,7.8],[2.4,7]]),{ink:.42,dark:0,inside:()=>{PG(dk_,[[1,3],[15,2.6],[13,4.4],[9.4,4.5],[6,5],[2.6,4.9]],0);E(lt,11.6,5.6,1.3,.9,0,0);E(lt,4,5.7,1.4,.9,0,0);E(wh,8.6,7.6,3.4,.65,0,0);LN(dk_,.3,[[6,5.6],[6.2,6.8]]);LN(dk_,.3,[[10,5],[10.4,6.6]])}});
  lg(4,s1,fur,0);lg(11.4,s2,fur,1);
  psh(fur,pCv([[11.4,5.4],[12.2,3.4],[13.8,2.4],[15,3.6],[14.6,6],[13,7]]),{ink:0,dark:.4});
  psh(dk_,pEl(16.3,1.35,.65,.65),{ink:.34,dark:0});
  psh(fur,pCv([[13,3.4],[13.6,1.4],[15.6,.8],[17.4,1.8],[18,3.6],[17.6,5.4],[15.8,6.2],[13.8,5.6]]),{ink:.42,dark:.4});
  psh(fur,pEl(14.3,1.5,.8,.8),{ink:.36,dark:0});cDot(tip,14.1,1.2,1,1);
  E(wh,17,4.75,.95,.85,0,0);E(wh,15.8,5.3,.9,.5,0,0);cDot('#c06a54',17.1,3.5,2,1);cDot(tip,17.3,4.6,1,1);LN(tip,.3,[[16.4,3.8],[16.1,4.9]]);
  cDot('#e8c43a',15.3,2.7,2,2);cDot('#120c08',15.75,2.7,1,2);cDot(tip,15,2.3,3,1);
  fl=false}

/* ---------- the dogs and the cat ---------- */
// one hound frame, dressed as a bluetick or as Biscuit
function cHound(o,anim,wag,mv){
  const st=mv?Math.sin(cStep(anim*6.5))*.95:0,w=Math.round(Math.sin(wag)*2)*.5;SHD(7,8.6,5.2,.9);
  cLimb(o.dk,[[.75,[[3.9,5.4],[3.7-st,8.5]]],[.75,[[9.4,5.4],[9.6+st,8.5]]]]);
  cLimb(o.fur,[[.6,[[2.6,4.2],[.9,2.9],[.5+w*.4,1.2]]]]);cDot(o.tip,.1+w*.4,1,2,1);
  psh(o.fur,pCv([[1.6,4.4],[3.2,2.8],[7,3.2],[9.6,2.4],[11.2,4],[10.4,6.6],[7.4,6.4],[4,6.6],[2,6]]),{ink:.4,dark:.5,inside:()=>{if(o.spot)for(let i=0;i<20;i++){const x=2+hash(i,3)*8.6,y=3+hash(i,9)*3.4;cDot(i%3?o.spot:sh(o.fur,.3),x,y,1,1)}if(o.saddle)PG(o.saddle,[[3,2],[8.2,2],[7.6,4.6],[5.6,5.2],[3.6,4.4]],0);E(o.chest,10.2,5.6,1.2,1.2,0,0)}});
  cLimb(o.fur,[[.8,[[3,5.4],[2.9+st,8.5]]],[.75,[[8.6,5.4],[8.7-st,8.5]]]]);for(const x of[2.7+st,8.5-st])cDot(o.paw,x,8.1,2,1);
  LN(o.collar,.6,[[9.4,3.2],[10.6,4.6]]);
  psh(o.head,pCv([[9.4,2.4],[10.4,.9],[12,.8],[13,2],[14.2,2.7],[14,3.9],[12.2,4.2],[10,4.2]]),{ink:.4,dark:.35});E(o.muz,13,3.2,.95,.6,.1,0);cDot('#15100c',13.6,2.4,1,1);
  cDot('#15100c',11.6,1.7,2,2);cDot('#ffffff',11.6,1.7,1,1);if(o.brow)cDot(o.brow,11.6,1.2,2,1);
  psh(o.ear,pCv([[9.9,1],[11,1.4],[11,4],[10,5],[9.2,3.4]]),{ink:.36,dark:0})}
function drawDog(sx,sy){[sx,sy]=cSnap(sx,sy);bx=sx-7*p;by=sy-9*p;fl=(dogP.fx||1)<0;fw=14;const k='_'+Math.round(dogP.anim*50),mv=drawDog.k!==k;if(mv){drawDog.k=k;drawDog.t=T}
  cHound({fur:'#76828e',dk:'#4c565f',spot:'#333c45',saddle:'#262a30',chest:'#b4bcc2',head:'#2c3036',muz:'#b87a48',ear:'#1f2226',brow:'#b87a48',paw:'#b87a48',tip:'#e8e4d8',collar:'#d84a2a'},dogP.anim,T*9,T-(drawDog.t||0)<.25);fl=false}
function drawBiscuit(sx,sy){[sx,sy]=cSnap(sx,sy);const op=p;p=op*.74;bx=sx-7*p;by=sy-9*p;fl=(biscuit.fx||1)<0;fw=14;cHound({fur:'#c08a4c',dk:'#8a5c2c',saddle:null,chest:'#f2e0bc',head:'#c08a4c',muz:'#f2e0bc',ear:'#8a5c2c',paw:'#f2e0bc',tip:'#f2e0bc',collar:'#3a7ad0'},biscuit.anim,T*13,true);p=op;fl=false}
function drawCat(sx,sy){[sx,sy]=cSnap(sx,sy);bx=sx-8*p;by=sy-11*p;fl=Math.sin(T*.4)>0;fw=16;const c='#e08a3a',d='#a85a1e',w='#fbeed4',k=Math.round(Math.sin(T*2)*2)*.4;SHD(8,10.6,5.4,1);
  cLimb(c,[[1,[[4.4,9],[2.2,8],[1.6,5.6+k],[2.4,4+k]]]]);cDot(d,1.2,6,2,1);
  psh(c,pCv([[3.4,9],[4.4,6],[8,4.8],[11.4,6.6],[12,9.6],[10.6,10.9],[4.6,10.9]]),{ink:.4,dark:.6,inside:()=>{for(const x of[5.4,7.2,9])LN(d,.5,[[x,4.8],[x-.4,8.2]]);E(w,10.8,9.4,1.1,1.6,0,0)}});
  psh(c,pCv([[9,5],[9,2],[10.2,1.2],[11.2,2.6],[12.8,2.6],[13.8,1.2],[15,2],[14.8,5],[13.6,7],[10.4,7]]),{ink:.4,dark:.4});LN(d,.36,[[12,2.8],[12,3.8]]);LN(d,.36,[[11,3],[11.1,3.7]]);LN(d,.36,[[13,3],[12.9,3.7]]);E(w,12,5.9,1.3,.8,0,0);cDot('#2a3a1a',10.6,4.3,1,2);cDot('#2a3a1a',13.2,4.3,1,2);cDot('#d8706a',11.8,5.3,1,1);LN(INK,.22,[[11.4,6.1],[12,6.4],[12.6,6.1]]);
  for(const x of[6,9.4])psh(w,pEl(x,10.6,1,.6),{ink:.34,dark:0});fl=false}

/* ---------- Bigfoot ----------
   16 x 32 units. Eyes at (8.9,4.6) and (10.4,4.6): the night glow is drawn there. */
function drawSquatch(s,sx,sy){
  [sx,sy]=cSnap(sx,sy);bx=sx-8*p;by=sy-32*p;fl=s.fx<0;fw=16;
  const fur='#5a3d29',dk_='#352217',lt='#86603f',skin='#5c4234',skl='#7d5c48',ink='#1a0f09',mv=s.sp>.2,ph=mv?cStep(s.anim*5):0,k=mv?Math.sin(ph):0,bob=mv&&Math.abs(k)<.4?.5:0;
  SHD(8.2,31.2,7,1.4);
  const sh_={ink:.5,dark:.9,tone:-.36},tuft=(pts,c=lt)=>{for(const[x,y,l]of pts)LN(c,.34,[[x,y],[x-.15,y+l*.55],[x+.3,y+l]])};
  // legs: heavy thighs, knees always a little bent, big bare feet
  const leg=(q,x,c,far)=>{const l=mv&&q>.4?.9:0,f=q*2.1;
    psh(c,cFur([[x-2.5,18],[x+2.2,17.6],[x+2.6+f*.35,22],[x+1.7+f*.9,25.4],[x+1.3+f,29.6-l],[x-1.5+f,29.6-l],[x-1.4+f*.7,26],[x-2.6+f*.25,22.4]],.45,1.4),far?{...sh_,dark:0}:sh_);
    psh(far?'#3c2a20':skin,pCv([[x-1.9+f,28.6-l],[x+1.2+f,28.6-l],[x+2.6+f,29.9-l],[x+4.4+f,30.5-l],[x+4.2+f,31.8-l],[x-2+f,31.9-l]]),{ink:.42,dark:.3});for(let i=0;i<3;i++)cDot(far?'#241610':ink,x+2.4+f+i*.62,30.8-l,1,1);
    if(!far)tuft([[x-.6+f*.3,20.4,2],[x+.6+f*.4,23.2,1.8],[x-.4+f*.8,26.4,1.6]])};
  const stand=mv?k:.1;leg(mv?-k:.25,mv?9.2:10.4,dk_,1);
  by-=bob*p;
  // arms hang past the hip; the elbow bends back, long fur off the forearm
  const arm=(q,x,c,far)=>{const f=q*2.4,e=q*1.1;
    if(!far&&s.eat){psh(c,cFur([[x-2,9.4],[x+1.8,9.2],[x+2.2,13],[x+4.4,14.2],[x+3.4,16.8],[x-.6,16.4],[x-2.4,13]],.4,1.4),sh_);psh(c,cFur([[x+1.6,15.8],[x+3.8,13.4],[x+7,9.2],[x+8.6,10.4],[x+5.4,15],[x+3,16.8]],.35,1.4),sh_);psh(skin,pEl(x+8,8.9,1.4,1.3),{ink:.42,dark:.3});psh('#f2a0c0',pPg([[x+7,6.4],[x+10.2,6.8],[x+9.8,8.8],[x+7,8.4]]),{ink:.36,dark:.3});return}
    psh(far?'#3c2a20':skin,pCv([[x-.9+f,21.6],[x+1.5+f,21.4],[x+2.1+f,23.4],[x+1.5+f,25.4],[x-.3+f,25.6],[x-1.1+f,23.8]]),{ink:.42,dark:.35});if(!far){LN(ink,.3,[[x+f+.2,24],[x+f+.2,25.2]]);LN(ink,.3,[[x+f+1,23.8],[x+f+1,24.8]])}
    psh(c,cFur([[x-1.2,8.2],[x+1.6,8.8],[x+1.7+e*.5,12.4],[x+1.1+e,15.4],[x+1.6+f*.9,18.6],[x+1.5+f,22],[x-1+f,22.2],[x-1.9+f*.7,19],[x-2.3+e,15.8],[x-2.2+e*.5,11.6]],.48,1.35),far?{...sh_,dark:0}:sh_);
    if(!far)tuft([[x-.8+e*.3,11,2.2],[x+.1+e*.6,14,2],[x-.8+f*.7,17.4,2],[x+.3+f*.9,19.4,1.8]])};
  arm(mv?k:.25,12.6,dk_,1);
  // body: sloped shoulders, deep chest, narrower at the hip; no neck to speak of
  psh(fur,cFur([[2.6,10],[4.4,7.6],[8,6.4],[11.4,7.2],[13.4,9.6],[13.2,13.4],[11.8,17],[11.6,20.6],[8.6,21.6],[5,20.8],[4.6,17.2],[3,13.6]],.5,1.4),{...sh_,dark:1.3});
  PG(lt,[[4.4,8.6],[8,7.4],[10.4,7.9],[8.2,8.8],[5.4,9.8]],0);tuft([[6.4,11.4,1.8],[10.2,11.2,1.8],[7.2,16.2,2],[9.4,16.6,1.8],[6,18.6,1.8]]);
  // chest and belly muscle under the fur
  LN(dk_,.45,[[8.7,10.4],[8.9,13.4]]);LN(dk_,.45,[[5.6,12.8],[7.2,13.8],[8.9,13.4],[10.8,13.7],[12.2,12.6]]);LN(dk_,.4,[[8.8,15],[8.7,18.4]]);
  leg(stand,mv?7.1:6.4,fur,0);
  psh(fur,cFur([[4.4,17.6],[11.4,17.6],[10.6,20.2],[8,21],[4.8,20.6]],.5,1.3),{ink:0,dark:.6,tone:-.36});
  // head: crest to the back, heavy brow, flat nose
  psh(fur,cFur([[4.6,8.4],[4.4,5],[5.4,2.4],[7.2,.5],[9.2,.4],[11,1.6],[12,3.8],[12,6.6],[10.6,9],[7.4,9.6]],.42,1.1),{...sh_,dark:.7});
  tuft([[6,2.8,1.8],[7.4,1.4,1.4],[5.6,5.2,2]]);
  psh(skin,pCv([[7.6,4.2],[8.6,3.2],[11,3.2],[12,4.4],[12.1,6.4],[11.2,8],[9,8.1],[7.8,6.6]]),{ink:.34,dark:.35});
  E(skl,8.5,6.2,.7,.5,0,0);PG(dk_,[[7.5,4.3],[8.4,3.3],[11.3,3.3],[12.2,4.3],[11.2,4.2],[9.8,4.5],[8.6,4.2]],0);
  cDot('#120a06',8.55,4.35,2,2);cDot('#120a06',10.15,4.35,2,2);cDot('#e89a3c',8.55,4.35,1,1);cDot('#e89a3c',10.15,4.35,1,1);
  PG(skl,[[9.4,4.8],[10.1,4.8],[10.7,6.2],[9.1,6.2]],0);cDot(ink,9.1,6,1,1);cDot(ink,10.3,6,1,1);LN(ink,.34,[[8.7,7.2],[9.8,7.4],[10.9,7.1]]);
  tuft([[8.6,8.2,1.3],[9.8,8.4,1.4],[10.8,8,1.2]],fur);
  arm(mv?-k:-.1,3.6,fur,0);
  fl=false;
}
