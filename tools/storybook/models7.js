// Map props: the camp tent and fire ring, trail signs and viewpoints, the cave, a sitting log, and the yard things
// around each town (lamps, benches, planters, barrels...). One sheet (props) with snow and shadows. Animated bits
// (flames, steam, lamp light) are drawn in the game on top.
const PJ=(n,fn,o={})=>job('props','p_'+n,()=>{SG.length=0;HOLES.length=0;WQ.length=0;fn();for(const f of WQ)f();SIGNS2['p_'+n]=SG.slice()},{snow:'propssnow',shadow:'propshadow',...o});
const wood=['#5a3a22','#6b4423','#7a5434'];
// two posts and a board; t: carved lines or a picture
function signBoard(kind){const pc_=hex('#5a3a22');for(const x of[-.55,.55])box(x,0,0,.14,1.0,.14,pc_,[4,17]);box(0,.55,.04,1.5,.8,.1,hex('#6b4423'),[3,17.4],{b:.02});
  const ink=hex('#f3dc8f');if(kind==='view'){for(const x of[-.24,.24])tube([[x,.95,.1],[x,.95,.16]],.15,ink,[0,14.2],{n:10});box(0,.9,.12,.25,.12,.05,ink,[0,14.2])}else{box(0,1.05,.1,1.1,.05,.03,ink,[0,14.2]);box(-.1,.82,.1,.9,.05,.03,ink,[0,14.2])}}
PJ('sign',()=>signBoard('sign'));PJ('view',()=>signBoard('view'));
// the camp tent: a green A-frame with the door flap tied back
PJ('tent',()=>{const W_=1.2,H_=1.45,L=1.9,c=['#33683a','#3f7a3a','#4a8a44'];
  for(const s of[-1,1])for(let i=0;i<6;i++){const z0=-L+i*L/6,z1=z0+L/6;Q([s*W_,0,z0],[s*W_,0,z1],[0,H_,z1],[0,H_,z0],hex(c[i%2+ (s>0?1:0)]),[5,13.5])}
  T3([-W_,0,0],[W_,0,0],[0,H_,0],hex('#3a7034'),[5,13.6]);T3([-.38,0,.01],[.38,0,.01],[0,.95,.01],hex('#14261a'),[0,13.7]);T3([-.38,0,.02],[-.12,0,.02],[-.05,.95,.02],hex('#4a8a44'),[5,13.8]);
  tube([[0,H_,.05],[0,H_+.15,.05]],.03,hex('#8a8c8e'),[0,19],{n:5});for(const s of[-1,1]){tube([[s*.3,H_*.75,.02],[s*1.4,0,.55]],.008,hex('#e8e0c8'),[0,19.5],{n:3});box(s*1.4,0,.55,.05,.12,.05,hex('#8a8c8e'),[0,19.6])}});
PJ('tentpack',()=>{tube([[-.6,.2,0],[.6,.2,0]],.2,hex('#3f7a3a'),[5,13.5],{n:12,capc:hex('#2c5c2c')});for(const x of[-.3,.3])tube([[x,.2,0],[x+.01,.2,0]],.215,hex('#2a2a2a'),[0,19],{n:12})});
// fire ring: stones round a bed of coals and crossed logs. lit: blackened, with embers (flames are drawn in the game)
const fireRing=lit=>{for(let i=0;i<9;i++){const a=i/9*6.283;ell(Math.cos(a)*.62,.08,Math.sin(a)*.4,.16,.13,.13,pickc([hex('#7a7a78'),hex('#8a8a86'),hex('#9a9894')],R()),[0,9.2],{n:9,k:7,lump:.5,fq:2,sd:i})}
  ell(0,0,0,.5,.03,.32,hex(lit?'#2a1a10':'#5a4a3a'),[0,9.4],{n:12,k:4});for(let i=0;i<4;i++){const a=i/4*3.14+.3;tube([[-Math.cos(a)*.42,.07,-Math.sin(a)*.28],[Math.cos(a)*.42,.12,Math.sin(a)*.28]],.06,hex(lit?'#3a2414':'#6b4423'),[6,17],{n:7,capc:hex(lit?'#e8501a':'#c9a060')})}
  if(lit)for(let i=0;i<6;i++)ell(rr(-.25,.25),.08,rr(-.15,.15),.06,.04,.06,hex('#f07a2a'),[2,23],{n:6,k:5})};
PJ('fire',()=>fireRing(0));PJ('firelit',()=>fireRing(1),{snow:false});
// a sitting log
PJ('log',()=>{tube([[-.78,.22,0],[.78,.22,0]],.22,(t,k)=>pickc([hex('#5a3a22'),hex('#6b4423'),hex('#7a5434')],vn(t*9,k*4)),[3,17],{n:12,capc:hex('#c9a060')});ell(.2,.42,.05,.12,.03,.08,hex('#4a7a3a'),[1,16])});
// a cave mouth in a mound of rock
PJ('cave',()=>{ell(0,0,-.3,1.05,.95,.7,(n,p)=>pickc([hex('#3a3434'),hex('#4a4444'),hex('#5a5652')],vn(p[0]*3,p[1]*3)),[0,9.3],{n:16,k:12,lump:.35,fq:2,cut:0});
  for(let i=0;i<5;i++)ell(rr(-.9,.9),rr(.0,.25),rr(.1,.4),rr(.15,.25),rr(.12,.2),.15,hex('#5a5652'),[0,9.5],{n:8,k:6,lump:.5,fq:2,sd:i});
  ell(0,0,.38,.5,.62,.05,hex('#0c0a0a'),[0,9.8],{n:14,k:8,cut:0});ell(0,0,.4,.36,.46,.04,hex('#000000'),[0,9.85],{n:14,k:8,cut:0});for(let i=0;i<4;i++)ell(rr(-.9,.9),.0,rr(.3,.6),.1,.12,.08,hex('#4a7a3a'),[1,16],{n:7,k:5})});
// town yard props
PJ('lamp',()=>{tube([[0,0,0],[0,1.9,0]],t=>lerp(.06,.035,t),hex('#2a2a2a'),[0,19],{n:8});ell(0,.05,0,.13,.08,.13,hex('#2a2a2a'),[0,19]);box(0,1.85,0,.32,.36,.32,hex('#2a2a2a'),[0,19.2]);box(0,1.89,0,.24,.28,.24,hex('#ffe9a8'),[2,23.6]);pyr(0,0,.4,.4,2.21,.16,'#2a2a2a',{id:19.3});CW.push([0,1.89,.24,.28,.13])});
PJ('bench',()=>{for(const y of[.4,.48])box(0,y,0,1.05,.05,.16,hex('#8a6a42'),[3,17]);for(const y of[.62,.74])box(0,y,-.2,1.05,.07,.04,hex('#7a5a3a'),[3,17]);for(const s of[-1,1]){box(s*.45,0,0,.06,.4,.32,hex('#2a2a2a'),[0,19]);box(s*.45,.4,-.2,.05,.42,.05,hex('#2a2a2a'),[0,19])}});
PJ('planter',()=>{box(0,0,0,.7,.32,.36,hex('#8a4a34'),[0,13.4],{b:.02});box(0,.3,0,.74,.04,.4,hex('#6a3a28'),[0,13.5]);for(let i=0;i<5;i++)ell(-.24+i*.12,.42,0,.14,.12,.14,hex('#4f7e3c'),[1,16],{n:8,k:6});for(let i=0;i<5;i++)ell(-.26+i*.13,.52,rr(-.05,.08),.06,.06,.06,hex(['#d8603e','#e8c030','#d86a9a','#f0f0f0','#d8603e'][i]),[0,14.2+i*.1],{n:7,k:5})});
PJ('anchor',()=>{const c=hex('#3a4a5a');tube([[0,.15,0],[0,.9,0]],.05,c,[0,19],{n:8});tube([[-.3,.75,0],[.3,.75,0]],.04,c,[0,19],{n:7});tube([[0,.96,0],[0,.97,0]],.08,c,[0,19],{n:10});tube([[-.4,.35,0],[-.25,.17,0],[0,.12,0],[.25,.17,0],[.4,.35,0]],.05,c,[0,19],{n:7});for(const s of[-1,1])tube([[s*.4,.35,0],[s*.32,.45,0]],[.05,.01],c,[0,19],{n:6});tube([[0,.9,0],[.25,.7,.1],[.3,.3,.15],[.1,0,.2]],.015,hex('#8a6a3a'),[0,17],{n:4})});
PJ('barrel',()=>barrel(0,0,1));
PJ('wheel',()=>{at(0,.42,-.05,0,()=>{for(let i=0;i<10;i++){const a=i/10*6.283;tube([[0,0,0],[Math.cos(a)*.38,Math.sin(a)*.38,0]],.025,hex('#7a5a3a'),[3,17],{n:5})}for(let i=0;i<24;i++){const a=i/24*6.283,b=(i+1)/24*6.283;tube([[Math.cos(a)*.4,Math.sin(a)*.4,0],[Math.cos(b)*.4,Math.sin(b)*.4,0]],.045,hex('#5a3c22'),[3,17],{n:5})}ell(0,0,.02,.08,.08,.06,hex('#3a3a3a'),[0,19])},1,0,-.15)});
PJ('spring',()=>{ell(0,0,0,.72,.1,.3,(n,p)=>pickc([hex('#7a7468'),hex('#8a8478'),hex('#9a9488')],vn(p[0]*5,p[2]*5)),[0,9.3],{n:16,k:6,lump:.4,fq:3,cut:0});ell(0,.08,0,.58,.02,.22,hex('#5ab0c0'),[0,10.4],{n:16,k:4});ell(-.15,.1,-.05,.2,.01,.06,hex('#9ad8e0'),[2,10.5],{n:10,k:4})},{snow:false});
PJ('trough',()=>{box(0,.0,0,1.05,.4,.38,hex('#6a4a2a'),[3,17]);box(0,.38,0,.92,.02,.26,hex('#5a9ab0'),[0,10.4]);for(const s of[-1,1])box(s*.42,0,.2,.08,.45,.04,hex('#3a3a3a'),[0,19])});
PJ('fence',()=>{for(const x of[-.85,0,.85])box(x,0,0,.1,.72,.1,hex('#6a4a2a'),[4,17]);for(const y of[.25,.52])tube([[-.95,y,.06],[.95,y-.05,.06]],.04,hex('#8a6a42'),[3,17],{n:6})});
PJ('hay',()=>{box(0,0,0,1.0,.5,.45,hex('#d8b860'),[5,14.9],{b:.08});for(let i=0;i<14;i++)box(-.45+i*.07,.02,.23,.05,.46,.01,hex(['#c8a850','#e4c878'][i%2]),[5,14.9]);for(const x of[-.25,.25])box(x,0,.0,.03,.52,.47,hex('#8a6a2a'),[0,14.95])});
PJ('berrystand',()=>{box(0,.0,0,1.15,.5,.5,hex('#8a6a42'),[3,17]);for(const s of[-1,1])box(s*.52,.5,0,.06,.4,.06,hex('#5a3a22'),[4,17]);pyr(0,0,1.35,.7,.88,.38,'#5b4a9c',{id:8.5});for(let i=0;i<4;i++){box(-.39+i*.26,.5,.05,.2,.07,.2,hex('#d8b878'),[3,17.5]);for(let k=0;k<4;k++)ell(-.39+i*.26+rr(-.06,.06),.58,.05+rr(-.06,.06),.04,.04,.04,hex('#3a2f6b'),[0,14.3],{n:6,k:5})}sign('BERRIES',0,.2,.8,.2,.26,{bg:'#f4ecd8',ink:'#5b4a9c',trim:null,font:'block'})});
PJ('flowers',()=>{for(let i=0;i<14;i++){const x=rr(-.4,.4),z=rr(-.12,.15);tube([[x,0,z],[x,.12,z]],.01,hex('#4f7e3c'),[1,16],{n:3});ell(x,.13,z,.05,.04,.05,hex(['#8f7ccf','#d8603e','#f0f0f0','#e8c030'][i%4]),[0,14.2+i*.03],{n:6,k:5})}},{snow:false});

/* ---------- the Columbia Belle: three white decks, red trim, twin stacks, the stern wheel ----------
   Built in the painted version's frame (js/riverboat.js: 200 across, the water at 70, y down) so it lands in the same
   place. Longer than the bake camera is wide, so it's baked in two halves (boatL, boatR) that overlap; the wheel
   turns, so it's its own sprite in three steps. The game adds the smoke and the wake. */
const BX=x=>(x-100)*FU,BY=y=>(70-y)*FU,boatAt=fn=>tallY(()=>at(0,4*FU,0,0,fn));
function mBoat(){boatAt(()=>{const wh=['#e8e4d8','#f4f1e8','#fbf9f2'],red=hex('#b8322a'),Z0=0,Z1=-2.6;
  // hull: dark red below a white rub strake, the bow rising to the right
  const hull=[[14,60],[194,60],[200,52],[196,70],[18,70]];for(let i=0;i<hull.length;i++){const a=hull[i],b=hull[(i+1)%hull.length];Q([BX(a[0]),BY(a[1]),Z0],[BX(b[0]),BY(b[1]),Z0],[BX(b[0]),BY(b[1]),Z1],[BX(a[0]),BY(a[1]),Z1],hex('#5a2a22'),[0,13.1])}
  wall(BX(18),BX(194),BY(70),BY(60),Z0,'plain','#5a2a22',{shape:y=>{const f=(y-BY(70))/(BY(60)-BY(70));return(BX(194)-BX(18))/2},depth:2.6,id:13.1});T3([BX(194),BY(60),Z0+.01],[BX(200),BY(52),Z0+.01],[BX(196),BY(70),Z0+.01],hex('#5a2a22'),[0,13.1]);
  box((BX(16)+BX(196))/2,BY(61),Z0+.02,BX(196)-BX(16),BY(56)-BY(61),.08,hex('#f2ede0'),[0,11.7]);box((BX(16)+BX(194))/2,BY(58.6),Z0+.1,BX(194)-BX(16),.07,.03,red,[0,14.9]);
  box((BX(14)+BX(196))/2,BY(56),(Z0+Z1)/2,BX(196)-BX(14),.06,Z1-Z0-.2,hex('#a88a62'),[3,17]);
  // main deck: cabin, windows, rail along the front
  const cab=(x0,x1,y0,y1,z0,z1,step,ww,wy,wh_)=>{wall(BX(x0),BX(x1),BY(y1),BY(y0),z0,'clap',wh,{depth:z0-z1,step:.16});for(let x=x0+6;x<x1-4;x+=step)win(BX(x+ww/2),BY(wy+wh_),ww*FU,wh_*FU,z0,{trim:'#f8f6f0',sill:false,mull:1,glass:'#5a7a88'});box((BX(x0)+BX(x1))/2,BY(y0),(z0+z1)/2,BX(x1)-BX(x0)+.5,.08,z0-z1+.5,hex('#e8e2d0'),[0,8.4]);box((BX(x0)+BX(x1))/2,BY(y0)-.05,z0+.25,BX(x1)-BX(x0)+.5,.08,.06,red,[0,14.9])};
  cab(22,182,38,56,-.5,-2.2,10,6,42,7);for(let x=20;x<186;x+=4)box(BX(x),BY(56),-.02,.03,BY(52)-BY(56),.03,hex('#e8e2d0'),[0,11.3]);box((BX(20)+BX(186))/2,BY(52),-.02,BX(186)-BX(20),.04,.04,hex('#e8e2d0'),[0,11.3]);
  cab(40,160,24,38,-.8,-1.9,9,5,27,6);for(let x=38;x<164;x+=4)box(BX(x),BY(38),-.25,.025,BY(35)-BY(38),.025,hex('#e8e2d0'),[0,11.3]);box((BX(38)+BX(164))/2,BY(35),-.25,BX(164)-BX(38),.035,.035,hex('#e8e2d0'),[0,11.3]);
  // pilot house with a red roof
  wall(BX(128),BX(154),BY(24),BY(10),-1.0,'clap',wh,{depth:.8,step:.15});win(BX(141),BY(19),18*FU,6*FU,-1.0,{trim:'#f8f6f0',sill:false,mull:3,glass:'#5a7a88'});pyr((BX(128)+BX(154))/2,-1.4,BX(154)-BX(128)+.3,1.1,BY(10),BY(4)-BY(10),'#b8322a',{id:8.5});
  // twin stacks with crowns
  for(const x of[164,172]){tube([[BX(x+2.5),BY(38),-1.4],[BX(x+2.5),BY(-4),-1.4]],.24,hex('#2a2a2a'),[0,19],{n:12});for(let i=0;i<8;i++){const a=i/8*6.283;tube([[BX(x+2.5),BY(-4),-1.4],[BX(x+2.5)+Math.cos(a)*.42,BY(-9),-1.4+Math.sin(a)*.42]],.05,hex('#2a2a2a'),[0,19],{n:4})}}
  // name board, stern housing, gangway to the dock
  sign('COLUMBIA BELLE',(BX(60)+BX(132))/2,BY(60.2),BX(132)-BX(60),(60.2-56.6)*FU,Z0+.12,{bg:'#1e3a5a',trim:'#e8c878',hole:false});
  box((BX(6)+BX(16))/2,BY(42),-.6,BX(16)-BX(6),BY(38)-BY(42),1.6,hex('#f4f1e8'),[0,13.7]);
  tube([[BX(-6),BY(50),.4],[BX(22),BY(52),.1]],.09,hex('#8a6a42'),[3,17],{n:6});tube([[BX(-6),BY(47),.45],[BX(22),BY(49),.15]],.03,hex('#5a3a22'),[0,17.2],{n:4});
  // where the wheel turns (for the game)
  mark('wheel',[BX(10),BY(56),.3])})}
function mBoatWheel(k){boatAt(()=>{const a0=k/3*Math.PI/5,R=14*FU,c=[BX(10),BY(56),.3];at(c[0],c[1],c[2],0,()=>{
  for(let i=0;i<10;i++){const a=a0+i*Math.PI/5;tube([[0,0,0],[Math.cos(a)*R,Math.sin(a)*R,0]],.05,hex('#c83a2a'),[0,14.6],{n:5});at(Math.cos(a)*R*.86,Math.sin(a)*R*.86,0,0,()=>box(0,-.1,0,.3,.2,.9,hex('#8a1e1a'),[3,14.5]),1,a)}
  for(const z of[-.35,.35])for(let i=0;i<30;i++){const a=i/30*6.283,b=(i+1)/30*6.283;tube([[Math.cos(a)*R,Math.sin(a)*R,z],[Math.cos(b)*R,Math.sin(b)*R,z]],.06,hex('#8a1e1a'),[0,14.6],{n:5})}
  tube([[0,0,-.6],[0,0,.5]],.18,hex('#2a2a2a'),[0,19],{n:10})})})}
job('boat','boatL',mBoat,{snow:false,shadow:false,cx:-4.6});job('boat','boatR',mBoat,{snow:false,shadow:false,cx:4.6});
for(let k=0;k<3;k++)job('boat','boatwheel'+k,()=>mBoatWheel(k),{snow:false,shadow:false,cx:-4.6});
