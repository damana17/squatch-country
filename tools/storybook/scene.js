// path centre lines: to the door, and a spur off to the woods
const PATHS=[{w:.85,p:[[3.3,2.2],[3.1,3.2],[2.2,4.4],[.6,5.5],[-1.2,6.8],[-2.6,8.6],[-3.2,10.5],[-3.6,13]]},{w:.6,p:[[-.4,6.1],[-2.4,5.2],[-4.4,3.6],[-6,1.6],[-8.2,.6],[-12,.4]]}];
const spl=P=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let k=0;k<10;k++){const t=k/10,q=t*t,r=q*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*q+(3*b[j]-a[j]-3*c[j]+d[j])*r)))}}o.push(P[P.length-1]);return o};
PATHS.forEach(q=>q.s=spl(q.p));
const pathD=()=>9;
const inCabin=()=>false;
const gy=()=>0;
const G={grass:['#4a6b35','#788a40','#34523a'],dirt:['#a67c4e','#c69c66','#7c5a38'],fir:['#1b3f36','#356049','#6d8c50'],maple:['#b8401c','#e07a1e','#f2b23a'],bark:['#5a4030','#3a2a22'],log:['#9a6a3e','#b98550','#7a5030'],cut:'#e0b87a',shingle:['#5c5450','#776a60','#443f40'],moss:'#4a5a34',stone:['#7d7a78','#99938c','#5c5a5e'],trim:'#2f5d50',door:'#a8382a',glow:'#ffc662'};
const Cc=k=>Array.isArray(G[k])?G[k].map(hex):hex(G[k]);
const pickc=(a,t)=>t<.5?mixc(a[0],a[1],t*2):mixc(a[1],a[2],(t-.5)*2);
function ground(o={}){const n=220,X0=-13,X1=13.5,Z0=-13,Z1=13;const g=Cc('grass'),d=Cc('dirt');const c=(x,z)=>{const e=pathD(x,z),f=fbm(x*.7,z*.7,4),h=fbm(x*3+9,z*3+9,3);let a=mixc(g[2],g[0],sst(.3,.6,f));a=mixc(a,g[1],sst(.55,.75,f)*.7);const b=mixc(mixc(d[2],d[0],sst(.2,.6,h)),d[1],sst(.45,.8,h)*(1-e*.6));const wood=sst(-4.2,-6.5,z)+sst(-6.5,-9,x);a=mixc(a,hex('#4a3a28'),clamp(wood)*.75);let k=mixc(b,a,sst(.82,1.08,e));if(inCabin(x,z,.1+.5*fbm(x*2,z*2,3)))k=mixc(k,d[2],.4);return k};
 const id=(x,z)=>pathD(x,z)<.95?2:1;
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x0=lerp(X0,X1,i/n),x1=lerp(X0,X1,(i+1)/n),z0=lerp(Z0,Z1,j/n),z1=lerp(Z0,Z1,(j+1)/n);const P=(x,z)=>[x,gy(x,z),z];const A=P(x0,z1),B=P(x1,z1),C=P(x1,z0),D=P(x0,z0);const nn=p=>V.nrm([gy(p[0]-.1,p[2])-gy(p[0]+.1,p[2]),.2,gy(p[0],p[2]-.1)-gy(p[0],p[2]+.1)]);const m=[o.mat||0,id(x0,z0)];const na=nn(A),nb=nn(B),nc=nn(C),nd=nn(D),ca=c(x0,z1),cb=c(x1,z1),cc=c(x1,z0),cd=c(x0,z0);T3(A,B,C,ca,m,na,nb,nc,cb,cc);T3(A,C,D,ca,m,na,nc,nd,cc,cd)}}
function pebbles(N,o={}){const s=Cc('stone'),d=Cc('dirt');for(let i=0;i<N;){const x=rr(-12,12),z=rr(1,11);i++;const e=pathD(x,z);if(e>1.05||(e<.5&&R()<.6))continue;const r=rr(.03,.1)*(R()<.12?1.7:1);ell(x,gy(x,z)+r*.1,z,r*rr(.9,1.4),r*.65,r,mixc(R()<.5?pickc(s,R()):d[2],d[1],.25),[0,2],{n:7,k:5,lump:.4,fq:2,sd:i})}}
function grass(N,o={}){const g=Cc('grass');for(let i=0;i<N;i++){const x=rr(-12,12.5),z=rr(-6,11.5);const e=pathD(x,z);if(e<.96||inCabin(x,z,.12))continue;const f=fbm(x*.7,z*.7,4),lush=fbm(x*1.6+70,z*1.6+70,2);if(R()>.35+lush)continue;const wood=clamp(sst(-3.8,-6,z)+sst(-6.5,-9.5,x));if(R()<wood*.75)continue;const h=(rr(.1,.24)+sst(.5,.75,lush)*.2)*(e<1.3?.75:1)*(o.h||1);const y=gy(x,z),a=rr(0,6.28),w=.022*(o.w||1),lx=rr(-.5,.5)*h+.12*h,lz=rr(-.4,.4)*h;let c=mixc(g[2],g[0],clamp(f+rr(-.2,.2)));c=mixc(c,g[1],clamp((f-.35)*1.6+rr(-.2,.3)));if(R()<.04)c=hex('#c8b060');const c0=mulc(c,.5);const n=[lx,1,lz+.2];
 T3([x-Math.cos(a)*w,y,z-Math.sin(a)*w],[x+Math.cos(a)*w,y,z+Math.sin(a)*w],[x+lx,y+h,z+lz],c0,[1,3],n,n,n,c0,c)}}
function fir(x,z,h,k,o={}){const f=Cc('fir'),b=Cc('bark');const y=gy(x,z),R0=h*(o.r||.21),id=5+k*100;const tint=rr(-.12,.12);
 at(x,y,z,rr(0,6),()=>{const ln=rr(-.02,.02)*h;tube([[0,-.1,0],[ln*.3,h*.4,0],[ln,h*.97,0]],t=>lerp(h*.028,.015,t),u=>mixc(b[1],b[0],vn(u*40,3)),[0,4+k*100],{n:9,wob:.3});
 const wh=Math.round(h*(o.dens||4.2));for(let i=0;i<wh;i++){const t=.1+.9*i/wh;const L=R0*Math.pow(1-t,.8)*rr(.82,1.12)*(t<.16?.75:1)+.1;const nb=Math.round(lerp(13,5,t));const a0=rr(0,6.28);for(let q=0;q<nb;q++){const a=a0+q/nb*6.28+rr(-.18,.18),l=L*rr(.78,1.1),y0=t*h;const dr=lerp(.42,-.35,t)*l;const ca=Math.cos(a),sa=Math.sin(a);const steps=Math.max(4,Math.round(l*7));const pt=u=>[ca*l*u,y0-dr*Math.sin(u*1.9)*.95+ (u>.8?(u-.8)*.35*l:0),sa*l*u];
  for(let s=1;s<=steps;s++){const u=s/steps,p=pt(u),wd=l*.30*Math.sin(Math.PI*clamp(.18+u*.8))*rr(.75,1.15)+.05;for(const sg of[-1,1]){const tip=[p[0]-sa*wd*sg+ca*wd*.75,p[1]-wd*rr(.22,.5),p[2]+ca*wd*sg+sa*wd*.75];const back=pt(Math.max(0,u-1.25/steps));const lt=clamp(u*.75+rr(-.15,.2)+t*.2+tint);const c=pickc(f,lt),cI=pickc(f,clamp(lt-.55));const nn=[ca*.6-sa*sg*.3,1,sa*.6+ca*sg*.3];T3(back,p,tip,cI,[1,id],nn,nn,nn,mixc(cI,c,.6),c)}}
 }}},o.s||1)}
function maple(x,z,h,k,o={}){const f=Cc('maple'),b=Cc('bark');const y=gy(x,z);at(x,y,z,.4,()=>{const br=[];const grow=(p,d,l,r,n)=>{const e=V.add(p,V.mul(d,l));const mid=V.add(V.add(p,V.mul(d,l*.5)),[rr(-.08,.08)*l,.04*l,rr(-.08,.08)*l]);tube([p,mid,e],[r,r*.85,r*.68],u=>mixc(b[0],hex('#8a7866'),.35+.3*vn(u*9,r*90)),[0,4+k*100],{n:7});if(n<=1)br.push([mid,.7]);if(n===2)br.push([e,.35]);if(n===0){br.push([e,1]);return}const c=n>2?3:R()<.5?3:2;for(let i=0;i<c;i++){const a=i/c*6.28+rr(-.5,.5);br;grow(e,V.nrm(V.add(V.mul(d,.75),[Math.cos(a)*.85,rr(-.15,1.1),Math.sin(a)*.85])),l*rr(.66,.82),r*.64,n-1)}};
  for(const[a,t]of[[.2,.15],[2.4,.3],[4.4,.32]])grow([Math.cos(a)*.1,-.05,Math.sin(a)*.1],V.nrm([Math.cos(a)*t,1,Math.sin(a)*t]),h*.30,h*.026,3);
  for(const[p,sc]of br)for(let i=0;i<(o.lv||46)*sc;i++){const d=[rr(-1,1),rr(-.7,.8),rr(-1,1)];if(V.len(d)>1.1)continue;const q=V.add(p,V.mul([d[0]*1.1,d[1]*1.15,d[2]*1.1],h*.1));const s=rr(.05,.1)*(o.ls||1),a=rr(0,6.28),u=[Math.cos(a)*s,rr(-.4,.2)*s,Math.sin(a)*s],v=[-Math.sin(a)*s,rr(-.4,.2)*s,Math.cos(a)*s];const lt=clamp((q[1]/h-.3)*1.0+d[1]*.25+rr(-.25,.25)-q[0]/h*.35);const c=pickc(f,lt);const n=V.nrm([d[0]*.5+q[0]/h,.6+d[1]*.4,d[2]*.5+q[2]/h]);const P=(g,e)=>V.add(q,V.add(V.mul(u,g),V.mul(v,e)));T3(P(-1,0),P(0,-.7),P(1.1,0),c,[1,6+k*100],n,n,n);T3(P(-1,0),P(1.1,0),P(0,.7),mulc(c,.9),[1,6+k*100],n,n,n)}});
 // a few that have come down
 for(let i=0;i<0;i++){const a=rr(0,6.28),r=Math.sqrt(R())*h*.62,px=x+Math.cos(a)*r+.2,pz=z+Math.sin(a)*r*.9+.3;if(inCabin(px,pz,.1))continue;const s=rr(.05,.1);at(px,gy(px,pz)+(pathD(px,pz)<1?.02:rr(.05,.16)),pz,rr(0,6),()=>{const c=pickc(f,R());T3([-s,0,0],[0,.02,-s*.8],[s,0,0],c,[1,19],[0,1,0],[0,1,0],[0,1,0]);T3([-s,0,0],[s,0,0],[0,.02,s*.8],c,[1,19],[0,1,0],[0,1,0],[0,1,0])})}}
function fern(x,z,s){const f=[hex('#3a6a2c'),hex('#6a9a38'),hex('#9ab848')];at(x,gy(x,z),z,rr(0,6),()=>{const n=10;for(let i=0;i<n;i++){const a=i/n*6.28+rr(-.2,.2),l=s*rr(.8,1.1),ca=Math.cos(a),sa=Math.sin(a);const pt=u=>[ca*l*u,l*.72*Math.sin(u*2.35)*(1-.12*u),sa*l*u];for(let k=1;k<=11;k++){const u=k/11,p=pt(u),w=l*.21*Math.sin(Math.PI*(.12+u*.86)),b=pt(u-.09);for(const g of[-1,1]){const t=[p[0]-sa*w*g+ca*w*.35,p[1]-w*.18,p[2]+ca*w*g+sa*w*.35];const c=pickc(f,clamp(u*.8+rr(-.1,.2)));T3(b,p,t,mulc(c,.6),[1,16],[ca*.3,1,sa*.3],[ca*.3,1,sa*.3],[ca*.3,1,sa*.3],c,c)}}}})}
function cabin(o={}){const lg=Cc('log'),sh=Cc('shingle'),st=Cc('stone'),tr=Cc('trim'),dr=Cc('door'),cut=Cc('cut');
 const X0=.5,X1=6.5,Z0=-4,Z1=0,EH=2.62,RH=4.55,r=.165,step=.295;
 box(3.5,-.1,-2,6.2,.38,4.2,st[2],[0,9]);
 for(let i=0;i<34;i++){const x=X0-.05+i*.185;ell(x,.1,Z1+.1,.13,.15,.1,pickc(st,R()),[0,9],{n:8,k:6,lump:.5,fq:2,sd:i})}
 const logc=()=>{const c=pickc(lg,R()*.8);return u=>mixc(c,lg[2],.3*vn(u*14,c[0]*300))};
 for(let i=0;i<8;i++){const y=.35+i*step;const e=.28+rr(-.04,.06);tube([[X0-e,y,Z1],[3.5,y+.01,Z1],[X1+e,y,Z1]],r,logc(),[3,7+i*.1],{n:12,capc:cut});tube([[X0-e,y,Z0],[X1+e,y,Z0]],r,logc(),[3,7],{n:8,capc:cut});
  for(const x of[X0,X1])if(i<7)tube([[x,y+step/2,Z0-e],[x,y+step/2,Z1+e]],r,logc(),[6,7.5+i*.1],{n:12,capc:cut})}
 box(3.5,.3,Z1-.14,6,2.4,.05,hex('#cdb995'),[0,7]);
 // gable ends
 for(const x of[X0,X1])for(let i=0;i<8;i++){const t=i/8;const y=EH+.12+i*step;const hl=2*(1-(y+.2-EH)/(RH-EH));if(hl>.15)tube([[x,y,-2-hl],[x,y,-2+hl]],r,logc(),[6,7.5],{n:10,capc:cut})}
 // roof: shingles course by course
 const slope=(ax,ay,az,bx,by,bz,len,rows,seedk,idv,u)=>{// from eave point a to ridge b (in plane perpendicular to u); len along u
  const dir=V.sub([bx,by,bz],[ax,ay,az]),L=V.len(dir),d=V.mul(dir,1/L);let n=V.nrm(V.cross(u,d));if(n[1]<0)n=V.mul(n,-1);const rh=L/rows;
  for(let i=0;i<rows;i++){let t=-rr(0,.1);while(t<len){const w=rr(.13,.27);const t1=Math.min(len,t+w-.012),t0=Math.max(0,t);t+=w;if(t1-t0<.03)continue;const lo=rr(-.03,.02),th=.035+rr(0,.018);const P=(a,b,c)=>V.add(V.add(V.add([ax,ay,az],V.mul(u,a)),V.mul(d,b)),V.mul(n,c));const wx=ax+u[0]*t0+d[0]*i*rh,wz=az+u[2]*t0+d[2]*i*rh;let c=pickc(sh,clamp(R()*.7+(fbm(wx*1.1,wz+i*.3,2)-.35)));const ms=fbm(wx*.9+33,i*.4+seedk+wz*.2,3);c=mixc(c,hex(G.moss),sst(.58,.72,ms+ (i<2?.06:0))*.75);const b0=i*rh+lo-.05,b1=b0+rh*1.5;const A=P(t0,b0,th+.03),B=P(t1,b0,th+.03),C=P(t1,b1,.0),D=P(t0,b1,.0),A0=P(t0,b0,-.02),B0=P(t1,b0,-.02);const m=[o.grain?4:0,idv];const flip=V.dot(V.cross(V.sub(B,A),V.sub(C,A)),n)<0;if(flip)Q(D,C,B,A,c,m);else Q(A,B,C,D,c,m);Q(A0,B0,B,A,mulc(c,.6),m)}}};
 const ov=.55,sl=(RH-EH)/2;
 slope(X0-ov,EH-ov*sl+.16,Z1+ov,X0-ov,RH+.16,-2,X1-X0+2*ov,13,1,8,[1,0,0]);
 slope(X0-ov,EH-ov*sl+.16,Z0-ov,X0-ov,RH+.16,-2,X1-X0+2*ov,6,1,8.2,[1,0,0]);
 // fascia + ridge cap
 tube([[X0-ov-.03,RH+.2,-2],[X1+ov+.03,RH+.2,-2]],.085,lg[2],[3,17],{n:8,capc:cut});
 for(const x of[X0-ov,X1+ov])for(const s of[1,-1])tube([[x,EH-ov*sl+.06,-2+s*(2+ov)],[x,RH+.1,-2]],.07,tr,[0,11],{n:6});
 tube([[X0-ov,EH-ov*sl+.06,Z1+ov],[X1+ov,EH-ov*sl+.06,Z1+ov]],.05,tr,[3,11],{n:6});
 // porch
 const px0=2.05,px1=4.75,pz=2.0,py=2.3,pr=3.35,pm=3.4;
 for(let i=0;i<9;i++)box(lerp(px0+.1,px1-.1,(i+.5)/9),.12,1.08,(px1-px0-.2)/9-.015,.12,2,mulc(pickc(lg,R()),.9),[6,17]);
 box(pm,0,2.2,1.5,.12,.4,lg[0],[3,17],{b:.02});box(pm,.0,2.5,1.7,.05,.3,lg[2],[3,17]);
 for(const x of[px0+.15,px1-.15]){tube([[x,0,pz-.1],[x,py+.1,pz-.1]],.1,logc(),[4,7],{n:10});tube([[x,1.6,pz-.1],[x+(x<pm?.6:-.6),py+.05,pz-.1]],.06,lg[2],[4,7],{n:7})}
 tube([[px0-.2,py+.08,pz-.1],[px1+.2,py+.08,pz-.1]],.12,logc(),[3,7.3],{n:10,capc:cut});
 // porch gable: boards + cut-out of a bare foot
 for(let i=0;i<11;i++){const x=lerp(px0,px1,(i+.5)/11),w=(px1-px0)/11;const hh=(1-Math.abs(x-pm)/(pm-px0))*(pr-py)+.08;box(x,py+.12,pz-.1,w-.012,Math.max(.03,hh-.08),.06,mulc(pickc(lg,R()*.6),1),[4,17])}
 const ft=(x,y,a,b)=>ell(x,y,pz-.05,a,b,.03,hex('#2a1a10'),[0,11],{n:12,k:8});ft(3.4,2.66,.115,.14);ft(3.37,2.83,.145,.1);[[3.25,2.97,.05],[3.335,3.01,.045],[3.415,3.015,.04],[3.485,2.995,.037],[3.545,2.96,.033]].forEach(q=>ft(q[0],q[1],q[2],q[2]*1.1));
 for(const s of[1,-1])slope(pm+s*(pm-px0+.35),py-.2+.1,-.1,pm,pr+.12,-.1,pz+.35,8,s*7,8.4,[0,0,1]);
 for(const s of[1,-1])tube([[pm+s*(pm-px0+.35),py-.19,pz+.27],[pm,pr+.1,pz+.27]],.065,tr,[0,11],{n:6});
 tube([[pm,pr+.16,-1.2],[pm,pr+.16,pz+.3]],.075,lg[2],[6,17],{n:8,capc:cut});
 // door
 box(pm,.22,Z1+.17,1.12,2.0,.08,tr,[0,11]);box(pm,.24,Z1+.2,.92,1.9,.08,dr,[4,11.2]);for(let i=1;i<4;i++)box(pm-.46+i*.23,.24,Z1+.243,.015,1.9,.01,mulc(dr,.4),[0,11]);box(pm,1.45,Z1+.235,.4,.42,.03,hex(G.glow),[2,10]);box(pm,1.45,Z1+.25,.03,.42,.02,tr,[0,11]);box(pm,1.64,Z1+.25,.4,.03,.02,tr,[0,11]);ell(pm+.33,1.15,Z1+.28,.045,.045,.045,hex('#d8b050'),[0,11]);
 // windows w/ shutters and a planter
 for(const wx of[1.3,5.5]){box(wx,.98,Z1+.16,.98,1.06,.08,hex('#e8dcc0'),[0,11]);box(wx,1.06,Z1+.2,.82,.9,.03,hex(G.glow),[2,10]);box(wx,1.06,Z1+.22,.05,.9,.04,hex('#e8dcc0'),[0,11]);box(wx,1.48,Z1+.22,.82,.05,.04,hex('#e8dcc0'),[0,11]);
  for(const s of[-1,1])if(Math.abs(wx+s*.66-pm)>1.1){for(let i=0;i<3;i++)box(wx+s*.66-.11+i*.11,1.0,Z1+.2,.1,1.02,.04,mulc(tr,.9+.2*R()),[4,11.4]);box(wx+s*.66,1.14,Z1+.225,.3,.07,.03,mulc(tr,.7),[3,11]);box(wx+s*.66,1.8,Z1+.225,.3,.07,.03,mulc(tr,.7),[3,11])}
  box(wx,.72,Z1+.28,1.0,.2,.22,lg[2],[3,17]);for(let i=0;i<46;i++){const x=wx+rr(-.46,.46);ell(x,.93+rr(0,.1),Z1+.3+rr(-.1,.12),.055,.055,.055,R()<.55?hex('#4a7a38'):hex(R()<.5?'#e8483a':'#f6d8c0'),[1,19],{n:6,k:4})}}
 // lantern on the post
 at(px0+.15,1.75,pz+.1,0,()=>{box(0,0,.1,.16,.24,.16,hex('#ffd27a'),[2,10]);for(const[a,b]of[[-.08,.02],[.08,.02],[-.08,.18],[.08,.18]])box(a,0,b,.025,.24,.025,hex('#22282a'),[0,11]);box(0,.24,.1,.22,.05,.22,hex('#22282a'),[0,11]);box(0,-.04,.1,.2,.04,.2,hex('#22282a'),[0,11])});
 // chimney: river stone, laid course by course
 box(6.0,2.5,-2.9,.86,3.1,.8,mulc(st[2],.6),[0,9]);for(let y=3.0;y<5.6;y+=.2){const off=rr(0,.2);for(let i=-1;i<5;i++)ell(5.56+i*.235+off*.6,y,-2.9+.4,.145,.118,.1,pickc(st,R()),[0,9],{n:8,k:6,lump:.45,fq:2,sd:y*9+i});for(let i=0;i<5;i++)for(const s of[-1,1])ell(6.0+s*.43,y,-3.3+i*.2,.09,.1,.11,pickc(st,R()),[0,9],{n:8,k:6,lump:.45,fq:2,sd:y*7+i})}
 box(6,5.55,-2.9,1.12,.16,1.06,st[0],[0,9],{b:.04});box(6,5.7,-2.9,.4,.22,.4,hex('#9a4a32'),[0,9],{b:.05});
}
function props(o={}){const lg=Cc('log'),cut=Cc('cut'),b=Cc('bark'),tr=Cc('trim');
 // split firewood against the right wall
 for(let row=0;row<4;row++)for(let i=0;i<8;i++){const z=-3.0+i*.36+(row%2)*.18,y=.17+row*.3;tube([[7.0,y,z],[7.75+rr(-.08,.08),y+rr(-.02,.02),z]],.155,mixc(b[0],b[1],R()),[3,17+i*.1],{n:9,capc:mixc(cut,lg[0],R()*.4),wob:.35,sd:row*9+i})}
 for(const z of[-3.25,-.2])tube([[7.4,0,z],[7.4,1.35,z]],.06,lg[2],[4,17],{n:6});
 // chopping block + axe
 tube([[8.3,0,2.4],[8.3,.48,2.4]],.36,b[0],[4,17],{n:14,capc:cut,wob:.15});tube([[8.4,.5,2.42],[8.05,1.25,2.75]],.032,hex('#d8a868'),[4,17.6],{n:6});at(8.4,.52,2.42,.7,()=>box(0,-.06,0,.3,.2,.07,hex('#a8b0b4'),[0,17.8]),1,.4);
 for(const[x,z,a]of[[7.75,2.9,.4],[8.9,2.95,1.2],[8.0,3.25,2.2]])at(x,.1,z,a,()=>tube([[-.28,0,0],[.28,0,0]],.11,b[0],[3,17],{n:5,capc:cut}));
 // trail sign at the fork
 at(-.9,gy(-.9,4.3),4.3,0,()=>{tube([[0,0,0],[0,1.55,0]],.075,lg[0],[4,17],{n:9,capc:cut});const bd=(y,s,w)=>{const p=[[-s*w*.35,y],[s*w*.62,y],[s*(w*.62+.16),y+.15],[s*w*.62,y+.3],[-s*w*.35,y+.3]];const f=p.map(q=>[q[0],q[1],.12]),k=p.map(q=>[q[0],q[1],.06]);const c=pickc(lg,.5);for(let i=1;i<4;i++)s>0?T3(f[0],f[i],f[i+1],c,[3,17.3]):T3(f[0],f[i+1],f[i],c,[3,17.3]);for(let i=0;i<5;i++){const j=(i+1)%5;Q(k[i],k[j],f[j],f[i],mulc(c,.7),[3,17.3])}};bd(1.12,1,.95);bd(.74,-1,.85)});
 SIGN=[proj([-.9+.02,gy(-.9,4.3)+1.27,4.42]),proj([-.9-.1,gy(-.9,4.3)+.89,4.42])];
 // big bare prints crossing the spur
 for(let i=0;i<4;i++){const x=-5.0+i*.62,z=2.9-i*.06+(i%2)*.42+ i*.35;at(x,gy(x,z)+.012,z,-1.15,()=>{const c=hex('#5c4028');for(const[a,b,p,q]of[[0,-.18,.11,.15],[0,.1,.15,.17],[-.11,.31,.045,.05],[-.03,.34,.04,.045],[.04,.335,.036,.04],[.1,.3,.032,.036]])ell(a,0,b,p,.015,q,c,[0,2.5],{n:10,k:4})})}}
let SIGN=[];
// hiker: coming down the trail toward us
function hiker(x,z,ry,o={}){const id=200,skin=hex('#d99a70'),sh1=hex('#b5342a'),sh2=hex('#5c1c20'),jean=hex('#3d5470'),boot=hex('#4a2e1c'),pack=hex('#c8963a'),hat=hex('#24584e'),hair=hex('#4a2a18');
 at(x,gy(x,z),z,ry,()=>{// legs mid-stride
  const leg=(s,f)=>{tube([[s*.1,.86,0],[s*.115,.5,f*.13],[s*.12,.16,f*.26-(f<0?.1:0)]],[.125,.1,.085],jean,[5,id+15],{n:12});ell(s*.12,.09,f*.26+(f>0?.06:-.06),.09,.095,.165,boot,[0,id+16],{n:12,k:8});box(s*.12,.005,f*.26+(f>0?.06:-.06),.16,.035,.3,hex('#1e1410'),[0,id+16],{b:.015});tube([[s*.12,.15,f*.25-(f<0?.08:0)],[s*.12,.21,f*.25-(f<0?.09:0)]],.098,hex('#c8b898'),[5,id+16.4],{n:12})};
  leg(-1,1);leg(1,-1);
  // plaid shirt: bands around and down
  const plaid=(u,v)=>{const a=(u*9)%1<.34,b=((v+.06)*9)%1<.3;return a&&b?mulc(sh2,.6):a||b?sh2:sh1};
  tube(Array.from({length:22},(_,i)=>{const t=i/21;return[0,lerp(.8,1.42,t),.01]}),t=>.205+.045*Math.sin(t*2.6)-.085*sst(.8,1,t),plaid,[5,id+13],{n:36});
  tube([[0,.8,0],[0,.87,0]],.215,hex('#3a2418'),[0,id+16],{n:20});
  const arm=(s,f)=>{const e=[s*.36,1.02,f*.06],h=[s*.33,.86,f*.3];tube([[s*.2,1.34,0],[s*.31,1.2,f*.02],e,[(e[0]+h[0])/2,(e[1]+h[1])/2,(e[2]+h[2])/2],h],[.095,.09,.08,.078,.075],(u,v)=>{const a=(u*6)%1<.34,b=(v*4)%1<.3;return a&&b?mulc(sh2,.6):a||b?sh2:sh1},[5,id+13.3],{n:14});ell(h[0],h[1]-.03,h[2]+.03,.07,.075,.07,skin,[0,id+12.3],{n:10,k:8})};
  arm(-1,-.6);arm(1,.75);
  // walking stick in the right hand
  tube([[.34,-.02,.5],[.33,.85,.27],[.32,1.45,.1]],.026,hex('#a87848'),[4,id+17],{n:7});
  // pack + bedroll + straps
  rbox(0,1.1,-.27,.44,.54,.26,.1,pack,[5,id+14]);rbox(0,1.02,-.42,.3,.28,.1,.05,mulc(pack,.8),[5,id+14.3]);tube([[-.3,1.43,-.27],[.3,1.43,-.27]],.105,hex('#8a9a58'),[5,id+14.5],{n:14,capc:hex('#6a7a40')});for(const a of[-.17,.17])tube([[a,1.43,-.27],[a+.01,1.43,-.27]],.112,hex('#3a2418'),[0,id+14.7],{n:14});
  for(const s of[-1,1])tube([[s*.13,1.42,-.12],[s*.15,1.42,.06],[s*.145,1.25,.22],[s*.16,1.02,.22],[s*.2,.95,-.1]],.034,mulc(pack,.6),[5,id+14.8],{n:7});
  // head
  tube([[0,1.38,0],[0,1.52,.01]],.085,skin,[0,id+12],{n:10});ell(0,1.68,.02,.195,.22,.2,skin,[0,id+12],{n:22,k:16});
  // beard, moustache, hair
  ell(0,1.575,.07,.175,.145,.155,hair,[5,id+18],{n:20,k:14,lump:.18,fq:4});for(const s of[-1,1])ell(s*.05,1.635,.205,.07,.032,.04,mulc(hair,1.25),[5,id+18.2],{n:10,k:6});ell(0,1.69,-.03,.205,.18,.18,hair,[5,id+18],{n:18,k:10});
  ell(0,1.685,.225,.036,.04,.04,mulc(skin,.95),[0,id+12.4],{n:10,k:8});for(const s of[-1,1]){ell(s*.082,1.725,.2,.03,.036,.018,hex('#1a1210'),[0,id+19],{n:10,k:8});tube([[s*.05,1.785,.208],[s*.125,1.775,.185]],.016,hair,[0,id+18.4],{n:6});ell(s*.12,1.665,.175,.04,.03,.02,hex('#d8785a'),[0,id+12.5],{n:8,k:6})}
  // beanie with a rolled cuff and a bobble
  ell(0,1.78,.0,.215,.2,.215,u=>hat,[5,id+20],{n:24,k:14,cut:0});tube(Array.from({length:25},(_,i)=>[Math.cos(i/24*6.283)*.2,1.8,Math.sin(i/24*6.283)*.2]),.048,hex('#e0c890'),[5,id+20.4],{n:10,cap:0});ell(0,2.0,0,.075,.07,.075,hex('#e0c890'),[5,id+20.6],{n:12,k:10,lump:.4,fq:6});
 },o.s||1)}
function smokePts(){return proj([6,5.95,-2.9])}

const slopeG=(...A)=>{const sh=Cc('shingle'),o={};const slope=(ax,ay,az,bx,by,bz,len,rows,seedk,idv,u)=>{// from eave point a to ridge b (in plane perpendicular to u); len along u
  const dir=V.sub([bx,by,bz],[ax,ay,az]),L=V.len(dir),d=V.mul(dir,1/L);let n=V.nrm(V.cross(u,d));if(n[1]<0)n=V.mul(n,-1);const rh=L/rows;
  for(let i=0;i<rows;i++){let t=-rr(0,.1);while(t<len){const w=rr(.13,.27);const t1=Math.min(len,t+w-.012),t0=Math.max(0,t);t+=w;if(t1-t0<.03)continue;const lo=rr(-.03,.02),th=.035+rr(0,.018);const P=(a,b,c)=>V.add(V.add(V.add([ax,ay,az],V.mul(u,a)),V.mul(d,b)),V.mul(n,c));const wx=ax+u[0]*t0+d[0]*i*rh,wz=az+u[2]*t0+d[2]*i*rh;let c=pickc(sh,clamp(R()*.7+(fbm(wx*1.1,wz+i*.3,2)-.35)));const ms=fbm(wx*.9+33,i*.4+seedk+wz*.2,3);c=mixc(c,hex(G.moss),sst(.58,.72,ms+ (i<2?.06:0))*.75);const b0=i*rh+lo-.05,b1=b0+rh*1.5;const A=P(t0,b0,th+.03),B=P(t1,b0,th+.03),C=P(t1,b1,.0),D=P(t0,b1,.0),A0=P(t0,b0,-.02),B0=P(t1,b0,-.02);const m=[o.grain?4:0,idv];const flip=V.dot(V.cross(V.sub(B,A),V.sub(C,A)),n)<0;if(flip)Q(D,C,B,A,c,m);else Q(A,B,C,D,c,m);Q(A0,B0,B,A,mulc(c,.6),m)}}};
;slope(...A)};
