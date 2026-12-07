// Creatures and vehicles: Bigfoot, the animals, the truck, sled, canoe and boat. Same eyes and light as the trees and people.
// 1 map tile = 1.44 units. Every model is built facing +z (toward you) and turned to its view; the base point is where it stands.
const MORE_JOBS=[];
const job=(g,n,build,o)=>MORE_JOBS.push([g,n,'obj',build,o||{}]);
// fur: a palette, mottled by position so it never reads as plastic
const furC=(pal,amt=.9)=>{const P=pal.map(hex);return(n,p)=>pickc(P,clamp(.5+(vn(p[0]*5.3+p[2]*2.1,p[1]*6.1)-.5)*amt+(n[1]*.18)))};
const furT=(pal,sd=0,amt=.8)=>{const P=pal.map(hex);return(t,k)=>pickc(P,clamp(.48+(vn(t*7+sd,k*9+sd)-.5)*amt))};
const VIEW={r:1.0,l:-1.0,d:-.18,u:2.96,f:-.34};
// shaggy fur: short tapered locks hanging off an ellipsoid (centre c, radii r), mostly on the sides and bottom
function locks(c,r,n,pal,id,o={}){const F=furT(pal,c[0]*3+c[1]);for(let i=0;i<n;i++){const t=R()*6.283,u=o.top?R()*2-1:-1+R()*1.6,q=Math.sqrt(1-u*u),d=[Math.cos(t)*q,u,Math.sin(t)*q];const p0=[c[0]+d[0]*r[0]*.92,c[1]+d[1]*r[1]*.92,c[2]+d[2]*r[2]*.92],L=(o.len||.22)*(.7+R()*.6),e=[p0[0]+d[0]*L*.45,p0[1]-L*(o.hang||.8)+d[1]*L*.2,p0[2]+d[2]*L*.45];tube([p0,[(p0[0]+e[0])/2+d[0]*.02,(p0[1]+e[1])/2,(p0[2]+e[2])/2+d[2]*.02],e],k=>lerp(o.w||.07,.008,k),F,[5,id],{n:6,cap:0})}}

/* ---------- Bigfoot ---------- */
const SQF=['#1c130d','#2e2017','#46321f'],SQSKIN='#2a1d16';
// f: 0 standing, 1-4 walking. v: which way it's turned
function mSquatch(f,v='r',o={}){const ph=f?(f-1)/4*6.283:0,FUR=furC(SQF),skin=hex(SQSKIN);seed(77);
 at(0,0,0,VIEW[v],()=>{const bob=f?Math.abs(Math.cos(ph))*.06:0;
  for(const s of[-1,1]){const sw=f?s*Math.sin(ph)*.46:0,lift=f?Math.max(0,s*Math.cos(ph))*.2:0,kz=sw*.45+.14+lift*.6;
   tube([[s*.3,1.52-bob,-.02],[s*.34,.84+lift*.5,kz],[s*.34,.16+lift,sw]],t=>lerp(.27,.15,t),furT(SQF,s*3),[5,21],{n:12,wob:.28,sd:s*5});
   ell(s*.34,.09+lift,sw+.13,.18,.1,.31,skin,[5,22],{n:12,k:8});
   for(let i=0;i<3;i++)ell(s*(.32+i*.03),.32+lift,sw+.02,.2,.16,.19,FUR,[5,21],{n:10,k:8,lump:.6,fq:4,sd:i*9+s});locks([s*.33,.9+lift*.5,kz*.8],[.22,.5,.2],14,SQF,21,{len:.18,w:.06})}
  ell(0,1.58-bob,-.03,.5,.34,.37,FUR,[5,21],{lump:.35,fq:3,sd:2});
  ell(0,2.02-bob,0,.56,.62,.42,FUR,[5,21],{lump:.3,fq:3,sd:4});
  ell(0,2.5-bob,-.02,.78,.4,.47,FUR,[5,21],{lump:.35,fq:3,sd:6});ell(0,2.5-bob,-.22,.52,.3,.34,FUR,[5,21],{lump:.4,fq:3,sd:16});
  locks([0,2.0-bob,0],[.56,.62,.42],46,SQF,21,{len:.26});locks([0,2.5-bob,-.02],[.78,.4,.47],30,SQF,21,{len:.24});locks([0,1.58-bob,-.03],[.5,.34,.37],18,SQF,21,{len:.22});locks([0,2.8-bob,.2],[.3,.34,.3],14,SQF,21,{len:.14,w:.05,top:1,hang:.5});
  ell(0,2.2-bob,.3,.36,.34,.14,hex('#3a2a1e'),[5,21.3],{n:12,k:8,lump:.3,fq:4});
  for(const s of[-1,1]){const as=f?-s*Math.sin(ph)*.38:(o.reach&&s>0?.5:0),ey=o.reach&&s>0?2.1:1.86;
   tube([[s*.66,2.55-bob,-.02],[s*.84,ey-bob,as*.45-.04],[s*.8,(o.reach&&s>0?1.75:1.22)-bob,as+.06]],t=>lerp(.22,.13,t),furT(SQF,s*7),[5,21],{n:12,wob:.3,sd:s*11});
   ell(s*.83,1.98-bob,as*.4-.06,.17,.22,.17,FUR,[5,21],{n:10,k:8,lump:.7,fq:4,sd:s*13});locks([s*.82,1.7-bob,as*.6],[.17,.45,.16],16,SQF,21,{len:.2,w:.06});
   ell(s*.8,(o.reach&&s>0?1.64:1.08)-bob,as+.1,.13,.19,.11,skin,[5,22],{n:10,k:8})}
  const hy=2.9-bob;ell(0,hy,.2,.3,.34,.3,FUR,[5,21],{lump:.35,fq:3,sd:8});ell(0,hy+.22,.02,.16,.22,.22,FUR,[5,21],{n:10,k:8,lump:.4,fq:4,sd:10});
  ell(0,hy-.06,.43,.23,.25,.09,skin,[5,22]);tube([[-.19,hy+.07,.45],[0,hy+.1,.5],[.19,hy+.07,.45]],.055,skin,[5,22],{n:8});
  ell(0,hy-.07,.51,.07,.06,.05,skin,[5,22.2],{n:8,k:6});ell(0,hy-.19,.47,.11,.05,.05,hex('#1a120c'),[5,22.4],{n:8,k:6});
  mark('eyeL',[-.085,hy+.01,.5]);mark('eyeR',[.085,hy+.01,.5]);for(const s of[-1,1])ell(s*.085,hy+.01,.495,.035,.025,.015,hex(o.night?'#ffb040':'#b07a2a'),[2,23],{n:8,k:6});
  if(o.eat)ell(.8,1.7-bob,.3,.14,.11,.1,hex('#f2a0c0'),[0,24],{n:10,k:8})})}
for(const v of['r','l']){for(let f=0;f<5;f++)job('crit',`sq_${v}${f}`,()=>mSquatch(f,v));job('crit','sq_eat'+v,()=>mSquatch(0,v,{reach:1,eat:1}))}
job('crit','sq_front',()=>mSquatch(0,'f',{night:1}));

/* ---------- vehicles: built pointing +x, baked in 8 headings (0 right, 2 toward you, 4 left, 6 away) ---------- */
const HEAD8=i=>-i*Math.PI/4;
const wheel=(x,y,z,r,w,o={})=>{const s=Math.sign(z)||1;tube([[x,y,z-w/2],[x,y,z+w/2]],r,hex('#1e1c1c'),[5,19],{n:18});for(const q of[-1,1]){ell(x,y,z+q*w/2,r*.62,r*.62,.03,hex(o.hub||'#8a8c8e'),[0,19.3],{n:14,k:6});ell(x,y,z+q*(w/2+.02),r*.22,r*.22,.03,hex('#4a4c4e'),[0,19.5],{n:10,k:6})}};
// the beater: red with a primer hood, mud to the doors when it's been out
function mTruck(o={}){const red=hex('#a8382c'),dr=hex('#7e2a20'),prim=hex('#8e8c80'),chrome=hex('#c8c8c4'),glass=hex('#5c7884'),blk=hex('#262424');seed(5);
 const MUD=[hex('#4a3420'),hex('#5e4128'),hex('#7a5a38')],mud=c=>o.dirt?(n,p)=>{const m=sst(.72,1.12,p[1]+(vn(p[0]*3,p[2]*3)-.5)*.5);return mixc(pickc(MUD,vn(p[0]*7,p[1]*9)),c,m)}:c;
 at(0,0,0,HEAD8(o.d||0),()=>{
  box(0,.3,0,3.1,.22,1.3,blk,[0,19.8]);
  rbox(0,.74,0,3.5,.56,1.62,.12,mud(red),[0,13]);
  rbox(1.16,1.06,0,1.18,.2,1.5,.08,mud(prim),[0,13.2]);
  rbox(.06,1.36,0,1.06,.76,1.52,.12,mud(red),[0,13]);rbox(.06,1.75,0,.98,.06,1.46,.05,dr,[0,13.1]);
  Q([.6,1.04,-.68],[.6,1.04,.68],[.52,1.66,.66],[.52,1.66,-.66],glass,[0,10.5],[1,.15,0]);
  for(const s of[-1,1]){box(.06,1.36,s*.77,.78,.42,.02,glass,[0,10.5]);box(-.48,1.36,0,.02,.36,1.2,glass,[0,10.5]);
   box(-1.08,1.17,s*.75,1.26,.36,.1,mud(red),[0,13]);box(.5,.95,s*.81,.04,.04,.18,chrome,[0,19.6]);
   ell(1.76,.86,s*.6,.03,.11,.11,hex('#fff4c8'),[2,18.6],{n:10,k:6});box(-1.76,1.08,s*.64,.04,.16,.14,hex('#c8302a'),[0,18.8]);
   for(const x of[-1.1,1.12]){wheel(x,.37,s*.74,.37,.3);ell(x,.62,s*.79,.5,.34,.08,blk,[0,19.8],{n:12,k:6,cut:0})}}
  box(-1.08,1.02,0,1.2,.06,1.42,hex('#3a2e26'),[3,17]);box(-1.74,1.17,0,.1,.36,1.5,mud(red),[0,13]);
  box(1.79,.55,0,.12,.17,1.66,chrome,[0,19.6]);box(-1.79,.55,0,.12,.17,1.66,chrome,[0,19.6]);
  box(1.75,.86,0,.05,.24,.92,blk,[0,19.8]);for(let i=0;i<3;i++)box(1.78,.78+i*.08,0,.02,.025,.9,chrome,[0,19.6]);
  box(1.72,.42,-.5,.02,.12,.3,hex('#e8e4d8'),[0,11]);
  if(o.canoe){for(const x of[.3,-1.2]){box(x,1.8,0,.08,.06,1.6,blk,[0,19.8]);for(const s of[-1,1])box(x,1.7,s*.76,.06,.16,.05,blk,[0,19.8])}at(-.35,1.8,0,0,()=>mCanoeHull(3.6,.4,.24))}})}
// a green canoe, ash gunwales and cane seats. len along x
function mCanoeHull(L=3.2,Wd=.42,D=.26){const G_=hex('#2e7a4c'),Gd=hex('#24603c'),wood=hex('#c8955a'),ins=hex('#3f9462');const N=22,K=8;
 const P=(i,j,inner)=>{const u=i/N*2-1,x=u*L/2,w=Wd*Math.pow(Math.max(0,1-u*u),.7)*(inner?.9:1),f=j/K*Math.PI,sh=u*u*.12;return[x,D+sh-(inner?D*.9:D)*Math.sin(f)*(1-u*u*.35),w*Math.cos(f)]};
 for(let i=0;i<N;i++)for(let j=0;j<K;j++){Q(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),j<K/2?G_:Gd,[0,15]);Q(P(i,j+1,1),P(i+1,j+1,1),P(i+1,j,1),P(i,j,1),ins,[0,15.4])}
 for(let i=2;i<N-1;i+=2)tube(Array.from({length:K+1},(_,j)=>{const q=P(i,j,1);return[q[0],q[1]+.012,q[2]*.98]}),.018,hex('#b8844e'),[3,15.5],{n:5,cap:0});
 for(const s of[-1,1])tube(Array.from({length:N+1},(_,i)=>{const p=P(i,s<0?K:0);return[p[0],p[1]+.02,p[2]]}),.035,wood,[3,15.6],{n:6});
 for(const x of[-L*.3,0,L*.3])box(x,D-.04,0,.07,.03,Wd*1.7*(1-Math.pow(x/(L/2),2)*.8),wood,[3,15.6])}
function mCanoe(d,o={}){at(0,0,0,HEAD8(d),()=>{mCanoeHull();if(o.paddle)tube([[.2,.2,.62],[.25,1.1,.58]],.03,hex('#c8955a'),[3,15.7],{n:6})})}
// the snowmobile: red cowl, black seat, two skis out front
function mSled(d){const red=hex('#c4302a'),blk=hex('#222022'),gl=hex('#7ea4b4'),st=hex('#9a9c9e');at(0,0,0,HEAD8(d),()=>{
 for(const s of[-1,1]){tube([[1.35,.18,s*.48],[1.2,.06,s*.48],[.3,.06,s*.48]],.045,st,[0,19.4],{n:6});box(.85,.16,s*.48,.12,.2,.06,st,[0,19.4])}
 rbox(-.35,.32,0,1.8,.32,.82,.08,blk,[5,19.8]);for(let i=0;i<7;i++)box(-1.1+i*.25,.17,0,.08,.05,.84,hex('#3a3838'),[0,19.7]);
 rbox(.5,.58,0,1.3,.42,.86,.18,red,[0,13]);rbox(.95,.78,0,.6,.22,.7,.14,red,[0,13.05]);Q([.55,.8,-.3],[.55,.8,.3],[.35,1.22,.28],[.35,1.22,-.28],gl,[0,10.5],[1,.4,0]);
 rbox(-.45,.62,0,1.1,.18,.6,.08,blk,[5,19.85]);tube([[.3,.95,-.42],[.3,.95,.42]],.03,st,[0,19.4],{n:6});ell(1.18,.6,0,.05,.08,.2,hex('#fff4c8'),[2,18.6],{n:8,k:6})})}
for(let d=0;d<8;d++){job('crit','tr'+d,()=>mTruck({d}));job('crit','trc'+d,()=>mTruck({d,canoe:1}));job('crit','cn'+d,()=>mCanoe(d));job('crit','sl'+d,()=>mSled(d))}
