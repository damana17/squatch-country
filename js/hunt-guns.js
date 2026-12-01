/* ---------- Guns and small game ----------
   Three guns, each for different game:
     Rifle      (your .30-30 and its upgrades): deer, elk, bear, cougar. Ruins the meat on small game.
     12-Gauge Shotgun: birds and squirrels at close range. Pellets spread, so you don't have to be dead on. No good on big game.
     .22 Rifle: squirrels. Quiet, cheap rounds, but too light for anything bigger.
   G swaps guns (on foot or in the scope). Small game: squirrels everywhere, turkeys in the fall, ducks only on the lakes. */
Object.assign(ITEMS,{
  'Shotgun':{buy:[140,1],desc:'12-gauge pump. Birds and squirrels inside 50 yards. Pellets spread, so aim is forgiving. Useless on big game.'},
  'Bow':{buy:[130,1],desc:'Compound bow. Dead quiet. Hold to draw, release to loose. Short range: stalk close and mind the drop.'},
  'Arrows':{buy:[16,6],sell:1,desc:'Six field-point arrows. Most that hit can be pulled back out.'},
  'Broadhead Arrows':{buy:[32,6],sell:2,desc:'Six broadheads. Bigger kill zone than field points.'},
  'Shotgun Shells':{buy:[14,10],sell:1,desc:'Birdshot, box of 10.'},
  '.22 Rifle':{buy:[65,1],desc:'Little bolt-action. Quiet. Squirrels only: too light for anything else.'},
  '.22 Rounds':{buy:[6,25],sell:.2,desc:'Box of 25. Cheap and quiet.'},
  'Squirrel Meat':{sell:10,raw:'Fried Squirrel',desc:'One small packet of meat.'},'Fried Squirrel':{en:22},'Squirrel Tail':{sell:3},
  'Turkey Meat':{sell:34,raw:'Roast Turkey'},'Roast Turkey':{en:55},'Turkey Feathers':{sell:6},'Turkey Beard':{sell:25},
  'Turkey Jerky':{sell:60,en:28},'Duck Jerky':{sell:50,en:26},'Duck Meat':{sell:26,raw:'Roast Duck'},'Roast Duck':{en:48},'Duck Feathers':{sell:5}
});
const SMALLK={
  squirrel:{walk:1.5,run:7,det:.85,sc:1.5,fw:10,name:'squirrel',meat:['Squirrel Meat',1]},
  turkey:{walk:1.2,run:5.4,det:1.3,sc:1.15,fw:18,name:'turkey',meat:['Turkey Meat',3]},
  duck:{walk:.7,run:7.5,det:1.15,sc:1.15,fw:16,name:'duck',meat:['Duck Meat',2]}
};
const isSmall=k=>!!SMALLK[k];
function smallStats(k){const m=rnd()<.5;return k==='squirrel'?{buck:m,pts:0,lb:Math.round(rr(10,16))/10,small:1}:k==='turkey'?{buck:m,pts:m?Math.round(rr(6,11)):0,lb:Math.round(m?rr(16,24):rr(8,12)),small:1}:{buck:m,pts:0,lb:Math.round(rr(18,32))/10,small:1}}

/* --- the guns --- */
const GUNS={
  'Rifle':{zoom:3,scope:1,item:null,ammo:()=>AMMOS,cd:.85,noise:22,kinds:['deer','elk','bear','cougar','squirrel','turkey','duck'],ruins:['squirrel','turkey','duck'],hint:'Big game. Ruins the meat on small game.'},
  'Shotgun':{zoom:1.35,scope:0,item:'Shotgun',ammo:()=>['Shotgun Shells'],cd:.6,noise:24,spread:1,range:4.4,kinds:['squirrel','turkey','duck'],hint:'Birds and squirrels, inside about 50 yards.'},
  'Bow':{zoom:1.6,scope:0,bow:1,item:'Bow',ammo:()=>['Broadhead Arrows','Arrows'],cd:.5,noise:5,kinds:['deer','elk','bear','cougar','squirrel','turkey','duck'],hint:'Quiet. Hold to draw, release to loose. Stalk close.'},
  '.22 Rifle':{zoom:2,scope:1,item:'.22 Rifle',ammo:()=>['.22 Rounds'],cd:.3,noise:8,kinds:['squirrel'],hint:'Squirrels. Quiet.'}
};
const ownsGun=n=>n==='Rifle'||!!inv(GUNS[n].item);
const gunName=()=>{const g=S&&S.gun;return g&&GUNS[g]&&ownsGun(g)?g:'Rifle'};
const gunNow=()=>GUNS[gunName()];
const activeAmmo=()=>best(gunNow().ammo());
const ammoCount=()=>gunNow().ammo().reduce((a,n)=>a+inv(n),0);
function ammoWord(k){return /Arrows$/.test(k)?'arrows':k==='Ammo'?'rounds':k==='Shotgun Shells'?'shells':k==='.22 Rounds'?'.22s':k.toLowerCase()}
function cycleGun(){
  if(!S||!started||paused||(pov==='fp'&&fpKind!=='aim'))return;
  const own=Object.keys(GUNS).filter(ownsGun);if(own.length<2)return toast(own.length?'Only the one gun. Gorge Hardware and the Carson Store sell a shotgun and a .22.':'');
  S.gun=own[(own.indexOf(gunName())+1)%own.length];sfx.pick();hintCache='';HUNT.draw=null;HUNT.pw=0;if(typeof updHotbar==='function')updHotbar();
  toast(`${S.gun}: ${gunNow().hint} ${ammoCount()?`${ammoCount()} loaded.`:'No ammo for it.'}`)}
addEventListener('keydown',e=>{if(e.code==='KeyG'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!(e.target&&/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)))cycleGun()});
// touch: a little gun button while you're in the scope
(function(){const b=document.createElement('button');b.id='gunBtn';b.className='sign';b.hidden=true;b.style.cssText='position:fixed;right:20px;bottom:300px;z-index:30;padding:8px 12px;font-size:14px';
  b.addEventListener('pointerdown',e=>{e.preventDefault();cycleGun();b.textContent=gunName()});document.body.appendChild(b)})();

/* --- shot rules: which gun works on what --- */
// returns null if the shot works, or {msg, kill?} if the gun can't do the job
function gunRules(hit,G,dTiles){
  const a=hit.a,k=a.k;
  if(!G.kinds.includes(k)){
    const gn=gunName();
    return{msg:gn==='Shotgun'?'Birdshot stings it. All you did was make it mad and fast. Use the rifle on that.':'A .22 won\'t bring that down. It\'s gone.'}}
  if(G.bow&&dTiles>3+4.2*(HUNT.pw||0))return{msg:(HUNT.pw||0)<.7?'Not enough draw. The arrow dropped short. Draw all the way back.':'Too far for a bow. Stalk closer.'};
  if(G.range&&dTiles>G.range)return{msg:'Pellets scattered and fell short. Too far for the shotgun. Get closer.'};
  return null}

/* --- sprites: squirrel, turkey, duck --- */
const _dA=drawAnimal;
drawAnimal=function(a,sx,sy){if(a.k==='squirrel')drawSquirrel(a,sx,sy);else if(a.k==='turkey')drawTurkey(a,sx,sy);else if(a.k==='duck')drawDuck(a,sx,sy);else _dA(a,sx,sy)};
function drawSquirrel(a,sx,sy){const sc=SMALLK.squirrel.sc,op=p;p=op*sc;bx=sx-5*p;by=sy-8.6*p;fl=a.fx<0;fw=10;
  const fur='#8a8478',belly='#d8d0bc',tail='#b0a894',dk='#4a4438',bob=a.sp>.3?Math.abs(Math.sin(a.anim*4))*-.9:0;
  SHD(5,8,3.6,.7);
  if(a.dead){E(fur,5,6.6,3,1.2,0,1);E(belly,5,7.1,2.2,.6,0,0);E(fur,7.8,6.9,1.1,.8,0,1);PG(tail,[[2.2,6.6],[.4,6],[.8,4.8],[2.8,5.4]]);LN(dk,.3,[[7.7,6.5],[8.1,6.5]]);p=op;return}
  const up=a.sp<=.3&&Math.sin(T*.35+(a.x||0)*3)>-.2;                      // sits up on its haunches when still
  const tw=Math.sin(T*3+a.x)*.5;
  PG(tail,[[2.6,6],[.6,5.4+tw],[.2,2.6+tw],[1.4,.4+tw],[3.2,.8],[3.4,3.4],[3.6,5.6]],1);
  LN('#c8c0a8',.3,[[1.4,.8+tw],[.8,3]]);
  if(up){E(fur,4.6,5.8,2.2,2.3,.3,1);E(belly,5.4,6,1.2,1.7,.3,0);E(fur,6.6,3.6,1.4,1.2,0,1);PG(fur,[[6.2,2.7],[6.5,1.5],[7.2,2.4]],1);E('#d8a8a0',6.7,3.6,.3,.5,0,0);
    E('#1a120c',7.4,3.2,.32,.34,0,0);E('#fff',7.3,3.1,.1,.1,0,0);E('#d89a8a',8,3.8,.3,.22,0,0);LN(dk,.45,[[6.2,6.8],[6.8,8]]);LN(dk,.45,[[4,7.4],[3.2,8.1]]);E(belly,7,5.1,.5,.5,0,0)}
  else{E(fur,4.6,6.2+bob*.5,2.9,1.6,.08,1);E(belly,5,7,2.2,.6,0,0);E(fur,7.4,5.1+bob,1.3,1.2,0,1);PG(fur,[[7,4.2],[7.3,3.1],[8,4.1]],1);
    E('#1a120c',8.1,4.9+bob,.3,.32,0,0);E('#fff',8,4.8+bob,.1,.1,0,0);E('#d89a8a',8.7,5.4+bob,.3,.22,0,0);
    const s=Math.sin(a.anim*5)*(a.sp>.3?1:0);LN(dk,.45,[[3,7.2],[3+s,8.2]]);LN(dk,.45,[[6.4,7.4],[6.4-s,8.2]])}
  p=op}
function drawTurkey(a,sx,sy){const sc=SMALLK.turkey.sc,op=p;p=op*sc;bx=sx-9*p;by=sy-14.4*p;fl=a.fx<0;fw=18;
  const tom=!!a.buck,body='#4a3020',bronze='#7a5230',tipc='#c8a86a',legs='#c8886a',st=Math.sin(a.anim*4)*(a.sp>.3?1:0);
  SHD(9,14,6.6,1.1);
  if(a.dead){E(body,9,12,5.4,2.4,0,1);E(bronze,9.4,11,3.6,1.2,0,0);PG(bronze,[[3.8,12],[.6,10],[1.4,8],[4.4,10.4]],1);LN('#6a4a30',.5,[[11,13.4],[13,15.2]]);LN('#6a4a30',.5,[[8,13.6],[9.6,15.4]]);E('#5a8ac0',14.2,12.6,.9,.8,0,1);LN('#7a5a3a',.4,[[12.8,12.2],[14,12.6]]);p=op;return}
  // tail fan
  const fan=tom&&a.sp<=.3&&Math.sin(T*.25+(a.x||0)*2)>.55;
  if(fan){for(let i=0;i<7;i++){const an=-2.4+i*.45;PG(i%2?'#6a4a28':'#7a5a34',[[3.2,9],[3.2+Math.cos(an)*6.8,9+Math.sin(an)*6.8],[3.2+Math.cos(an+.4)*6.8,9+Math.sin(an+.4)*6.8]],1);LN(tipc,.5,[[3.2+Math.cos(an+.07)*6.4,9+Math.sin(an+.07)*6.4],[3.2+Math.cos(an+.37)*6.4,9+Math.sin(an+.37)*6.4]])}}
  else{for(let i=0;i<4;i++)PG(i%2?'#5a3e22':'#6a4a28',[[4.6,9],[.6+i*.2,6.4+i*1.5],[1.2+i*.2,8.6+i*1.1],[5,10.4]],1);LN(tipc,.5,[[.8,7.6],[1.6,9.4]])}
  E(body,8.4,9.2,4.6,3.1,-.1,1);E(bronze,8,8.2,3.6,1.7,-.15,0);for(let i=0;i<4;i++)LN('#2a1a0e',.35,[[5.8+i*1.3,8.2+i*.2],[6.2+i*1.3,10.8]],.6);
  E(bronze,7,9.6,2.4,1.3,.4,0);LN('#2a1a0e',.4,[[5,10.2],[8.4,9.2]],.5);
  // neck + head
  LN('#a85a4a',1.6,[[11.4,8],[12.6,5.2],[13.2,3.4]]);LN('#7a8ab0',1.1,[[12,6.6],[13,4]],.7);E('#6a8ab8',13.6,2.8,1.05,.95,0,1);E('#c8302a',14.2,4.1,.5,.9,0,0);PG('#d8e0e8',[[12.9,2],[13.4,1.3],[14,2]],0);
  E('#1a120c',14,2.6,.32,.3,0,0);E('#fff',13.9,2.5,.1,.1,0,0);PG('#d8b868',[[14.5,2.7],[15.6,3.3],[14.5,3.6]],1);
  if(tom)LN('#1a120c',.7,[[11.6,9.2],[11.9,11.2],[11.7,12.2]]);   // beard
  // legs
  LN(legs,.7,[[8.4,12],[8.2+st,14]]);LN(legs,.7,[[9.8,12],[10.2-st,14]]);LN(legs,.4,[[8.2+st,14],[9+st,14.2]]);LN(legs,.4,[[10.2-st,14],[11,14.2]]);
  p=op}
function drawDuck(a,sx,sy){const sc=SMALLK.duck.sc,op=p,fly=!!a.fly&&!a.dead,lift=fly?7:0;p=op*sc;bx=sx-8*p;by=sy-10.4*p;fl=a.fx<0;fw=16;
  const drake=!!a.buck,hen='#9a7a54',gray='#8a8a80',head=drake?'#1e6a3a':'#8a6a46',breast=drake?'#7a3a26':hen,beak=drake?'#e8c030':'#d89030';
  if(fly)SHD(8,10,3.4,.6);else{const o=pc.globalAlpha;pc.globalAlpha=o*.55;LN('#e4f4fa',.5,[[1.6,9.8],[14.6,9.8]]);LN('#e4f4fa',.4,[[3,10.6],[12,10.6]]);pc.globalAlpha=o}
  if(a.dead){E(drake?gray:hen,8,9.2,4.8,1.7,0,1);E('#e8e0cc',8,9.9,3.6,.6,0,0);E(head,12.6,9,1.3,1,0,1);PG(beak,[[13.6,9],[15,9.4],[13.6,9.8]],1);LN('#c88030',.5,[[5,9.8],[4,11]]);p=op;return}
  const y0=-lift,fa=Math.sin(T*18+a.x)*(fly?1:0);
  if(fly){const wy=fa*3.2;PG(drake?'#6a6a62':'#7a6040',[[7,6.6+y0],[3.8,3+wy+y0*.2],[5.4,2+wy+y0*.2],[9.4,6]],1);PG(drake?'#5a5a54':'#6a5034',[[8,6.8+y0],[5,10+wy*-1+y0*.2],[7,10.6-wy+y0*.2],[10,7.2+y0]],1)}
  PG(gray,[[2.6,6.6+y0],[1,4.8+y0],[3.4,6+y0]],1);
  E(drake?gray:hen,7.4,7.4+y0,4.8,2.3,-.05,1);E(breast,10.4,6.9+y0,2.1,1.7,0,0);if(drake)E('#2a4a8a',6.6,7+y0,1.8,.7,-.1,0);LN('#e8e0cc',.3,[[5,8.4+y0],[9.6,8.4+y0]],.7);
  LN(head,1.5,[[11.6,6+y0],[12.1,4.4+y0]]);E(head,12.5,4+y0,1.4,1.25,0,1);if(drake)LN('#f4f4ee',.5,[[11.6,5.8+y0],[12.6,5.7+y0]]);
  PG(beak,[[13.6,4.1+y0],[15.2,4.7+y0],[13.8,5.2+y0]],1);E('#1a120c',13,3.7+y0,.3,.28,0,0);E('#fff',12.9,3.6+y0,.1,.1,0,0);
  if(fly){LN('#c88030',.5,[[7,9.4+y0],[8.6,10.4+y0]])}
  p=op}

/* --- small game keeps coming back: squirrels are everywhere, turkeys flock in the fall, ducks drop in on the lakes --- */
function lakeNear(x,y,r){let b=null,bd=1e9;for(let yy=Math.floor(y-r);yy<=y+r;yy++)for(let xx=Math.floor(x-r);xx<=x+r;xx++){const t=at(xx,yy);if(t!==LK&&t!==DP)continue;const d=dist(xx+.5,yy+.5,x,y);if(d<bd&&d<=r){bd=d;b={x:xx+.5,y:yy+.5,d}}}return b}
function newSmall(k,x,y,fly){const a={...smallStats(k),k,x,y,vx:0,vy:0,fx:rnd()<.5?1:-1,t:rnd()*3,flee:0,anim:rnd()*6,sp:0,dead:false};if(fly)a.fly=1;animals.push(a);return a}
let smallT=0;
function huntSmallTick(dt){
  const gb=$('#gunBtn');if(gb){const on=pov==='fp'&&fpKind==='aim'&&isTouch&&Object.keys(GUNS).filter(ownsGun).length>1;if(gb.hidden===on)gb.hidden=!on;if(on&&gb.textContent!==gunName())gb.textContent=gunName()}
  if(!started||paused||!S||S.scene||act()===1)return;smallT-=dt;if(smallT>0)return;smallT=5;
  // squirrels: always plenty close enough to find
  const near=animals.filter(a=>!a.dead&&a.k==='squirrel'&&dist(a.x,a.y,pl.x,pl.y)<34);
  if(near.length<9&&animals.filter(a=>!a.dead&&a.k==='squirrel').length<40){const an=rnd()*6.283,r=rr(17,30),x=pl.x+Math.cos(an)*r,y=pl.y+Math.sin(an)*r,t=at(Math.floor(x),Math.floor(y));if(t===F&&farFromCamp(x,y))newSmall('squirrel',Math.floor(x)+.5,Math.floor(y)+.5)}
  // turkeys: a flock wanders in during fall
  if(season()==='Fall'&&animals.filter(a=>!a.dead&&a.k==='turkey'&&dist(a.x,a.y,pl.x,pl.y)<40).length<4&&rnd()<.25){const an=rnd()*6.283,r=rr(20,32),x=pl.x+Math.cos(an)*r,y=pl.y+Math.sin(an)*r,t=at(Math.floor(x),Math.floor(y));
    if((t===G||t===F)&&farFromCamp(x,y)){const n=2+Math.floor(rnd()*3);for(let i=0;i<n;i++)newSmall('turkey',Math.floor(x)+.5+rr(-1.5,1.5),Math.floor(y)+.5+rr(-1.5,1.5))}}
  // ducks: a pair drops in on a lake you're near
  const lk=lakeNear(pl.x,pl.y,26);
  if(lk&&animals.filter(a=>!a.dead&&a.k==='duck'&&dist(a.x,a.y,pl.x,pl.y)<30).length<3&&rnd()<.3){const w=lakeNear(lk.x+rr(-4,4),lk.y+rr(-4,4),5);if(w&&farFromCamp(w.x,w.y)){const d=newSmall('duck',w.x+rr(-14,-8),w.y+rr(-10,10),true);lureTo(d,w.x,w.y,.4,true);const d2=newSmall('duck',d.x+1,d.y+1,true);lureTo(d2,w.x+rr(-1,1),w.y+rr(-1,1),.4,true)}}
}
/* --- the bow: hold to draw, release to loose. Hold too long and your arm shakes. --- */
const drawFull=()=>1.25-.035*lv('Hunting');
function bowDraw(){if(!activeAmmo())return fpFire(0);if(T<(HUNT.cd||0))return;HUNT.draw={t:0};HUNT.pw=0;tone(160,.35,'sawtooth',.03,240)}
function bowTick(dt){
  if(!HUNT.draw)return;
  if(paused||pov!=='fp'||fpKind!=='aim'||!gunNow().bow){HUNT.draw=null;HUNT.pw=0;return}
  HUNT.draw.t+=dt;HUNT.pw=clamp(HUNT.draw.t/drawFull(),0,1);
  if(!inp.held||HUNT.draw.t>4.4){const pw=HUNT.draw.t>4.4?.6:HUNT.pw;HUNT.draw=null;fpFire(pw);HUNT.pw=0}}
const _huntTick=huntTick;
huntTick=function(dt){_huntTick(dt);bowTick(dt);huntSmallTick(dt)};

/* --- field dressing small game --- */
function dressSmall(a){
  const K=SMALLK[a.k];if(!useEnergy(2))return;animals.splice(animals.indexOf(a),1);if(!a.grade)huntGrade(a,'heart');xp('Hunting',3);
  const ruined=!!a.ruined;let msg='';
  if(a.k==='squirrel'){if(!ruined){give('Squirrel Meat',1);msg='A packet of squirrel meat. Fried up right, it\'s mighty fine.'}else msg='The rifle left nothing worth keepin\' but the tail.';give('Squirrel Tail');S.time+=5}
  else if(a.k==='turkey'){if(!ruined){const n=K.meat[1]+(a.meatAdj>0?1:0);give('Turkey Meat',n);msg=`${n} packs of turkey. Thanksgiving came early.`}else msg='A rifle round through a turkey doesn\'t leave much. Just feathers.';give('Turkey Feathers',2);if(a.buck&&a.pts>=6){give('Turkey Beard');msg+=' You cut off the beard.'}S.time+=10}
  else{if(!ruined){const n=K.meat[1]+(a.meatAdj>0?1:0);give('Duck Meat',n);msg=`${n} packs of duck. Wet but worth it.`}else msg='Nothin\' left but feathers.';give('Duck Feathers',2);S.time+=8}
  toast(msg);dayLog.meat++}

/* --- open sights: no scope on a shotgun. A bead on the rib, and a ring showing where the pattern lands at the nearest bird or squirrel. --- */
function drawSights(vw,vh,cx,cy){
  if(gunNow().bow)return drawBowSights(vw,vh,cx,cy);
  const u=dpr,k=vw/RW,G=gunNow();ctx.save();
  // pattern ring at the range of whatever's close to the line of fire
  let best=null,bd=1e9;for(const a of animals){if(a.dead)continue;const q=fpScreen(a.x,a.y);if(!q||Math.abs(q.x-RW/2)>RW*.28||q.d>40)continue;if(q.d<bd){bd=q.d;best=q}}
  if(best&&G.spread){const rad=(.22+.2*best.d)*best.s*k,ok=best.d<=G.range;ctx.strokeStyle=ok?'rgba(243,220,143,.55)':'rgba(224,80,48,.55)';ctx.lineWidth=Math.max(1.5,1.5*u);ctx.setLineDash([5*u,6*u]);ctx.beginPath();ctx.arc(cx,cy,Math.min(rad,vh*.4),0,6.283);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle=ok?'#f3dc8f':'#e05030';ctx.font=`${Math.round(12*u)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign='center';ctx.fillText(ok?`${Math.round(best.d*YD)} yd`:`${Math.round(best.d*YD)} yd: too far`,cx,cy-Math.min(rad,vh*.4)-8*u)}
  // barrel and rib running up from the bottom to the bead
  const by0=cy+9*u,bw0=vw*.04,bw1=5*u;
  const g=ctx.createLinearGradient(cx-bw0,0,cx+bw0,0);g.addColorStop(0,'#1a1a1d');g.addColorStop(.35,'#4a4c52');g.addColorStop(.5,'#2e3036');g.addColorStop(1,'#141416');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(cx-bw0,vh);ctx.lineTo(cx-bw1,by0+6*u);ctx.lineTo(cx+bw1,by0+6*u);ctx.lineTo(cx+bw0,vh);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#8a8d96';ctx.lineWidth=Math.max(1,1.4*u);ctx.beginPath();ctx.moveTo(cx,vh);ctx.lineTo(cx,by0+6*u);ctx.stroke();            // the rib
  ctx.strokeStyle='#0c0c0e';ctx.lineWidth=Math.max(1,1.6*u);ctx.beginPath();ctx.moveTo(cx-bw0,vh);ctx.lineTo(cx-bw1,by0+6*u);ctx.moveTo(cx+bw0,vh);ctx.lineTo(cx+bw1,by0+6*u);ctx.stroke();
  // wood foregrip at the bottom corners
  ctx.fillStyle='#5a3a22';ctx.fillRect(cx-bw0*1.5,vh-14*u,bw0*3,14*u);ctx.fillStyle='#7a4e2c';ctx.fillRect(cx-bw0*1.5,vh-14*u,bw0*3,4*u);
  // front bead
  ctx.fillStyle='#0c0c0e';ctx.beginPath();ctx.arc(cx,by0,5.5*u,0,6.283);ctx.fill();ctx.fillStyle='#f6d36a';ctx.beginPath();ctx.arc(cx,by0,3.6*u,0,6.283);ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.arc(cx-1*u,by0-1*u,1.1*u,0,6.283);ctx.fill();
  ctx.restore()}

function drawBowSights(vw,vh,cx,cy){
  const u=dpr,k=vw/RW,pw=HUNT.pw||0,dr=HUNT.draw,shake=dr?Math.max(0,dr.t-1.8):0;ctx.save();
  // pins: where to hold for 36, 54 and 72 yards at full draw
  ctx.font=`${Math.round(11*u)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign='left';
  [[0,'0'],[3,3],[4.5,4.5],[6,6]].forEach(([d,lab],i)=>{const off=d?bowDrop(d,1)*cam.f/d*k:0,y=cy+off;ctx.fillStyle=['#e8402a','#8bd84a','#f3dc8f','#6ac8f0'][i];ctx.beginPath();ctx.arc(cx,y,3.2*u,0,6.283);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=u;ctx.stroke();if(d)ctx.fillText(`${Math.round(d*YD)} yd`,cx+9*u,y+4*u)});
  ctx.strokeStyle='rgba(20,20,20,.75)';ctx.lineWidth=Math.max(1.5,2*u);ctx.beginPath();ctx.arc(cx,cy+bowDrop(3,1)*cam.f/3*k*.5,Math.max(22*u,bowDrop(6,1)*cam.f/6*k*.6),0,6.283);ctx.stroke();
  // first-person compound bow, like looking down your own arm: near-vertical riser, sight ring beside it, string running down toward your face, arrow cutting in from the lower right
  const rx=cx+vw*.07,top=vh*-.02,bot=vh*1.02,rt=cy-vh*.3,rb=cy+vh*.26,hx=rx,hy=cy+vh*.2;ctx.lineCap='round';ctx.lineJoin='round';
  const P=(pts,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.stroke()};
  const shk=(Math.random()-.5)*shake*2*u,stx=rx+vw*.03+pw*vw*.035+shk,sty=cy+vh*.1;
  // sight bracket and ring (the pins sit inside it)
  const sr=Math.max(22*u,bowDrop(6,1)*cam.f/6*k*.6),sy=cy+bowDrop(3,1)*cam.f/3*k*.5;
  P([rx-vw*.02,sy,cx+sr+3*u,sy],'#17171a',5*u);P([rx-vw*.012,sy-vh*.05,rx-vw*.012,sy+vh*.05],'#2a2a30',6*u);
  ctx.strokeStyle='#0c0c0e';ctx.lineWidth=Math.max(3,4*u);ctx.beginPath();ctx.arc(cx,sy,sr+2*u,0,6.283);ctx.stroke();ctx.strokeStyle='#3a3a42';ctx.lineWidth=Math.max(1.5,2*u);ctx.stroke();
  // limbs: up and down from the riser, tips with cams
  const lw=vw*.016,cam1=[rx+vw*.045,top+vh*.05],cam2=[rx+vw*.045,bot-vh*.05],cr=Math.max(11*u,vw*.016);
  P([rx,rt,rx+vw*.02,top+vh*.14,cam1[0]-cr*.3,cam1[1]],'#141417',lw);P([rx,rb,rx+vw*.02,bot-vh*.14,cam2[0]-cr*.3,cam2[1]],'#141417',lw);
  P([rx+lw*.2,rt-vh*.02,rx+vw*.021,top+vh*.14],'#e6d23a',2.2*u);
  // riser: thick black machined handle with a cut-out window
  ctx.fillStyle='#141417';ctx.beginPath();ctx.moveTo(rx-vw*.012,rt);ctx.lineTo(rx+vw*.016,rt-vh*.02);ctx.lineTo(rx+vw*.02,rb);ctx.lineTo(rx-vw*.004,rb+vh*.03);ctx.lineTo(rx-vw*.02,cy+vh*.05);ctx.closePath();ctx.fill();
  ctx.fillStyle='#4a4c52';ctx.beginPath();ctx.ellipse(rx+vw*.002,cy-vh*.2,vw*.005,vh*.06,0,0,6.283);ctx.fill();ctx.fillStyle='#141417';ctx.beginPath();ctx.ellipse(rx+vw*.003,cy-vh*.2,vw*.0028,vh*.05,0,0,6.283);ctx.fill();
  // cams
  [cam1,cam2].forEach(c=>{ctx.fillStyle='#1c1c20';ctx.beginPath();ctx.arc(c[0],c[1],cr,0,6.283);ctx.fill();ctx.strokeStyle='#8a8f98';ctx.lineWidth=Math.max(1.5,2*u);ctx.stroke();ctx.fillStyle='#d0d3da';ctx.beginPath();ctx.arc(c[0],c[1],cr*.3,0,6.283);ctx.fill()});
  // string: two strands with a slight belly toward you, dark serving at the nock point and cam ends, and a nock bead
  const bel=(vw*.004+pw*vw*.01);
  P([cam1[0]+cr*.3,cam1[1],stx+bel,sty,cam2[0]+cr*.3,cam2[1]],'rgba(20,16,12,.45)',Math.max(2.4,3*u));
  P([cam1[0]+cr*.3,cam1[1],stx+bel,sty,cam2[0]+cr*.3,cam2[1]],'rgba(236,230,208,.95)',Math.max(1.4,1.8*u));
  P([cam1[0]+cr*.3+3*u,cam1[1],stx+bel+3*u,sty,cam2[0]+cr*.3+3*u,cam2[1]],'rgba(236,230,208,.5)',Math.max(1,1.2*u));
  P([stx+bel,sty-vh*.035,stx+bel,sty+vh*.035],'#7a1c14',Math.max(3,4*u));ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(stx+bel,sty-vh*.045,2.2*u,0,6.283);ctx.arc(stx+bel,sty+vh*.045,2.2*u,0,6.283);ctx.fill();
  // arrow: tapered carbon shaft from the string at far lower right to the rest on the riser, with wraps, vanes and a nock
  const ax=stx+bel+vw*.32,ay=vh*1.06,tx=rx-vw*.004,ty2=cy+vh*.06,al=Math.hypot(ax-tx,ay-ty2),aux=(tx-ax)/al,auy=(ty2-ay)/al,nxp=-auy,nyp=aux;
  const AP=t=>[ax+(tx-ax)*t,ay+(ty2-ay)*t],wd=t=>(3.2+(1-t)*3.2)*u;
  const quad=(t0,t1,col)=>{const a=AP(t0),b=AP(t1),w0=wd(t0),w1=wd(t1);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(a[0]+nxp*w0,a[1]+nyp*w0);ctx.lineTo(b[0]+nxp*w1,b[1]+nyp*w1);ctx.lineTo(b[0]-nxp*w1,b[1]-nyp*w1);ctx.lineTo(a[0]-nxp*w0,a[1]-nyp*w0);ctx.closePath();ctx.fill()};
  quad(0,1,'#2a2c30');quad(0,1,'#5d636c');quad(0,.995,'#6e747e');
  // highlight along the shaft
  {const a=AP(0),b=AP(1);P([a[0]+nxp*wd(0)*.35,a[1]+nyp*wd(0)*.35,b[0]+nxp*wd(1)*.35,b[1]+nyp*wd(1)*.35],'rgba(235,240,250,.55)',Math.max(1,1.2*u))}
  quad(.30,.335,'#e6d23a');quad(.355,.39,'#e8402a');                  // identification wraps
  // three vanes: two seen edge-on at either side, one flat toward you
  for(const s of[-1,1]){const t0=.1,t1=.25,a=AP(t0),b=AP(t1),h=15*u;ctx.fillStyle=s<0?'#e8402a':'#c4301c';ctx.beginPath();ctx.moveTo(a[0]+nxp*s*wd(t0),a[1]+nyp*s*wd(t0));ctx.lineTo(a[0]+nxp*s*(wd(t0)+h*1.1),a[1]+nyp*s*(wd(t0)+h*1.1));ctx.lineTo(b[0]+nxp*s*(wd(t1)+h*.55),b[1]+nyp*s*(wd(t1)+h*.55));ctx.lineTo(b[0]+nxp*s*wd(t1),b[1]+nyp*s*wd(t1));ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=u;ctx.stroke()}
  // broadhead
  ctx.fillStyle='#c9ced6';ctx.beginPath();ctx.moveTo(tx+aux*16*u,ty2+auy*16*u);ctx.lineTo(tx-nxp*5*u,ty2-nyp*5*u);ctx.lineTo(tx-aux*5*u,ty2-auy*5*u);ctx.lineTo(tx+nxp*5*u,ty2+nyp*5*u);ctx.closePath();ctx.fill();ctx.strokeStyle='#4a4d54';ctx.lineWidth=Math.max(1,u);ctx.stroke();
  // bow arm: plaid sleeve tapering to a cuff, forearm, then the hand wrapped round the grip
  const lim=(p0,p1,w0,w1,col)=>{const dx=p1[0]-p0[0],dy=p1[1]-p0[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(p0[0]+nx*w0,p0[1]+ny*w0);ctx.lineTo(p1[0]+nx*w1,p1[1]+ny*w1);ctx.lineTo(p1[0]-nx*w1,p1[1]-ny*w1);ctx.lineTo(p0[0]-nx*w0,p0[1]-ny*w0);ctx.closePath();ctx.fill()};
  const S0=[-vw*.03,vh*1.05],S1=[vw*.15,vh*.84],W=[hx-vw*.065,hy+vh*.1];
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  const C0=mix(S0,W,.46),C1=mix(S0,W,.54);
  lim(C1,W,vh*.062,vh*.05,'#c58a64');lim(C1,W,vh*.062,vh*.05,'rgba(255,225,190,.0)');                     // forearm
  {const a=mix(C1,W,.0),b=W,dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;P([a[0]+nx*vh*.03,a[1]+ny*vh*.03,b[0]+nx*vh*.022,b[1]+ny*vh*.022],'rgba(255,225,190,.35)',vh*.012);P([a[0]-nx*vh*.04,a[1]-ny*vh*.04,b[0]-nx*vh*.03,b[1]-ny*vh*.03],'rgba(110,60,34,.35)',vh*.014)}
  lim(S0,C0,vh*.25,vh*.105,'#a82a22');                                                                      // red flannel sleeve
  {const dx=C0[0]-S0[0],dy=C0[1]-S0[1],l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l;ctx.save();ctx.beginPath();ctx.rect(0,0,vw,vh);ctx.clip();for(let i=-5;i<=5;i++){const o=i*vh*.034;P([S0[0]+nx*o,S0[1]+ny*o,C0[0]+nx*o*.42,C0[1]+ny*o*.42],i%2?'rgba(20,10,10,.45)':'rgba(240,230,210,.22)',Math.max(2,3*u))}ctx.restore()}
  lim(C0,C1,vh*.108,vh*.088,'#7a1c16');                                                                     // cuff
  // hand: back of the hand tapering to the wrist, four capsule fingers curling round the grip, thumb up the near side
  const SK='#c58a64',SKH='#dba583',SKD='#9a6444',OUT='#5a3018',kx=hx-vw*.02,wx=W[0],wy=W[1];
  const cap=(pts,w,col)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.stroke()};
  // back of the hand: wide at the knuckles, narrowing into the wrist
  ctx.fillStyle=SK;ctx.strokeStyle=OUT;ctx.lineWidth=Math.max(1.5,2*u);ctx.beginPath();
  ctx.moveTo(wx-vw*.012,wy-vh*.03);ctx.quadraticCurveTo(wx+vw*.005,hy-vh*.01,kx-vw*.012,hy-vh*.072);ctx.lineTo(kx+vw*.012,hy-vh*.072);ctx.lineTo(kx+vw*.016,hy+vh*.135);ctx.quadraticCurveTo(kx-vw*.015,hy+vh*.17,wx+vw*.022,wy+vh*.062);ctx.quadraticCurveTo(wx-vw*.002,wy+vh*.03,wx-vw*.012,wy-vh*.03);ctx.closePath();ctx.fill();ctx.stroke();
  {const g=ctx.createLinearGradient(0,hy-vh*.07,0,hy+vh*.15);g.addColorStop(0,'rgba(255,225,190,.3)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(70,30,15,.38)');ctx.fillStyle=g;ctx.fill()}
  // tendons running wrist to knuckles, and a wrist crease
  for(let i=0;i<4;i++){const ky=hy-vh*.04+i*vh*.05;P([wx+vw*.004,wy+vh*.005+(ky-wy)*.12,kx-vw*.006,ky],'rgba(100,55,30,.4)',Math.max(1,1.4*u))}
  P([wx-vw*.006,wy-vh*.035,wx+vw*.022,wy+vh*.056],'rgba(100,55,30,.35)',Math.max(1,1.4*u));
  // fingers, little finger first so the index overlaps the rest; each is two bones curling over the riser's near edge
  const fr=Math.max(11*u,vh*.026),fx0=kx+vw*.002;
  for(let i=3;i>=0;i--){const ky=hy-vh*.04+i*vh*.05,reach=[1,1,.96,.82][i],j=fx0+vw*.026*reach,tipx=hx+vw*.022*reach,tipy=ky+vh*.03+(3-i)*vh*.002,path=[fx0,ky,j,ky+vh*.004,tipx,tipy];
    cap(path,fr*2+Math.max(2,2.4*u),OUT);cap(path,fr*2,SK);
    cap([fx0+fr*.3,ky-fr*.55,j,ky-fr*.5,tipx-fr*.2,tipy-fr*.55],Math.max(2,fr*.45),SKH);                              // top highlight
    cap([fx0,ky+fr*.62,j,ky+fr*.66,tipx,tipy+fr*.55],Math.max(2,fr*.4),SKD);                                           // underside shadow
    P([j,ky-fr*.85,j-vw*.002,ky+fr*.85],'rgba(90,48,26,.7)',Math.max(1,1.6*u));                                      // middle joint crease
    ctx.fillStyle='rgba(255,225,195,.35)';ctx.beginPath();ctx.arc(fx0+fr*.15,ky-fr*.1,fr*.42,0,6.283);ctx.fill()}                  // knuckle
  // thumb: base at the heel of the hand, pointing up along the left of the grip, nail at the tip
  const tb=[hx-vw*.066,hy+vh*.06,hx-vw*.054,hy-vh*.01,hx-vw*.04,hy-vh*.062],tw=Math.max(12*u,vh*.024);
  cap(tb,tw*2+Math.max(2,2.4*u),OUT);cap(tb,tw*2,SK);cap([tb[0]-tw*.35,tb[1],tb[2]-tw*.35,tb[3],tb[4]-tw*.25,tb[5]],Math.max(2,tw*.4),SKH);cap([tb[0]+tw*.5,tb[1],tb[2]+tw*.5,tb[3],tb[4]+tw*.45,tb[5]+tw*.1],Math.max(2,tw*.4),SKD);
  cap([tb[4]-tw*.1,tb[5]-tw*.1,tb[4]-tw*.05,tb[5]-tw*.45],tw*.9,'#e8c8b0');cap([tb[4]-tw*.1,tb[5]-tw*.1,tb[4]-tw*.05,tb[5]-tw*.45],tw*.55,'#f3dccb');
  P([tb[2]-tw*.8,tb[3]+tw*.3,tb[2]+tw*.8,tb[3]+tw*.4],'rgba(90,48,26,.6)',Math.max(1,1.6*u));  // thumb joint crease
  // draw meter
  const bw=170*u,bx0=cx-bw/2,by0=vh-(isTouch?290:84)*u;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(bx0,by0,bw,9*u);ctx.fillStyle=!dr?'#555':shake>.6?'#e05030':pw>=1?'#8bd84a':'#e8c040';ctx.fillRect(bx0,by0,bw*(dr?pw:0),9*u);
  ctx.fillStyle='#f3dc8f';ctx.font=`${Math.round(12*u)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign='center';ctx.fillText(!dr?'Hold to draw':shake>.6?'Arm\'s shaking! Loose it!':pw>=1?'Full draw. Release to loose':'Drawing...',cx,by0-6*u);
  ctx.restore()}

/* --- tool bar: guns are tools, and the gun slot cycles --- */
const WEAPON_TOOLS=['Shotgun','.22 Rifle','Bow'];
Object.assign(TOOL_DEFS,{
  Rifle:{own:()=>true,count:()=>ammoCount(),desc:'Your gun slot. Click it again to cycle through the guns and bow you own. G does the same.'},
  Shotgun:{own:()=>inv('Shotgun')>0,count:()=>GUNS.Shotgun.ammo().reduce((a,n)=>a+inv(n),0),desc:'12-gauge. Birds and squirrels, open sights.'},
  '.22 Rifle':{own:()=>inv('.22 Rifle')>0,count:()=>inv('.22 Rounds'),desc:'Squirrels. Quiet.'},
  Bow:{own:()=>inv('Bow')>0,count:()=>inv('Arrows')+inv('Broadhead Arrows'),desc:'Hold to draw, release to loose. Quiet. Stalk close.'}
});
const _xta2=extraToolAction;
extraToolAction=function(n){if(WEAPON_TOOLS.includes(n)&&(mode==='foot'||mode==='truck')){if(!inv(n))return{label:`${n} (Gorge Hardware sells one)`,fn:()=>toast(`No ${n.toLowerCase()} yet. Gorge Hardware and the Carson Store carry them.`)};if(S.gun!==n)S.gun=n;return{label:mode==='truck'?'Aim out the window':`Raise the ${n.toLowerCase()}`,fn:raiseGun}}return _xta2(n)};
function weaponIcon(g){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),P=(col,a,b,w=1,h=1)=>{x.fillStyle=col;x.fillRect(a*2,b*2,w*2,h*2)};
  if(g==='Shotgun'){for(let i=0;i<7;i++)P('#5a3a22',1+i,12-i*.5,2,2);for(let i=0;i<8;i++)P('#3a3a3e',7+i,8.6-i*.4,1.4,1.4);P('#8a8d96',8,8,6,1);P('#222',7,9,2,2);P('#b88a4a',6,10,4,1)}
  else if(g==='.22 Rifle'){for(let i=0;i<5;i++)P('#6a4a2a',2+i,12-i*.5,2,2);for(let i=0;i<7;i++)P('#3a3a3e',7+i,9.4-i*.4,1.2,1.2);P('#222',7,10,2,2);P('#4a6a8a',8,7.4,4,1)}
  else if(g==='Bow'){x.strokeStyle='#2a2a2e';x.lineWidth=4;x.beginPath();x.moveTo(12,6);x.lineTo(10,16);x.lineTo(12,26);x.stroke();x.lineWidth=2;x.beginPath();x.moveTo(11,9);x.lineTo(20,4);x.moveTo(11,23);x.lineTo(20,28);x.stroke();x.fillStyle='#8a8f98';x.beginPath();x.arc(21,4,3,0,6.3);x.arc(21,28,3,0,6.3);x.fill();x.strokeStyle='#ddd';x.lineWidth=1;x.beginPath();x.moveTo(21,4);x.lineTo(24,16);x.lineTo(21,28);x.stroke();P('#d8c8a0',5,8,10,1);P('#8a8f98',14,7.5,2,2)}
  else return toolIcon('Rifle');return c}
const _toolIcon3=toolIcon;toolIcon=function(n){return WEAPON_TOOLS.includes(n)?weaponIcon(n):_toolIcon3(n)};
const _updHotbar=updHotbar;
updHotbar=function(){_updHotbar();if(!S)return;const sl=$('#hotbar').querySelectorAll('.slot:not(.beltBtn)'),B=bar();
  for(let i=0;i<sl.length;i++)if(B[i]==='Rifle'){const g=gunName(),cv=sl[i].querySelector('canvas');sl[i].title=g;if(cv&&cv.dataset.g!==g){const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);x.drawImage(g==='Rifle'?iconArt(2):weaponIcon(g),0,0);cv.dataset.g=g}}};
