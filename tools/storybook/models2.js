// The rest of the tree species, and people split into bodies and heads so any outfit can be colored in the game
const leafP={};const PALS2={};
const CON2={doug_old:[5.6,.17,0,{bare:.3,tw:.034,bark:'#5a4030'}],cedar_old:[4.9,.24,0,{bare:.2,tw:.05,bark:'#7a4c36'}],
 noble:[3.7,.21,['#285450','#447a78','#8cbcb0'],{dens:3.1}],noble_young:[1.7,.3,['#346664','#52908c','#9accc0'],{dens:3.6}],
 subalp:[3.3,.15,['#1f4a42','#357060','#68a486'],{}],spruce:[3.8,.2,['#24504e','#3c7470','#74a8a0'],{}],mhem:[3,.28,['#264e40','#3c7058','#70a080'],{bend:.14}],
 lodge:[3.1,.13,['#31562f','#4c7c42','#82aa5c'],{bare:.42,tw:.03,bark:'#7a6250',dens:5}],
 larch:[3.6,.22,0,{bare:.12,tw:.026,bark:'#8a5a3a',dens:3.2}]};
const LARCH={Spring:['#4e8e3a','#78b850','#b0dc7c'],Summer:['#44783a','#669a4c','#9cc474'],Fall:['#b8841a','#e4b02c','#ffe068'],Winter:['#5a4a38','#75624c','#967e60']};
function fir2(h,r,pal,o={}){const f=pal.map(hex),b=hex(o.bark||'#5e4434'),R0=h*r,id=5,t0=o.bare||.1;const tint=rr(-.12,.12),bend=o.bend||0;
 at(0,0,0,rr(0,6),()=>{});const cx=t=>bend*h*t*t*.6;
 tube([[0,-.1,0],[cx(.4),h*.4,0],[cx(.97),h*.97,0]],t=>lerp(h*(o.tw||.028)*(t<.06?1.35:1),.015,t),u=>mulc(b,.65+.5*vn(u*40,3)),[0,4],{n:12,wob:.3});
 if(o.bare)for(let i=0;i<5;i++){const a=rr(0,6.28),y=h*lerp(.1,t0,i/5),l=h*.035;tube([[0,y,0],[Math.cos(a)*l,y-.03,Math.sin(a)*l]],[.035,.015],mulc(b,.7),[0,4],{n:5})}
 const wh=Math.max(5,Math.round(h*(o.dens||4.6)*(1-t0+.1)));for(let i=0;i<wh;i++){const t=t0+(1-t0)*i/wh,q_=(t-t0)/(1-t0);const L=R0*Math.pow(1-(t-t0*.6)/(1-t0*.6),.8)*rr(.82,1.12)*(q_<.12?.72:1)+.1;const nb=Math.round(lerp(13,5,t));const a0=rr(0,6.28);for(let q=0;q<nb;q++){const a=a0+q/nb*6.28+rr(-.18,.18),l=L*rr(.78,1.1),y0=t*h;const dr=lerp(.42,-.35,t)*l;const ca=Math.cos(a),sa=Math.sin(a);const steps=Math.max(4,Math.round(l*7));const pt=u=>[cx(t)+ca*l*u,y0-dr*Math.sin(u*1.9)*.95+(u>.8?(u-.8)*.35*l:0),sa*l*u];
  if(o.limbs){if(q%2)continue;tube([pt(0),pt(.5),pt(1)],[.035,.025,.012],f[1],[0,4],{n:5});for(let s=1;s<5;s++){const p=pt(s*.22);T3(p,V.add(p,[.015,.06,0]),V.add(p,[ca*.05-sa*.09,.02,sa*.05+ca*.09]),f[2],[0,4],[0,1,0],[0,1,0],[0,1,0])}continue}
  for(let s=1;s<=steps;s++){const u=s/steps,p=pt(u),wd=l*.30*Math.sin(Math.PI*clamp(.18+u*.8))*rr(.75,1.15)+.05;for(const sg of[-1,1]){const tip=[p[0]-sa*wd*sg+ca*wd*.75,p[1]-wd*rr(.22,.5),p[2]+ca*wd*sg+sa*wd*.75];const back=pt(Math.max(0,u-1.25/steps));const lt=clamp(u*.75+rr(-.15,.2)+t*.2+tint);const c=pickc(f,lt),cI=pickc(f,clamp(lt-.55));const nn=[ca*.6-sa*sg*.3,1,sa*.6+ca*sg*.3];T3(back,p,tip,cI,[1,id],nn,nn,nn,mixc(cI,c,.6),c)}}}}}
const PINE={pond:[4.4,.16,['#35582c','#5c8844','#9cbc68'],'#b8703c',.4,.04],pond_young:[1.8,.24,['#3f6630','#669448','#a4c870'],'#6a4a36',.16,.03]};
function pine2(k){const[h,r,pal,bark,bare,tw]=PINE[k],f=pal.map(hex),b=hex(bark),hh=h*HU*.95;tube([[0,-.05,0],[.03,hh*.5,0],[0,hh*.96,0]],t=>hh*lerp(tw*1.15,.008,t),(u,v)=>mulc(b,vn(v*9,u*34)>.6?.45:.8+.45*vn(u*20,v*7)),[0,4],{n:14});
 const n=k==='pond'?30:16;for(let i=0;i<n;i++){const t=bare+(1-bare)*(i+.5)/n,a=i*2.4+rr(-.3,.3),q=(t-bare)/(1-bare),l=hh*r*(.45+.75*Math.sin(Math.min(1,q*1.1+.22)*2.75))*rr(.75,1.1),y=t*hh,e=[Math.cos(a)*l,y+l*.18,Math.sin(a)*l];tube([[0,y-.08,0],[e[0]*.5,y-.02,e[2]*.5],e],[.05,.04,.02],mulc(b,.65),[0,4],{n:6});
  for(const[g,sc]of[[1,1],[.58,.8]]){const c0=[e[0]*g,y+l*.18*g,e[2]*g],R_=hh*(k==='pond'?.062:.085)*sc;for(let j=0;j<110;j++){const d=V.nrm([rr(-1,1),rr(-.55,1),rr(-1,1)]),s=V.nrm(V.cross(d,[.3,.2,.9])),w=.02,ee=V.add(c0,V.mul(d,R_*rr(.7,1.25))),lt=clamp(.4+d[1]*.4-d[0]*.2+rr(-.2,.2)),c=pickc(f,lt);T3(V.add(c0,V.mul(s,w)),V.sub(c0,V.mul(s,w)),ee,mulc(c,.55),[1,5],[d[0]*.5,.8,d[2]*.5],[d[0]*.5,.8,d[2]*.5],[d[0]*.5,.8,d[2]*.5],mulc(c,.55),c)}}}}
// broadleaf: h, width, clumps, trunk start, trunk width, stems, bark
const LF2={maple:[3.3,1,17,.4,.035,1,'#5a4a3c'],vine:[1.7,1.15,10,.4,.024,4,'#5a5236'],alder:[2.9,.5,12,.4,.024,1,'#b8b4a8'],cotton:[4.2,.68,20,.34,.03,1,'#8a8274'],oak:[2.5,1.2,15,.36,.04,1,'#7a7264'],aspen:[2.6,.52,11,.42,.024,1,'#ece8dc'],dogwood:[1.9,1,11,.34,.026,1,'#7a6a5c'],yew:[1.5,1.15,10,.28,.024,1,'#7a3c34']};
const LC2={maple:{Spring:['#4f8a2e','#78b640','#b0dc5c'],Summer:['#3a7030','#589a40','#90c458'],Fall:['#a8641c','#dc9a2c','#f4c850']},vine:{Spring:['#4f8a2e','#78b640','#b0dc5c'],Summer:['#42782e','#689c3c','#9cc860'],Fall:['#8e2a20','#c8482a','#ee8044']},alder:{Spring:['#4a7e38','#6aa64a','#a0cc70'],Summer:['#386c34','#528c46','#86b664'],Fall:['#66722e','#93963c','#c4b850']},cotton:{Spring:['#4a8a3c','#70b050','#b0e080'],Summer:['#3c7a38','#5c9e4c','#98c874'],Fall:['#b08820','#e0b830','#fce468']},oak:{Spring:['#4a742c','#6e983a','#a4c25c'],Summer:['#3c6428','#5a8436','#90b054'],Fall:['#744a1e','#a46c2c','#d09c4c']},aspen:{Spring:['#5a9a3e','#84c254','#bce484'],Summer:['#468438','#6aa84c','#a4d074'],Fall:['#c08a14','#eebc30','#ffe468']},dogwood:{Spring:['#4a8034','#6ca046','#9cc468'],Summer:['#3a6e32','#588e42','#90b864'],Fall:['#84283a','#b84a4a','#e4886c']},yew:{Spring:['#223f30','#35583e','#587c54']}};
const isLeafy=k=>LF2[k]&&k!=='yew';
function leafy2(k,se){const[h,w,n,bs,tk,stems,bark]=LF2[k],hh=h*HU*.92,pal=LC2[k][se]||(k==='yew'?LC2.yew.Spring:null),b=hex(bark),base=hh*bs,tw=hh*tk,cl=[];
 for(let i=0;i<n;i++){const a=i*2.4+rr(-.3,.3),q=Math.sqrt((i+.5)/n),yy=lerp(base,hh*.88,clamp((1-q)*.62+R()*.45));cl.push([Math.cos(a)*q*hh*.35*w,yy,Math.sin(a)*q*hh*.3*w,hh*rr(.13,.18)*(w<.7?.82:1)])}
 for(let s=0;s<stems;s++){const ox=(s-(stems-1)/2)*.2;tube([[ox,-.05,0],[ox*1.6+rr(-.05,.05)+(k==='oak'?.16:0),base*.6,0],[ox*2.2,base*1.15,0]],t=>tw*(1.3-.55*t)*(stems>1?.7:1),u=>(k==='alder'||k==='aspen')&&vn(u*14,s+.5)>.64?mulc(b,.4):mulc(b,.75+.4*vn(u*9,s*5)),[0,4],{n:11,wob:.2})}
 cl.forEach((c,i)=>{const ox=stems>1?((i%stems)-(stems-1)/2)*.44:0;tube([[ox,base,0],[lerp(ox,c[0],.45),lerp(base,c[1],.6),c[2]*.45],[c[0],c[1],c[2]]],[tw*.5,tw*.35,tw*.2],mulc(b,.8),[0,4],{n:6});
  if(!pal)for(let j=0;j<4;j++){const d=V.nrm([rr(-1,1)+c[0]*.6,rr(-.1,1.2),rr(-1,1)+c[2]*.6]),e=V.add(c,V.mul(d,c[3]*rr(.9,1.6))),m=V.add(c,V.mul(d,c[3]*.5));tube([c,m,V.add(e,[rr(-.08,.08),.05,0])],[tw*.2+.03,.04,.02],mulc(b,.95),[0,4],{n:5})}});
 if(!pal)return;const f=pal.map(hex),ls=1.75*(hh<3?.75:1);
 for(const[cx,cy,cz,cr]of cl){const N=Math.round(230*(hh<3?.7:1));for(let i=0;i<N;i++){const d=[rr(-1,1),rr(-.85,.9),rr(-1,1)];if(V.len(d)>1.08)continue;const q=[cx+d[0]*cr*1.15,cy+d[1]*cr*.95,cz+d[2]*cr*1.15];const s=rr(.06,.115)*ls*(k==='aspen'||k==='cotton'?.85:1),a=rr(0,6.28),u=[Math.cos(a)*s,rr(-.4,.2)*s,Math.sin(a)*s],v_=[-Math.sin(a)*s,rr(-.4,.2)*s,Math.cos(a)*s];const lt=clamp(.42+d[1]*.35-d[0]*.16+(cy/hh-.62)*.8+rr(-.22,.22));let c=pickc(f,lt);if(k==='dogwood'&&se==='Spring'&&R()<.16)c=hex('#fbf6e8');if(k==='yew'&&R()<.02)c=hex('#e03a32');const nn=V.nrm([d[0]*.8-.1,.5+d[1]*.6,d[2]*.8]);const P=(g,e)=>V.add(q,V.add(V.mul(u,g),V.mul(v_,e)));T3(P(-1,0),P(0,-.7),P(1.1,0),c,[1,6],nn,nn,nn);T3(P(-1,0),P(1.1,0),P(0,.7),mulc(c,.9),[1,6],nn,nn,nn)}}}
function mTree2(k,v,se){seed(k.length*977+v*131+k.charCodeAt(0)*7+(k.charCodeAt(1)||0)*3);
 if(isLeafy(k)||k==='yew')return leafy2(k,se);if(PINE[k])return pine2(k);
 if(k==='subalp_young'){for(const[x,z,s]of[[-.36,-.1,.78],[.38,-.05,.7],[0,.18,1]])at(x,0,z,0,()=>fir2(1.6*HU*.95*s,.17,['#22524a','#3a7664','#70ac8e'],{dens:5}));return}
 if(k==='burnt'){const c=hex('#b8b2a8');tube([[0,-.05,0],[.05,1.3,0],[-.03,2.7,0],[.08,4.1,0]],t=>lerp(.28,.05,t),(u,w)=>u<.3+.1*vn(w*9,2)?mulc(hex('#3a3634'),.7+.5*vn(w*14,u)):mulc(c,.7+.5*vn(w*14,u*2)),[4,4],{n:12,wob:.3});for(const[y,a,l]of[[1.9,.5,.5],[2.7,2.8,.55],[3.3,-.4,.4]])tube([[0,y,0],[Math.cos(a)*l,y+.1,Math.sin(a)*l*.5]],[.07,.02],mulc(c,.85),[4,4],{n:6});return}
 if(CON2[k]){let[h,r,pal,o]=CON2[k];if(k==='larch'){pal=LARCH[se];if(se==='Winter')o={...o,limbs:1,dens:1.7}}if(!pal)pal=CON[k][2];fir2(h*HU*.95,r,pal,o);return}
 return mTree(k,v,'ink')}
/* ---------- people ----------
   part ids: 12 skin 12.4 nose 12.5 cheek 12.6 lips 13 shirt 13.3 sleeve 14 apron 14.5 bib 14.6 vest 15 trousers
   16 boot/belt 18 hair 18.2 beard 18.3 stache 18.4 brow 19 dark 20 cap 20.4 brim 20.6 badge 22 brass */
const W1=[1,1,1];
function mBody(o,d,step){const ry={d:-.22,u:3.0,l:-1.3,r:1.3}[d],f=step===1?1:step===2?-1:0,fem=o.fem;
 const plaid=(nu,nv)=>(u,v)=>{const a=(u*nu)%1<.33,b=((v+.05)*nv)%1<.33;return a&&b?mulc(W1,.06):a||b?mulc(W1,.3):W1};
 at(0,0,0,ry,()=>{
 for(const s of[-1,1]){const k=f*s*.2;tube([[s*.1,.84,0],[s*.112,.5,k*.5+.02],[s*.115,.16,k-(f&&k<0?.06:0)]],[.125,.1,.088],W1,[0,15],{n:12});ell(s*.12,.085,k+.05,.09,.092,.16,W1,[0,16],{n:12,k:8});box(s*.12,.0,k+.05,.16,.03,.29,W1,[0,16])}
 const prof=t=>(fem?.185+.035*Math.sin(t*2.8):.205+.045*Math.sin(t*2.6))-.085*sst(.8,1,t)+(fem?.04*(1-t)**2:0);
 tube(Array.from({length:22},(_,i)=>[0,lerp(.76,1.4,i/21),.01]),prof,plaid(9,9),[0,13],{n:36});
 if(o.kit!=='overalls'){tube([[0,.77,0],[0,.83,0]],.212,W1,[0,16],{n:20});if(o.kit!=='apron')box(0,.765,.2,.09,.07,.03,W1,[0,22])}
 if(o.kit==='apron'){tube(Array.from({length:9},(_,i)=>{const a=lerp(.35,2.79,i/8);return[Math.cos(a)*.235,.78,Math.sin(a)*.225]}),.02,W1,[0,14],{n:6});for(let i=0;i<8;i++){const a=lerp(.4,2.74,i/8),b=lerp(.4,2.74,(i+1)/8),p=(q,y,k)=>[Math.cos(q)*.24*k,y,Math.sin(q)*.235*k];Q(p(a,.42,1.12),p(b,.42,1.12),p(b,.84,1.02),p(a,.84,1.02),W1,[0,14])}}
 if(o.kit==='apron'||o.kit==='overalls'){const id=o.kit==='apron'?14:14.5;for(let i=1;i<7;i++){const a=lerp(.75,2.39,(i-1)/6),b=lerp(.75,2.39,i/6),p=(q,y)=>[Math.cos(q)*.262,y,Math.sin(q)*.262];Q(p(a,.8),p(b,.8),p(b,1.18),p(a,1.18),W1,[0,id])}
  if(o.kit==='overalls'){tube([[0,.74,0],[0,.86,0]],.222,W1,[0,14.5],{n:24});for(const s of[-1,1]){tube([[s*.13,1.17,.245],[s*.15,1.36,.14],[s*.14,1.42,0],[s*.07,1.2,-.22],[s*.04,.86,-.235]],.038,W1,[0,14.5],{n:7});ell(s*.13,1.13,.262,.026,.026,.02,W1,[0,22],{n:8,k:6})}}}
 if(o.kit==='vest'){const n=16;for(let j=0;j<5;j++)for(let i=0;i<n;i++){const A=q=>lerp(2.05,2.05+5.35,q/n),t0=j/5*.86+.02,t1=(j+1)/5*.86+.02,p=(q,t)=>{const r=prof(t)+.035;return[Math.cos(A(q))*r,lerp(.76,1.4,t),Math.sin(A(q))*r+.01]};Q(p(i,t0),p(i+1,t0),p(i+1,t1),p(i,t1),W1,[0,14.6])}}
 // arms hang from a rounded shoulder and stay against the body, so the outline never pinches between arm and side
 for(const s of[-1,1]){const k=-f*s*.24;tube([[s*.09,1.27,0],[s*.215,1.3,0],[s*.292,1.14,k*.2],[s*.304,.97,k*.5],[s*.298,.83,k+.02]],[.07,.1,.092,.086,.08],plaid(6,4),[0,13.3],{n:16});
  tube([[s*.299,.845,k+.02],[s*.298,.805,k+.03]],.088,W1,[0,13.3],{n:16});ell(s*.296,.75,k+.045,.064,.074,.064,W1,[0,12.3],{n:10,k:8})}
 tube([[0,1.36,0],[0,1.5,.01]],.08,W1,[0,12],{n:10})},1.1)}
function mHead(o,d){const ry={d:-.22,u:3.0,l:-1.3,r:1.3}[d],fem=o.fem,w=W1;
 at(0,0,0,ry,()=>at(0,-.40,0,0,()=>{ell(0,1.66,.02,.19,.215,.195,w,[0,12],{n:22,k:16});
 if(o.hair!=='bald')ell(0,1.71,-.035,.205,.2,.185,w,[0,18],{n:18,k:12});else ell(0,1.63,-.06,.2,.12,.17,w,[0,18],{n:18,k:12});
 if(o.beard){ell(0,1.55,.065,.17,.135,.15,w,[0,18.2],{n:20,k:14,lump:.18,fq:4});for(const s of[-1,1])ell(s*.05,1.612,.198,.066,.03,.036,w,[0,18.3],{n:10,k:6})}
 ell(0,1.665,.215,.034,.038,.038,w,[0,12.4],{n:10,k:8});for(const s of[-1,1]){ell(s*.08,1.705,.19,.03,.036,.018,w,[0,19],{n:10,k:8});tube([[s*.05,1.765,.2],[s*.12,1.757,.178]],.014,w,[0,18.4],{n:6});ell(s*.115,1.645,.168,.038,.028,.02,w,[0,12.5],{n:8,k:6})}
 if(fem)tube([[-.045,1.585,.188],[0,1.572,.2],[.045,1.585,.188]],.013,w,[0,12.6],{n:6});
 if(fem||o.hat==='none'&&o.hair!=='bald')ell(0,1.83,.03,.2,.1,.185,w,[0,18],{n:18,k:10});
 if(o.hair==='long'){for(const s of[-1,1])tube([[s*.165,1.78,.04],[s*.2,1.56,.06],[s*.185,1.3,.08],[s*.17,1.16,.1]],[.07,.075,.07,.03],w,[0,18.5],{n:10});ell(0,1.5,-.13,.2,.34,.1,w,[0,18],{n:16,k:12})}
 if(o.hair==='bun')ell(0,1.96,-.06,.1,.095,.1,w,[0,18.6],{n:14,k:10});
 const h=o.hat;
 if(h==='cap'){ell(0,1.79,-.035,.215,.19,.22,w,[0,20],{n:24,k:14,cut:0});at(0,1.815,.15,0,()=>ell(0,0,.03,.16,.02,.085,w,[0,20.4],{n:20,k:8}),1,0,-.1);ell(0,1.89,.14,.075,.05,.03,w,[0,20.6],{n:12,k:8})}
 if(h==='beanie'){ell(0,1.78,-.03,.222,.21,.215,w,[0,20],{n:24,k:14,cut:0});tube([[0,1.765,-.01],[0,1.83,-.01]],.222,w,[0,20.4],{n:24});ell(0,2.0,-.03,.062,.058,.062,w,[0,20.6],{n:12,k:8})}
 if(h==='cowboy'){ell(0,1.87,-.03,.38,.035,.27,w,[0,20.4],{n:28,k:8});ell(0,1.88,-.03,.2,.21,.19,w,[0,20],{n:22,k:14,cut:0});tube([[0,1.885,-.03],[0,1.93,-.03]],.206,w,[0,16.5],{n:22})}
 if(h==='bucket'){tube([[0,1.83,-.02],[0,2.0,-.02]],t=>lerp(.222,.175,t),w,[0,20],{n:24});tube([[0,1.8,-.03],[0,1.85,-.03]],t=>lerp(.3,.225,t),w,[0,20.4],{n:26,cap:0})}
 },1.27),1.1)}
