// People: warm ink outlines, flat color, one hard shadow from a light up and to the left
/* ---------- drawing kit ----------
   Same 12 x 22 unit box everyone already draws against: head around (6,5.4), hands at y 14.5, soles at y 21.
   psh(color, path, {ink, dark}) fills a path, cuts one hard shadow along its right and bottom, and inks it. */
const INK='#2b1912',PSP=new Map();
const pIsGray=c=>{if(!c||c[0]!=='#'||c.length<7)return false;const[r,g,b]=rgb(c);return Math.max(r,g,b)-Math.min(r,g,b)<34&&(r+g+b)/3>120};
const pTone=(c,a)=>c&&c[0]==='#'&&c.length===7?sh(c,a):c;
const pEl=(x,y,rx,ry,rot=0)=>()=>{pc.ellipse(X(x),Y(y),rx*p,ry*p,fl?-rot:rot,0,6.2832);pc.closePath()};
const pPg=pts=>()=>{pts.forEach(([x,y],i)=>i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y)));pc.closePath()};
// smooth closed curve through the points
const pCv=pts=>()=>{const n=pts.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],s=m(pts[n-1],pts[0]);pc.moveTo(X(s[0]),Y(s[1]));for(let i=0;i<n;i++){const q=m(pts[i],pts[(i+1)%n]);pc.quadraticCurveTo(X(pts[i][0]),Y(pts[i][1]),X(q[0]),Y(q[1]))}pc.closePath()};
const pInk=w=>{pc.strokeStyle=INK;pc.lineWidth=Math.max(lnMin(),w*p);pc.lineJoin='round';pc.lineCap='round';pc.stroke()};
function psh(col,path,{ink=.5,dark=.75,tone=-.27,inside}={}){
  pc.beginPath();path();pc.fillStyle=col;pc.fill();
  if(dark||inside){pc.save();pc.clip();if(inside)inside();
    if(dark){pc.beginPath();pc.rect(bx-40*p,by-40*p,100*p,100*p);pc.translate(-dark*p,-dark*.55*p);path();pc.globalAlpha*=inside?.34:1;pc.fillStyle=inside?'#1c0f0c':pTone(col,tone);pc.fill('evenodd')}pc.restore()}
  if(ink){pc.beginPath();path();pInk(ink)}}
const pPlaid=(c,base)=>()=>{const d=pTone(base,-.22),w=(col,a)=>{pc.globalAlpha=a;pc.fillStyle=col};const A=pc.globalAlpha;
  for(const x of[1.6,4.4,7.2,10])w(c,A*.9),pc.fillRect(X(x)-.45*p,Y(6),.9*p,10*p);for(const y of[8.3,11,13.7])w(c,A*.9),pc.fillRect(X(6)-7*p,Y(y)-.45*p,14*p,.9*p);
  for(const x of[1.6,4.4,7.2,10])for(const y of[8.3,11,13.7])w(d,A),pc.fillRect(X(x)-.45*p,Y(y)-.45*p,.9*p,.9*p);
  w(pTone(base,.35),A);for(const x of[3,5.8,8.6])pc.fillRect(X(x)-.11*p,Y(6),.22*p,10*p);for(const y of[9.65,12.35])pc.fillRect(X(6)-7*p,Y(y)-.11*p,14*p,.22*p);pc.globalAlpha=A};
const pCamo=base=>()=>{for(const[x,y,rx,ry,k]of[[3,8.6,1.7,.9,-.35],[7.6,9.4,1.6,1,.25],[5.4,11.2,1.8,.8,0],[9.4,12.2,1.4,.9,-.35],[3.2,13.2,1.6,.8,.25],[7,14,1.5,.7,-.5],[1.4,11,1,1.2,-.4],[10.6,9.4,1,1,0]]){pc.fillStyle=k?pTone(base,k):'#3a3020';pc.beginPath();pEl(x,y,rx,ry,.3)();pc.fill()}};

// Faces are placed art pixel by art pixel: x counts from the middle of the head, y from the eye row
const pPx=()=>pc===fctx||Math.abs(p-ts/16)>.01?p/2.25:PX;
function pDot(col,x,y,w,h){const u=pPx(),cx=X(6),ey=Math.round(Y(4.95)/u)*u;pc.fillStyle=col;pc.fillRect(fl?cx-(x+w)*u:cx+x*u,ey+y*u,w*u,h*u)}

/* ---------- legs and boots ---------- */
function pLegs(d,step,pants,boot){
  const bt=pTone(boot,.14);
  if(d==='l'||d==='r'){
    // far leg first. A stride swings one forward and one back.
    const leg=(sw,lift,far)=>{const c=far?pTone(pants,-.3):pants,k=sw;
      psh(c,pCv([[4,13],[7.6,13],[7.9,15.5],[7.4+k*.6,18],[7.3+k,20-lift],[4.5+k,20-lift],[4.3+k*.6,17.6],[4,15.4]]),{dark:far?0:.7});
      psh(far?pTone(boot,-.2):boot,pCv([[4.3+k,18.9-lift],[7.1+k,18.9-lift],[7.4+k,19.6-lift],[9.2+k,20-lift],[9.4+k,21-lift],[4.2+k,21.1-lift],[4.2+k,20-lift]]),{dark:.4});
      LN(INK,.4,[[4.5+k,21-lift],[9+k,21-lift]]);if(!far){LN(bt,.3,[[4.9+k,19.6-lift],[4.9+k,20.4-lift]])}};
    const s=step===1?1.5:step===2?-1.5:0;leg(-s,s<0?0:s?.5:0,1);leg(s,s<0?.5:0,0);
  }else{
    const up=[step===1?1.1:0,step===2?1.1:0];
    [[2.7,6],[6,9.3]].forEach(([a,b],i)=>{const u=up[i],o=i?1:-1,mid=(a+b)/2;
      psh(pants,pCv([[a+.1,12.6],[b-.1,12.6],[b+.05,15.4],[b-.15,18.4-u],[b-.1,19.8-u],[a+.1,19.8-u],[a+.15,18.4-u],[a-.05,15.4]]),{dark:.7});
      // boot: toe toward the camera, heel away
      psh(boot,d==='u'?pCv([[a+.25,18.8-u],[b-.25,18.8-u],[b,20-u],[b-.1,21-u],[a+.1,21-u],[a,20-u]]):pCv([[a+.25,18.9-u],[b-.25,18.9-u],[b+.1+o*.1,20-u],[b+o*.25,21.2-u],[a+o*.25,21.2-u],[a-.1+o*.1,20-u]]),{dark:.5});
      if(d==='d'){LN('#c8a878',.2,[[mid-.2,19.9-u],[mid+.2,19.9-u]])}else LN(bt,.3,[[mid-.6,20.1-u],[mid+.6,20.1-u]]);
      LN(pTone(pants,.22),.28,[[a+.75,14.4],[a+.75,17.6-u]]);LN(pTone(pants,-.4),.25,[[a+.5,18.5-u],[b-.5,18.5-u]])});
    LN(INK,.35,[[6,14.6],[6,16.2]])}
}

/* ---------- head, hair and hats ---------- */
function pFace(d,q){
  const{skin,hair,beard,o,r,gray}=q,dk=pTone(skin,-.3),brow=pTone(hair,-.25),lip=pTone(skin,-.42),jaw=2.95+r(1)*.3;
  if(d==='u'){psh(skin,pEl(6,5.4,jaw,3.15));return}
  if(d==='d'){
    psh(skin,pEl(3,5.7,.75,.95),{ink:.42,dark:.2});psh(skin,pEl(9,5.7,.75,.95),{ink:.42,dark:.3});
    psh(skin,pCv([[3,3],[6,2],[9,3],[6+jaw+.1,5.8],[6+jaw*.72,8],[6,9],[6-jaw*.72,8],[6-jaw-.1,5.8]]),{dark:.6,tone:-.17});
    const fem=q.fem,B=r(3)<.5?0:1;
    pDot(pTone(skin,-.2),-1,2,3,2);pDot(pTone(skin,.22),-1,1,1,2);
    for(const k of[-4,2]){pDot('#24150f',k,0,2,2);pDot('#ffffff',k,0,1,1);pDot(brow,k<0?-5:2,-2,3,1);if(B)pDot(brow,k<0?-5:4,-1,1,1);if(fem)pDot('#24150f',k<0?-5:4,-1,1,1);if(gray)pDot(dk,k<0?-6:5,1,1,1),pDot(dk,k,3,2,1)}
    if(!beard||o.bun){pDot(gMix(skin,'#d0503c',.35),-6,3,2,1);pDot(gMix(skin,'#d0503c',.35),4,3,2,1)}
    if(r(6)<.22&&!gray){pDot(dk,-5,2,1,1);pDot(dk,-4,4,1,1);pDot(dk,4,2,1,1);pDot(dk,3,4,1,1)}
    if(beard&&!o.bun){
      const lo=8.9+r(7)*1.1;psh(beard,pCv([[2.85,5.4],[3.7,5.9],[4.7,6.7],[6,6.55],[7.3,6.7],[8.3,5.9],[9.15,5.4],[9,7.6],[7.9,lo],[6,lo+.7],[4.1,lo],[3,7.6]]),{ink:.42,dark:.55});
      const hi=pTone(beard,.2),lo2=pTone(beard,-.35);LN(hi,.24,[[3.9,7.2],[4.2,8.4]]);LN(hi,.24,[[4.9,8],[5.1,9]]);LN(lo2,.24,[[6.4,8.3],[6.4,9.2]]);LN(lo2,.24,[[7.6,7.4],[7.4,8.6]]);
      pDot('#7a3426',-2,6,4,1)
    }else{const m=r(5),c=fem?'#b8483c':lip;pDot(c,-2,5,4,1);if(m<.45){pDot(c,-3,4,1,1);pDot(c,2,4,1,1)}else if(m<.65)pDot(c,2,4,1,1);if(fem)pDot(c,-1,6,2,1)}
    if(o.stache){pDot(o.stache,-3,4,6,1);pDot(o.stache,-4,5,3,1);pDot(o.stache,1,5,3,1);pDot(pTone(o.stache,-.3),-4,6,1,1);pDot(pTone(o.stache,-.3),3,6,1,1)}
  }else{// profile, facing right (X mirrors it)
    psh(skin,pCv([[3.2,3],[6.2,2.1],[8.6,3],[8.95,4.6],[9.75,6.1],[8.9,6.8],[8.75,8.2],[7,9],[4.6,8.3],[3.1,6.2]]),{dark:.5,tone:-.17});
    const fem=q.fem;pDot('#24150f',3,0,2,2);pDot('#ffffff',4,0,1,1);pDot(brow,2,-2,4,1);if(fem)pDot('#24150f',2,-1,1,1);pDot(pTone(skin,-.2),5,3,2,1);
    if(gray)pDot(dk,2,1,1,1),pDot(dk,3,3,1,1);
    if(!beard||o.bun){pDot(gMix(skin,'#d0503c',.35),2,3,2,1);pDot(fem?'#b8483c':lip,4,5,2,1)}
    else{const lo=8.8+r(7)*1.1;psh(beard,pCv([[4.6,5.8],[5.7,6.2],[7,6.9],[8.9,6.7],[9.1,7.9],[8.4,lo],[6.4,lo+.4],[4.9,8]]),{ink:.42,dark:.5});pDot('#7a3426',4,6,2,1);LN(pTone(beard,.2),.24,[[5.6,7],[6,8.2]]);LN(pTone(beard,-.35),.24,[[7.2,8],[7.2,9]])}
    if(o.stache&&!(beard&&!o.bun)){pDot(o.stache,3,4,4,1);pDot(o.stache,2,5,3,1)}
    psh(skin,pEl(4.9,5.8,.75,.95),{ink:.4,dark:.2});LN(dk,.24,[[4.9,5.4],[5.1,5.9],[4.8,6.2]]);
  }
}
// Hair on the head itself; under a hat only what shows
function pHair(d,q,hat){
  const{hair,o,r,gray}=q,hi=pTone(hair,.24),lo=pTone(hair,-.3),st=Math.floor(r(8)*3),bald=gray&&hat==='none'&&r(9)<.35&&!o.long;
  if(o.long){if(d==='u')psh(hair,pCv([[2.7,3.2],[6,1.8],[9.3,3.2],[9.6,7],[9,10.6],[6,11.4],[3,10.6],[2.4,7]]),{dark:.8});
    else if(d==='d'){psh(hair,pCv([[3.2,3],[2.4,5],[2.2,8],[2.6,10.4],[3.9,10.2],[3.7,7.4],[3.6,5]]),{dark:.3});psh(hair,pCv([[8.8,3],[9.6,5],[9.8,8],[9.4,10.4],[8.1,10.2],[8.3,7.4],[8.4,5]]),{dark:.5})}
    else psh(hair,pCv([[3.2,2.6],[6,2.2],[6.4,4.4],[5.6,6.4],[5.4,9.4],[4,10.6],[2.2,9.8],[2.3,6]]),{dark:.6});
    LN(hi,.26,d==='u'?[[4.2,4.4],[3.9,9.6]]:[[3,5],[2.9,9]]);if(d==='u'){LN(lo,.26,[[6,4],[6,10.6]]);LN(lo,.26,[[7.6,4.6],[7.8,10]])}}
  if(hat!=='none'&&hat!=='bun'){
    if(d==='u'&&!o.long){psh(hair,pCv([[2.9,3.4],[9.1,3.4],[9.1,6.2],[8.4,7.9],[6,8.5],[3.6,7.9],[2.9,6.2]]),{dark:.7});LN(lo,.26,[[4.4,6.8],[4.6,8]]);LN(lo,.26,[[7.4,6.8],[7.3,8]])}
    else if(d==='d'&&!o.long){PG(hair,[[2.85,3.6],[3.7,3.6],[3.45,5.3],[2.95,5.4]],0);PG(hair,[[9.15,3.6],[8.3,3.6],[8.55,5.3],[9.05,5.4]],0)}
    else if(!o.long){psh(hair,pCv([[3,3.2],[6,3.2],[5.6,5],[4.4,5],[4.4,7.2],[3.3,7.2],[2.9,5.2]]),{ink:.4,dark:.3})}
    return}
  if(d==='u'){psh(hair,pCv([[2.8,4],[3.6,1.6],[6,.9],[8.4,1.6],[9.2,4],[9,6.6],[8,8.2],[6,8.6],[4,8.2],[3,6.6]]),{dark:.8});LN(hi,.28,[[4.2,2.6],[3.8,4.6]]);LN(lo,.26,[[6,2],[6,3.4]]);LN(lo,.26,[[4.6,6.6],[4.8,8]]);LN(lo,.26,[[7.2,6.4],[7.2,8]])}
  else if(bald){psh(hair,d==='d'?pCv([[2.7,3.6],[3.5,3.5],[3.6,5.4],[2.9,6]]):pCv([[3,3.6],[5,4],[4.6,6.8],[3.2,6.8]]),{ink:.36,dark:0});if(d==='d')psh(hair,pCv([[9.3,3.6],[8.5,3.5],[8.4,5.4],[9.1,6]]),{ink:.36,dark:0});LN(pTone(q.skin,.4),.3,[[4.8,2.8],[5.8,2.5]])}
  else if(d==='d'){
    const top=hat==='bun'?[[2.7,4.9],[2.6,2.8],[4,1.2],[6,.9],[8,1.2],[9.4,2.8],[9.3,4.9],[8.6,3.6],[7.2,3],[6,2.6],[4.8,3],[3.4,3.6]]
      :st===0?[[2.7,5],[2.5,2.6],[4,.9],[6.4,.4],[8.6,1.2],[9.5,3],[9.3,5],[8.7,3.7],[7,3.4],[4.6,2.6],[3.9,3.4],[3.2,3.8]]
      :st===1?[[2.8,4.8],[2.5,2.8],[3.6,1],[6,.6],[8.4,1],[9.5,2.8],[9.2,4.8],[8.6,3.2],[6,2.9],[3.4,3.2]]
      :[[2.7,5],[2.2,3],[3,1.6],[3.4,.6],[4.8,.8],[5.8,-.1],[7,.6],[8.4,.3],[8.8,1.6],[9.8,2.8],[9.3,5],[8.5,3.4],[7.6,4],[6.6,3],[5.6,3.9],[4.6,3],[3.6,3.7]];
    psh(hair,(st===2&&hat!=='bun'?pPg:pCv)(top),{dark:.6});LN(hi,.3,[[3.6,2.4],[4.8,1.5]]);LN(lo,.24,[[6.8,1.4],[7.6,2.4]]);LN(lo,.24,[[5.2,1.5],[5.4,2.3]])}
  else{psh(hair,pCv(st===2&&hat!=='bun'?[[2.6,4],[2.8,1.6],[4,.5],[6,-.1],[8,.6],[9.3,1.8],[9,3.6],[7.6,3.2],[6,4],[5.8,5],[4.4,5],[4.4,7.2],[3.2,7.2],[2.6,5.6]]:[[2.7,4],[3.2,1.6],[6,.7],[8.4,1.4],[9.1,3.2],[7.4,3.1],[6,3.8],[5.6,5],[4.4,5],[4.5,7.4],[3.3,7.4],[2.7,5.8]]),{dark:.6});LN(hi,.28,[[3.8,2.4],[5.4,1.6]]);LN(lo,.24,[[4.2,3.4],[3.6,5]])}
  if(hat==='bun'){const bxx=d==='l'||d==='r'?3.2:6,byy=d==='u'?2.2:d==='d'?.4:2;psh(hair,pEl(bxx,byy,1.75,1.5),{dark:.5});LN(hi,.26,[[bxx-.8,byy-.4],[bxx+.1,byy-.8]]);LN(lo,.24,[[bxx-.5,byy+.6],[bxx+.7,byy+.3]]);LN('#c84a3a',.36,d==='d'?[[4.9,1.45],[7.1,1.45]]:[[bxx+1,byy+.9],[bxx+1.6,byy-.2]])}
}
function pHat(d,hat,cap){
  const dk=pTone(cap,-.28),lt=pTone(cap,.25),side=d==='l'||d==='r';
  if(hat==='cap'){
    psh(cap,side?pCv([[2.7,4.1],[2.8,2],[4.2,.6],[6.4,.3],[8.4,1.3],[9.1,3],[9.1,4.1],[6,4]]):pCv([[2.7,4.1],[2.8,2.1],[4.2,.5],[6,.1],[7.8,.5],[9.2,2.1],[9.3,4.1],[6,3.8]]),{dark:.7});
    if(d==='d'){PG(lt,[[4.5,3.4],[4.7,1.3],[6,.9],[7.3,1.3],[7.5,3.4]],0);LN(dk,.24,[[4.5,3.5],[4.7,1.2]]);LN(dk,.24,[[7.5,3.5],[7.3,1.2]]);RR('#f4ead2',5,1.6,2,1.5,.3,0);PG(INK,[[5.2,2.9],[5.8,1.9],[6.1,2.4],[6.4,2.1],[6.8,2.9]],0);psh(dk,pCv([[2.4,4],[4,3.4],[6,3.2],[8,3.4],[9.6,4],[8.8,4.7],[6,4.4],[3.2,4.7]]),{dark:0})}
    else if(d==='u'){LN(dk,.26,[[6,.2],[6,3.6]]);LN(dk,.24,[[4,.8],[3.6,3.6]]);LN(dk,.24,[[8,.8],[8.4,3.6]]);psh('#7a3a26',pEl(6,4.1,1.3,.6),{ink:.3,dark:0});LN(dk,.4,[[4.6,3.9],[7.4,3.9]])}
    else{LN(dk,.24,[[5.6,.5],[5.4,3.8]]);LN(lt,.3,[[3.6,2.2],[4.4,1.3]]);psh(dk,pCv([[6.8,3.5],[8.6,3.2],[11.2,3.9],[11.4,4.5],[8.6,4.5],[6.8,4.3]]),{dark:0})}
    E(dk,6,.25,.45,.28,0,0)}
  else if(hat==='beanie'){psh('#f0e6d0',pEl(6,-.2,1.05,.95),{ink:.4,dark:.35});psh(cap,pCv([[2.6,3.6],[2.8,1.6],[4.4,.4],[6,.2],[7.6,.4],[9.2,1.6],[9.4,3.6],[6,3.6]]),{dark:.7});for(const x of[4,5.3,6.7,8])LN(dk,.24,[[x,2.2],[6+(x-6)*.6,.8]]);
    psh(dk,()=>{pc.roundRect(X(6)-3.5*p,Y(2.7),7*p,1.7*p,.6*p)},{dark:0});for(let i=0;i<8;i++)LN(cap,.36,[[3+i*.86,3.05],[3+i*.86,4.05]])}
  else if(hat==='cowboy'){
    psh(dk,pCv(side?[[.6,3.2],[2.6,3.4],[6,3.8],[9.4,3.4],[11.8,2.9],[11.4,4.1],[8,4.6],[4,4.6],[1,4.3]]:[[.2,2.9],[2,3.5],[6,3.7],[10,3.5],[11.8,2.9],[11.2,4.2],[8,4.7],[4,4.7],[.8,4.2]]),{dark:.3});
    psh(cap,pCv([[3.1,3.8],[3.3,1],[4.2,-.3],[5.2,-.2],[6,.4],[6.8,-.2],[7.8,-.3],[8.7,1],[8.9,3.8],[6,4]]),{dark:.7});PG(dk,[[5.5,.1],[6,.5],[6.5,.1],[6.3,1.6],[5.8,1.6]],0);PG('#5a3018',[[3.1,3.7],[3.15,2.8],[8.85,2.8],[8.9,3.7],[6,4]],0);RR('#d8b050',8,2.9,.7,.7,.1,0);LN(lt,.3,[[3.9,2.2],[4.3,.7]]);LN(lt,.3,[[1.2,3.3],[2.6,3.7]])}
  else if(hat==='bucket'){psh(cap,pPg([[3.1,3.8],[3.6,1.1],[4.4,.4],[7.6,.4],[8.4,1.1],[8.9,3.8]]),{dark:.6});psh(pTone(cap,-.12),pCv([[1.6,4.4],[3,3.2],[6,3],[9,3.2],[10.4,4.4],[8.6,4.9],[6,4.4],[3.4,4.9]]),{dark:.3});LN(lt,.22,[[3.3,3],[8.7,3]]);LN(dk,.2,[[2.6,4.2],[6,3.8],[9.4,4.2]]);for(const x of[4.6,5.2])E(INK,x,1.7,.16,.16,0,0)}
}

/* ---------- the whole person ---------- */
function paintPerson(d,step,o){
  const has=k=>Object.prototype.hasOwnProperty.call(o,k);
  const skin=o.skin||'#e3b08a',hair=o.hair||'#6b4a2b',beard=has('beard')?o.beard:hair,shirt=o.shirt||'#b4352c',plaid=has('plaid')?o.plaid:'#6e1c18',pants=o.pants||'#3f5c86',cap=o.cap||'#f07a22',boot='#5a3c26',hat=o.nocap?'none':o.bun?'bun':(o.hat||'cap');
  let seed=7;for(const ch of skin+hair+shirt+pants+cap)seed=(seed*31+ch.charCodeAt(0))%9973;
  const q={skin,hair,beard,o,gray:pIsGray(hair),r:k=>hash(seed*3+k*17,seed+k*5)},side=d==='l'||d==='r';
  q.fem=o.lash||o.bun||(o.long&&!beard);
  const inside=plaid?pPlaid(plaid,shirt):o.camo?pCamo(shirt):null,drk=pTone(shirt,-.38),lit=pTone(shirt,.28);
  pc.save();pc.globalAlpha*=.3;pc.fillStyle='#14202a';pc.beginPath();pEl(6.4,21,5,1.25)();pc.fill();pc.restore();
  // step 1 = near/left foot up, 2 = the other
  const sw=step===1?1.1:step===2?-1.1:0;
  const arm=(x,s,far)=>{// front and back view: s=-1 on the left
    const k=step?(s<0?sw:-sw)*.55:0,a=x-1.05,b=x+1.05;
    psh(shirt,pCv([[a+.35,8.2],[b-.35,8.2],[b+.15,10],[b+.1+s*.1,12],[b-.1,13.9-k],[a+.1,13.9-k],[a-.1+s*.1,12],[a-.2,10]]),{dark:.5,inside});
    LN(drk,.3,[[a+.2,13.2-k],[b-.2,13.2-k]]);psh(skin,pEl(x,14.6-k,.95,.95),{ink:.42,dark:.35});LN(pTone(skin,-.35),.22,[[x-s*.3,14.5-k],[x-s*.3,15.2-k]])};
  if(side){ // far arm
    psh(pTone(shirt,-.3),pCv([[5,8.4],[7.6,8.4],[8+sw*.4,11],[7.7+sw,13.6],[5.6+sw,13.6],[5.2+sw*.4,11]]),{dark:0});psh(pTone(skin,-.2),pEl(6.8+sw*1.2,14.4,.9,.9),{ink:.4,dark:0})}
  if(o.long&&d==='d')psh(pTone(hair,-.28),pCv([[2.6,4],[9.4,4],[9.7,9],[8.6,10.4],[3.4,10.4],[2.3,9]]),{dark:0});
  pLegs(d,step,pants,boot);
  // neck, then body
  psh(pTone(skin,-.14),pPg([[4.9,7.2],[7.1,7.2],[7.2,9],[4.8,9]]),{ink:.36,dark:0});
  const body=side?pCv([[4.2,7.9],[7.2,7.8],[8.4,9.4],[8.3,12],[8,14.8],[6,15.2],[3.9,14.8],[3.6,12],[3.7,9.2]]):pCv([[3.4,7.8],[6,7.5],...(q.fem?[[8.4,7.8],[9.3,8.9],[8.5,11.4],[9.2,14.9],[6,15.3],[2.8,14.9],[3.5,11.4],[2.7,8.9]]:[[8.6,7.8],[9.7,8.9],[9.4,12],[9.2,14.9],[6,15.3],[2.8,14.9],[2.6,12],[2.3,8.9]])]);
  psh(shirt,body,{dark:.8,inside});
  pc.save();pc.beginPath();body();pc.clip();
  // hem, belt and buckle
  if(!o.overalls&&!o.apron){RR('#4a2c1a',1.4,14.1,9.2,1.2,0,0);if(d==='d')RR('#d8b050',5.3,14.15,1.4,1,.2,0)}
  if(d==='d'&&!o.overalls&&!o.apron&&!o.logo){LN(drk,.28,[[6,8.6],[6,14]]);for(const y of[9.8,11.3,12.8])E('#f4ead2',6,y,.26,.26,0,0);if(plaid||o.camo){LN(drk,.28,[[7.2,10.2],[8.6,10.2]]);LN(drk,.24,[[7.2,10.2],[7.2,11.8],[8.6,11.8],[8.6,10.2]])}}
  if(d==='u'&&!o.overalls&&!o.vest){LN(drk,.28,[[3,9.6],[6,10],[9,9.6]])}
  if(o.logo&&d!=='u'){E('#f0e6c8',6,11,1.9,2.1,0,0);E('#2a1a10',6,11.6,.95,1.2,0,0);for(const[x,y,s]of[[5,9.9,.36],[5.6,9.55,.36],[6.2,9.5,.33],[6.75,9.75,.3],[7.15,10.2,.26]])E('#2a1a10',x,y,s,s*1.1,0,0)}
  if(o.vest){const v=o.vest;if(d==='u'){RR(v,1,7.4,10,7.4,.4,0);LN(pTone(v,-.35),.3,[[6,8],[6,14.6]]);for(const y of[9.6,11.4,13.2])LN(pTone(v,-.3),.24,[[2,y],[10,y]])}
    else if(side){PG(v,[[3,7.4],[6.6,7.4],[7,14.8],[3,14.8]],0);LN(INK,.36,[[6.6,7.8],[7,14.8]])}
    else{PG(v,[[1.4,7.4],[4.4,7.4],[4.9,14.6],[1.4,14.6]],0);PG(pTone(v,-.18),[[7.6,7.4],[10.6,7.4],[10.6,14.6],[7.1,14.6]],0);LN(INK,.36,[[4.4,7.6],[4.9,14.6]]);LN(INK,.36,[[7.6,7.6],[7.1,14.6]]);RR(pTone(v,-.3),2.6,11.4,1.8,1.7,.2,0);RR(pTone(v,-.4),7.6,11.4,1.6,1.7,.2,0)}}
  if(o.overalls){const v=o.overalls,vd=pTone(v,-.35);RR(v,1,12.2,10,4,0,0);
    if(d==='u'){LN(v,1,[[3.4,7.6],[6,11.4],[8.6,7.6]]);RR(v,4.6,11,2.8,2,.2,0)}
    else{PG(v,side?[[4.6,10],[8.4,10],[8.6,13],[4,13]]:[[3.7,9.8],[8.3,9.8],[8.8,12.6],[3.2,12.6]],0);LN(v,.95,side?[[5.6,10],[5.4,7.4]]:[[4.2,10],[4,7.4]]);if(!side)LN(v,.95,[[7.8,10],[8,7.4]]);
      LN(vd,.26,side?[[4.6,10.2],[8.4,10.2]]:[[3.8,10.1],[8.2,10.1]]);RR(vd,side?5.6:4.9,10.8,2.2,1.6,.2,0);RR(v,side?5.8:5.1,11,1.8,1.2,.1,0);for(const x of side?[5.6]:[4.2,7.8])E('#e8c04a',x,10.1,.42,.42,0,0)}}
  pc.restore();
  pc.beginPath();body();pInk(.5);
  if(o.apron){const v=o.apron,vd=pTone(v,-.3);if(d==='u'){LN(v,.8,[[2.8,12.6],[9.2,12.6]]);PG(v,[[5.2,12.8],[6,12.6],[6.8,12.8],[7.2,15.4],[6.2,14.4],[5,15.4]],.8)}
    else{psh(v,side?pCv([[6,9.6],[8.4,9.6],[8.8,12.4],[9,17.4],[5.8,17.6],[5.4,12.4]]):pCv([[4,9.4],[8,9.4],[8.3,11.8],[9.2,12.4],[9.4,17.4],[6,17.9],[2.6,17.4],[2.8,12.4],[3.7,11.8]]),{dark:.6});if(!side){LN(v,.6,[[4.2,9.6],[4.6,8]]);LN(v,.6,[[7.8,9.6],[7.4,8]]);LN(vd,.28,[[3,12.6],[9,12.6]]);LN(vd,.26,[[4.2,13.8],[4.2,15.4],[7.8,15.4],[7.8,13.8],[4.2,13.8]])}}}
  // collar
  if(d==='d'&&!o.camo){if(plaid||o.vest||o.apron){psh(lit,pPg([[4.3,7.6],[5.9,9],[5,9.7],[3.6,8.3]]),{ink:.32,dark:0});psh(shirt,pPg([[7.7,7.6],[6.1,9],[7,9.7],[8.4,8.3]]),{ink:.32,dark:0})}else{LN(drk,.5,[[4.4,7.9],[6,9],[7.6,7.9]])}}
  if(side){const k=sw;// near arm, over the body
    psh(shirt,pCv([[4.2,8.2],[7,8.2],[7.2-k*.3,10.6],[6.9-k,13.8],[4.7-k,13.8],[4.2-k*.3,10.8]]),{dark:.6,inside});LN(drk,.3,[[4.9-k,13.1],[6.8-k,13.1]]);psh(skin,pEl(5.9-k*1.15,14.6,1,.95),{ink:.42,dark:.35})}
  else{const a=q.fem?2.45:2.05;arm(a,-1);arm(12-a,1)}
  pFace(d,q);pHair(d,q,hat);if(hat!=='none'&&hat!=='bun')pHat(d,hat,cap);
}
// Map and room people are painted once per look and pose, then placed on whole pixels
function drawPerson(sx,sy,d,b,o={}){
  const step=b?1+Math.floor(T*3.5)%2:0;
  if(pc===ctx&&p===ts/16){
    const key=d+step+ts+JSON.stringify(o);let c=PSP.get(key);
    if(!c){c=document.createElement('canvas');c.width=Math.ceil(20*p);c.height=Math.ceil(28*p);const opc=pc;pc=c.getContext('2d');if(!sbPerson(pc,d,step,o)){bx=pxSnap(10*p)-6*p;by=pxSnap(4*p);fl=d==='l';fw=12;paintPerson(d,step,o)}pc=opc;if(PSP.size>360)PSP.clear();PSP.set(key,c)}
    if(SB.data)sbPersonShadow(d,step,sx,sy);
    pc.drawImage(c,pxSnap(sx)-pxSnap(10*p),pxSnap(sy-22*p)-pxSnap(4*p));bx=sx-6*p;by=sy-22*p;fw=12
  }else{bx=sx-6*p;by=sy-22*p;fl=d==='l';fw=12;paintPerson(d,step,o)}
  fl=false;
}
