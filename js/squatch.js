// Squatch AI, player update, day cycle
/* ---------- squatch AI ---------- */
function isNight(){const h=S.time/60;return h>=20||h<5}
function spawnSquatch(){
  const anchor=bait&&dist(bait.x,bait.y,pl.x,pl.y)<30?bait:pl;
  for(let i=0;i<60;i++){const a=rnd()*Math.PI*2,d=rr(10,13),x=anchor.x+Math.cos(a)*d,y=anchor.y+Math.sin(a)*d;if(x<4||y<4||x>W-4||y>H-4)continue;if(sqOK(tAt(x,y))&&dist(x,y,pl.x,pl.y)>8){
    sq={x,y,state:'walk',t:rr(80,120),tx:anchor.x+rr(-3,3),ty:anchor.y+rr(-3,3),anim:0,sp:0,fx:1,eat:0};
    if(bait&&anchor===bait){sq.tx=bait.x;sq.ty=bait.y}
    howl();const dirs=['east','southeast','south','southwest','west','northwest','north','northeast'];const k=((Math.round(Math.atan2(y-pl.y,x-pl.x)/(Math.PI/4))%8)+8)%8;
    toast(`Somethin' just hollered out in the timber to the ${dirs[k]}...`);return}}
}
function updSquatch(dt){if(act()===1)return;
  if(FL)return;
  if(!sq){if(!isNight()||(S.ev<3&&!bait))return;sqCheck-=dt;if(sqCheck<=0){sqCheck=8;let pr=.06+.03*Math.min(S.ev,10)+(bait?.35+baitPull(bait.k):0);if(season()==='Fall')pr+=.05;if(wx()==='fog')pr+=.06;if(wx()==='storm')pr+=.03;if(S.crowd>0)pr*=.5;if(creekBad())pr*=.75;if(rnd()<pr)spawnSquatch()}return}
  const d=dist(sq.x,sq.y,pl.x,pl.y);
  let fd=mode==='truck'?12:pl.still>.8?2.2:pl.sneak?3.5:6.5;if(sq.eat)fd*=.6;
  if(sq.state!=='flee'&&d<fd){sq.state='flee';sq.t=3;toast('He heard you! He\'s haulin\' it outta here.')}
  sq.t-=dt;
  let vx=0,vy=0,spd=0;
  if(sq.state==='flee'){vx=sq.x-pl.x;vy=sq.y-pl.y;spd=7.5;if(sq.t<=0){sq=null;toast('...and he\'s gone. Dang.');return}}
  else if(sq.eat>0){sq.eat-=dt;if(sq.eat<=0){sq.eat=0;bait=null;toast('Box is empty. Somethin\' ate a dozen maple bars.');sq.tx=sq.x+rr(-10,10);sq.ty=sq.y+rr(-10,10)}}
  else{vx=sq.tx-sq.x;vy=sq.ty-sq.y;const L=Math.hypot(vx,vy);spd=1.4;if(L<.6){if(bait&&dist(bait.x,bait.y,sq.x,sq.y)<1){sq.eat=9;spd=0}else{sq.tx=pl.x+rr(-8,8);sq.ty=pl.y+rr(-8,8)}}
    if(sq.t<=0||!isNight()){sq=null;return}}
  const L=Math.hypot(vx,vy)||1;if(spd){const[hx,hy]=tryMove(sq,vx/L*spd*dt,vy/L*spd*dt,.35,sqOK);if((hx||hy)&&sq.state!=='flee'){sq.tx=sq.x+rr(-6,6);sq.ty=sq.y+rr(-6,6)}if(Math.abs(vx)>.05)sq.fx=vx}
  sq.sp=spd;sq.anim+=dt*spd*.6;
}
function updAnimals(dt){
  duckFallTick(dt);
  for(const a of animals){if(a.dead)continue;woundTick(a,dt);if(a.dead)continue;
    const d=dist(a.x,a.y,pl.x,pl.y);let det=mode==='truck'?11:pl.still>.8?2.5:pl.sneak?3.5:7;if(a.k==='elk')det*=1.1;if(a.k==='cougar')det*=1.4;if(SMALLK[a.k])det*=SMALLK[a.k].det;det*=(1-.04*(lv('Hunting')-1))*rifleSpook();if(a.hold>0){a.hold-=dt;det*=.6}
    if(a.tame){a.sp=0;continue}
    if(a.k==='bear'&&!a.charged&&mode==='foot'&&d<3.6&&!S.scene){a.charging=(a.charging||0)+dt;const L=d||1;a.vx=(pl.x-a.x)/L;a.vy=(pl.y-a.y)/L;tryMove(a,a.vx*6*dt,a.vy*6*dt,.4,t=>footOK(t));a.fx=a.vx;a.sp=6;a.anim+=dt*3;if(a.charging<dt*1.5)toast('A black bear huffs and charges!');if(d<.9){a.charged=1;a.flee=6;S.energy=Math.max(0,S.energy-25);sfx.thud();cam.kick=.1;toast('The bear bowls you over and crashes off into the brush. -25 energy.')}continue}
    if(a.k==='squirrel'&&a.alert>.3&&a.flee<=0&&!a.lure)a.hold=Math.max(a.hold||0,.5);
    if(huntDetect(a,d,det,dt)){a.flee=Math.max(a.flee,a.k==='duck'?7+rnd()*2:3+rnd()*2);if(a.k==='duck')a.fly=1}
    let spd=0;
    if(a.flee>0){a.flee-=dt;const L=d||1;a.vx=(a.x-pl.x)/L;a.vy=(a.y-pl.y)/L;spd=(SMALLK[a.k]?SMALLK[a.k].run:a.k==='elk'?5:5.6)*(a.wound?1.15:1)}
    else if(a.hold>0){spd=0}
    else if(huntLure(a,dt)){spd=a._ls}
    else{a.t-=dt;if(a.t<0){a.t=a.k==='squirrel'?.6+rnd()*1.6:2+rnd()*3;if(rnd()<(a.k==='squirrel'?.55:.45)){a.vx=a.vy=0}else{const an=rnd()*7;a.vx=Math.cos(an);a.vy=Math.sin(an)}}spd=(a.vx||a.vy)?(SMALLK[a.k]?SMALLK[a.k].walk:1.1):0}
    if(spd){a.hx=a.vx;a.hy=a.vy;const[hx,hy]=tryMove(a,a.vx*spd*dt,a.vy*spd*dt,.35,a.k==='duck'?(a.fly?()=>true:t=>t===LK||t===DP):t=>footOK(t)&&t!==RD&&t!==BR);if(hx)a.vx*=-1;if(hy)a.vy*=-1;if(Math.abs(a.vx)>.05)a.fx=a.vx}
    a.sp=spd;a.anim+=dt*spd*.5;
    if(a.k==='duck'){const tgt=a.fly?(a.altT||(a.altT=rr(1.3,2.3))):0;a.alt=(a.alt||0)+clamp(tgt-(a.alt||0),-dt*1.6,dt*1.1)}   // ducks climb as they flush and drop as they settle
    if(a.k==='duck'&&a.fly&&a.flee<=0&&!a.lure&&!a.hold)a.gone=1;
  }
  if(animals.some(a=>a.gone))animals=animals.filter(a=>!a.gone);
}
function puff(x,y,c,n){for(let i=0;i<n;i++)parts.push({x,y,vx:rr(-2,2),vy:rr(-3,0),life:rr(.3,.7),c,s:rr(1,2.2)})}

/* ---------- player update ---------- */
function updPlayer(dt){
  const m=readMove();pl.sneak=m.sneak;
  const ox=pl.x,oy=pl.y;
  if(pov==='fp'&&fpKind!=='drive'){const{ax,ay}=readAxes();cam.h+=ax*(fpKind==='aim'?.9:1.5)*dt;cam.pitch=clamp(cam.pitch-ay*(fpKind==='aim'?.8:.55)*dt,fpKind==='aim'?(inStand()?-1.7:-1.3):-.8,.45);cam.kick*=Math.pow(.01,dt);pl.dx=Math.cos(cam.h);pl.dy=Math.sin(cam.h);pl.moving=false;pl.still+=dt;return}
  if(mode==='sit'){if(m.m>0){mode='foot';pl.y+=.5;hudCache=''}else{pl.moving=false;pl.still+=dt;daleT-=dt;if(daleT<=0){daleT=rr(18,30);toast(pick(DALE_FIRE))}return}}
  if(buzz>=3&&m.m>0){const w=Math.min(1,(buzz-2)/3)*.45;m.x+=Math.sin(T*2.3)*w;m.y+=Math.cos(T*1.7)*w}
  if(mode==='foot'){
    if(m.m>0){pl.dx=m.x;pl.dy=m.y;if(fishing&&fishing.phase!=='reel')endFish()}
    if(fishing&&fishing.phase==='reel'){pl.moving=false;pl.still+=dt;return}
    const spd=(S.energy<=0?2.4:m.sneak?2:4.4)*m.m*snowSpeed()*treeSlow();
    if(m.m>0)tryMove(pl,m.x*spd*dt,m.y*spd*dt,.28,footOK);
    const moved=dist(ox,oy,pl.x,pl.y);pl.moving=moved>.001;pl.anim+=moved;
    if(act()===1&&dist(pl.x,pl.y,CAMP.x,CAMP.y)>23){pl.x=ox;pl.y=oy;if(T>bumpT){bumpT=T+4;toast(pick(['Bud hollers: "Don\'t wander off, Dale! You got the cooler!"','Walt: "Camp\'s back this way, Daniel Boone."']))}}
    if(tAt(pl.x,pl.y)===TL){S.st.trail+=moved;xp('Outdoors',moved*.25);if(S.st.trail>=480)award('miles')}
  }else if(mode==='truck'){
    const t=tAt(pl.x,pl.y),mud=t===MD,road=t===RD||t===BR,rough=t===F||t===TL||t===BU;
    const wint=act()!==1&&season()==='Winter',grip=mud?1.3:road?6:4,max=truckTier(truckMax((mud?(S.up.lift?8.5:6):road?10.5:rough?(wint?3.6:4.5):6.5)*(1+.02*(lv('Mechanics')-1)),mud,road),mud,rough);
    if(S.gas<=0&&inv('Gas Can'))pourCan();
    if(S.gas<=0&&!gasWarn){gasWarn=true;toast("Outta gas! Walk to the Cougar Store or sleep it off. Dale brings a can come mornin'.")}
    const gx=S.gas>0?m.x*m.m*max:0,gy=S.gas>0?m.y*m.m*max:0,k=Math.min(1,grip*dt);truckV.x+=(gx-truckV.x)*k;truckV.y+=(gy-truckV.y)*k;
    const[hx,hy]=truckMove(truckV.x*dt,truckV.y*dt);
    const sp0=Math.hypot(truckV.x,truckV.y);
    if(hx||hy){if(sp0>4){sfx.thud();bumpMsg(pl.x+truckV.x/sp0*.9,pl.y+truckV.y/sp0*.9)}if(hx)truckV.x*=-.2;if(hy)truckV.y*=-.2}
    if(sp0>.6)S.truck.h=Math.atan2(truckV.y,truckV.x);
    const hdx=Math.cos(S.truck.h),hdy=Math.sin(S.truck.h);tv=sp0;
    const sp=sp0,moved=dist(ox,oy,pl.x,pl.y);S.gas=Math.max(0,S.gas-moved*.2*(1-.04*(lv('Mechanics')-1))*gasMult());
    S.truck.dx=hdx;S.truck.dy=hdy;pl.dx=hdx;pl.dy=hdy;
    if(mud&&sp>2.5){S.st.mud+=dt*sp*(S.up.lift?3.5:2.5);S.dirt=Math.min(1,S.dirt+dt*.25);if(rnd()<.7)parts.push({x:pl.x-hdx*.8+rr(-.4,.4),y:pl.y-hdy*.8,vx:-hdx*rr(2,5)+rr(-2,2),vy:-hdy*rr(2,5)-rr(1,4),life:rr(.4,.8),c:pick(['#5a3d22','#6b4a2b','#4a321d']),s:rr(1.5,3)})}
    while(S.st.mud>=S.mudPaid+50){S.mudPaid+=50;S.money+=mudPay();xp('Mechanics',8);toast(`Somebody filmed that. +$${mudPay()} in views.`)}
    if(S.st.mud>=100)award('mud100');if(S.st.mud>=500)award('mud500');
    if(!mud&&road)S.dirt=Math.max(0,S.dirt-dt*.004);
    S.truck.x=pl.x;S.truck.y=pl.y;pl.moving=moved>.001;
  }else{
    if(m.m>0){pl.dx=m.x;pl.dy=m.y}
    if(fishing&&fishing.phase==='reel'){pl.moving=false;pl.still+=dt;return}
    if(m.m>0&&fishing)endFish();
    tryMove(pl,m.x*m.m*canoeSpeed()*dt,m.y*m.m*canoeSpeed()*dt,.4,canoeOK);
    const moved=dist(ox,oy,pl.x,pl.y);pl.moving=moved>.001;S.canoe.x=pl.x;S.canoe.y=pl.y;S.st.paddle+=moved;if(S.st.paddle>=25)award('canoe');
  }
  pl.still=pl.moving?0:pl.still+dt;if(pl.swing>0)pl.swing-=dt;
}
function updZone(){if(S&&S.scene)return;let z=pl.y>174?'Columbia River':'Gifford Pinchot N.F.';const tm=TOWN_MAPS.find(t=>pl.x>=t.x0&&pl.y>=t.y0&&pl.x<t.x0+t.rows[0].length&&pl.y<t.y0+(t.seaRow||t.rows.length));if(tm)z=tm.name;else for(const[n,x,y,r]of ZONES)if(dist(pl.x,pl.y,x,y)<r){z=n;break}if(z!==lastZone){if(lastZone&&z!=='Gifford Pinchot N.F.')toast(z);lastZone=z;heatStop()}}

/* ---------- day cycle ---------- */
// Sunset glow (5 to 8 PM) shading into blue dusk, and a cool gray dawn (5:30 to 7:30 AM)
function duskTint(vw,vh){if(!S||act()===1&&false)return;const h=S.time/60;let col=null,a=0;
  if(h>=17&&h<20.5){const t=(h-17)/3.5;a=Math.sin(Math.min(1,t)*Math.PI)*.22;col=t<.55?'255,140,60':'120,90,170'}
  else if(h>=5.5&&h<7.5){const t=(h-5.5)/2;a=Math.sin(t*Math.PI)*.14;col='150,170,210'}
  if(a>.01){ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle=`rgba(${col},${a*2})`;ctx.fillRect(0,0,vw,vh);ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(${col},${a*.5})`;ctx.fillRect(0,0,vw,vh);ctx.restore()}}
function dark(){if(!S)return 0;const h=S.time/60;if(h<7)return .35*(7-h);if(h<18)return 0;if(h<20.5)return(h-18)/2.5*.9;return .9}
let wakeAt=null;
function rentRoom(b,skip){if(act()===1)return;if(b.camp&&snowOn())return say(b.campName||'Campground','Closed for the season. The sites are under four feet of snow. Try a motel in town.');if(!skip&&b.name==='MT. ADAMS LODGE'&&lodgeDesk(b))return;const cheap=b.name==='MT. ADAMS LODGE'&&owns('lodge')?0:b.price;say(b.camp?'Camp host':b.name.replace(/\b(\w)(\w*)/g,(m,a,c)=>a+c.toLowerCase()),b.camp?`${pick(b.campLines||['Quiet hours at ten.'])}\nA campsite is $${cheap} a night. You wake up right here at ${b.campName||'the campground'}.`:`${pick(['Clean sheets and a TV that gets two channels.','Ice machine works. Mostly.','Free coffee in the lobby at six.','No pets. Hounds count as pets. We pretend not to see.'])}\nA room for the night is $${cheap}. You wake up right here in ${b.town}.`,S.money>=cheap?[[b.camp?'Pitch a tent':'Get a room','r'],['Not tonight','close']]:[...(b.camp?[]:[['Work it off','work']]),['Can\'t afford it','close']],{work:()=>workRoom(b),r:()=>{S.money-=cheap;addRep(b.town,3);xp('Hospitality',4);wakeAt={x:b.x+b.w/2,y:b.y+b.h+1};closeModal();endDay(false)}})}
function endDay(passout,inTruck){
  const earned=S.money-dayLog.money0;let msg='';
  if(passout){const loss=Math.min(50,Math.floor(S.money*.1));S.money-=loss;msg=winterPassout(loss)||`You passed out in the dirt. A ranger hauled you back to camp and wrote you a $${loss} ticket.`}
  const derby=derbyResult();if(!passout)xp('Outdoors',10);
  S.day++;S.time=360;S.energy=passout&&!cabinHas('hottub')?60:100;mode='foot';S.scene=null;pl.x=57.5;pl.y=67;campWake();if(wakeAt){pl.x=wakeAt.x;pl.y=wakeAt.y;wakeAt=null}pl.dx=0;pl.dy=1;if(inTruck){for(const[ax,ay]of[[1.3,0],[-1.3,0],[0,1.3],[0,-1.3]])if(free(S.truck.x+ax,S.truck.y+ay,.3,footOK)){pl.x=S.truck.x+ax;pl.y=S.truck.y+ay;break}msg='You woke up in the cab with a crick in your neck and a mouth like a dirt road.'}if(!S.canoeOnTruck&&!landNear(S.canoe.x,S.canoe.y))S.canoe={x:96.5,y:36.5};
  if(S.gas<10){S.gas=25;msg+=(msg?'\n':'')+'Dale left a gas can in your truck bed.'}
  buzz=0;rocks=[];tv=0;exitFP();S.picked={};bait=null;sq=null;fishing=null;
  let extra=derby+spoilDay();if(act()!==1){pickWeather();extra+='\n'+WXMSG[S.weather];extra+=smokeDay()+camDay()+crewDay()+rivalDay()+cletusDay()+shadyDay()+bizDay()+winterDay()+goldDay()+gardenDay()+campDay()+sagaDay()+trapDay();for(const t in S.sold||{})for(const n in S.sold[t]){S.sold[t][n]=Math.floor(S.sold[t][n]*.8);if(!S.sold[t][n])delete S.sold[t][n]}if(dom()===1)extra=`\n${season()} is here.`+extra;extra+=festDay()+dayQuests()}
  spawnAnimals();spawnEvidence();spawnChains();spawnForage();if(shedSeason()&&act()!==1)extra+='\nShed season: deer and elk are droppin\' antlers. Keep your eyes on the ground.';gasWarn=false;
  const sum=`Day ${S.day-1} wrap-up: ${dayLog.fish} fish, ${dayLog.meat} animals dressed, $${earned>=0?earned:0} earned.`;
  dayLog={fish:0,meat:0,money0:S.money};save();
  say(passout?'Rough night':'Mornin\', sunshine',`${msg?msg+'\n':''}${sum}\nGame saved. Fresh squatch sign is out there somewhere.${extra}${S.day%3===0?momCall():''}`,[['Get after it','close']]);
}


// a duck shot out of the air drops: it falls with its momentum, then lies where it lands. In water it floats out of reach.
const DEEP_WATER=t=>t===LK||t===DP||t===RV||t===CR;
// a duck that dies on the water, shot as it paddled or as it dropped, can't be waded for: only the canoe or the dog gets it
function duckFloatTick(){
  for(const a of animals){if(!a.dead||a.k!=='duck'||a.floating||a.fetched||a.alt>0)continue;
    if(DEEP_WATER(at(Math.floor(a.x),Math.floor(a.y)))){a.floating=1;sfx.splash();toast(S.dog?`The duck's floating out in the water. Send ${S.dog.name} (F), or paddle the canoe out.`:'The duck is floating out in the water. Only a dog or a canoe is gettin\' that duck.')}}}
function duckFallTick(dt){
  duckFloatTick();
  for(const a of animals){if(!a.dead||a.k!=='duck'||!(a.alt>0))continue;
    a.fall=(a.fall||0)+dt;a.alt=Math.max(0,a.alt-(1.2+a.fall*7)*dt);
    if(a.vx||a.vy){const[hx,hy]=tryMove(a,(a.vx||0)*1.2*dt,(a.vy||0)*1.2*dt,.2,()=>true)}
    if(a.alt<=0){a.alt=0;const t=at(Math.floor(a.x),Math.floor(a.y));
      if(DEEP_WATER(t)){a.floating=1;sfx.splash();for(let i=0;i<8;i++)parts.push({x:a.x,y:a.y,vx:rr(-2,2),vy:rr(-3,-.5),life:rr(.3,.6),c:'#cfe8f4',s:rr(1,2)});
        toast(S.dog?`It splashed down in the water. Send ${S.dog.name} (F), or paddle the canoe out.`:'It splashed down in the water. Only a dog or a canoe is gettin\' that duck.')}
      else sfx.thud()}}}
