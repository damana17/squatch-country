// Shot placement: a hit is decided by the actual pixels of the animal drawn under the crosshair, so the reticle and
// the animal always line up. Where it lands decides what happens: vitals, head or neck drop it; anywhere else wounds it
// and it runs, leaving a blood trail you can follow to finish it.
let blood=[];
const hitC=document.createElement('canvas');hitC.width=hitC.height=3;const hitG=hitC.getContext('2d',{willReadFrequently:true});

// Redraw one thing exactly as the scope view drew it, onto a 3x3 canvas centered on the crosshair, and read the middle pixel.
function pixelHit(drawFn,cx,cy){
  const op=p,opc=pc;hitG.setTransform(1,0,0,1,0,0);hitG.clearRect(0,0,3,3);hitG.setTransform(1,0,0,1,1.5-cx,1.5-cy);pc=hitG;
  let ok=false,info=null;try{info=drawFn()}finally{pc=opc}
  ok=hitG.getImageData(1,1,1,1).data[3]>140;p=op;return ok?info||{}:null;
}
// Draw an animal the way renderFP does and return the sprite's frame so we can work out which part was hit
function animalFrame(a,q){
  p=q.s/16;const o={k:a.k,dead:a.dead,sp:a.sp,anim:a.anim,fx:a.fxs||1,buck:a.buck,pts:a.pts};
  drawAnimal(o,q.x,q.bot);
  // drawAnimal leaves bx/by where it put the sprite; p is back to the base scale
  const sc=a.k==='elk'?1.3:a.k==='bear'?1.25:1;return{bx,by,u:p*sc,flip:o.fx<0,fw:a.k==='bear'||a.k==='cougar'?18:16}
}
// Which part of the animal, in sprite units, and whether it's a kill shot. g widens the kill zone (better rifle/ammo).
function shotPart(a,x,y,g){
  const e=(g-1)*1.6,inR=(x0,x1,y0,y1)=>x>=x0-e&&x<=x1+e&&y>=y0-e*.7&&y<=y1+e*.7;
  if(a.k==='bear'){if(x>=13&&y<=7.4)return'head';if(inR(10.2,13,4.2,8.8))return'heart';if(y>9.4)return'leg';if(x<5)return'hind';return'gut'}
  if(a.k==='cougar'){if(x>=13.4&&y<=5.8)return'head';if(inR(10,13.4,4,7.2))return'heart';if(y>7.4)return'leg';if(x<5)return'hind';return'gut'}
  if(y<.9&&x>9)return'antler';
  if(x>=12&&y<=3.6)return'head';
  if(x>=9.8&&y<6.6&&!inR(8,11.4,5.6,9))return'neck';
  if(inR(8,11.4,5.6,9))return'heart';
  if(y>9.2)return'leg';
  if(x<4.6)return'hind';
  return'gut';
}
const KILL=new Set(['head','neck','heart']);
const PART_TXT={head:'Head shot. Dropped right there.',neck:'Neck shot. Down where it stood.',heart:'Heart and lungs. Clean, ethical shot.'};
const WOUND_TXT={gut:'Gut shot! It hunches up and bolts. Give it time, then follow the blood.',hind:'Hit in the hindquarter. It\'s runnin\' hard. Follow the blood trail.',leg:'Leg hit. It\'s limpin\' off fast. Follow the blood and finish it.',antler:'You clipped the antler. Chips fly and it\'s gone, unhurt.'};

// Find what the crosshair is on: nearest animal whose drawn pixels cover the center of the scope
function scopeTarget(ammoK){
  const cx=RW/2,cy=RH/2,list=[];
  for(const a of animals){if(a.dead)continue;const q=fpScreen(a.x,a.y);if(q)list.push({a,q})}
  list.sort((m,n)=>m.q.d-n.q.d);
  for(const{a,q}of list){
    const fr=pixelHit(()=>animalFrame(a,q),cx,cy);if(!fr)continue;
    let x=(cx-fr.bx)/fr.u;if(fr.flip)x=fr.fw-x;const y=(cy-fr.by)/fr.u;
    return{a,q,part:shotPart(a,x,y,gunHB(ammoK))};
  }
  return null;
}
function squatchUnder(){if(!sq)return null;const q=fpScreen(sq.x,sq.y);if(!q||fpBlocked(q.d,0))return null;const rx=-Math.sin(cam.h),ry=Math.cos(cam.h);
  const vl=sq.state==='flee'?((sq.x-pl.x)*rx+(sq.y-pl.y)*ry):((sq.tx-sq.x)*rx+(sq.ty-sq.y)*ry);
  return pixelHit(()=>{p=q.s/16;drawSquatch(Object.assign({},sq,{fx:vl||1}),q.x,q.bot);return q},RW/2,RH/2)}

/* ---------- wounded animals ---------- */
function woundAnimal(a,part){
  if(part==='antler'){a.flee=6;return}
  a.wound=part;a.flee=10+rnd()*5;a.bedT=0;a.lastDrop=null;
  if(S.st)S.st.wounded=(S.st.wounded||0)+1;
}
// Called from updAnimals for wounded animals: drop blood while running, bed down after, gut-shot ones expire in the bed
function woundTick(a,dt){
  if(!a.wound||a.dead)return;
  if(a.sp>.3){if(!a.lastDrop||dist(a.x,a.y,a.lastDrop[0],a.lastDrop[1])>.7){a.lastDrop=[a.x,a.y];blood.push({x:a.x+rr(-.15,.15),y:a.y+rr(-.1,.1),r:rnd()*6})}}
  else if(a.flee<=0){a.bedT+=dt;a.hold=Math.max(a.hold||0,1);
    if(a.wound==='gut'&&a.bedT>70&&!a.dead){a.dead=true;a.tame=1}}
}
function drawBlood(b,sx,sy){const a=pc.globalAlpha;pc.globalAlpha=a*.85;pc.fillStyle='#8a1a14';pc.beginPath();pc.ellipse(sx,sy,p*1.1,p*.6,b.r,0,6.283);pc.fill();pc.beginPath();pc.ellipse(sx+p*1.4,sy+p*.4,p*.5,p*.35,0,0,6.283);pc.fill();pc.globalAlpha=a}
// A hit that isn't a kill shot wounds the animal and it runs (a wounded one is finished by any body hit)
function woundOrMiss(hit){const a=hit.a;if(KILL.has(hit.part)||(a.wound&&hit.part!=='antler'))return false;
  woundAnimal(a,hit.part);toast(WOUND_TXT[hit.part]);if(hit.part!=='antler')xp('Hunting',3);
  for(const b of animals)if(!b.dead&&b!==a&&dist(b.x,b.y,pl.x,pl.y)<22)b.flee=5;return true}
