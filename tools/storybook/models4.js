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
