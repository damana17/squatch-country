// Camp Hollow: the lodge compound. One log-building shell, then a spec per building (same eyes as the Cougar Store).
// 1 map tile = 1.43 m. Front faces +z, the sprite's base point is the middle of the porch edge.
const CW=[];   // window rects in world metres for this model [x,y,w,h], turned into night glow by bake_camp.js
let CWZ=0;
function cShell(o){
  const lg=Cc('log'),cut=Cc('cut'),tr=Cc('trim'),stn=Cc('stone'),{HW,Z0,Z1,EH,RH}=o,r=.165,step=.3;seed(o.sd||21);
  const logc=()=>{const c=pickc(lg,R()*.8);return u=>mixc(c,lg[2],.3*vn(u*14,c[0]*300))};
  box(0,0,(Z1+Z0)/2,HW*2+.1,.3,Z1-Z0,stn[2],[0,9]);
  const n=Math.floor((EH-.3)/step);
  for(let i=0;i<n;i++){const y=.32+i*step;if(!o.openFront)tube([[-HW-.3,y,Z1],[0,y+.01,Z1],[HW+.3,y,Z1]],r,logc(),[3,7+i*.1],{n:12,capc:cut});for(const x of[-HW,HW])tube([[x,y+step/2,Z0-.2],[x,y+step/2,Z1+.3]],r,logc(),[6,7.5+i*.1],{n:12,capc:cut})}
  if(!o.openFront)for(let j=0;j<2;j++)for(let i=0;i<Math.round(HW*5);i++){const x=lerp(-HW+.1,HW-.1,(i+(j%2)*.5)/Math.round(HW*5));if(o.noStone&&o.noStone(x))continue;ell(x,.3+j*.2,Z1+.13,.125,.115,.09,pickc(stn,R()),[0,9],{n:8,k:6,lump:.5,fq:2,sd:i+j*50})}
  if(o.noRoof){CWZ=Z1+.17;return{dz:Z1+.17,lg,cut,tr,stn,logc}}
  // gable boards
  const gy=EH-.5;for(let i=0;i<30;i++){const x=lerp(-HW,HW,(i+.5)/30),t=1-Math.abs(x)/(HW+.5),hh=t*(RH-EH)+.2;box(x,gy,Z1+.02,HW*2/30-.012,hh+.5,.08,mulc(pickc(lg,R()*.6),.92),[4,17])}
  // roof
  const ov=.5,sl=(RH-EH)/HW;for(const s of[-1,1])slopeG(s*(HW+ov),EH-ov*sl+.1,Z0,0,RH+.1,Z0,Z1-Z0+.55,13,s*5,8+s*.1,[0,0,1]);
  tube([[0,RH+.16,Z0],[0,RH+.16,Z1+.6]],.085,lg[2],[6,17],{n:8,capc:cut});for(const s of[-1,1])tube([[s*(HW+ov+.04),EH-ov*sl+.06,Z1+.55],[0,RH+.1,Z1+.55]],.08,tr,[0,11],{n:7});
  CWZ=Z1+.17;return{dz:Z1+.17,lg,cut,tr,stn,logc}}
function cWin(dz,x,y,w,h,o={}){const lg=Cc('log');CW.push([x,y,w,h]);
  box(x,y-.1,dz,w+.22,h+.2,.08,hex(o.trim||'#e4d6b4'),[0,11]);box(x,y,dz+.05,w,h,.03,hex(o.glass||'#54666a'),[0,10.5]);box(x,y-.18,dz+.12,w+.4,.1,.22,lg[1],[3,17]);
  if(w>.9)box(x,y,dz+.075,.05,h,.02,hex(o.trim||'#e4d6b4'),[0,11]);box(x,y+h*.5,dz+.075,w,.05,.02,hex(o.trim||'#e4d6b4'),[0,11]);
  if(o.box){box(x,y-.34,dz+.2,w+.3,.2,.2,hex('#6a4426'),[3,17]);for(let i=0;i<5;i++)ell(x-w/2+.1+i*(w-.2)/4,y-.12,dz+.22,.1,.09,.09,hex(['#d84a3a','#e8c030','#d8603e','#f0ece0','#b04a8a'][i]),[0,14+i*.1],{n:8,k:6})}}
function cDoor(dz,x,w,h,col,o={}){box(x,.2,dz,w+.22,h+.06,.08,hex('#e4d6b4'),[0,11]);box(x,.22,dz+.04,w,h,.08,col,[4,11.2]);if(o.glass)box(x,.22+h*.52,dz+.09,w*.7,h*.38,.02,hex('#8fb4bc'),[0,10.5]);ell(x+w*.38,.22+h*.5,dz+.11,.04,.04,.04,hex('#d8b050'),[0,19])}
function cPorch(sh,HW,Z1,ph,o={}){const{lg,tr}=sh,x0=o.x0===undefined?-HW-.3:o.x0,x1=o.x1===undefined?HW+.3:o.x1,W=x1-x0;
  for(let i=0;i<Math.round(W*3.4);i++)box(lerp(x0,x1,(i+.5)/Math.round(W*3.4)),.1,-.48,W/Math.round(W*3.4)-.015,.12,1.0,mulc(pickc(lg,R()),.9),[6,17]);box((x0+x1)/2,0,-.02,W,.12,.1,lg[2],[3,17]);
  if(o.roof!==false){slopeG(x0-.15,ph+.02,.2,x0-.15,ph+.3,Z1+.1,W+.3,4,3,8.4,[1,0,0]);tube([[x0-.15,ph-.06,.14],[x1+.15,ph-.06,.14]],.075,tr,[3,11],{n:7})}
  const px=o.posts||[x0+.2,(x0+x1)/2,x1-.2];for(const x of px){tube([[x,0,-.02],[x,ph,-.02]],.1,sh.logc(),[4,7],{n:10});for(const s of[-1,1])if(o.roof!==false&&Math.abs(x+s*.5-(x0+x1)/2)<W/2)tube([[x,ph-.55,-.02],[x+s*.42,ph-.08,-.02]],.055,lg[2],[4,17],{n:7})}}
function cSign(dz,txt,x,y,w,h,col='#2a1a0e'){box(x,y,dz,w,h,.1,hex(col),[0,11.5],{b:.04});box(x,y+.05,dz+.06,w-.14,.04,.03,hex('#e8c878'),[0,11.7]);box(x,y+h-.09,dz+.06,w-.14,.04,.03,hex('#e8c878'),[0,11.7])}
function cStack(x,z,rows,cols,len=.5,y0=0){for(let q=0;q<rows;q++)for(let i=0;i<cols-q%2;i++)tube([[x+(i+(q%2)*.5)*.27,y0+.13+q*.23,z],[x+(i+(q%2)*.5)*.27,y0+.13+q*.23,z+len]],.12,hex(['#5a4030','#6b4e38','#7a5a3a'][(i+q)%3]),[6,17+i*.1],{n:9,capc:Cc('cut')})}
function cChimney(x,z,y0,y1,w=.7){const stn=Cc('stone'),d=w*.85,n=Math.round((y1-y0)/.28),st=(y1-y0)/n;box(x,y0-.04,z,w+.18,.12,d+.18,hex('#3a3a3e'),[0,19]);for(let k=0;k<n;k++){const t=k/n;box(x,y0+k*st,z,w,st-.01,d,mixc(mulc(pickc(stn,R()),.95),hex('#241e1a'),Math.max(0,t-.6)*.6),[0,9+k*.05],{b:.03})}box(x,y1-.02,z,w+.1,.08,d+.1,stn[2],[0,9]);box(x,y1+.06,z,w+.24,.12,d+.24,hex('#4a4440'),[0,9]);box(x,y1+.17,z,w+.12,.05,d+.12,hex('#6a645e'),[0,9]);tube([[x,y1+.2,z],[x,y1+.5,z]],.1,hex('#8a5a3a'),[0,17],{n:8});tube([[x,y1+.5,z],[x,y1+.54,z]],.13,hex('#6a4430'),[0,17],{n:8});ell(x,y1+.56,z,.1,.03,.1,hex('#14100e'),[0,19],{n:8,k:5})}

function mCamp(kind){
  const T_=Cc('trim'),lg=Cc('log');
  const lm=/^lodge(2?)([CHT]*)$/.exec(kind);   // lodge, lodge2, plus C cellar, H hot tub, T lookout tower
  if(lm){const HW=3.3,two=!!lm[1],EH=two?5.4:3.15,RH=EH+2.35,AD=lm[2];const sh=cShell({HW,Z0:-4.6,Z1:-.95,EH,RH,sd:31,noStone:x=>Math.abs(x)<.55}),dz=sh.dz;
    cPorch(sh,HW,-.95,2.7,{posts:[-HW-.1,-1.3,1.3,HW+.1]});cDoor(dz,0,1.0,2.0,hex('#7a3a22'),{glass:1});
    cWin(dz,-2.15,.95,1.4,1.05,{glass:'#5a6f6a',box:1});cWin(dz,2.15,.95,1.4,1.05,{glass:'#5a6f6a',box:1});
    if(two){for(let i=0;i<Math.round(HW*5);i++)box(lerp(-HW,HW,(i+.5)/Math.round(HW*5)),3.1,dz-.02,HW*2/Math.round(HW*5)-.01,.14,.08,hex('#3a2414'),[3,17]);cWin(dz,-2.0,3.9,1.2,.95,{glass:'#5a6f6a'});cWin(dz,2.0,3.9,1.2,.95,{glass:'#5a6f6a'});cWin(dz,0,3.9,.9,.95,{glass:'#5a6f6a'})}
    
    cChimney(-HW+.7,-3.0,.3,RH+.9,.8);
    // antlers over the door
    const aby=EH+.35;for(const s of[-1,1]){tube([[s*.1,aby,dz+.1],[s*.5,aby+.25,dz+.1],[s*.8,aby+.7,dz+.1]],[.07,.06,.04],hex('#e8dcb8'),[0,12],{n:6});tube([[s*.5,aby+.25,dz+.1],[s*.65,aby+.62,dz+.1]],.035,hex('#e8dcb8'),[0,12],{n:5})}
    box(0,aby-.1,dz+.06,.5,.22,.08,hex('#d8c8a0'),[0,12]);
    cSign(-.02,'',0,3.1,2.7,.5,'#3a2414');
    box(2.9,.1,.0,.9,.34,.7,lg[1],[3,17]);cStack(-HW-.1,-.5,3,4,.5);
    // cellar: slanted storm doors against the east end (the west side is the camp road), wood stack stays west
    if(AD.includes('C')){const sg0=1,x0=sg0*(HW+.12),x1=sg0*(HW+1.95),zc=-2.5,zh=.9,yh=1.0,yl=.32,stn=Cc('stone'),QQ=(a,b,c,d,col,m)=>Q(d,c,b,a,col,m),ax=Math.abs(x0-x1);
      for(const sg of[-1,1])for(let q=0;q<7;q++){const xa=x0-(q+.5)*(x0-x1)/7,hh=yh+(yl-yh)*(q+.5)/7;box(xa,0,zc+sg*(zh+.08),ax/7+.02,hh,.2,mulc(pickc(stn,R()),.9),[0,9+q*.04],{b:.03})}
      box((x0+x1)/2+sg0*.1,0,zc,ax+.1,.12,zh*2+.4,stn[2],[0,9]);box(x1+sg0*.12,0,zc,.2,yl+.02,zh*2,hex('#4a3a2a'),[4,17]); // sill and front plank
      for(const z0 of[zc-zh+.02,zc+.04]){const z1=z0+zh-.06;
        QQ([x1,yl+.04,z1],[x0,yh+.04,z1],[x0,yh+.04,z0],[x1,yl+.04,z0],hex('#6a4a2c'),[4,17]);
        for(let k=1;k<5;k++){const zz=z0+(z1-z0)*k/5;QQ([x1,yl+.062,zz+.012],[x0,yh+.062,zz+.012],[x0,yh+.062,zz-.012],[x1,yl+.062,zz-.012],hex('#2e1e12'),[0,17])}
        for(const t of[.18,.78]){const xa=lerp(x1,x0,t),ya=lerp(yl,yh,t)+.07;box(xa,ya,(z0+z1)/2,.14,.03,z1-z0-.02,hex('#2a2a2c'),[0,19])}}
      ell(x1-sg0*.28,yl+.2,zc,.05,.05,.05,hex('#d8b050'),[0,19],{n:6,k:5});box(x0+sg0*.2,yh+.02,zc,.06,.08,.12,hex('#2a2a2c'),[0,19]);
      for(let q=0;q<3;q++)box(x1+sg0*(.32+q*.26),0,zc,.28,.1,zh*1.6,mulc(stn[1],.9+q*.04),[0,9]);}
    // hot tub: a round cedar tub east of the porch, steaming
    if(AD.includes('H')){const tx=HW+(AD.includes('C')?4.6:2.6),tz=-2.4,Rt=1.0,N=20,cedar=['#8a5a34','#7a4e2c','#96663c','#6e4628'];
      for(let i=0;i<5;i++)box(tx,.0,tz+.08,2.9,.08,2.9,hex('#5a4028'),[4,17],{b:.0}); // low deck
      for(let i=0;i<N;i++){const a=i/N*6.2832,px=tx+Math.cos(a)*Rt,pz=tz+Math.sin(a)*Rt;tube([[px,.08,pz],[px,.5,pz],[px,.92,pz]],[.15,.17,.155],hex(cedar[i%4]),[4,17+i*.05],{n:6})}
      for(const hy of[.22,.68])for(let i=0;i<N;i++){const a0=i/N*6.2832,a1=(i+1)/N*6.2832,r=Rt+.12;tube([[tx+Math.cos(a0)*r,hy,tz+Math.sin(a0)*r],[tx+Math.cos(a1)*r,hy,tz+Math.sin(a1)*r]],.035,hex('#3a3a3e'),[0,19],{n:5})}
      for(let i=0;i<N;i++){const a0=i/N*6.2832,a1=(i+1)/N*6.2832,r=Rt+.02;tube([[tx+Math.cos(a0)*r,.97,tz+Math.sin(a0)*r],[tx+Math.cos(a1)*r,.97,tz+Math.sin(a1)*r]],.075,hex('#a8743e'),[4,17],{n:6})}
      ell(tx,.88,tz,Rt-.06,.05,Rt-.06,hex('#6aa8b8'),[0,10.5],{n:20,k:4});ell(tx-.25,.92,tz-.2,.35,.02,.22,hex('#a8d4dc'),[0,10],{n:12,k:3});
      for(let q=0;q<2;q++)box(tx+.1,.08+q*.28,tz+Rt+.55-q*.28,.9,.26,.34,hex('#7a5232'),[4,17]); // two steps
      box(tx-Rt-.5,0,tz+.5,.5,.4,.4,hex('#8a5a34'),[4,17]);box(tx-Rt-.5,.4,tz+.5,.54,.06,.44,hex('#a8743e'),[4,17]); // stool
      tube([[tx+1.3,.08,tz-.2],[tx+1.3,1.2,tz-.2]],.04,hex('#5a3a20'),[4,17],{n:5});box(tx+1.3,.95,tz-.2,.04,.3,.5,hex('#e8e0cc'),[0,11]); // towel post
      for(const[dx,dy,dz,r]of[[-.3,1.05,.1,.14],[.1,1.28,-.1,.18],[-.1,1.58,.05,.16],[.2,1.85,.0,.12]])ell(tx+dx,dy,tz+dz,r,r*.8,r,hex('#dbe6ea'),[0,10],{n:10,k:7,lump:.4,fq:2})}
    // lookout cupola: a small log cab straddling the ridge, window on the front, a four-sided hip roof with a flag
    if(AD.includes('T')){const cx=0,cz=-2.775,hw=.95,hd=.95,by=RH-1.4,hh=2.3,y1=by+hh;
      box(cx,by,cz,hw*2,hh,hd*2,lg[1],[3,17]);
      for(let i=0;i<8;i++){const yy=by+.12+i*.29;box(cx,yy,cz+hd+.02,hw*2+.08,.15,.1,mulc(pickc(lg,R()*.7),.95),[3,17]);box(cx,yy,cz-hd-.02,hw*2+.08,.15,.1,mulc(pickc(lg,R()*.7),.9),[3,17]);for(const sg of[-1,1])for(const zz of[cz-hd,cz+hd])tube([[cx+sg*(hw+.02),yy+.1,zz+.06*Math.sign(zz-cz)],[cx+sg*(hw+.02),yy+.1,zz-.12*Math.sign(zz-cz)]],.1,pickc(lg,R()),[6,17],{n:8,capc:Cc('cut')})}
      cWin(cz+hd+.04,cx,by+1.0,1.15,.85,{glass:'#5a6f6a',box:1});
      for(const sg of[-1,1]){box(cx+sg*(hw+.06),by+1.0,cz,.06,.85,.7,hex('#5a6f6a'),[0,10.5]);box(cx+sg*(hw+.08),by+.96,cz,.05,.95,.08,T_,[0,11]);box(cx+sg*(hw+.08),by+1.45,cz,.05,.06,.8,T_,[0,11])}
      // hip roof
      const ov=.42,ey=y1-.1,ay=y1+1.35,rc=hex('#3c4548'),C4=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[cx+a*(hw+ov),ey,cz+b*(hd+ov)]),ap=[cx,ay,cz];
      for(let k=0;k<4;k++){const A=C4[k],B=C4[(k+1)%4];T3(A,B,ap,mulc(rc,.9+.08*(k%2)),[7,12+k*.2]);
        for(let r=1;r<5;r++){const t=r/5,a1=[A[0]+(ap[0]-A[0])*t,A[1]+(ap[1]-A[1])*t,A[2]+(ap[2]-A[2])*t],b1=[B[0]+(ap[0]-B[0])*t,B[1]+(ap[1]-B[1])*t,B[2]+(ap[2]-B[2])*t];tube([a1,b1],.022,hex('#232a2c'),[0,11],{n:4})}
        tube([A,B],.07,T_,[0,11],{n:6});tube([A,ap],.05,T_,[0,11],{n:5})}
      tube([[cx,ay,cz],[cx,ay+.85,cz]],.035,hex('#3a2414'),[3,17],{n:5});T3([cx,ay+.85,cz],[cx+.45,ay+.7,cz],[cx,ay+.52,cz],hex('#c8302a'),[0,14.8])}}
  if(kind==='chest'){const HW=1.1,Z0=-2.5,Z1=-.5,EH=2.1,RH=3.0;const sh=cShell({HW,Z0,Z1,EH,RH,sd:41,openFront:1});
    // pole shed: back wall of boards, posts, split rounds stacked deep
    for(let i=0;i<11;i++)box(lerp(-HW,HW,(i+.5)/11),.3,Z0+.1,HW*2/11-.015,EH-.3,.06,mulc(pickc(lg,R()*.6),.8),[4,17]);
    for(const x of[-HW,HW])for(const z of[Z1+.1,Z0+.2])tube([[x,0,z],[x,EH,z]],.1,sh.logc(),[4,7],{n:10});
    for(let q=0;q<6;q++)for(let i=0;i<Math.round(HW*4.2)-(q%2);i++)tube([[-HW+.2+(i+(q%2)*.5)*.27,.14+q*.25,Z0+.4],[-HW+.2+(i+(q%2)*.5)*.27,.14+q*.25,Z1-.15]],.13,hex(['#5a4030','#6b4e38','#7a5a3a','#8a6a46'][(i+q)%4]),[6,17+i*.1],{n:9,capc:Cc('cut')});
    cStack(HW+.45,-.15,3,3,.55);
    // chopping block and axe out front
    tube([[-HW-.6,0,.15],[-HW-.6,.5,.15]],.28,hex('#6b4e38'),[4,4],{n:14,capc:hex('#b88a54')});box(-HW-.6,.45,.15,.04,.5,.04,lg[2],[3,17]);box(-HW-.52,.82,.15,.22,.14,.04,hex('#8a8f98'),[0,9]);
    box(0,2.15,Z1+.12,1.5,.34,.08,hex('#3a2414'),[0,11.5])}
  if(kind==='smoke'){const HW=1.2,Z0=-2.4,Z1=-.6,EH=2.5,RH=4.2;seed(51);
    box(0,0,(Z1+Z0)/2,HW*2+.1,.3,Z1-Z0,Cc('stone')[2],[0,9]);
    const pl=['#6a5a48','#5a4a3a','#7a6a56'];for(let i=0;i<14;i++)box(lerp(-HW,HW,(i+.5)/14),.3,Z1,HW*2/14-.012,EH-.3,.1,hex(pl[i%3]),[3,17+i*.05]);
    for(const x of[-HW,HW])box(x,.3,(Z1+Z0)/2,.1,EH-.3,Z1-Z0,hex('#5a4a3a'),[3,17]);
    for(let i=0;i<30;i++){const x=lerp(-HW,HW,(i+.5)/30),t=1-Math.abs(x)/(HW+.5),hh=t*(RH-EH)+.2;box(x,EH-.1,Z1+.01,HW*2/30-.01,hh+.1,.1,hex(pl[i%3]),[3,17])}
    const ov=.45,sl=(RH-EH)/HW;for(const s of[-1,1])slopeG(s*(HW+ov),EH-ov*sl+.1,Z0,0,RH+.1,Z0,Z1-Z0+.5,11,s*5,8+s*.1,[0,0,1]);
    box(0,RH+.1,(Z1+Z0)/2,.5,.3,.9,hex('#3a3a3c'),[0,19]);box(0,RH+.4,(Z1+Z0)/2,.64,.1,1.0,hex('#2a2a2c'),[0,19]);for(let i=0;i<4;i++)box(-.2+i*.13,RH+.12,(Z1+Z0)/2+.46,.05,.26,.02,hex('#14100c'),[0,19]);
    const dz=Z1+.06;box(.6,.3,dz,.86,1.55,.1,hex('#3e2a1a'),[4,11]);box(.6,.3,dz+.05,.7,1.4,.08,hex('#5a4632'),[4,11.2]);box(.6,1.1,dz+.1,.5,.06,.03,hex('#2a2a2c'),[0,19]);ell(.88,.95,dz+.12,.04,.04,.03,hex('#d8b050'),[0,19]);
    // fish rack out front
    for(const x of[-HW-.85,-HW-.1])tube([[x,0,.1],[x,1.5,.1]],.06,Cc('log')[2],[4,17],{n:7});tube([[-HW-.95,1.45,.1],[-HW,1.45,.1]],.05,Cc('log')[1],[4,17],{n:7});
    for(let i=0;i<4;i++){const x=-HW-.8+i*.2;ell(x,1.1,.12,.05,.3,.04,hex(['#c8a888','#b89878','#d8b898'][i%3]),[0,12+i*.1],{n:8,k:6})}}
  if(kind==='shop'||kind==='garage'){const HW=1.85,EH=2.55,RH=4.1,sh=cShell({HW,Z0:-3.0,Z1:-.7,EH,RH,sd:kind==='shop'?61:71,noStone:x=>kind==='shop'?Math.abs(x)<1.0:Math.abs(x)<1.1}),dz=sh.dz;
    const dw=kind==='shop'?1.6:2.0,dx=0,dh=kind==='shop'?2.0:1.85;
    box(dx,.15,dz,dw+.3,dh+.15,.08,hex('#e4d6b4'),[0,11]);for(const k of[-1,1]){box(dx+k*dw/4,.2,dz+.05,dw/2-.04,dh,.08,hex(kind==='shop'?'#5a3a24':'#6a4a2c'),[4,11.2]);const cx=dx+k*dw/4,w=dw/2-.1;tube([[cx-w/2,.3,dz+.1],[cx+w/2,.2+dh-.1,dz+.1]],.03,hex('#8a6440'),[0,17],{n:5});tube([[cx+w/2,.3,dz+.1],[cx-w/2,.2+dh-.1,dz+.1]],.03,hex('#8a6440'),[0,17],{n:5})}
    if(kind==='shop'){cWin(dz,1.3,1.0,.8,.8);cSign(dz+.1,'',dx,2.27,2.0,.3,'#4a2e1a');tube([[1.25,RH-1.2,-2.0],[1.25,RH+.9,-2.0]],.12,hex('#2a2a2c'),[0,19],{n:8});box(1.25,RH+.9,-2.0,.34,.12,.34,hex('#1a1a1c'),[0,19]);
      for(const x of[-1.5-.2,-.9-.2]){}
      box(-HW-.55,.5,.1,.9,.1,.3,lg[0],[3,17]);for(const sx of[-.38,.38])for(const sz of[-.1,.1])tube([[-HW-.55+sx,0,.1+sz],[-HW-.55+sx*.7,.52,.1+sz*.5]],.04,lg[2],[4,17],{n:6});cStack(HW+.2,-.2,2,3,.5)}
    else{cWin(dz,1.45,1.1,.7,.8);box(-1.35,1.9,dz+.18,.26,.34,.26,hex('#e8c878'),[0,14.2]);cStack(HW+.2,-.2,2,3,.5)}}
  if(kind==='garden'){const HW=1.85,Z0=-3.0,Z1=-.7,EH=2.6,RH=3.8;seed(81);
    const stn=Cc('stone'),glass=hex('#b8dcdc'),fr=hex('#e8e4d0'),sh=cShell({HW,Z0,Z1,EH:1.0,RH:1.1,sd:81,openFront:1,noRoof:1});
    // the shell above is only a low knee wall and floor; build the glasshouse up from it
    for(const x of[-HW,HW])box(x,0,(Z0+Z1)/2,.12,1.0,Z1-Z0,sh.lg[1],[3,17]);box(0,0,Z1,HW*2,1.0,.14,sh.lg[1],[3,17]);box(0,0,Z0,HW*2,1.0,.14,sh.lg[1],[3,17]);
    for(let i=0;i<8;i++)ell(-HW+.4+i*(HW*2-.8)/7,1.0,Z1+.2,.2,.14,.14,hex(i%3?'#3f8a3a':'#d84a3a'),[0,14+i*.1],{n:8,k:6});
    box(0,1.0,Z1,HW*2-.2,EH-1.0,.04,glass,[0,10.4]);for(let i=0;i<=6;i++)box(-HW+i*HW*2/6,1.0,Z1+.04,.06,EH-1.0,.05,fr,[3,17]);box(0,1.0+(EH-1.0)/2,Z1+.045,HW*2,.05,.05,fr,[3,17]);
    for(const x of[-HW,HW])box(x,1.0,(Z0+Z1)/2,.04,EH-1.0,Z1-Z0,glass,[0,10.4]);
    for(let i=0;i<30;i++){const x=lerp(-HW,HW,(i+.5)/30),t=1-Math.abs(x)/HW,hh=t*(RH-EH);box(x,EH,Z1,HW*2/30-.004,hh+.02,.05,glass,[0,10.4])}
    for(const s of[-1,1]){Q([s*HW,EH,Z0],[s*HW,EH,Z1],[0,RH,Z1],[0,RH,Z0],glass,[0,10.4]);for(let i=0;i<=6;i++){const t=i/6,z=lerp(Z0,Z1,t);tube([[s*HW,EH,z],[0,RH,z]],.03,fr,[3,17],{n:5})}tube([[s*HW,EH,Z0],[s*HW,EH,Z1]],.04,fr,[3,17],{n:5})}
    tube([[0,RH,Z0],[0,RH,Z1]],.05,fr,[3,17],{n:6});
    cDoor(Z1+.17,0,.9,1.7,hex('#4a6a54'),{glass:1});
    for(let q=0;q<3;q++)box(HW+.45,.1+q*.25,-.3,.7,.2,.6,hex('#6a4a2c'),[3,17]);for(let i=0;i<4;i++)ell(HW+.25+i*.17,.7,-.3,.1,.12,.1,hex(['#3f8a3a','#d84a3a','#e8c030','#3f8a3a'][i]),[0,14],{n:7,k:5})}
  if(kind==='guest'){const HW=1.85,EH=2.6,RH=4.2,sh=cShell({HW,Z0:-3.0,Z1:-.95,EH,RH,sd:91,noStone:x=>Math.abs(x)<.7}),dz=sh.dz;
    cPorch(sh,HW,-.95,2.35,{posts:[-HW-.1,-.6,.6,HW+.1],x0:-HW-.3,x1:HW+.3});cDoor(dz,0,.85,1.95,hex('#3e5a40'),{glass:1});cWin(dz,-1.3,1.05,.8,.85,{box:1});cWin(dz,1.3,1.05,.8,.85,{box:1});
    cChimney(HW-.35,-2.0,.3,RH+.7,.7);
    // rocker on the porch
    box(1.0,.14,-.55,.5,.08,.5,lg[1],[3,17]);box(1.0,.2,-.78,.5,.55,.06,lg[1],[3,17]);for(const sx of[-.22,.22])tube([[1.0+sx,.1,-.35],[1.0+sx,.5,-.35]],.03,lg[2],[4,17],{n:5});
    cStack(-HW-.25,-.15,2,3,.4)}
}
// where the baked sprites sit at night and which names the game asks for
const CAMP_KINDS=['lodge','lodge2','lodgeC','lodgeH','lodgeCH','lodge2C','lodge2H','lodge2CH','lodge2T','lodge2CT','lodge2HT','lodge2CHT','chest','smoke','shop','garage','garden','guest'];
SIGNS.c_lodge=[['CAMP HOLLOW',0,3.23,.04,21]];SIGNS.c_lodge2=[['CAMP HOLLOW',0,3.23,.04,21]];SIGNS.c_shop=[['WORKSHOP',0,2.32,-.43,15]];
