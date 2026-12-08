// Player actions
/* ---------- actions ---------- */
function objOv(o){
  const s=ST();
  if(o.t==='dale'&&s)return null;
  if(o.t==='garden'&&act()===1)return null;
  if(o.t==='tent'&&campTentGone())return null;
  if(s&&s.act===1){
    if(o.t==='tent')return s.step==='tent'?{...o,lab:'Pitch the tent',fn:()=>{s.tentUp=true;sfx.thud();a1('sticks')}}:{...o,fn:()=>say('Bud','Sleep? We came out here to hunt Bigfoot!')};
    if(o.t==='fire'){if(!s.fireLit)return s.step==='fire'?{...o,lab:'Light the campfire',fn:()=>{s.fireLit=true;sfx.pick();a1('fish')}}:{...o,lab:'Fire pit (needs wood)',fn:()=>toast(s.tentUp?'Gather 3 armloads of firewood first.':'Pitch the tent first.')}}
  }
  if(o.t==='tent'&&act()!==1)return{...o,lab:S.base&&S.base.cabin?'Go in your cabin':'Your camp: sleep, build, change',fn:cabinMenu};
  return o;
}
function woodKnock(){
  const s=ST();if(dark()<.3)return toast('Knockin\' in broad daylight? Wait till dark.');
  sfx.thud();setTimeout(()=>sfx.thud(),260);setTimeout(()=>sfx.thud(),520);
  setTimeout(()=>{tone(90,.12,'sine',.12);setTimeout(()=>tone(90,.12,'sine',.12),300);setTimeout(()=>tone(85,.14,'sine',.12),600);toast('Three knocks answer from somewhere out in the dark.')},1800);
  if(s&&s.act===1&&s.step==='knock'){setTimeout(()=>{a1('token')},3400)}
  else{sqCheck=0;if(sq)sq.tx=pl.x+rr(-3,3),sq.ty=pl.y+rr(-3,3)}
}
function getAction(){
  if(pov==='fp'&&fpKind==='aim'&&gunNow().bow)return{label:!activeAmmo()?'Out of arrows':HUNT.draw?(HUNT.pw>=1?'Release to loose':'Drawing... release to loose'):`Hold to draw (${inv(activeAmmo())} ${ammoWord(activeAmmo())})`,fn:bowDraw};
  if(pov==='fp'&&fpKind==='aim')return{label:activeAmmo()?`Fire (${inv(activeAmmo())} ${ammoWord(activeAmmo())})`:'Fire (no ammo)',fn:fpFire};
  if(pov==='fp'&&fpKind==='cam')return{label:'Snap a picture',fn:fpSnap};
  if(pov==='fp'&&fpKind==='fish')return fxAction();
  if(S.scene)return sceneAction();
  if(mode==='sit')return{label:`Throw a rock in the fire`,fn:throwRock};
  if(mode==='truck'){const gt=curTool();if(gt==='Rifle'||(typeof WEAPON_TOOLS!=='undefined'&&WEAPON_TOOLS.includes(gt)&&inv(gt)))return{label:'Aim out the window (pick another tool to get out)',fn:raiseGun};return{label:'Get out',fn:exitTruck}}
  if(mode==='canoe'){const fd=animals.find(a=>a.dead&&a.floating&&dist(pl.x,pl.y,a.x,a.y)<2.4);if(fd)return{label:`Grab the ${fd.k} out of the water`,fn:()=>{fd.floating=0;fd.fetched=1;dress(fd)}};const l=landSpot();if(l)return{label:'Go ashore',fn:()=>ashore(l)};return toolAction()}
  let best=null,bd=1.7;
  const cand=(d,label,fn)=>{if(d<bd){bd=d;best={label,fn}}};
  for(const o0 of OBJ){const o=objOv(o0);if(!o||!o.lab)continue;const d=dist(pl.x,pl.y,o.x,o.y);if(o.t==='pump'&&dist(S.truck.x,S.truck.y,o.x,o.y)>5)cand(d,'Bring the truck over to fill up',()=>toast('Pull the truck up to the pump first.'));else cand(d,o.lab,o.fn||(()=>say(o.text.split('\n')[0],o.text.split('\n').slice(1).join('\n'))))}
  for(const o of storyObjs())if(o.lab)cand(dist(pl.x,pl.y,o.x,o.y)-.1,o.lab,o.fn);
  if(act()===1&&ST().step==='knock'&&toolIs('Hands')&&treeAhead())cand(1.2,'Do a wood knock',woodKnock);
  if(act()>=2&&toolIs('Hands')&&isNight()&&treeAhead())cand(1.6,'Do a wood knock',woodKnock);
  if(act()!==1){cand(dist(pl.x,pl.y,S.truck.x,S.truck.y)-.35,'Drive the truck',enterTruck);
  if(inv('Gas Can')&&S.gas<60)cand(dist(pl.x,pl.y,S.truck.x,S.truck.y)-.7,'Pour in a gas can',pourCan);
  if(S.canoeOnTruck){if(nearWater(S.truck.x,S.truck.y))cand(dist(pl.x,pl.y,S.truck.x,S.truck.y)-.45,'Unload the canoe',unloadCanoe)}
  else{const tn=dist(S.truck.x,S.truck.y,S.canoe.x,S.canoe.y)<7;cand(dist(pl.x,pl.y,S.canoe.x,S.canoe.y)-.3,tn?'Canoe: paddle or load it':'Paddle the canoe',tn?()=>say('Canoe','Truck\'s parked close. What\'ll it be?',[['Paddle','pad'],['Load it in the truck','load'],['Never mind','close']],{pad:()=>{closeModal();enterCanoe()},load:()=>{closeModal();loadCanoe()}}):enterCanoe)}
  }
  for(const a of animals)if(a.dead&&a.floating)cand(dist(pl.x,pl.y,a.x,a.y)-.2,`The ${a.k} is out in the water`,()=>toast(S.dog?`Too deep to wade. Send ${S.dog.name} (F) or paddle the canoe out.`:'Too deep to wade. You need a dog or a canoe.'));else if(a.dead)cand(dist(pl.x,pl.y,a.x,a.y)-.2,a.roadkill?`Salvage the roadkill ${a.k}`:`Field dress the ${a.k}`,()=>dress(a));
  huntActions(cand);
  const tx=Math.floor(pl.x),ty=Math.floor(pl.y);
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const x=tx+dx,y=ty+dy;if(at(x,y)===BU&&!S.picked[x+','+y])cand(dist(pl.x,pl.y,x+.5,y+.5),'Pick huckleberries',()=>pickBush(x,y))}
  if(act()!==1){for(const m of shrooms)cand(dist(pl.x,pl.y,m.x,m.y)-.1,m.k==='Fly Agaric'?'Pick the red mushrooms':`Pick ${m.k}s`,()=>pickShroom(m));for(const m of sheds)cand(dist(pl.x,pl.y,m.x,m.y)-.1,`Pick up the ${m.k.toLowerCase()}`,()=>pickShed(m));if(season()==='Winter'&&S.up.axe&&toolIs('Hands')&&treeAhead())cand(1.3,'Cut a Christmas tree',cutXmas)}
  if(questsOn())for(const n of npcs)cand(dist(pl.x,pl.y,n.x,n.y)-.25,n.id==='brent'?'Talk to the lost hiker':`Talk to ${n.name}`,()=>talkNPC(n));
  if(rivalOn()&&S.rival&&S.rival.away<=0)cand(dist(pl.x,pl.y,S.rival.x,S.rival.y)-.2,'Talk to SquatchBro',rivalMenu);
  for(const c_ of S.cams||[])cand(dist(pl.x,pl.y,c_.x,c_.y)-.3,'Take down this trail cam',()=>{S.cams.splice(S.cams.indexOf(c_),1);give('Trail Cam');sfx.pick();toast('Trail cam back in your pack.')});
  if(inv('Trail Cam')&&toolIs('Hands')&&treeAhead())cand(1.5,'Strap a trail cam to this tree',placeCam);
  goldCands(cand);
  if(dogActive()&&toolIs('Hands'))cand(1.65,`Tell ${S.dog.name} to sniff`,sniff);
  if(S.cl&&S.cl.pkg&&dist(pl.x,pl.y,195.4,101.6)<2.2)cand(0,'Drop off Cletus\'s package',()=>{S.cl.pkg=0;S.cl.runs=(S.cl.runs||0)+1;if(S.cl.runs===3)setTimeout(()=>toast('Cletus is startin\' to trust you. Stop by his trailer.'),1800);give('Mystery Package',-1);S.money+=150;S.cl.heat+=15;addShady(3);sfx.pick();toast('A guy in a truck takes the box without a word. +$150.')});
  // up in the tree stand, your tool comes first (raise the gun); walking off climbs you down
  if(typeof inStand==='function'&&inStand()){const ta=toolAction();if(ta)return ta}
  return best||toolAction();
}
function toolAction(){
  const ex=extraToolAction(curTool());if(ex)return ex;
  switch(curTool()){
    case'Rod':return mode==='foot'||mode==='canoe'?{label:'Raise the rod',fn:fxRaise}:null;
    case'Rifle':return mode==='foot'||mode==='truck'?{label:mode==='truck'?'Aim out the window':`Raise the ${gunName().toLowerCase()}`,fn:raiseGun}:null;
    case'Camera':{const lm=act()!==1&&nearLandmark();if(lm)return{label:`Frame a shot of ${LANDMARKS[lm].name}`,fn:()=>photoShoot(lm)};return{label:'Look through the camera',fn:()=>enterFP('cam')}}
    case'Eat':return{label:'Eat',fn:eat};
    case'Bait':return mode==='foot'?{label:'Set out donuts',fn:placeBait}:null;
    case'Axe':return mode==='foot'?(S.up.axe?{label:treeAhead()?'Chop':'Chop (face a tree)',fn:chop}:{label:'Axe (buy one at the Cougar Store)',fn:()=>toast('No axe yet. Darlene sells one for $25.')}):null;
  }
  return null;
}
let chopT=null;
function treeAhead(){for(const d of[.6,1,1.4]){const x=Math.floor(pl.x+pl.dx*d),y=Math.floor(pl.y-.2+pl.dy*d);if((at(x,y)===TR||treeBlocksTruck(x,y))&&x>=3&&y>=3&&x<W-3&&y<H-3)return{x,y}}return null}
function chop(){const t=treeAhead();if(!t)return toast('Face a tree to chop it.');if(!useEnergy(2))return;pl.swing=.25;sfx.thud();puff(t.x+.5,t.y+.6,'#c9a060',6);const k=t.x+','+t.y;if(!chopT||chopT.k!==k)chopT={k,n:0};chopT.n++;if(chopT.n>=chopSwings()){const tw_=treeWood(t.x,t.y);set(t.x,t.y,F);S.chopped.push(inCamp(t.x,t.y)?k:k+','+S.day);sagaChop(t.x,t.y);mmCanvas=null;chopT=null;const fw_=Math.max(1,Math.round((woodChopCount()+axeBonus())*tw_));give('Firewood',fw_);xp('Woodcraft',6);S.time+=10;puff(t.x+.5,t.y+.4,'#2b5f36',12);noiz(.6,.3,500);toast(pick(['Timberrr!','Down she goes.','Paul Bunyan, eat your heart out.'])+` +${fw_} firewood.`)}else toast(`Whack! ${3-chopT.n} more.`)}
function applyChopped(){for(const k of S.chopped||[]){const[x,y]=k.split(',').map(Number);if(treeHere(x,y))set(x,y,F)}}
function useEnergy(n){n*=(1-.04*(lv('Outdoors')-1))*(cabinHas('porch')?.95:1)*homeEnergy();if(S.energy<n){toast("You're plumb wore out. Eat somethin' or hit the hay.");return false}S.energy-=n;return true}
function pourCan(){if(!inv('Gas Can'))return;give('Gas Can',-1);S.gas=Math.min(100,S.gas+40);gasWarn=false;sfx.splash();toast(`Glug glug. Tank's at ${Math.round(S.gas)}%.`)}
// where the campfire is: it moves to the lodge courtyard once the lodge is built (js/camp.js)
let FIRE_AT=[61,66.3];const fireAt=()=>FIRE_AT;
function fireMenu(){say('Campfire','Fire\'s crackin\' nice. Uncle Dale\'s got his chair pulled up.',[['Sit a spell','sit'],['Cook','cook'],['Never mind','close']],{sit:()=>{closeModal();if(act()===1&&ST().step==='dark'){S.time=Math.max(S.time,20.5*60);a1('knock')}mode='sit';{const[fx,fy]=fireAt();pl.x=fx-1.6;pl.y=fy+.7}pl.dx=1;pl.dy=0;fishing=null;hudCache='';toast('You plop down on the log. Toss sticks or logs on, or hold a stick in the flames.')},cook:()=>cookMenu()})}
let buzz=0,rocks=[],daleT=15;
const BEERL=['Psssht. Ahh. That\'s the stuff.','Second one always tastes better.','Dale\'s startin\' to make a lot of sense.','The fire\'s lookin\' real pretty tonight.','Might wanna slow down there, champ.'];
const DALE_FIRE=['Dale: That\'s a Doug fir. Or a hemlock. One of them.','Dale: Your granddad could hit a beer can at forty yards. With a rock.','Dale: Hear that? ...Nope, just my stomach.','Dale: Don\'t throw the big ones, they pop.','Dale: Darlene and me went to prom in 1971. Don\'t bring it up.','Dale: Squatch likes a fire. Watches from the dark. Don\'t turn around.'];
function drinkBeer(){if(!inv('Beer'))return toast("Cooler's empty. Darlene sells six-packs.");give('Beer',-1);buzz+=1;S.energy=Math.min(100,S.energy+5);pl.sip=2.5;noiz(.15,.2,7000);tone(180,.25,'sine',.06,120,.15);S.time+=10;toast(BEERL[Math.min(BEERL.length-1,Math.ceil(buzz)-1)])}
function throwRock(){const err=.2+buzz*.3;rocks.push({sx:pl.x+.4,sy:pl.y-.7,tx:fireAt()[0]+rr(-err,err),ty:fireAt()[1]+rr(-err,err)*.7,t:0,x:pl.x,y:pl.y,z:0});pl.swing=.2;tone(300,.05,'triangle',.03)}
function updRocks(dt){for(let i=rocks.length-1;i>=0;i--){const r=rocks[i];r.t+=dt/.55;const t=Math.min(1,r.t);r.x=r.sx+(r.tx-r.sx)*t;r.y=r.sy+(r.ty-r.sy)*t;r.z=Math.sin(Math.PI*t)*1.3;if(r.t>=1){rocks.splice(i,1);if(r.stick){feedFire(.5,pick(['Stick on the fire.','Crackle crackle.','Sparks fly up.']));continue}if(dist(r.tx,r.ty,fireAt()[0],fireAt()[1])<.42){S.st.rocks=(S.st.rocks||0)+1;for(let k=0;k<14;k++)parts.push({x:61+rr(-.3,.3),y:66.1,vx:rr(-3,3),vy:rr(-9,-3),life:rr(.4,.9),c:pick(['#ffcf6a','#ff9a2a','#fff2b0']),s:rr(.8,1.6)});noiz(.3,.25,3000);if(S.st.rocks%5===0)toast(`${S.st.rocks} rocks in the fire. Nailed it.`);if(S.st.rocks>=20)award('rocks')}else{puff(r.tx,r.ty,'#9a8f73',5);sfx.thud();toast(pick(['Missed. Clean over the fire.','Clanged off Dale\'s cooler.','Dale: "Watch it!"','That one rolled into the dark. Somethin\' rolled it back.']))}}}}
function enterTruck(){bumpT=0;if(buzz>=2)return say('You\'ve had a few','Truck stays parked till you sleep it off. Want to crash in the cab tonight?',[['Sleep in the truck','slp'],['Never mind','close']],{slp:()=>{if(snowOn())return say('Too cold','Sleep in the cab in this cold and you won\'t wake up. Walk to a motel, or to your cabin if you\'ve got one.');closeModal();endDay(false,true)}});if(S.gas<=0){toast("Tank's bone dry. Dale might bring a gas can come mornin'.");}mode='truck';pl.x=S.truck.x;pl.y=S.truck.y;tv=0;truckV={x:0,y:0};cam.steer=0;exitFP();sfx.thud();hudCache='';toast(isTouch?'Point the stick where you want to go. Anywhere but water, rocks and tight trees.':'WASD to drive. Anywhere but water, rocks and tight trees.')}
function exitTruck(){
  const t=S.truck,tdx=Math.cos(t.h),tdy=Math.sin(t.h),cands=[[-tdy,tdx],[tdy,-tdx],[-tdx,-tdy],[tdx,tdy]];
  for(const[cx,cy]of cands)for(const d of[1.2,1.6,2.2]){const x=t.x+cx*d,y=t.y+cy*d;if(free(x,y,.3,footOK)){mode='foot';pl.x=x;pl.y=y;tv=0;exitFP();hudCache='';return}}
  toast("Can't open the door here.");
}
function landNear(x,y){for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(footOK(at(Math.floor(x)+dx,Math.floor(y)+dy)))return true;return false}
function nearWater(x,y){let best=null,bd=6;for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){const tx=Math.floor(x)+dx,ty=Math.floor(y)+dy,t=at(tx,ty);if((t===LK||t===DP||t===RV)){const d=dist(x,y,tx+.5,ty+.5);if(d<bd){bd=d;best={x:tx+.5,y:ty+.5}}}}return best}
function loadCanoe(){if(!useEnergy(4))return;S.canoeOnTruck=true;sfx.thud();toast('Heave-ho. Canoe\'s strapped in the bed. Drive it to any lake or the river.')}
function unloadCanoe(){const w=nearWater(S.truck.x,S.truck.y);if(!w)return toast('Back her up closer to the water.');if(!useEnergy(4))return;S.canoeOnTruck=false;S.canoe={x:w.x,y:w.y};sfx.splash();toast('Canoe\'s in the water. Walk up to it to paddle.')}
function enterCanoe(){if(frozen(tAt(S.canoe.x,S.canoe.y)))return toast('Lake\'s froze over. The canoe stays put till spring.');mode='canoe';pl.x=S.canoe.x;pl.y=S.canoe.y;sfx.splash();hudCache='';if(inv('Beer'))toast(isTouch?'Tap Beer to crack one. Tap the tool bar to switch tools.':'Q to crack a beer. 1-7 to switch tools.')}
function landSpot(){
  const fx=Math.sign(Math.round(pl.dx)),fy=Math.sign(Math.round(pl.dy));
  const order=[[fx,fy],[1,0],[-1,0],[0,1],[0,-1]];
  for(const[dx,dy]of order){if(!dx&&!dy)continue;const x=pl.x+dx*1.1,y=pl.y+dy*1.1;if(footOK(tAt(x,y))&&free(Math.floor(x)+.5,Math.floor(y)+.6,.3,footOK))return{x:Math.floor(x)+.5,y:Math.floor(y)+.6}}
  return null;
}
function ashore(l){S.canoe.x=pl.x;S.canoe.y=pl.y;mode='foot';pl.x=l.x;pl.y=l.y;hudCache=''}
function pickBush(x,y){if(act()!==1&&season()==='Winter')return toast('Bushes are bare. Berries come back in summer.');if(!useEnergy(1))return;const n=forageLuck(ripe()?2+Math.floor(rnd()*3)+Math.floor((lv('Foraging')-1)/3):1);xp('Foraging',3*n);addShady(.3);S.picked[x+','+y]=1;give('Huckleberries',n);S.st.berries+=n;sfx.pick();toast(`Picked ${n} huckleberries. Mmm, tart.`);if(S.st.berries>=20)award('berries')}
function dress(a){if(isSmall(a.k))return dressSmall(a);if(!useEnergy(lv('Hunting')>=6?4:8))return;animals.splice(animals.indexOf(a),1);if(!a.grade)huntGrade(a,a.wound||'heart');const ex=huntMeatBonus()+(a.meatAdj||0);huntRecord(a);xp('Hunting',10);if(a.buck&&(a.k==='elk'||a.pts>=2)){give(a.k==='elk'?'Bull Elk Head':'Buck Head');setTimeout(()=>toast('You saved the head for a mount. Hang it in your cabin or sell it.'),1500)}if(a.k==='elk'){give('Elk Meat',4+ex);give('Elk Hide');toast(`${4+ex} packs of elk meat and a hide. Freezer\'s gonna be full.`);}else if(a.k==='bear'){give('Bear Meat',3+ex);give('Bear Hide');toast(`${3+ex} packs of bear meat and a bear hide. Smells like a wet couch.`)}else if(a.k==='cougar'){give('Cougar Pelt');toast('A cougar pelt. Carson pays best for hides.')}else{give('Venison',2+ex);give('Deer Hide');toast(`${2+ex} packs of venison and a hide. Good eatin\'.`)}dayLog.meat++;S.time+=lv('Hunting')>=6?10:20}
function eat(){if(!Object.keys(S.inv).some(k=>ITEMS[k]&&ITEMS[k].en)&&inv('Beer'))return drinkBeer();const foods=Object.keys(S.inv).filter(k=>ITEMS[k]&&ITEMS[k].en).sort((a,b)=>ITEMS[b].en-ITEMS[a].en);if(!foods.length)return toast("Pack's empty. Darlene's got jerky.");if(S.energy>=99)return toast("You're stuffed.");const f=foods[0];give(f,-1);const en=Math.round(ITEMS[f].en*(1+.04*(lv('Cooking')-1))*(cabinHas('stove')?1.1:1));S.energy=Math.min(100,S.energy+en);sfx.pick();toast(`Ate ${f}. +${en} energy`)}
function placeBait(){const dk=bestDonut();if(!dk)return toast('No donuts. Darlene sells \'em, squatch-grade.');give(dk,-1);bait={x:pl.x+pl.dx*.6,y:pl.y+pl.dy*.6,k:dk};toast(dark()>.3?'Box of donuts set out. Now hunker down and hush.':'Donuts are out. He only comes after dark.')}
function sleepAsk(){if(act()===1)return say('Bud','Sleep? We came out here to hunt Bigfoot!');if(winterNoCamp())return;say('Hit the hay?','Sleep till 6 AM. The game saves when you sleep.',[['Sleep','sleep'],['Not yet','close']],{sleep:()=>{closeModal();endDay(false)}})}
function cookMenu(){
  const raws=Object.keys(S.inv).filter(k=>ITEMS[k]&&(ITEMS[k].fish||ITEMS[k].raw)&&inv(k)>0);
  const h=`<h2>Campfire</h2><p class=sub>Cook it up for energy, or cook it up to sell. Cookin' skill makes cooked food worth more.</p>${raws.length?raws.map(k=>{const o=ITEMS[k].raw||'Campfire Fish';return`<div class=row><div><b>${esc(k)}</b><small>You have ${inv(k)}. Cooks into ${esc(o)}, +${ITEMS[o].en} energy${ITEMS[o].sell?`, sells about $${sellPrice(o,'Cougar')}`:''}</small></div><div class=r><button class=btn data-a=cook data-v="${esc(k)}">Cook 1</button></div></div>`}).join(''):'<p class=sub>Nothin\' raw to cook. Catch a fish or bag a deer.</p>'}${act()!==1?recipesHTML():''}<div class=btns><button class="btn hot" data-a=close>Done</button></div>`;
  openModal(h,{rec:i=>{cookRecipe(i);cookMenu()},cook:k=>{if(!inv(k))return;give(k,-1);xp('Cooking',6);give(ITEMS[k].raw||'Campfire Fish',1);award('camp');if(act()===1&&ST().step==='cook'){closeModal();a1('track');return}sfx.pick();S.time+=10;cookMenu()}});
}
function talkDale(){
  let t;
  if(S.ev<3)t=`Squatch don't show himself till you've been pokin' round his woods a while. Find his sign: big prints, hair snagged on bark, busted branches. Ape Cave country's thick with it. You've got ${S.ev} of 3.`;
  else if(!S.flags.photo)t=`He knows you're lookin' now. He walks at night. Set out a box of donuts, back off, and hold still. When he's busy eatin', sneak up slow and snap him. Close up, or it's just another blobsquatch.`;
  else t='You did it. Your granddad would be proud. Darlene put your picture up by the register.';
  say('Uncle Dale',t+'\n'+pick(DALE_TIPS));
}
function pump(){const gp=(lastZone==='Trout Lake'?1.25:lastZone==='Carson'?1.1:1)*gasPriceMult()*(lastZone==='Cougar'&&owns('store')&&bizUps('store').pumps?.75:1);const need=Math.ceil((100-S.gas)/4*gp);if(need<=0||S.gas>=99.5)return toast('Tank\'s full.');const pay=Math.min(need,S.money);if(pay<=0)return toast("You're broke, bud.");S.money-=pay;S.gas=Math.min(100,S.gas+pay*4/gp);gasWarn=false;sfx.pick();xp('Mechanics',2);toast(`Filled up for $${pay}.${gp>1?' Gas costs more out here.':''}`)}
function cave(){
  if(!S.up.lantern)return say('Ape Cave','The tube goes back into the dark farther than you can see. Cold air breathin\' out of it.\nYou\'re gonna want a lantern from the Cougar Store before you go in there.');
  enterScene('apecave');toast('Cold air and the smell of wet rock. The Meatball\'s in the Lower Cave to the left; the rough Upper Cave goes right.');
}
function vista(id){
  const names={adams:['Mt. Adams Viewpoint','Mount Adams, over 12,000 feet of snow and rock. Second-tallest in Washington. Big enough to make its own weather.'],helens:['Mt. St. Helens Viewpoint','Mount St. Helens blew her top May 18, 1980. Took 1,300 feet off the summit. Still steamin\' some days.'],falls:['Lower Lewis Falls','The Lewis River pours over a wide basalt shelf. Steelhead and Chinook run this water.']};
  const first=!S.st.views[id];S.st.views[id]=1;
  openModal(`<h2>${names[id][0]}</h2><canvas class=vista id=vc width=320 height=150></canvas><p>${names[id][1]}</p>${first?'<p class=sub>Journal stamped.</p>':''}<div class=btns>${act()!==1?'<button class=btn data-a=shoot>Take a photo</button>':''}<button class="btn hot" data-a=close>Back to it</button></div>`,{shoot:()=>photoShoot(id)});
  paintVista($('#vc'),id);
  if(['adams','helens','falls'].every(k=>S.st.views[k]))award('views');
}

