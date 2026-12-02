/* ---------- Hunting with skill: the stalk, the shot, and the trail ----------
   The stalk: wind carries your scent (keep it in your face), running snaps sticks, and every animal has an alert
     meter that rises while you're close and moving and settles when you freeze.
   The shot: the scope sways with your pulse (running gets it pounding), hold your breath to steady it for a few
     seconds, bullets drop past ~100 yards and drift in a crosswind, moving animals need a lead, and an animal
     quartering toward or away moves where the vitals are.
   The trail: wounded animals bleed a color that tells you where you hit them. Follow too soon and you push them.
     Every kill is graded, and the grade shows up in the meat.
   Hunting level: less sway, a longer breath, holdover marks (3), a rangefinder (5), angle calls (6).
   Tracking level: more blood to follow, and reading it tells you how long to wait (4). */
const HUNT={wa:rnd()*6.283,ws:.5,hr:0,air:4,sx:0,sy:0,hold:false,blown:0};
const YD=12;   // yards per tile, for the scope readouts
const bowDrop=(d,pw)=>.014*d*d*(1.5-.8*pw);
const bulletDrop=d=>gunNow().bow?bowDrop(d,HUNT.pw||0):d<=8?0:.0007*(d*d-64);        // world units the bullet falls by d tiles out
const windDrift=d=>HUNT.ws*.00035*d*d*(gunNow().bow?4:1);            // world units a full crosswind pushes it
const airMax=()=>3+.35*(lv('Hunting')-1);
function crossWind(){return Math.cos(HUNT.wa)*-Math.sin(cam.h)+Math.sin(HUNT.wa)*Math.cos(cam.h)}

// called every frame from the main loop
function huntTick(dt){
  if(!started||paused||!S||act()===1)return;huntLureTick(dt);const L=lv('Hunting');
  // wind wanders slowly; storms blow harder
  HUNT.wa+=(Math.sin(T*.07)*.03+rr(-.02,.02))*dt;HUNT.ws=clamp(.35+.35*(.5+.5*Math.sin(T*.021))+(wx()==='storm'?.35:wx()==='rain'?.1:0),.1,1);
  // pulse: running gets it pounding, standing still brings it down
  if(pov!=='fp')HUNT.hr=clamp(HUNT.hr+(pl.moving&&!pl.sneak&&mode==='foot'?.22:-.12*(1+.05*L))*dt,0,1);
  else HUNT.hr=clamp(HUNT.hr-.1*(1+.05*L)*dt,0,1);
  // the stalk: snapping sticks when you barrel through the timber
  if(pov!=='fp'&&mode==='foot'&&pl.moving&&!pl.sneak&&!S.scene){const t=at(Math.floor(pl.x),Math.floor(pl.y));HUNT.step=(HUNT.step||0)+dt;
    if((t===F||t===TR)&&HUNT.step>.45){HUNT.step=0;if(rnd()<.22){tone(1400,.03,'square',.02);for(const a of animals)if(!a.dead&&dist(a.x,a.y,pl.x,pl.y)<10)a.alert=Math.min(1.2,(a.alert||0)+.45)}}}
  // thistle fluff shows which way the wind blows
  if(pov!=='fp'&&!S.scene&&mode==='foot'&&rnd()<dt*(toolIs('Rifle')?3:.6))parts.push({x:pl.x+rr(-6,6),y:pl.y+rr(-5,4),vx:Math.cos(HUNT.wa)*HUNT.ws*1.6,vy:Math.sin(HUNT.wa)*HUNT.ws*1.6-.1,life:rr(1.5,2.5),c:'#f4f0e4',s:rr(.35,.6)});
  if(HUNT.wave){HUNT.wave.t+=dt;if(HUNT.wave.t>2.2)HUNT.wave=null}
  if(typeof covered==='function'&&covered()&&pov!=='fp'&&rnd()<dt*3)parts.push({x:pl.x+rr(-.5,.5),y:pl.y-.3+rr(-.4,.2),vx:rr(-.2,.2),vy:-.4,life:1.2,c:'#9ac88a',s:.6});
  // the shot: sway and breath
  if(pov==='fp'&&fpKind==='aim'){
    const holding=!!(keys.ShiftLeft||keys.ShiftRight||(isTouch&&inp.jt));
    let amp=((.004+.03*HUNT.hr)*Math.max(.3,1-.06*(L-1))+(buzz>=2?.005*buzz:0))*(inBlind()?.6:1);
    amp*=(mode==='truck'?.75:1)*(inStand()?.8:1);
    if(HUNT.draw)amp*=1+Math.max(0,HUNT.draw.t-1.5)*.8;
    if(holding&&!HUNT.blown){HUNT.air-=dt;amp*=.12;if(HUNT.air<=0){HUNT.blown=1.6;sfx.miss()}}
    else{if(HUNT.blown>0){HUNT.blown-=dt;amp*=2.2;if(HUNT.blown<=0)HUNT.blown=0}HUNT.air=Math.min(airMax(),HUNT.air+dt*.7)}
    const nx=amp*(Math.sin(T*1.3)+.5*Math.sin(T*3.7)),ny=amp*.7*(Math.cos(T*1.1)+.4*Math.sin(T*2.9));
    cam.h+=nx-HUNT.sx;cam.pitch+=ny-HUNT.sy;HUNT.sx=nx;HUNT.sy=ny}
  else{HUNT.sx=HUNT.sy=0}}

// replaces "spook the instant you're in range": an alert meter that fills while you're close, moving, or upwind
function huntDetect(a,d,det,dt){
  a.alert=a.alert||0;if(a.flee>0)return false;
  if(a.treed&&a.hold>0)return false;a.treed=0;
  if(typeof spotHolds==='function'&&spotHolds(a)){a.hold=Math.max(a.hold||0,1.2);a.alert=Math.max(0,a.alert-dt);return false}
  let gain=0;const blind=typeof inBlind==='function'&&inBlind();if(blind)det*=.45;if(inStand())det*=.55;if(a.lure)det*=.75;
  if(d<det)gain+=1.6*(1-d/det)+.5;
  if(mode==='foot'){const L=d||1,al=((a.x-pl.x)/L)*Math.cos(HUNT.wa)+((a.y-pl.y)/L)*Math.sin(HUNT.wa),R=(5+HUNT.ws*9)*(typeof covered==='function'&&covered()?.3:1)*(blind?.6:1)*(inStand()?.35:1);
    if(al>.55&&d<R){gain+=2.6*((al-.55)/.45)*(1.15-d/R);a.scent=1}}
  if(gain>0)a.alert+=gain*dt;else{a.alert=Math.max(0,a.alert-(pl.still>.8?.5:.25)*dt);if(a.alert<.3)a.scent=0}
  if(a.alert>=1){a.alert=.35;if(a.scent&&d<14&&!a.wound)toast(pick(['It winded you. Wind\'s at your back.','Nose up, then gone. It caught your scent.']));return true}
  return false}
// head-up "!" over an animal that's getting suspicious
function drawAlert(a,sx,sy){if(!a.dead&&a.lure&&!a.lure.arrived&&a.flee<=0){pc.fillStyle='#f3dc8f';pc.font=`bold ${Math.round(9*p)}px serif`;pc.textAlign='center';pc.fillText('?',sx,sy-(a.k==='elk'?20:16)*p);return}if(a.dead||!a.alert||a.alert<.25||a.flee>0)return;const k=Math.min(1,a.alert);bx=sx-3*p;by=sy-(a.k==='elk'?22:18)*p;fl=false;fw=6;
  RR(k>.7?'#e8402a':k>.45?'#e8a030':'#f3dc8f',2,0,2,4.5,.6,0);RR(k>.7?'#e8402a':k>.45?'#e8a030':'#f3dc8f',2,5.6,2,1.6,.6,0)}

/* --- the shot --- */
// where the bullet actually goes for a target d tiles out, and where a moving animal will be when it gets there
function huntAimPoint(a,q){
  const tof=q.d*(gunNow().bow?.05:.012),mv=!a.dead&&a.sp>.1,px=mv?a.x+a.vx*a.sp*tof:a.x,py=mv?a.y+a.vy*a.sp*tof:a.y,q2=fpScreen(px,py)||q;
  return{q2,x:RW/2+crossWind()*windDrift(q.d)*q2.s,y:RH/2+bulletDrop(q.d)*q2.s}}
// facing: 1 = straight away from you, -1 = straight at you
function huntFacing(a){const hx=a.hx||a.vx||0,hy=a.hy||a.vy||0,L=Math.hypot(hx,hy);if(L<.01)return 0;return(hx*Math.cos(cam.h)+hy*Math.sin(cam.h))/L}
// split the vitals and account for the angle
function huntPart(a,x,y,g){
  if(isSmall(a.k))return'heart';
  const f=huntFacing(a);if(Math.abs(f)>.85){const p0=shotPart(a,x,y,g);return['head','neck','antler'].includes(p0)?p0:'gut'}
  const shift=f>.45?1.4:f<-.45?-1.4:0,part=shotPart(a,x+shift,y,g),xs=x+shift;
  const mid=a.k==='bear'?6.5:a.k==='cougar'?5.5:6.9,back=a.k==='bear'?8:a.k==='cougar'?8:6.4;
  if(part==='heart')return y<mid?'lung':'heart';
  if(part==='gut'&&xs>=back-1.5)return'liver';
  return part}
const BLOOD={lung:['#e8506a','Bright pink and frothy, with bubbles. Lung shot. It won\'t go far. Follow it now.'],heart:['#b01a14','Bright red, lots of it. Heart. It\'s down close.'],liver:['#4a0c0a','Dark red, almost black. Liver. It\'ll bed down and die, but give it a while. Push it and it\'s gone.'],gut:['#6a5a22','Dark, with green bits and a stink. Gut shot. Back off and wait a long time, or you\'ll push it for miles.'],hind:['#a81a14','Bright red, spotty, sprayed on brush high up. Muscle hit. It won\'t die on its own. Track it and finish it.'],leg:['#a81a14','Bright red drops, dribbling. Leg hit. It\'ll keep goin\'. Track it and finish it.']};
const WAIT={lung:0,heart:0,liver:35,gut:80,hind:0,leg:0};
// a little bloodier trail with Tracking, colored by the wound
function huntBleed(a){blood.push({x:a.x+rr(-.15,.15),y:a.y+rr(-.1,.1),r:rnd()*6,w:a.wound,t:S.day*1440+S.time});
  if(lv('Tracking')>=3&&rnd()<.3)blood.push({x:a.x+rr(-.3,.3),y:a.y+rr(-.3,.3),r:rnd()*6,w:a.wound,t:S.day*1440+S.time})}
// bedded wounded animals: wait them out or push them
function huntBedded(a,dt){
  a.woundT=(a.woundT||0)+dt;
  if(a.wound==='lung'){a.dead=true;a.tame=1;return}
  if(a.wound==='liver'&&a.bedT>WAIT.liver&&!a.dead){a.dead=true;a.tame=1;return}
  const d=dist(a.x,a.y,pl.x,pl.y),near=pl.sneak?5:8;
  if(d<near&&!a.dead){const early=a.woundT<WAIT[a.wound]+(a.k==='elk'?10:0);
    if(a.wound==='hind'||a.wound==='leg'||early){a.pushed=(a.pushed||0)+1;a.flee=8+rnd()*4;a.bedT=0;
      if(a.pushed>=3&&(a.wound==='hind'||a.wound==='leg'||a.wound==='gut')){animals.splice(animals.indexOf(a),1);return toast('You pushed it one too many times. It\'s gone over the ridge. Lost.')}
      toast(early&&a.wound!=='hind'&&a.wound!=='leg'?'You pushed it! It jumps out of its bed and crashes off. Should\'ve waited.':'It jumps up and limps off. Get a shot on it.')}}}
function readBlood(b){const[c,txt]=BLOOD[b.w]||BLOOD.hind,T_=lv('Tracking');xp('Tracking',3);
  const age=Math.round((S.day*1440+S.time-(b.t||0))),wait=WAIT[b.w]||0;
  say('Blood sign',txt+(T_>=4&&wait?`\nTracking tells you: ${age>=wait*2?'it\'s been long enough. Follow it.':`give it about ${Math.max(1,Math.round((wait*2-age)/2))} more minutes.`}`:'')+(T_>=2?`\nThe drops are ${age<10?'fresh, still wet':'gettin\' tacky'}.`:''))}
function huntActions(cand){
  if(pov==='fp'||mode!=='foot')return;let best=null,bd=1.4;for(const b of blood){const d=dist(pl.x,pl.y,b.x,b.y);if(d<bd){bd=d;best=b}}
  if(best)cand(bd+.35,'Read the blood',()=>readBlood(best))}

/* --- the grade --- */
function huntGrade(a,part){
  const pushes=a.pushed||0;let g=part==='heart'||part==='lung'||part==='neck'||part==='head'?'A':part==='liver'?'B':part==='gut'?'C':'B';
  if(!a.wound&&(part==='heart'||part==='lung'))g='S';
  if(a.wound==='liver')g='B';if(a.wound==='gut')g='C';if(a.wound==='hind'||a.wound==='leg')g=pushes?'C':'B';
  if(pushes&&g<'C')g=String.fromCharCode(g.charCodeAt(0)+1);
  a.grade=g;a.meatAdj=g==='S'?1:g==='C'?-1:0;
  const note={S:'Perfect: one clean shot through the vitals. Prime meat, +1 pack.',A:'Clean, ethical kill.',B:'Got it done, but it took some trackin\'.',C:'Rough. Some of the meat\'s spoiled, -1 pack.'}[g];
  xp('Hunting',{S:15,A:8,B:3,C:0}[g]);setTimeout(()=>toast(`Hunt grade ${g}. ${note}`),600)}

// shared HUD helpers: the animal under the crosshair line, and text on a dark pill so it reads over any background
function rangeTarget(){let best=null,bd=1e9;for(const a of animals){if(a.dead)continue;const q=fpScreen(a.x,a.y);if(!q)continue;if(Math.abs(q.x-RW/2)<RW*.08&&q.d<bd){bd=q.d;best=a}}return best?{a:best,d:bd}:null}
function pillText(t,x,y,o){const u=dpr,sz=Math.round(o.size*u);ctx.save();ctx.font=`${sz}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textBaseline='middle';const w=ctx.measureText(t).width,pad=6*u,h=sz+6*u,x0=o.align==='center'?x-w/2:o.align==='right'?x-w:x;
  if(o.bg!==0){ctx.fillStyle='rgba(8,8,10,.66)';ctx.beginPath();ctx.roundRect?ctx.roundRect(x0-pad,y-h/2,w+pad*2,h,h/2):ctx.rect(x0-pad,y-h/2,w+pad*2,h);ctx.fill()}
  ctx.fillStyle=o.col||'#f3dc8f';ctx.textAlign='left';ctx.fillText(t,x0,y+u*.5);ctx.restore()}

/* --- the scope: breath, pulse, wind, holdover marks, rangefinder, angle call --- */
function drawScopeHUD(vw,vh){
  const L=lv('Hunting'),R=Math.min(vw,vh)*.44,cx=vw/2,cy=vh/2,k=vw/RW,u=dpr;ctx.save();
  const rt=rangeTarget(),tyd=rt?rt.d*YD:null;
  // holdover ladder: a tick for each range under the crosshair, labelled on the right. The mark for the range you're looking at lights up.
  if(L>=3&&gunNow().scope){const marks=[150,200,250,300].map((yd,i)=>({yd,i,y:cy+bulletDrop(yd/YD)*cam.f/(yd/YD)*k})).filter(m=>m.y-cy<R*.92);
    let act=null,ad=1e9;if(tyd!=null)for(const m of marks)if(Math.abs(m.yd-tyd)<ad&&Math.abs(m.yd-tyd)<=45){ad=Math.abs(m.yd-tyd);act=m}
    let ly=cy+8*u;marks.forEach(m=>{ly=Math.max(ly+(m===marks[0]?0:20*u),m.y);m.ly=ly});
    const tick=(x0,x1,y,col,w)=>{ctx.lineCap='round';ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=w+2*u;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x1,y);ctx.stroke()};
    marks.forEach(m=>{const on=m===act,half=(m.i%2?26:16)*u*(on?1.25:1),lx=cx+half+14*u;tick(cx-half,cx+half,m.y,on?'#ffd24a':'#f4ecd0',Math.max(1.5,(on?3:2)*u));
      if(Math.abs(m.ly-m.y)>3*u){ctx.strokeStyle='rgba(244,236,208,.5)';ctx.lineWidth=u;ctx.beginPath();ctx.moveTo(cx+half,m.y);ctx.lineTo(lx-4*u,m.ly);ctx.stroke()}
      pillText(`${m.yd}`,lx,m.ly,{size:on?16:13,col:on?'#ffd24a':'#f4ecd0',align:'left'})});}
  // rangefinder (Hunting 5): big readout at the top of the scope, with what to do about it
  if(L>=5&&gunNow().scope){const ty=cy-R+30*u;
    pillText(rt?`${Math.round(tyd)} yd`:'--- yd',cx,ty,{size:22,col:rt?'#f3dc8f':'rgba(243,220,143,.45)',align:'center'});
    if(rt){let adv=tyd<130?'Hold dead on':'';if(!adv){const mk=[150,200,250,300].reduce((a,b)=>Math.abs(b-tyd)<Math.abs(a-tyd)?b:a);adv=`Hold on the ${mk} mark`}
      pillText(adv,cx,ty+26*u,{size:13,col:'#e8f2d0',align:'center'});
      if(L>=6){const f=huntFacing(rt.a);const call=Math.abs(f)>.85?(f>0?'Going straight away. Wait for a better angle.':'Staring right at you. Wait.'):f>.45?'Quartering away: aim a hair back.':f<-.45?'Quartering toward: aim at the near shoulder.':rt.a.sp>.1?'Walking. Lead it.':'Broadside. Right behind the shoulder.';pillText(call,cx,ty+48*u,{size:13,col:'#f3dc8f',align:'center'})}}}
  // breath and pulse
  const bw=120*u,bx0=16*u,by0=vh-(isTouch?262:52)*u;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(bx0,by0,bw,8*u);ctx.fillStyle=HUNT.blown?'#e05030':'#8ac8f0';ctx.fillRect(bx0,by0,bw*clamp(HUNT.air/airMax(),0,1),8*u);
  ctx.fillStyle='#f3dc8f';ctx.font=`${Math.round(12*u)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign='left';ctx.fillText(HUNT.blown?'Outta breath!':isTouch?'Breath: press and hold the stick':'Breath: hold Shift',bx0,by0-6*u);
  const beat=1+.6*Math.max(0,Math.sin(T*(4+HUNT.hr*8)));ctx.fillStyle=HUNT.hr>.6?'#e8402a':HUNT.hr>.3?'#e8a030':'#c8604a';ctx.beginPath();ctx.arc(bx0+bw+16*u,by0+4*u,4*u*beat,0,6.283);ctx.fill();
  drawWindGauge(16*u+30*u,vh-(isTouch?320:110)*u,HUNT.wa-cam.h-Math.PI/2+Math.PI,u);ctx.restore()}
// a little flag that points where the wind is going (relative to the view in the scope, north-up on foot)
function drawWindGauge(x,y,ang,u){ctx.save();ctx.translate(x,y);ctx.fillStyle='rgba(26,15,6,.75)';ctx.beginPath();ctx.arc(0,0,18*u,0,6.283);ctx.fill();ctx.rotate(ang);ctx.fillStyle='#f3dc8f';ctx.beginPath();ctx.moveTo(0,-13*u);ctx.lineTo(6*u,4*u);ctx.lineTo(0,0);ctx.lineTo(-6*u,4*u);ctx.closePath();ctx.fill();ctx.restore();
  ctx.fillStyle='#f3dc8f';ctx.font=`${Math.round(10*u)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign='center';ctx.fillText(`WIND ${HUNT.ws>.7?'strong':HUNT.ws>.4?'steady':'light'}`,x,y+30*u)}
function drawWindHUD(vw,vh){if(!S||S.scene||pov==='fp'||mode!=='foot'||!(toolIs('Rifle')||toolIs('Hunting Kit')))return;const R=Math.min(vw,vh)*.13,u=dpr,x=vw-R-12*u,y=R*2+(miniTop+10)*u+36*u;drawWindGauge(x,y,HUNT.wa+Math.PI/2,u);
  const tags=[];if(typeof covered==='function'&&covered())tags.push(`Scent covered ${Math.max(1,Math.round(S.hunt.cover-S.day*1440-S.time))} min`);if(typeof inBlind==='function'&&inBlind())tags.push('In the blind');ctx.font=`${Math.round(11*u)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign='center';tags.forEach((t,i)=>{const w=ctx.measureText(t).width+12*u,ty=y+46*u+i*17*u;ctx.fillStyle='rgba(26,15,6,.8)';ctx.fillRect(x-w/2,ty-11*u,w,15*u);ctx.fillStyle='#b8e0a8';ctx.fillText(t,x,ty)})}
