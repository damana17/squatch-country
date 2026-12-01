// How every animal is drawn: deer, elk, bear, cougar, the hound and the cat. Storybook style (THEME.md 6.6)
/* ---------- how it works ----------
   Real anatomy, cartoon finish:
   - an animal is a list of parts (closed point lists, smoothed into curves)
   - anGroup draws the ink silhouette of every part first, then the fills on top,
     so there is one bold outline around the whole animal and none between parts
   - then a warm light rim (upper left) and a shadow rim (lower right) over the
     whole silhouette, and short fur strokes inside each part
   Hunting hit zones (js/shot.js) read the sprite frame, so each animal keeps its
   old frame: deer/elk 16 wide with the ground at y 12.75, bear and cougar 18 wide.
   The deer and elk are drawn in "design units" (a deer is 11 at the shoulder) and
   scaled into that frame. Mockup and tuning page: mockups/wildlife.html.
*/
const AN_INK='#24160c';
function anPath(pts,dx=0,dy=0){const P=new Path2D(),n=pts.length,m=i=>{const a=pts[i%n],b=pts[(i+1)%n];return[(a[0]+b[0])/2+dx,(a[1]+b[1])/2+dy]};const s0=m(n-1);P.moveTo(X(s0[0]),Y(s0[1]));for(let i=0;i<n;i++){const q=m(i);P.quadraticCurveTo(X(pts[i][0]+dx),Y(pts[i][1]+dy),X(q[0]),Y(q[1]))}P.closePath();return P}
// a tapering limb from a (width wa) to b (width wb), as a closed point list
function anLimb(a,b,wa,wb){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,ux=dx/L,uy=dy/L;
  return[[a[0]+nx*wa/2,a[1]+ny*wa/2],[(a[0]+b[0])/2+nx*(wa+wb)/4,(a[1]+b[1])/2+ny*(wa+wb)/4],[b[0]+nx*wb/2,b[1]+ny*wb/2],[b[0]+ux*wb*.5,b[1]+uy*wb*.5],[b[0]-nx*wb/2,b[1]-ny*wb/2],[(a[0]+b[0])/2-nx*(wa+wb)/4,(a[1]+b[1])/2-ny*(wa+wb)/4],[a[0]-nx*wa/2,a[1]-ny*wa/2],[a[0]-ux*wa*.5,a[1]-uy*wa*.5]]}
const anRot=(pts,c,a)=>pts.map(([x,y])=>{const dx=x-c[0],dy=y-c[1],C=Math.cos(a),S_=Math.sin(a);return[c[0]+dx*C-dy*S_,c[1]+dx*S_+dy*C]});
const anInkW=()=>Math.max(lnMin()*.9,p*.3);
// the 3x3 shot-test canvas only needs the silhouette
const anQuick=()=>typeof hitG!=='undefined'&&pc===hitG;
function anGroup(parts){
  pc.lineJoin='round';pc.lineCap='round';
  for(const q of parts){const P=anPath(q.pts);pc.lineWidth=anInkW()*2;pc.strokeStyle=AN_INK;pc.stroke(P);pc.fillStyle=AN_INK;pc.fill(P)}
  if(anQuick())return;
  for(const q of parts){const P=anPath(q.pts);pc.fillStyle=q.col;pc.fill(P);
    if(q.pat||q.fur){pc.save();pc.clip(P);if(q.pat)q.pat();if(q.fur)anFur(q);pc.restore()}}
  anRim(parts,.4,.55,'rgba(255,236,200,.24)');anRim(parts,-.6,-.9,'rgba(40,20,8,.34)');
  for(const q of parts)if(q.after){pc.save();pc.clip(anPath(q.pts));q.after();pc.restore()}
}
// the silhouette minus itself shifted: a rim along one side. Done on a small mask around the animal.
const AN_MC=document.createElement('canvas'),AN_MG=AN_MC.getContext('2d');
function anRim(parts,dx,dy,col){
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of parts)for(const[x,y]of q.pts){const a=X(x),b=Y(y);if(a<x0)x0=a;if(a>x1)x1=a;if(b<y0)y0=b;if(b>y1)y1=b}
  const pad=p*2+4;x0=Math.floor(x0-pad);y0=Math.floor(y0-pad);const w=Math.ceil(x1+pad)-x0,h=Math.ceil(y1+pad)-y0;if(w<=0||h<=0||w*h>4e6)return;
  if(AN_MC.width<w)AN_MC.width=w;if(AN_MC.height<h)AN_MC.height=h;const g=AN_MG;
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);g.setTransform(1,0,0,1,-x0,-y0);
  g.fillStyle='#000';for(const q of parts)g.fill(anPath(q.pts));
  g.globalCompositeOperation='destination-out';for(const q of parts)g.fill(anPath(q.pts,dx,dy));
  g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(x0,y0,w,h);g.globalCompositeOperation='source-over';g.setTransform(1,0,0,1,0,0);
  pc.drawImage(AN_MC,0,0,w,h,x0,y0,w,h)}
// short hair strokes, following the body
function anFur(q){const r=mulberry(q.seed||5),xs=q.pts.map(v=>v[0]),ys=q.pts.map(v=>v[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),n=Math.min(60,Math.round((x1-x0)*(y1-y0)*q.fur));
  for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0),a=(q.ang||.5)+(r()-.5)*.5,l=.7+r()*.6;LN(r()<.5?sh(q.col,-.2):sh(q.col,.14),.16,[[x,y],[x+Math.cos(a)*l,y+Math.sin(a)*l]],.55)}}
const anHoof=(h,c='#2a1c12')=>({pts:[[h[0]-.5,h[1]-.7],[h[0]+.6,h[1]-.6],[h[0]+.8,h[1]+.05],[h[0]-.6,h[1]+.05]],col:c});
// what an animal is doing, from its state
function anPose(o){const a=o.src||o;if(o.dead||a.dead)return'dead';if(a.wound&&a.flee<=0&&(a.bedT||0)>0)return'bed';if((o.sp??a.sp)>.3)return'walk';
  if((a.alert||0)>.45||a.lure)return'alert';if(a._sd==null)a._sd=Math.random()*6.28;return Math.sin(T*.35+a._sd)>-.1?'graze':'stand'}
function anSeason(){const s=typeof season==='function'&&typeof S!=='undefined'&&S?String(season()):'';return/win/i.test(s)?'winter':/fall|aut/i.test(s)?'fall':'summer'}
const anSnow=()=>typeof snowOn==='function'&&snowOn();

/* ---------- deer and elk ---------- */
// H: shoulder height in game units; frame: the old sprite's scale; xoff: where the design sits in the 16-wide frame
const AN_SPEC={
  deer:{H:8.2,frame:1,xoff:2.1,len:1,legs:1,depth:1,hump:1,neckL:1,neckW:1,head:1,
    coat:{summer:'#a26a38',fall:'#8a6240',winter:'#7c6e62'},belly:'#e6d6b6',leg:'#8a5e38',face:'#8e6440',nose:'#1a120c',tail:'#22170f',mane:null},
  elk:{H:10.7,frame:1.3,xoff:1.25,len:1.18,legs:.93,depth:1.1,hump:1.8,neckL:1.08,neckW:1.25,head:1.22,
    coat:{summer:'#b88a56',fall:'#ad8452',winter:'#c8aa7c'},belly:'#4a2e1c',leg:'#3e2616',face:'#5e3e24',nose:'#1a120c',tail:'#d8bc8a',mane:'#4a2c18',rump:'#eedbb0'},
};
const AN_ANT='#eadcb8';
function drawDeer(a,sx,sy){
  const elk=a.k==='elk',s=AN_SPEC[elk?'elk':'deer'],op=p,pF=op*s.frame,kf=s.H/11/s.frame,pose=anPose(a),young=!!a.young,coat=s.coat[anSeason()],snow=anSnow();
  const male=elk?a.buck!==false:!!a.buck,yk=young?.62:1;
  // frame (for shot.js) and design placement
  const bxF=sx-8*pF,byF=sy-13*pF;p=pF*kf*yk;fl=a.fx<0;fw=(16-2*s.xoff)/(kf*yk);bx=bxF+s.xoff*pF;by=byF+12.75*pF;
  if(young){bx=sx-fw/2*p}
  const dead=pose==='dead',bed=pose==='bed';
  const L=11.6*s.len*(young?.9:1),D=4.7*s.depth*(young?.85:1),LG=bed?1.7:dead?0:6.4*s.legs*(young?1.12:1),top=-LG-D,m=s.hump;
  SHD(L/2+.5,.1,L*.62,1.15);
  const g=pose==='walk'?Math.sin((a.anim||0)*8):0;
  const parts=[],far=[];
  const hipP=[L*.13,top+1.6],shP=[L*.85,top+1.8];
  const hind=(ang,lift)=>{const up=[[L*.02-.4,top+1.1],[L*.24,top+1.0],[L*.31,-LG+.7],[L*.21,-LG*.66],[L*.165,-LG*.5],[L*.075,-LG*.48],[L*.045,-LG*.7],[-.8,top+D*.78]];
    const hk=[L*.12,-LG*.49];let lo=anLimb(hk,[L*.145,-.8],.95,.62),pa=anLimb([L*.145,-.8],[L*.17,-.05],.62,.6),hf=[L*.17,-.05];
    if(lift){lo=anRot(lo,hk,-lift);pa=anRot(pa,hk,-lift);hf=anRot([hf],hk,-lift)[0]}
    return{up:anRot(up,hipP,ang),lo:anRot(lo,hipP,ang),pa:anRot(pa,hipP,ang),hf:anRot([hf],hipP,ang)[0]}};
  const fore=(ang,lift)=>{const up=[[L*.75,top+1.1],[L*.95,top+1.2],[L*.985,-LG+.3],[L*.935,-LG*.72],[L*.925,-LG*.46],[L*.865,-LG*.46],[L*.86,-LG*.72],[L*.79,-LG+.1]];
    const kn=[L*.895,-LG*.47];let lo=anLimb(kn,[L*.9,-.8],.85,.62),pa=anLimb([L*.9,-.8],[L*.935,-.05],.62,.6),hf=[L*.935,-.05];
    if(lift){lo=anRot(lo,kn,lift);pa=anRot(pa,kn,lift);hf=anRot([hf],kn,lift)[0]}
    return{up:anRot(up,shP,ang),lo:anRot(lo,shP,ang),pa:anRot(pa,shP,ang),hf:anRot([hf],shP,ang)[0]}};
  const legParts=(l,c,upC)=>[{pts:l.up,col:upC,fur:.5,ang:1.4,seed:3},{pts:l.lo,col:c},{pts:l.pa,col:c},anHoof(l.hf)];
  const farC=sh(s.leg,-.25),farUp=sh(coat,-.28);
  let torso;
  if(dead){
    torso=[[-.6,-2.6],[L*.3,-4.2],[L*.7,-4.4],[L+.6,-3.4],[L+.8,-1.3],[L*.6,-.2],[L*.2,-.2],[-.8,-1.2]];
    far.push({pts:anLimb([L*.25,-1.6],[L*.55,-.5],1.4,.6),col:farC},{pts:anLimb([L*.8,-1.8],[L+2.4,-.6],1.1,.55),col:farC});
  }else if(bed){
    torso=[[L*.06,top+.15],[L*.3,top+.3],[L*.56,top+.45],[L*.8,top-.4*m],[L*.93,top+.5],[L+.9,top+D*.45],[L+.6,-.4],[L*.6,-.1],[L*.2,-.1],[-.9,top+D*.6],[-.6,top+.8]];
    far.push({pts:anLimb([L*.8,-1.3],[L+1.4,-.5],1.1,.7),col:farC});
  }else{
    torso=[[L*.06,top+.15],[L*.3,top+.3],[L*.56,top+.45],[L*.8,top-.4*m],[L*.93,top+.5],[L+.9,top+D*.45],[L+.6,-LG-.4],[L*.84,-LG+.25],[L*.6,-LG+.45],[L*.36,-LG],[L*.25,-LG-.7],[L*.1,top+D*.85],[-.9,top+D*.55],[-.6,top+.8]];
    const H1=hind(-g*.22,Math.max(0,-g)*.5),F1=fore(g*.24,Math.max(0,g)*.6);far.push(...legParts(H1,farC,farUp),...legParts(F1,farC,farUp));
  }
  if(far.length)anGroup(far);
  const tt=dead?-2.6:top;
  if(!elk)parts.push({pts:[[.2,tt+.6],[-1.1,tt+1.1],[-1.4,tt+3],[-.7,tt+3.4],[.1,tt+1.9]],col:s.tail});
  else parts.push({pts:[[0,tt+.8],[-.9,tt+1.1],[-.8,tt+2.2],[.1,tt+1.8]],col:s.tail});
  const tb=dead?-4.2:top,bb=dead?-.4:-LG;
  parts.push({pts:torso,col:coat,fur:.45,ang:.35,seed:9,pat:()=>{
    E(s.belly,L*.55,bb+.55,L*.38,1.3,0,0);
    if(elk){E(s.belly,L*.62,bb+.4,L*.3,1.2,0,0);E(s.rump,-.1,tb+D*.45,2.4,2.7,0,0);E(s.mane,L*.9,tb+D*.4,2.6,3.2,0,0)}
    else E('#f4ecdc',-.5,tb+D*.55,1,1.8,0,0);
    if(young){const r=mulberry(7);for(let i=0;i<(elk?14:24);i++)E(elk?'#eadcc0':'#f6efe0',L*.12+r()*L*.7,tb+.9+(i%3)*.95+r()*.4,.34,.28,0,0)}
  },after:()=>{if(snow&&!dead){const P=new Path2D();P.rect(-1e5,-1e5,3e5,3e5);P.addPath(anPath(torso,0,1));pc.save();pc.clip(P,'evenodd');pc.fillStyle='#f6f8fb';pc.fill(anPath(torso));pc.restore()}}});
  if(dead)parts.push({pts:anLimb([L*.2,-1.4],[L*.5,-.3],1.5,.6),col:s.leg},{pts:anLimb([L*.75,-1.6],[L+2.6,-.3],1.1,.55),col:s.leg});
  else if(bed)parts.push({pts:[[L*.02,top+1.6],[L*.36,top+1.8],[L*.4,-.4],[L*.05,-.3],[-.6,-1.6]],col:coat,fur:.5,seed:4},{pts:anLimb([L*.68,-.9],[L+1.8,-.4],1,.65),col:s.leg});
  else{const H2=hind(g*.22,Math.max(0,g)*.5),F2=fore(-g*.24,Math.max(0,-g)*.6);parts.push(...legParts(H2,s.leg,coat),...legParts(F2,s.leg,coat))}
  // neck and head: [neck angle, head angle] in degrees
  const PO=elk?{stand:[66,-18],walk:[56,-22],alert:[78,-8],graze:[-30,-72],bed:[64,-18],dead:[-8,-4]}:{stand:[52,-28],walk:[42,-32],alert:[72,-12],graze:[-58,-80],bed:[55,-25],dead:[-8,-4]};
  const P_=PO[pose]||PO.stand,th=P_[0]*Math.PI/180,ph=P_[1]*Math.PI/180;
  const NL=5.3*s.neckL*(young?.92:1)*(pose==='graze'&&elk?.78:1),nw=2.6*s.neckW*(young?.85:1);
  const nb=dead?[L*.86,-2.6]:[L*.86,top+D*.42],nu=[Math.cos(th),-Math.sin(th)],nv=[nu[1],-nu[0]],ne=[nb[0]+nu[0]*NL,nb[1]+nu[1]*NL];
  const neck=dead?[[L*.7,-3.8],[ne[0]+nv[0]*nw*.42,ne[1]+nv[1]*nw*.42],[ne[0]+nu[0]*.7,ne[1]],[ne[0]-nv[0]*nw*.48,ne[1]-nv[1]*nw*.48],[L+.6,-.6]]
    :[[L*.72,top+.5],[L*.82,top-.45*m],[ne[0]+nv[0]*nw*.42-nu[0]*.4,ne[1]+nv[1]*nw*.42-nu[1]*.4],[ne[0]+nu[0]*.7,ne[1]+nu[1]*.7],[ne[0]-nv[0]*nw*.48,ne[1]-nv[1]*nw*.48],[nb[0]-nv[0]*nw*.7+nu[0]*1.2,nb[1]-nv[1]*nw*.7+nu[1]*1.2],[L+.8,top+D*.6]];
  if(elk&&!young&&!dead)for(let i=0;i<5;i++){const t=.25+i*.14,c=[nb[0]+(ne[0]-nb[0])*t-nv[0]*nw*.5,nb[1]+(ne[1]-nb[1])*t-nv[1]*nw*.5];neck.splice(5+i,0,[c[0]-nv[0]*.9+nu[0]*.3,c[1]-nv[1]*.9+.5])}
  parts.push({pts:neck,col:s.mane||coat,fur:.6,ang:elk?1.3:-1,seed:12,pat:()=>{if(!elk)E('#f4ecdc',ne[0]-nv[0]*.7-nu[0]*.2,ne[1]-nv[1]*.7+.4,.9,.65,0,0)}});
  const HL=4.3*s.head*(young?.82:1)*(pose==='graze'&&elk?.9:1),hu=[Math.cos(ph),-Math.sin(ph)],hv=[hu[1],-hu[0]],H=(u,v)=>[ne[0]+hu[0]*u+hv[0]*v,ne[1]+hu[1]*u+hv[1]*v],hw=young?1.15:1;
  const head=[H(-.3,1*hw),H(HL*.3,1.05*hw),H(HL*.45,.85),H(HL*.78,.52),H(HL+.05,.36),H(HL+.3,-.05),H(HL+.1,-.45),H(HL*.78,-.62),H(HL*.42,-.95),H(HL*.12,-1.2*hw),H(-.6,-1.05*hw)];
  const ea=pose==='alert'?[.1,1]:pose==='graze'?[-.9,.35]:pose==='dead'?[-1,.15]:[-.8,.7],eL=(elk?2.1:2.9)*(young?1.15:1),en=Math.hypot(...ea),ed=[(hu[0]*ea[0]+hv[0]*ea[1])/en,(hu[1]*ea[0]+hv[1]*ea[1])/en],ep=[ed[1],-ed[0]],ew=elk?.6:.85,eb=H(.15,.9);
  const Ep=(f,w)=>[eb[0]+ed[0]*eL*f+ep[0]*w,eb[1]+ed[1]*eL*f+ep[1]*w];
  const ear=[Ep(0,ew),Ep(.55,ew*1.15),Ep(1,0),Ep(.5,-ew*1.05),Ep(0,-ew)];
  parts.unshift({pts:anRot(ear,eb,-.35).map(([x,y])=>[x-.3,y+.2]),col:sh(s.face,-.25)});
  const eye=H(HL*.34,.32);
  parts.push({pts:head,col:s.face,fur:.3,ang:-ph,seed:21,pat:()=>{
    if(!elk){E('#3e2a1a',...H(HL*.5,.75),1.3,.4,-ph,0);E('#f2ead8',...H(HL*.9,-.25),.8,.6,-ph,0);E('#f2ead8',...H(HL*.7,-.75),.9,.35,-ph,0)}
    else E(sh(s.face,.12),...H(HL*.6,.35),1.6,.4,-ph,0);
    if(dead){LN(AN_INK,.2,[H(HL*.24,.32),H(HL*.44,.32)])}
    else{if(!elk)E('#e8dcc4',...eye,.62,.52,-ph,0);E(AN_INK,...eye,.46,.4,-ph,0);E('#3a2414',eye[0]+.05,eye[1]+.05,.28,.25,0,0);E('#ffffff',eye[0]-.13,eye[1]-.12,.12,.12,0,0);LN(AN_INK,.14,[H(HL*.2,.62),H(HL*.42,.58)],.7)}
    E(s.nose,...H(HL+.1,.02),.55,.45,-ph,0);E('rgba(255,255,255,.55)',...H(HL,.2),.15,.1,0,0);
  }});
  parts.push({pts:ear,col:sh(s.face,-.05),pat:()=>{const c=Ep(.48,0);E(elk?'#8a6a4a':'#e2cfae',c[0],c[1],ew*.55,eL*.32,Math.atan2(ed[1],ed[0])+Math.PI/2,0)}});
  // antlers: far one behind, near one with the head
  let ant=[];
  if(male&&!young){const pd=H(.35,1),aa=dead?1.2:elk?clamp(ph+.35,-.05,.52):ph+.15,au=[Math.cos(aa),-Math.sin(aa)],av=[au[1],-au[0]],ak=elk?.78:1;
    const A=(f,v,off)=>[pd[0]+(au[0]*f+av[0]*v)*ak+off,pd[1]+(au[1]*f+av[1]*v)*ak-off*.3];
    const rack=(off,col)=>{const out=[],T_=(arr,w0,w1)=>{const q=arr.map(v=>A(v[0],v[1],off));for(let i=0;i<q.length-1;i++){const t0=i/(q.length-1),t1=(i+1)/(q.length-1);out.push({pts:anLimb(q[i],q[i+1],w0+(w1-w0)*t0,w0+(w1-w0)*t1),col})}};
      if(!elk){const n=a.pts||1;T_([[0,0],[-.4,1.4],[-.3,2.8],[.5,4],[1.8,4.7]],.7,.35);if(n>1)T_([[.5,4],[.7,5.8],[.4,7.2]],.5,.25);if(n>2)T_([[1.8,4.7],[2.9,5.8]],.4,.2);if(n>3)T_([[.7,5.8],[1.6,7]],.36,.18);if(n>2)T_([[-.3,1.2],[.4,1.9]],.38,.2)}
      else{T_([[0,0],[-.4,1.2],[-1.3,2.8],[-3,4.6],[-5,6.1],[-6.6,7.4],[-7.8,8.4],[-8.4,9.8]],.95,.4);for(const[a1,b1,c1,d1,w]of[[-.5,1.4,2.3,1.9,.55],[-.9,2.1,1.6,3.1,.5],[-2.4,3.9,-1,5.8,.5],[-4.3,5.5,-3.2,8.2,.55],[-6.4,7.2,-5.8,9.3,.45],[-7.8,8.4,-7.1,10.1,.4]])T_([[a1,b1],[c1,d1]],w,w*.4)}
      return out};
    anGroup(rack(elk?-.7:-.45,sh(AN_ANT,-.3)));ant=rack(0,AN_ANT)}
  anGroup([...parts,...ant]);
  // head position in frame units, for head shots when the head is down (js/shot.js)
  const hc=H(HL*.5,0),toF=([x,y])=>[s.xoff+x*kf*yk,12.75+y*kf*yk];
  a.hz=[...toF(hc),HL*.55*kf*yk];a.chest=toF([L+.8,0])[0];a.pose=pose;
  // leave the frame where shot.js expects it
  p=op;bx=bxF;by=byF;fl=false;
}

/* ---------- black bear (frame 18 wide, ground 12.6, scale 1.25) ---------- */
function drawBear(a,sx,sy){const sc=1.25,op=p;p=op*sc;bx=sx-9*p;by=sy-13*p;fl=a.fx<0;fw=18;const fur='#2a221c',paw='#1e1814',muz='#a87e54';
  SHD(9,12.6,7.6,1.4);
  if(a.dead){anGroup([{pts:[[1.6,10.6],[3,8],[8,7.2],[13,7.8],[15,9.4],[14.6,12],[8,12.6],[2.4,12.2]],col:fur,fur:.6,seed:2},{pts:anLimb([4,11],[6.6,12.4],1.8,1.2),col:paw},{pts:anLimb([11,11],[14.2,12.4],1.6,1.1),col:paw},
    {pts:[[14,9.2],[16.4,9],[18.2,10.4],[18,11.6],[15,11.8]],col:fur,pat:()=>{E(muz,17.4,10.9,1,.7,0,0);E(AN_INK,18,10.6,.35,.3,0,0);LN(AN_INK,.2,[[15.6,10.1],[16.2,10.1]])}},{pts:[[14.6,9.4],[14.8,8.4],[15.6,8.8]],col:fur}]);p=op;fl=false;return}
  const mv=a.sp>.3,ph=(a.anim||0)*7,s1=mv?Math.sin(ph):0,s2=-s1;
  const leg=(x,s,c,hind)=>[{pts:hind?[[x-2,6],[x+1.6,6],[x+1.3,9],[x+.9+s*.5,12.2],[x-1+s*.5,12.2],[x-1.6,9]]:[[x-1.4,6.4],[x+1.4,6.4],[x+1.2,9.6],[x+1+s*.5,12.2],[x-1+s*.5,12.2],[x-1.3,9.6]],col:c,fur:.4,ang:1.5,seed:x|0},
    {pts:[[x-1.2+s*.5,11.6],[x+1.5+s*.5,11.6],[x+1.7+s*.5,12.6],[x-1.2+s*.5,12.6]],col:paw,pat:()=>{for(let i=0;i<3;i++)LN('#d8d0c0',.16,[[x+.4+i*.5+s*.5,12.4],[x+.6+i*.5+s*.5,12.8]],.9)}}];
  anGroup([...leg(5.2,s2,sh(fur,-.25),1),...leg(12.4,s1,sh(fur,-.25),0)]);
  anGroup([{pts:[[1.2,7.4],[1.8,4.6],[4.6,3.3],[8,3.8],[10.8,3.1],[13,3.8],[14.4,5.6],[14.2,8.6],[12,9.8],[7,10],[3,9.6],[1.4,8.8]],col:fur,fur:.6,ang:.3,seed:7,
      pat:()=>{E(sh(fur,.1),11.6,6,2.4,2.6,0,0);E(sh(fur,.06),3.6,6.4,2.4,2.8,0,0)}},
    ...leg(4,s1,fur,1),...leg(11.6,s2,fur,0),
    {pts:[[13.8,3.2],[13.9,2.2],[14.9,2.4],[15,3.4]],col:fur},
    {pts:[[12.8,4.6],[14.2,3.4],[15.8,3.6],[17.2,4.8],[18.5,5.4],[18.6,6.6],[17.2,7.3],[14.6,7.5],[13.2,6.6]],col:fur,fur:.3,seed:9,pat:()=>{
      E(muz,17.5,6.2,1.25,.9,0,0);E(AN_INK,18.4,5.8,.45,.38,0,0);E('rgba(255,255,255,.5)',18.2,5.6,.12,.1,0,0);
      E(AN_INK,15.7,4.8,.36,.32,0,0);E('#ffffff',15.6,4.7,.1,.1,0,0)}}]);
  p=op;fl=false}

/* ---------- cougar (frame 18 wide, ground 9.6) ---------- */
function drawCougar(a,sx,sy){const op=p;bx=sx-9*p;by=sy-10*p;fl=a.fx<0;fw=18;const fur='#bc9060',wh='#efe4cc',tip='#2a2018';
  SHD(9,9.6,7.6,1);
  if(a.dead){anGroup([{pts:anLimb([3,8.4],[-1.6,8.8],.9,.6),col:fur},{pts:[[2.6,8],[6,6.4],[12,6.6],[14,7.8],[12,9.2],[4,9.2]],col:fur,fur:.5,pat:()=>E(wh,8.4,8.9,3.2,.4,0,0)},{pts:[[13.4,7],[15.2,6.6],[16.6,7.6],[15.8,8.8],[13.8,8.8]],col:fur,pat:()=>{E(wh,16,8,.7,.5,0,0);LN(AN_INK,.18,[[14.6,7.5],[15.2,7.5]])}}]);p=op;fl=false;return}
  const mv=a.sp>.3,ph=(a.anim||0)*8,s1=mv?Math.sin(ph)*1.1:0,s2=-s1;
  const leg=(x,s,c,hind)=>[{pts:hind?[[x-1.6,5],[x+1.2,5],[x+.6,7.2],[x+.4+s*.6,9.4],[x-.6+s*.6,9.4],[x-1,7.2]]:[[x-1,5.2],[x+1,5.2],[x+.7,7.6],[x+.6+s*.6,9.4],[x-.5+s*.6,9.4],[x-.6,7.6]],col:c,fur:.3,ang:1.5,seed:x|0},
    {pts:[[x-.8+s*.6,8.9],[x+1+s*.6,8.9],[x+1.1+s*.6,9.6],[x-.8+s*.6,9.6]],col:sh(c,.05)}];
  anGroup([...leg(4.6,s2,sh(fur,-.25),1),...leg(12.2,s1,sh(fur,-.25),0)]);
  const tail=[[3,5.2],[.9,5.9],[-.7,7.3],[-1,8.8],[-.2,9.4]],tparts=[];for(let i=0;i<tail.length-1;i++)tparts.push({pts:anLimb(tail[i],tail[i+1],1-.05*i,.95-.05*(i+1)),col:i===tail.length-2?tip:fur});
  anGroup([...tparts,
    {pts:[[2.4,5.6],[4.2,4.2],[8,4.5],[11,4],[13.2,4.6],[14,6.2],[12.4,7.4],[8,7.5],[4.2,7.4],[2.4,6.6]],col:fur,fur:.5,ang:.2,seed:4,pat:()=>{E(wh,8.2,7.2,3.4,.55,0,0)}},
    ...leg(3.8,s1,fur,1),...leg(11.4,s2,fur,0),
    {pts:[[13.6,2.9],[13.8,1.7],[14.8,2.4]],col:fur,pat:()=>E('#3a2a20',14,2.4,.3,.4,0,0)},
    {pts:[[13.1,3.4],[14.2,2.6],[15.6,2.7],[16.6,3.5],[17,4.5],[16.3,5.3],[14.4,5.4],[13.3,4.7]],col:fur,fur:.25,seed:8,pat:()=>{
      E(wh,16.2,4.7,.95,.65,0,0);E(tip,15.6,4.9,.35,.3,0,0);E('#c88a7a',16.9,4.2,.32,.26,0,0);
      E('#d8b840',15.3,3.6,.36,.3,0,0);E(AN_INK,15.35,3.6,.12,.26,0,0);E('#ffffff',15.2,3.5,.08,.08,0,0)}}]);
  fl=false}

/* ---------- the hound (bluetick, frame 14 wide, ground 8.6) ---------- */
function drawDog(sx,sy){bx=sx-7*p;by=sy-9*p;fl=(dogP.fx||1)<0;fw=14;const st=Math.sin((dogP.anim||0)*6)*.8,tw=Math.sin(T*12)*1.2,coat='#6a7a86',dk='#2a2a2e',tan='#b07a4a';
  SHD(7,8.6,5.2,1);
  const leg=(x,s,c)=>({pts:anLimb([x,5],[x+s,8.4],1.1,.7),col:c});
  anGroup([leg(4,-st,sh(coat,-.25)),leg(9.8,st,sh(coat,-.25))]);
  anGroup([{pts:anLimb([2.6,4.2],[1,2.2+tw*.3],.7,.4),col:coat},
    {pts:[[2.2,4.2],[3.8,3.2],[8.6,3.4],[10.4,3.6],[11,4.8],[10,6],[7,6.1],[4,6],[2.2,5.2]],col:coat,fur:.4,seed:3,pat:()=>{E(dk,6,3.9,2.4,1.2,0,0);const r=mulberry(4);for(let i=0;i<12;i++)E(dk,3+r()*7.4,4.4+r()*1.4,.22,.2,0,0)}},
    leg(3.4,st,coat),leg(9.2,-st,coat),
    {pts:[[9.8,2.6],[11,1.6],[12.6,1.8],[13.7,2.7],[13.8,3.5],[12.6,3.9],[11,3.9]],col:coat,pat:()=>{E(tan,12.8,3.3,1,.5,0,0);E(dk,11.2,2.2,1.2,.7,0,0);E(AN_INK,13.7,2.8,.32,.28,0,0);E(AN_INK,12,2.4,.26,.24,0,0);E('#fff',11.92,2.33,.08,.08,0,0)}},
    {pts:[[10.8,2],[11.6,2.2],[11.4,4.6],[10.6,4.4]],col:dk}]);
  fl=false}

/* ---------- the cat (orange tabby, sitting) ---------- */
function drawCat(sx,sy){bx=sx-8*p;by=sy-11*p;fl=Math.sin(T*.4)>0;fw=16;const c='#e08a3a',dk='#b0602a',wt='#f6e6cc';SHD(8,10.6,4.6,1.1);
  const tw=Math.sin(T*1.6)*.5;
  anGroup([{pts:anLimb([5.4,10],[2.6,9.6+tw*.3],1,.8),col:c},
    {pts:[[5.6,10.5],[5.2,8],[6.4,5.6],[8.6,5],[10.2,6.2],[10.8,8.6],[10.6,10.5]],col:c,fur:.4,ang:1.4,seed:6,pat:()=>{E(wt,9.2,8.4,1.2,1.8,0,0);for(let i=0;i<3;i++)LN(dk,.35,[[5.6,6.6+i*1.2],[7,7+i*1.2]],.8)}},
    {pts:[[8.4,10.6],[9.6,10.6],[9.6,8.4],[8.6,8.4]],col:c},
    {pts:[[7.4,1.4],[8.6,2.6],[10.2,2.6],[11.2,1.4],[11.6,3.6],[11.2,5.4],[9.4,6],[7.6,5.4],[7.2,3.6]],col:c,pat:()=>{
      E(wt,9.4,4.8,1.1,.7,0,0);LN(dk,.3,[[8.8,2.8],[8.9,3.4]]);LN(dk,.3,[[9.9,2.8],[9.8,3.4]]);
      for(const x of[8.5,10.3]){E('#a8c040',x,3.8,.4,.34,0,0);E(AN_INK,x,3.8,.12,.3,0,0);E('#fff',x-.12,3.68,.08,.08,0,0)}E('#d88a8a',9.4,4.5,.25,.18,0,0)}}]);
  fl=false}

function drawAnimal(a,sx,sy){if(a.k==='bear')drawBear(a,sx,sy);else if(a.k==='cougar')drawCougar(a,sx,sy);else drawDeer(a,sx,sy)}
