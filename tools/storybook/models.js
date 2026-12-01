const bris=(p,d,l,w,c,c2,id)=>{const s=V.nrm(V.cross(d,[.3,.2,.9])),e=V.add(p,V.mul(d,l)),n=[d[0]*.4,d[1]*.4+.8,d[2]*.4];T3(V.sub(p,V.mul(s,w)),V.add(p,V.mul(s,w)),e,c,[1,id],n,n,n,c,c2)};
const HU=1.44/.87;// tiles tall on screen -> world units
const CON={doug_old:[5.6,.17,['#1a3a33','#2c5244','#5c8458'],.3],doug:[3.5,.25,['#1c4238','#33624a','#709458'],0],doug_young:[1.9,.3,['#245040','#427452','#86ac6c'],0],hem:[3.7,.24,['#28503c','#447250','#86ac70'],0],hem_young:[1.6,.29,['#346444','#528a56','#9cc07c'],0],cedar_old:[4.9,.24,['#2c4c30','#48703e','#8ea85c'],.22],cedar:[3.3,.28,['#2c5034','#4a7440','#94ae60'],0],cedar_young:[1.7,.3,['#3a6438','#5e8c48','#a2ba6c'],0]};
const LFY={maple:[3.3,['#a8641c','#dc9a2c','#f4c850'],'#5a4a3c'],vine:[1.7,['#8e2a20','#c8482a','#ee8044'],'#5a5236'],alder:[2.9,['#66722e','#93963c','#c4b850'],'#b8b4a8'],yew:[1.5,['#223f30','#35583e','#587c54'],'#7a3c34']};
function mTree(k,v,st){seed(k.length*977+v*131+k.charCodeAt(0)*7);const mini=st==='mini';
 if(CON[k]){const[h,r,pal]=CON[k],hh=h*HU*.95;
  if(mini){const id=5,R0=hh*r;tube([[0,0,0],[0,.09,0]],Math.max(.2,R0*.36),hex('#b98a58'),[6,4],{n:20,capc:hex('#d4a870')});tube([[0,0,0],[0,hh,0]],.04,hex('#8a8478'),[0,4],{n:7});const tiers=Math.max(3,Math.round(hh*1.0)),N=Math.round(hh*R0*2300)+1500;const b=pal.map(q=>mulc(hex(q),.8));for(let i=0;i<N;i++){const t=.06+.94*Math.pow(R(),1.3),fr=((1-t)*tiers)%1,rad=R0*Math.pow(1-t,.72)*(.62+.38*fr)*rr(.86,1.06)+.04,a=t*hh*38+rr(-.5,.5)+(R()<.5?3.14:0);const d=V.nrm([Math.cos(a),rr(-.45,.05)-.25*fr,Math.sin(a)]);const c=mixc(b[0],b[1],clamp(.45+rr(-.3,.3))),tip=mixc(c,b[2],.25+.4*fr);bris([0,t*hh,0],d,rad*1.08,.016,mulc(c,.55),tip,id)}return}
  const of=G.fir;G.fir=pal;fir(0,0,hh,0,{r,dens:st==='ink'?4:4.6});G.fir=of;return}
 if(LFY[k]){const[h,pal,bark]=LFY[k],hh=h*HU*.92;
  if(mini){const br=hex(bark);const wrap=u=>mulc(br,.75+.4*((u*22)%1));const w=k==='alder'?.55:k==='vine'||k==='yew'?1.05:.95;const n=k==='maple'?12:k==='alder'?8:7;const base=hh*(k==='yew'?.3:.42);
   const stems=k==='vine'?3:1;for(let s=0;s<stems;s++)tube([[(s-(stems-1)/2)*.22,0,0],[(s-(stems-1)/2)*.4,base,0],[(s-(stems-1)/2)*.6,hh*.7,0]],t=>lerp(hh*.036+.03,.04,t),wrap,[5,4],{n:10});
   for(let i=0;i<n;i++){const a=i*2.4,q=Math.sqrt((i+.5)/n),yy=lerp(base*.95,hh*.86,clamp(R()*.6+(1-q)*.4)),rd=hh*.16*(1.15-q*.3)*(k==='maple'?1:1.12),x=Math.cos(a)*q*hh*.34*w,z=Math.sin(a)*q*hh*.28*w;const c=hex(pal[i%3]);ell(x,yy,z,rd*.8,rd*.8,rd*.8,mulc(c,.55),[5,6+i*.1],{n:16,k:12});for(let j=0;j<rd*7200;j++){const d=V.nrm([rr(-1,1),rr(-1,1),rr(-1,1)]);bris(V.add([x,yy,z],V.mul(d,rd*.7)),V.nrm(V.add(d,[rr(-.35,.35),rr(-.35,.35),rr(-.35,.35)])),rd*rr(.24,.36),.014,mulc(c,.75),mixc(c,hex('#ffe0a0'),rr(0,.25)),6+i*.1)}}return}
  // crown built of leaf clumps on real limbs
  const b=hex(bark),f=pal.map(hex),n=k==='maple'?17:k==='alder'?12:10,base=hh*(k==='yew'?.28:.4),w=k==='alder'?.5:k==='vine'||k==='yew'?1.15:1;
  const stems=k==='vine'?4:1,tw=hh*(k==='maple'?.035:.024);const cl=[];for(let i=0;i<n;i++){const a=i*2.4+rr(-.3,.3),q=Math.sqrt((i+.5)/n),yy=lerp(base,hh*.88,clamp((1-q)*.62+R()*.45));cl.push([Math.cos(a)*q*hh*.35*w,yy,Math.sin(a)*q*hh*.3*w,hh*rr(.13,.18)])}
  for(let s=0;s<stems;s++){const ox=(s-(stems-1)/2)*.2;tube([[ox,-.05,0],[ox*1.6+rr(-.05,.05),base*.6,0],[ox*2.2,base*1.15,0]],t=>tw*(1.25-.5*t)*(stems>1?.7:1),u=>k==='alder'&&vn(u*14,s+.5)>.62?mulc(b,.5):mulc(b,.75+.4*vn(u*9,s*5)),[0,4],{n:9,wob:.2})}
  cl.forEach((c,i)=>{const ox=stems>1?((i%stems)-(stems-1)/2)*.44:0;tube([[ox,base*1.0,0],[lerp(ox,c[0],.45),lerp(base,c[1],.6),c[2]*.45],[c[0],c[1],c[2]]],[tw*.5,tw*.35,tw*.2],mulc(b,.8),[0,4],{n:6})});
  const ls=(st==='ink'?1.75:1.1)*(hh<3?.75:1);for(const[cx,cy,cz,cr]of cl){const N=Math.round((st==='ink'?230:260)*(hh<3?.7:1));for(let i=0;i<N;i++){const d=[rr(-1,1),rr(-.85,.9),rr(-1,1)],dl=V.len(d);if(dl>1.08)continue;const q=[cx+d[0]*cr*1.15,cy+d[1]*cr*.95,cz+d[2]*cr*1.15];const s=rr(.06,.115)*ls,a=rr(0,6.28),u=[Math.cos(a)*s,rr(-.4,.2)*s,Math.sin(a)*s],v_=[-Math.sin(a)*s,rr(-.4,.2)*s,Math.cos(a)*s];const lt=clamp(.42+d[1]*.35-d[0]*.16+(cy/hh-.62)*.8+rr(-.22,.22));const c=pickc(f,lt),nn=V.nrm([d[0]*.8-.1,.5+d[1]*.6,d[2]*.8]);const P=(g,e)=>V.add(q,V.add(V.mul(u,g),V.mul(v_,e)));T3(P(-1,0),P(0,-.7),P(1.1,0),c,[1,6],nn,nn,nn);T3(P(-1,0),P(1.1,0),P(0,.7),mulc(c,.9),[1,6],nn,nn,nn)}}return}
 if(k==='snag'){const c=hex('#a39684');tube([[0,-.05,0],[.04,1.6,0],[-.03,3.4,0],[.1,5.0,0]],t=>lerp(.34,.07,t),(u,v_)=>mulc(c,.7+.5*vn(v_*14,u*2)),[4,4],{n:12,wob:.3});for(const[y,a,l]of[[2,.4,.7],[2.7,2.8,.8],[3.4,-.5,.55],[4,3.5,.4]])tube([[0,y,0],[Math.cos(a)*l*.6,y+.12,Math.sin(a)*l*.4],[Math.cos(a)*l,y-.02,Math.sin(a)*l*.6]],[.1,.06,.02],mulc(c,.85),[4,4],{n:7});return}
 if(k==='stump'){tube([[0,-.05,0],[0,.25,0],[0,.95,0]],t=>lerp(.72,.5,Math.min(1,t*2)),(u,v_)=>mulc(hex('#6b4e38'),.7+.6*vn(v_*16,u)),[4,4],{n:22,capc:hex('#d8b078'),wob:.22});for(const a of[1.1,2.1])box(Math.cos(a)*.6,.5,Math.sin(a)*.6,.2,.1,.05,hex('#2a1a12'),[0,17]);return}
 if(k==='fern'){fern(0,0,.72);return}
 if(k==='salal'){const f=['#24452c','#3c6a3c','#7aa060'].map(hex);for(let i=0;i<620;i++){const a=rr(0,6.28),q=Math.sqrt(R())*.8,y=rr(.05,.75)*(1.1-q*.7),x=Math.cos(a)*q,z=Math.sin(a)*q*.7,s=rr(.06,.1),t=rr(0,6.28),u=[Math.cos(t)*s,rr(-.1,.5)*s,Math.sin(t)*s],v_=[-Math.sin(t)*s*.6,.1*s,Math.cos(t)*s*.6];const c=pickc(f,clamp(y*1.1+rr(-.2,.25))),n=V.nrm([x,1,z]);const P=(g,e)=>V.add([x,y,z],V.add(V.mul(u,g),V.mul(v_,e)));T3(P(-1,0),P(0,-1),P(1.2,0),c,[1,16],n,n,n);T3(P(-1,0),P(1.2,0),P(0,1),c,[1,16],n,n,n)}}
}
const MAT=mini=>mini?5:0;
// people. o = the game's own outfit record
function mPerson(o,d,step,st){const mini=st==='mini',ry={d:-.22,u:3.0,l:-1.3,r:1.3}[d],f=step===1?1:step===2?-1:0,hx=c=>{if(c&&c.startsWith('rgb')){const n=c.match(/\d+/g).map(Number);return n.map(v=>Math.pow(v/255,2.2))}return hex(c)};
 const skin=mini?hex('#e0b07c'):hx(o.skin||'#e3b08a'),sc=hx(o.shirt||'#b4352c'),pc_=o.plaid?hx(o.plaid):null,pants=hx(o.pants||'#3f5c86'),hair=hx(o.hair||'#6b4a2b'),boot=hex('#4e3120'),fem=o.long||o.bun;
 const plaid=(nu,nv)=>(u,v)=>{if(!pc_)return sc;const a=(u*nu)%1<.33,b=((v+.05)*nv)%1<.33;return a&&b?mulc(pc_,.55):a||b?pc_:sc};
 at(0,0,0,ry,()=>{
 if(mini){
  for(const s of[-1,1]){const k=f*s*.16;tube([[s*.14,.16,k],[s*.13,.55,k*.3]],.135,pants,[5,15],{n:16});rbox(s*.14,.1,k+.05,.23,.2,.37,.09,boot,[5,16]);tube([[s*.14,.21,k],[s*.14,.27,k]],.148,hex('#d8c8a0'),[5,16],{n:14})}
  tube(Array.from({length:22},(_,i)=>[0,lerp(.48,1.12,i/21),0]),t=>(fem?.30+.06*(1-t):.345)-.02*t-.13*sst(.55,1,t),plaid(5,8),[5,13],{n:40});
  if(o.apron){const c=hx(o.apron);rbox(0,.74,.245,.4,.56,.16,.06,c,[5,14]);tube([[-.2,1.0,.25],[-.13,1.14,.05]],.03,c,[5,14],{n:6});tube([[.2,1.0,.25],[.13,1.14,.05]],.03,c,[5,14],{n:6})}else for(let i=0;i<3;i++)ell(0,.64+i*.15,.345-.012*i,.035,.035,.022,hex('#2a1a12'),[0,19],{n:10,k:7});
  for(const s of[-1,1]){const k=-f*s*.22;tube([[s*.25,1.02,0],[s*.37,.84,k*.4],[s*.37,.66,k]],[.11,.11,.115],plaid(4,4),[5,13.3],{n:18});ell(s*.37,.57,k,.1,.1,.1,skin,[6,12],{n:12,k:9})}
  ell(0,1.42,.02,.315,.31,.305,skin,[6,12],{n:30,k:22});
  const wool=(n,fn)=>{for(let j=0;j<n;j++){const q=fn();if(q)bris(q[0],V.nrm(q[1]),rr(.05,.1),.01,mulc(hair,.7),mixc(hair,hex('#ffe0b0'),rr(.05,.3)),18)}};
  if(o.beard){const bh=hx(o.beard);ell(0,1.28,.1,.25,.18,.21,bh,[5,18],{n:18,k:12});for(let j=0;j<3600;j++){const a=rr(.15,2.99),v=rr(-1,.5);if(v>.2&&Math.abs(Math.cos(a))<.5)continue;bris([Math.cos(a)*.25,1.29+v*.15,.09+Math.sin(a)*.22],V.nrm([Math.cos(a)*.6+rr(-.3,.3),-.55+rr(-.5,.4),Math.sin(a)*.7]),rr(.045,.09),.009,mulc(bh,.75),mixc(bh,hex('#e8a868'),rr(.1,.4)),18)}}
  // wool hair: cap of it, plus whatever she's got
  ell(0,1.5,-.06,.33,.28,.3,mulc(hair,.8),[5,18],{n:20,k:12});wool(2600,()=>{const a=rr(0,6.28),e=rr(.05,1.5),q=[Math.cos(a)*Math.cos(e)*.32,1.5+Math.sin(e)*.27,-.06+Math.sin(a)*Math.cos(e)*.3];if(q[2]>.2&&q[1]<1.6)return;return[q,[q[0],.15,q[2]-.1]]});
  if(o.long){for(const s of[-1,1]){tube([[s*.28,1.55,-.02],[s*.33,1.3,.02],[s*.29,.98,.06]],[.11,.12,.06],mulc(hair,.9),[5,18],{n:12});wool(900,()=>{const t=R();return[[s*(.29+.06*Math.sin(t*3)+rr(-.06,.1)),1.55-t*.55,rr(-.08,.13)],[s*.3,-1,.2]]})}ell(0,1.3,-.2,.27,.36,.14,mulc(hair,.85),[5,18],{n:16,k:12})}
  if(o.bun){ell(0,1.83,-.08,.14,.13,.14,hair,[5,18],{n:14,k:10});wool(700,()=>{const d_=V.nrm([rr(-1,1),rr(-1,1),rr(-1,1)]);return[V.add([0,1.83,-.08],V.mul(d_,.12)),[d_[0],d_[1],d_[2]]]})}
  for(const s of[-1,1]){ell(s*.115,1.45,.3,.044,.052,.022,hex('#1a1210'),[0,19],{n:12,k:9});ell(s*.1,1.465,.317,.012,.014,.008,hex('#fff'),[0,19],{n:7,k:5});ell(s*.2,1.365,.245,.055,.04,.02,hex('#e8886a'),[0,12],{n:10,k:7});if(!fem)tube([[s*.07,1.535,.295],[s*.17,1.528,.262]],.018,hair,[0,18],{n:6})}
  ell(0,1.39,.335,.052,.048,.05,mulc(skin,.95),[6,12],{n:12,k:9});if(fem)tube([[-.07,1.29,.3],[0,1.27,.315],[.07,1.29,.3]],.014,hex('#a83a38'),[0,12],{n:6});
  if(o.hat==='cap'||o.cap&&!fem&&o.hat!=='none'){const c=hx(o.cap);ell(0,1.6,-.05,.335,.26,.335,c,[5,20],{n:26,k:14,cut:0});at(0,1.63,.25,0,()=>ell(0,0,.04,.26,.03,.14,mulc(c,.85),[5,20.4],{n:22,k:8}),1,0,.18);ell(0,1.75,.2,.12,.09,.05,hex('#f4ecd8'),[5,20.6],{n:14,k:8});ell(0,1.84,-.03,.035,.03,.035,c,[5,20],{n:8,k:6})}
  return}
 for(const s of[-1,1]){const k=f*s*.2;tube([[s*.1,.84,0],[s*.112,.5,k*.5+.02],[s*.115,.16,k-(f&&k<0?.06:0)]],[.125,.1,.088],pants,[0,15],{n:12});ell(s*.12,.085,k+.05,.09,.092,.16,boot,[0,16],{n:12,k:8});box(s*.12,.0,k+.05,.16,.03,.29,hex('#1e1410'),[0,16])}
 if(0)box();
 tube(Array.from({length:22},(_,i)=>[0,lerp(.76,1.4,i/21),.01]),t=>(fem?.185+.035*Math.sin(t*2.8):.205+.045*Math.sin(t*2.6))-.085*sst(.8,1,t)+(fem?.04*(1-t)**2:0),plaid(9,9),[0,13],{n:36});
 tube([[0,.77,0],[0,.83,0]],.212,hex('#3a2418'),[0,16],{n:20});if(!o.apron)box(0,.765,.2,.09,.07,.03,hex('#d8b050'),[0,19]);
 if(o.apron){const c=hx(o.apron);tube(Array.from({length:9},(_,i)=>{const a=lerp(.35,2.79,i/8);return[Math.cos(a)*.235,.78,Math.sin(a)*.225]}),.02,c,[0,14],{n:6});for(let i=0;i<8;i++){const a=lerp(.4,2.74,i/8),b=lerp(.4,2.74,(i+1)/8),p=(q,y,k)=>[Math.cos(q)*.24*k,y,Math.sin(q)*.235*k];Q(p(a,.42,1.12),p(b,.42,1.12),p(b,.84,1.02),p(a,.84,1.02),c,[0,14])}for(let i=1;i<7;i++){const a=lerp(.75,2.39,(i-1)/6),b=lerp(.75,2.39,i/6),p=(q,y)=>[Math.cos(q)*.255,y,Math.sin(q)*.255];Q(p(a,.82),p(b,.82),p(b,1.2),p(a,1.2),c,[0,14])}}
 for(const s of[-1,1]){const k=-f*s*.24;tube([[s*.19,1.32,0],[s*.29,1.16,k*.2],[s*.315,.98,k*.5],[s*.3,.8,k+.03]],[.092,.088,.08,.075],plaid(6,4),[0,13.3],{n:14});ell(s*.3,.74,k+.04,.065,.075,.065,skin,[0,12.3],{n:10,k:8})}
 tube([[0,1.36,0],[0,1.5,.01]],.08,skin,[0,12],{n:10});at(0,-.40,0,0,()=>{ell(0,1.66,.02,.19,.215,.195,skin,[0,12],{n:22,k:16});
 ell(0,1.71,-.035,.205,.2,.185,hair,[0,18],{n:18,k:12});
 if(o.beard){const b=hx(o.beard);ell(0,1.55,.065,.17,.135,.15,b,[0,18.2],{n:20,k:14,lump:.18,fq:4});for(const s of[-1,1])ell(s*.05,1.612,.198,.066,.03,.036,mulc(b,1.25),[0,18.3],{n:10,k:6})}
 ell(0,1.665,.215,.034,.038,.038,mulc(skin,.95),[0,12.4],{n:10,k:8});for(const s of[-1,1]){ell(s*.08,1.705,.19,.03,.036,.018,hex('#1a1210'),[0,19],{n:10,k:8});tube([[s*.05,1.765,.2],[s*.12,1.757,.178]],.014,hair,[0,18.4],{n:6});ell(s*.115,1.645,.168,.038,.028,.02,hex('#d8785a'),[0,12.5],{n:8,k:6})}
 if(fem){tube([[-.045,1.585,.188],[0,1.572,.2],[.045,1.585,.188]],.013,hex('#a03a3a'),[0,12.6],{n:6});ell(0,1.83,.03,.2,.1,.185,hair,[0,18],{n:18,k:10})}
 if(o.long){for(const s of[-1,1])tube([[s*.165,1.78,.04],[s*.2,1.56,.06],[s*.185,1.3,.08],[s*.17,1.16,.1]],[.07,.075,.07,.03],hair,[0,18.5],{n:10});ell(0,1.5,-.13,.2,.34,.1,hair,[0,18],{n:16,k:12})}
 if(o.bun)ell(0,1.96,-.06,.1,.095,.1,hair,[0,18.6],{n:14,k:10});
 if(o.hat==='cap'||o.cap&&!fem&&o.hat!=='none'){const c=hx(o.cap);ell(0,1.79,-.035,.215,.19,.22,c,[0,20],{n:24,k:14,cut:0});at(0,1.815,.15,0,()=>ell(0,0,.03,.16,.02,.085,mulc(c,.75),[0,20.4],{n:20,k:8}),1,0,-.1);ell(0,1.89,.14,.075,.05,.03,hex('#f4ecd8'),[0,20.6],{n:12,k:8})}
 },1.27);},1.1)}
function mStore(st){const lg=Cc('log'),cut=Cc('cut'),tr=Cc('trim'),stn=Cc('stone'),HW=4.9,Z1=-.95,Z0=-5.2,EH=3.25,RH=5.35,r=.165,step=.3;seed(21);
 const logc=()=>{const c=pickc(lg,R()*.8);return u=>mixc(c,lg[2],.3*vn(u*14,c[0]*300))};
 box(0,0,(Z1+Z0)/2,HW*2+.1,.3,Z1-Z0,stn[2],[0,9]);
 for(let i=0;i<9;i++){const y=.32+i*step;tube([[-HW-.3,y,Z1],[0,y+.01,Z1],[HW+.3,y,Z1]],r,logc(),[3,7+i*.1],{n:12,capc:cut});for(const x of[-HW,HW])tube([[x,y+step/2,Z0-.2],[x,y+step/2,Z1+.3]],r,logc(),[6,7.5+i*.1],{n:12,capc:cut})}
 for(let j=0;j<3;j++)for(let i=0;i<46;i++){const x=lerp(-HW+.1,HW-.1,(i+(j%2)*.5)/46);if(Math.abs(x+3)<.62)continue;ell(x,.3+j*.2,Z1+.13,.125,.115,.09,pickc(stn,R()),[0,9],{n:8,k:6,lump:.5,fq:2,sd:i+j*50})}
 // gable: boards, with a carved fellow waving over the sign
 for(let i=0;i<40;i++){const x=lerp(-HW,HW,(i+.5)/40),t=1-Math.abs(x)/(HW+.5),hh=t*(RH-EH)+.2;box(x,2.75,Z1+.02,HW*2/40-.012,hh+EH-2.8,.08,mulc(pickc(lg,R()*.6),.92),[4,17])}
 {const c=hex('#4a2c1a'),z=Z1+.15,e=(x,y,a,b)=>ell(x,y,z,a,b,.09,c,[5,21],{n:14,k:10,lump:.15,fq:5});e(0,4.3,.25,.34);e(0,4.74,.17,.19);e(-.12,3.96,.1,.2);e(.12,3.96,.1,.2);tube([[-.2,4.48,z],[-.4,4.28,z],[-.38,4.02,z]],[.09,.085,.08],c,[5,21],{n:9});tube([[.2,4.48,z],[.46,4.63,z],[.5,4.96,z]],[.09,.085,.085],c,[5,21],{n:9});ell(0,4.72,z+.07,.1,.1,.05,hex('#b08058'),[0,12],{n:10,k:8});for(const s of[-1,1])ell(s*.04,4.75,z+.12,.016,.02,.01,hex('#120a06'),[0,19],{n:6,k:5});
  for(const s of[-1,1])for(let k=0;k<3;k++){const w=.36-k*.08,y=3.9+k*.22,x=s*1.3;T3([x-w,y,z],[x+w,y,z],[x,y+.42,z],hex('#2c6a48'),[0,20+k*.1])}}
 const ov=.5,sl=(RH-EH)/HW;for(const s of[-1,1])slopeG(s*(HW+ov),EH-ov*sl+.1,Z0,0,RH+.1,Z0,Z1-Z0+.55,13,s*5,8+s*.1,[0,0,1]);
 tube([[0,RH+.16,Z0],[0,RH+.16,Z1+.6]],.085,lg[2],[6,17],{n:8,capc:cut});for(const s of[-1,1])tube([[s*(HW+ov+.04),EH-ov*sl+.06,Z1+.55],[0,RH+.1,Z1+.55]],.08,tr,[0,11],{n:7});
 // porch
 for(let i=0;i<34;i++)box(lerp(-HW-.3,HW+.3,(i+.5)/34),.1,-.48,(HW*2+.6)/34-.015,.12,1.0,mulc(pickc(lg,R()),.9),[6,17]);box(0,0,-.02,HW*2+.6,.12,.1,lg[2],[3,17]);
 box(-3,-.02,.16,1.6,.12,.3,lg[0],[3,17],{b:.02});
 slopeG(-HW-.45,2.72,.2,-HW-.45,3.0,Z1+.1,HW*2+.9,4,3,8.4,[1,0,0]);
 tube([[-HW-.45,2.64,.14],[HW+.45,2.64,.14]],.075,tr,[3,11],{n:7});
 for(const x of[-HW-.1,-1.65,1.65,HW+.1]){tube([[x,0,-.02],[x,2.7,-.02]],.1,logc(),[4,7],{n:10});for(const s of[-1,1])if(Math.abs(x+s*.5)<HW+.2)tube([[x,2.15,-.02],[x+s*.42,2.62,-.02]],.055,lg[2],[4,17],{n:7})}
 // sign
 box(0,3.05,-.02,5.3,.86,.1,hex('#1d3c2c'),[0,11.5],{b:.04});box(0,3.1,.03,5.14,.05,.03,hex('#e8c878'),[0,11.7]);box(0,3.8,.03,5.14,.05,.03,hex('#e8c878'),[0,11.7]);for(const s of[-1,1]){box(s*2.55,3.1,.03,.05,.75,.03,hex('#e8c878'),[0,11.7]);tube([[s*2.2,2.85,-.2],[s*2.2,3.1,-.1]],.04,lg[2],[0,17],{n:6})}
 // door
 const dz=Z1+.17;box(-3,.2,dz,1.22,2.06,.08,hex('#e4d6b4'),[0,11]);box(-3,.22,dz+.04,1.0,1.94,.08,Cc('door'),[4,11.2]);box(-3,1.12,dz+.09,.74,.86,.02,hex('#8fb4bc'),[0,10.5]);T3([-3.3,1.2,dz+.105],[-3.0,1.2,dz+.105],[-2.72,1.9,dz+.105],hex('#d4e6e6'),[0,10.5]);ell(-2.62,1.0,dz+.11,.04,.04,.04,hex('#d8b050'),[0,19]);
 // window under the awning, shirts hung in it
 const win=(x,y,w,h)=>{box(x,y-.1,dz,w+.22,h+.2,.08,hex('#e4d6b4'),[0,11]);box(x,y,dz+.05,w,h,.03,hex('#54666a'),[0,10.5]);box(x,y-.18,dz+.12,w+.4,.1,.22,lg[1],[3,17])};
 win(0,.95,2.0,1.1);['#c8402f','#e8c030','#2f7a52','#f0ece0','#3a6ab0'].forEach((c,i)=>{const x=-.72+i*.36;box(x,1.45,dz+.09,.22,.38,.02,hex(c),[0,13+i*.1]);box(x,1.7,dz+.09,.32,.12,.02,hex(c),[0,13+i*.1])});tube([[-.95,1.86,dz+.1],[.95,1.86,dz+.1]],.018,hex('#2a1a12'),[0,19],{n:5});
 for(let i=0;i<9;i++){const x=lerp(-1.2,1.2,(i+.5)/9),w=2.4/9,c=i%2?hex('#f4ead0'):hex('#2c6a48');Q([x-w/2,1.92,dz+.5],[x+w/2,1.92,dz+.5],[x+w/2,2.3,dz+.05],[x-w/2,2.3,dz+.05],c,[0,14+i*.1]);Q([x-w/2,1.78,dz+.51],[x+w/2,1.78,dz+.51],[x+w/2,1.92,dz+.5],[x-w/2,1.92,dz+.5],mulc(c,.85),[0,14+i*.1])}
 win(3.1,.95,1.5,1.05);box(3.1,1.3,dz+.085,1.3,.5,.02,hex('#f4ead0'),[0,14]);
 box(-4.2,1.15,dz,.66,.72,.06,hex('#f0e6cc'),[0,14.5]);box(-4.2,1.1,dz-.01,.74,.82,.05,lg[2],[0,17]);ell(-4.2,1.42,dz+.05,.13,.2,.02,hex('#4a3020'),[0,21],{n:10,k:8});for(const s of[-.14,-.07,0,.07,.14])ell(-4.2+s,1.68-Math.abs(s)*.4,dz+.05,.034,.04,.02,hex('#4a3020'),[0,21],{n:6,k:5});
 // pop machine, barrel, firewood
 rbox(4.45,.85,-.6,.8,1.4,.5,.07,hex('#c43028'),[0,13],4);box(4.45,1.12,-.33,.62,.3,.03,hex('#f6f2e8'),[0,14]);box(4.45,.34,-.33,.5,.2,.03,hex('#3a1614'),[0,19]);
 tube(Array.from({length:9},(_,i)=>[-1.95,.16+i*.1,-.5]),t=>.29+.06*Math.sin(t*3.14),(u,v)=>mulc(hex('#8a5c38'),((v*10)%1<.1?.6:1)*(.9+.2*vn(v*10|0,3))),[4,17],{n:20,capc:hex('#a87848')});for(const y of[.28,.84])tube([[-1.95,y,-.5],[-1.95,y+.05,-.5]],.345,hex('#4a4a4c'),[0,19],{n:20,cap:0});
 for(let q=0;q<3;q++)for(let i=0;i<4-q;i++)tube([[1.95+i*.26+q*.13,.31+q*.22,-.75],[1.95+i*.26+q*.13,.31+q*.22,-.3]],.12,hex('#5a4030'),[6,17+i*.1],{n:9,capc:cut});
}
const SIGNS={store:[['COUGAR STORE',0,3.32,.05,43],['JERKY',3.1,1.4,-.68,22],['POP',4.45,1.12,-.3,17]]};
function mProp(k){seed(k.length*31);const lg=Cc('log'),cut=Cc('cut');
 if(k==='stump'){tube([[0,0,0],[0,.36,0]],.36,hex('#6b4e38'),[4,4],{n:16,capc:cut,wob:.2});tube([[0,.365,0],[0,.37,0]],.2,hex('#b88a54'),[0,4],{n:14});return}
 if(k==='logpile'){for(let q=0;q<3;q++)for(let i=0;i<3-q;i++)tube([[(i-(2-q)/2)*.5,.24+q*.42,-.7],[(i-(2-q)/2)*.5,.24+q*.42,.2]],.24,hex('#6b4e38'),[6,17+i*.1+q*.3],{n:14,capc:cut,wob:.08});return}
 if(k==='sawblade'){tube([[0,0,0],[0,.8,0]],.06,lg[2],[4,17],{n:8});const n=28;for(let i=0;i<n;i++){const a=i/n*6.283,b=(i+1)/n*6.283;T3([0,1.1,.06],[Math.cos(a)*.52,1.1+Math.sin(a)*.52,.06],[Math.cos(b)*.52,1.1+Math.sin(b)*.52,.06],hex('#a8acb0'),[0,9]);T3([Math.cos(a)*.5,1.1+Math.sin(a)*.5,.06],[Math.cos(a+.08)*.6,1.1+Math.sin(a+.08)*.6,.06],[Math.cos(b)*.5,1.1+Math.sin(b)*.5,.06],hex('#8c9094'),[0,9])}ell(0,1.1,.08,.1,.1,.03,hex('#4a4c50'),[0,19]);return}
 if(k==='bear'){rbox(0,.12,0,.8,.24,.6,.05,lg[2],[4,17]);const c=hex('#4a2c1a'),e=(x,y,z,a,b,d)=>ell(x,y,z,a,b,d,c,[5,21],{n:14,k:10,lump:.1,fq:5});e(0,.72,0,.3,.46,.26);e(0,1.28,.05,.22,.2,.2);for(const s of[-1,1]){e(s*.16,1.46,0,.07,.07,.05);e(s*.26,.78,.12,.09,.24,.1);e(s*.15,.34,.12,.12,.14,.16)}ell(0,1.22,.22,.1,.08,.09,hex('#a87848'),[0,12],{n:10,k:8});return}
 if(k==='board'){for(const s of[-1,1])tube([[s*.75,0,0],[s*.75,1.25,0]],.07,lg[2],[4,17],{n:8});box(0,.62,.04,1.95,1.0,.08,lg[1],[3,17]);for(const[x,y,c]of[[-.6,.95,'#f4ecd8'],[0,.85,'#f4ecd8'],[.6,.98,'#ffe08a']]){box(x,y,.1,.4,.42,.02,hex(c),[0,14+x]);ell(x,y+.38,.12,.025,.025,.02,hex('#c83a2a'),[0,19],{n:6,k:5})}for(const s of[-1,1])Q([s*1.15,1.62,.35],[0,1.95,.35],[0,1.95,-.3],[s*1.15,1.62,-.3],lg[2],[3,8]);return}
 if(k==='pump'){rbox(0,.78,0,.6,1.4,.45,.07,hex('#c43b2a'),[0,13],4);rbox(0,1.62,0,.62,.3,.47,.07,hex('#efe8d8'),[0,14],4);box(0,1.05,.24,.4,.28,.02,hex('#22282a'),[0,19]);box(0,.06,0,.8,.1,.6,hex('#8a8a86'),[0,9]);tube([[.32,1.2,.1],[.55,.9,.12],[.5,.45,.14],[.36,.5,.14]],.035,hex('#222'),[0,19],{n:7})}
}
