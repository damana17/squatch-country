// Skill perks: every skill unlocks something at each level 2-10, and higher levels pay off in bigger rewards.
// The SKILL_PERKS table is what the Skills tab shows. The helper functions below are what the game code calls.
const L_=k=>lv(k);
const SKILL_PERKS={
  Fishing:[[2,'Bigger catch zone; the line takes more drag before it snaps'],[3,'Fish run bigger'],[4,'Trophy fish: the big ones sell for 3x'],[5,'Rare fish bite more often'],[6,'Bites come faster; you see runs comin\' sooner and get longer to bow on jumps'],[7,'Fish run bigger still'],[8,'Sometimes you land two at once'],[9,'Rare fish bite a lot more often'],[10,'Record fish: a shot at a once-in-a-lifetime catch worth 10x']],
  Hunting:[[2,'Animals spook less, and your crosshair sways less (better every level)'],[3,'Holdover marks in the scope for long shots'],[3,'Bear tag'],[4,'Bigger bucks and bulls show up'],[5,'Cougar tag, an extra pack of meat, and a rangefinder in the scope'],[6,'Clean work: field dressing takes half the time and energy; the scope calls the shot angle'],[7,'Bigger racks still'],[8,'Another extra pack of meat'],[9,'Heads, hides and pelts sell for double'],[10,'Record book: a $500 bounty for a record rack']],
  Tracking:[[2,'Read elk sign'],[3,'One more sign trail a day'],[4,'Read bear sign'],[5,'Spot squatch sign from farther off'],[6,'Read cougar sign'],[7,'Sign trails lead to trophy animals'],[8,'Another sign trail a day'],[9,'One more piece of squatch sign out there every day'],[10,'Trail cams catch more, and squatch sign sometimes counts double']],
  Foraging:[[2,'More huckleberries per bush'],[3,'Bigger mushroom clumps'],[4,'Spot more mushrooms'],[5,'Rare mushrooms show up more (morels, boletes, matsutake)'],[6,'More antler sheds, more of them elk'],[7,'Even bigger mushroom clumps'],[8,'Oregon white truffles: dig one up now and then'],[9,'Rare mushrooms show up a lot more'],[10,'Forager\'s luck: sometimes you pick double']],
  Woodcraft:[[2,'Workbench: walking sticks'],[3,'Build a cabin'],[4,'Trees fall in two swings'],[5,'Workbench: carved birds and cedar benches'],[6,'Extra firewood from every tree, and canoe paddles'],[7,'Workbench: chainsaw bear carvings'],[8,'Workbench: rocking chairs'],[9,'Even more firewood per tree, and log furniture sets'],[10,'Workbench: life-size Bigfoot carving']],
  Cooking:[[2,'Cooked food fills you up more, and sells for more (better every level)'],[3,'Recipe: venison and mushroom stew'],[4,'Recipe: huckleberry pie'],[5,'Recipe: cedar-plank salmon'],[6,'Cooked dishes sell for 25% more'],[7,'Recipe: elk chili'],[8,'Recipe: morel-butter steelhead'],[9,'Blue ribbon: big boost at festival cook-offs'],[10,'Recipe: Dale\'s Famous Feast']],
  Mechanics:[[2,'Less gas, a little more speed (better every level)'],[3,'Wrench jobs on the town boards (pay grows with level)'],[4,'Better grip in the mud'],[5,'You pump your own gas cheaper: 20% off'],[6,'Mud runs pay double in views'],[7,'Rebuild an old snowmobile for winter'],[8,'Gas lasts longer'],[9,'Higher top speed'],[10,'Wrench jobs pay double']],
  Outdoors:[[2,'Everything costs 4% less energy per level'],[4,'12% less energy'],[6,'20% less energy'],[8,'28% less energy'],[10,'36% less energy']],
  Trade:[[2,'Sell prices +3% per level'],[4,'+9% sell prices'],[6,'+15% sell prices'],[8,'+21% sell prices'],[10,'+27% sell prices']],
  Hospitality:[[2,'Bar shifts pay $6 more per level, with bigger tips'],[5,'Shift pay about $60'],[10,'Shift pay about $90 plus big tips']],
  Charm:[[2,'Towns trust you 6% faster per level'],[3,'Send SquatchBro on a goose chase'],[6,'Trust builds 30% faster'],[10,'Trust builds 54% faster']],
  Photography:[[2,'Steadier hands'],[3,'Pioneer: golden-hour assignments'],[4,'Pioneer: weather assignments'],[5,'Clean, sharp photos'],[6,'Pioneer: season and alpenglow assignments'],[7,'Stunning photos'],[8,'Pioneer: calendar cover'],[9,'Masterpieces, and the Trout Lake gallery show'],[10,'Watercolor masterpieces']]
};
Object.assign(PERK,{Fishing:'Faster bites, bigger and rarer fish, trophies and records',Hunting:'Animals spook less, bigger racks, more meat, tags, record-book bounties',Tracking:'More sign trails, trophy animals, more squatch sign',Foraging:'More berries and mushrooms, rarer finds, truffles, sheds',Woodcraft:'Faster chopping, more firewood, cabin, workbench crafts that sell',Cooking:'More energy from food, recipes, cooked food sells for more',Mechanics:'Less gas, more speed, wrench jobs, cheaper gas, snowmobile'});
function perkHTML(k){const l=L_(k),list=SKILL_PERKS[k]||[];const next=list.find(x=>x[0]>l);
  return`<small>${esc(PERK[k]||'')}</small>${next?`<small><b>Next, level ${next[0]}:</b> ${esc(next[1])}</small>`:'<small><b>Maxed out.</b></small>'}<details><summary class=sub>All perks</summary>${list.map(([n,t])=>`<small style="display:block;opacity:${n<=l?1:.55}">${n<=l?'✓':'·'} Lv ${n}: ${esc(t)}</small>`).join('')}</details>`}

/* ---------- new items ---------- */
for(const n of Object.keys(FSZ))if(ITEMS[n]&&ITEMS[n].sell){ITEMS['Trophy '+n]={...ITEMS[n],sell:ITEMS[n].sell*3,trophy:1};ITEMS['Record '+n]={...ITEMS[n],sell:ITEMS[n].sell*10,trophy:1}}
Object.assign(ITEMS,{
  'Oregon White Truffle':{sell:90},
  'Walking Stick':{sell:15,craft:1},'Carved Bird':{sell:40,craft:1},'Cedar Bench':{sell:75,craft:1},'Canoe Paddle':{sell:55,craft:1},'Chainsaw Bear':{sell:210,craft:1},'Rocking Chair':{sell:170,craft:1},'Log Furniture Set':{sell:520,craft:1},'Bigfoot Carving':{sell:650,craft:1},
  'Venison Stew':{en:60,sell:45,dish:1},'Cedar-Plank Salmon':{en:70,sell:90,dish:1},'Elk Chili':{en:80,sell:100,dish:1},'Morel Steelhead':{en:80,sell:110,dish:1},"Dale's Famous Feast":{en:100,sell:340,dish:1}
});
// Cooked food finally has a price, and Cooking makes it worth more
for(const[n,v]of Object.entries({'Campfire Fish':10,'Venison Steak':18,'Elk Steak':32,'Bear Steak':24,'Fried Mushrooms':14,'Huckleberry Pie':30}))if(ITEMS[n]){ITEMS[n].sell=ITEMS[n].sell||v;ITEMS[n].dish=1}

/* ---------- sell prices ---------- */
function skillSellMult(n){const it=ITEMS[n]||{};let m=1;
  if(it.dish)m*=1+.05*(L_('Cooking')-1)+(L_('Cooking')>=6?.25:0);
  if(it.craft)m*=(1+.04*(L_('Woodcraft')-1))*(cabinHas('shop')?1.15:1);
  if(/(Head|Hide|Pelt)$/.test(n)&&L_('Hunting')>=9)m*=2;
  if(it.crop&&lv('Gardening')>=10)m*=1.25;
  return m*coolerMult(n)}

/* ---------- fishing ---------- */
function fishRareMult(diff){const l=L_('Fishing');return diff>=.6?1+.08*(l-1)+(l>=5?.3:0)+(l>=9?.6:0):1}
function fishBiteMult(){const l=L_('Fishing');return(1+.06*(l-1))*(l>=6?1.15:1)}
function fishSizeK(){const l=L_('Fishing'),e=1.6-(l>=3?.35:0)-(l>=7?.4:0)-.02*(l-1);return Math.pow(rnd(),e)}
// Returns the item name you take home and a note for the catch card
function fishPrize(name,k){const l=L_('Fishing');
  if(l>=10&&k>.985&&ITEMS['Record '+name])return{item:'Record '+name,note:'A record fish! Folks\'ll talk about this one for years. Worth 10x.'};
  if(l>=4&&k>.85&&ITEMS['Trophy '+name])return{item:'Trophy '+name,note:'Trophy fish. Worth 3x at the store.'};
  return{item:name,note:''}}
function fishDouble(){const l=L_('Fishing');return l>=8&&rnd()<(l>=10?.15:.1)}

/* ---------- hunting ---------- */
function huntTrophy(k,s){const l=L_('Hunting');if(k!=='deer'&&k!=='elk')return s;
  if(s.buck){const up=(l>=4&&rnd()<.6?1:0)+(l>=7&&rnd()<.6?1:0);s.pts=Math.min(k==='elk'?8:6,s.pts+up)}
  s.lb=Math.round(s.lb*(1+.025*(l-1)*(s.buck?1:.5)));return s}
function huntMeatBonus(){const l=L_('Hunting');return(l>=5?1:0)+(l>=8?1:0)}
function huntRecord(a){if(L_('Hunting')<10||!a.buck)return;if(a.pts>=(a.k==='elk'?7:5)){S.money+=500;sfx.goal();setTimeout(()=>toast('That rack makes the record book! The Pope and Young folks wire you a $500 bounty.'),2600)}}

/* ---------- tracking ---------- */
function trackChains(){const l=L_('Tracking');return 3+(l>=3?1:0)+(l>=8?1:0)}
function trackTrophy(a){if(L_('Tracking')<7||a.trophied)return;a.trophied=1;if(a.k==='deer'||a.k==='elk'){if(!a.buck){a.buck=true;a.pts=a.k==='elk'?5:2}a.pts=Math.min(a.k==='elk'?8:6,a.pts+1)}a.lb=Math.round(a.lb*1.15)}
function signReach(){return L_('Tracking')>=5?1.35:.85}
function signExtra(){return(L_('Tracking')>=9?1:0)+(cabinHas('tower')?1:0)}
function signGain(){if(L_('Tracking')>=10&&rnd()<.25){setTimeout(()=>toast('Real fresh sign. That one counts double.'),900);return 2}return 1}
function trackCam(){return(L_('Tracking')>=10?.1:0)+camChance()}

/* ---------- foraging ---------- */
const RARE_MUSH=new Set(['Morel','King Bolete','Matsutake','Chanterelle']);
function pickMush(tbl){const l=L_('Foraging'),b=1+(l>=5?.8:0)+(l>=9?1.2:0);const w=tbl.map(([m,p])=>[m,p*(RARE_MUSH.has(m)?b:1)]);let tot=0;for(const x of w)tot+=x[1];let r=rnd()*tot;for(const[m,p]of w){if(r<p)return m;r-=p}return w[0][0]}
function forageSpawn(){return L_('Foraging')>=4?4:0}
function forageExtra(){const l=L_('Foraging');return(l>=3?1:0)+(l>=7?1:0)}
function forageLuck(n){if(L_('Foraging')>=10&&rnd()<.25){setTimeout(()=>toast('Forager\'s luck! Double haul.'),600);return n*2}return n}
function forageTruffle(){if(L_('Foraging')>=8&&season()!=='Summer'&&rnd()<.2){give('Oregon White Truffle');setTimeout(()=>toast('Wait, what\'s this under the duff? An Oregon white truffle! Restaurants pay big.'),700)}}
function shedElk(){return L_('Foraging')>=6?.55:.35}
function shedExtra(){return L_('Foraging')>=6?2:0}

/* ---------- woodcraft: workbench ---------- */
const CRAFTS=[['Walking Stick',2,2],['Carved Bird',5,3],['Cedar Bench',5,8],['Canoe Paddle',6,4],['Chainsaw Bear',7,12],['Rocking Chair',8,10],['Log Furniture Set',9,25],['Bigfoot Carving',10,20]];
function woodChopCount(){const l=L_('Woodcraft');return 2+(l>=6?1:0)+(l>=9?1:0)}
function workbench(){
  const l=L_('Woodcraft'),m=L_('Mechanics');
  let h=`<h2>Workbench</h2><p class=sub>Turn firewood into somethin\' folks'll pay for. Better Woodcraft, better prices. You have ${inv('Firewood')} firewood.</p><h3>Woodshop</h3>`;
  for(const[n,need,wood]of CRAFTS){const ok=l>=need&&inv('Firewood')>=wood;h+=`<div class=row><div><b>${esc(n)}</b><small>${wood} firewood · sells about $${sellPrice(n,'Cougar')}${l<need?` · needs Woodcraft ${need}`:''}</small></div><div class=r><button class=btn data-a=craft data-v="${esc(n)}" ${ok?'':'disabled'}>Make it</button></div></div>`}
  h+='<div class=btns><button class=btn data-a=upg>Upgrades: gear, leather, lumber, bait</button></div><h3>Garage</h3>';
  if(!S.up.sled)h+=`<div class=row><div><b>Rebuild an old snowmobile</b><small>$400 in parts. In winter you ride it instead of the truck: fast over snow, through the woods and on the trails.${m<7?` Needs Mechanics 7 (you\'re ${m}).`:''}</small></div><div class=r><button class=btn data-a=sled ${m>=7&&S.money>=400?'':'disabled'}>Build it</button></div></div>`;
  else h+=`<div class=row><div><b>Snowmobile</b><small>${S.sledOff?'Parked. You\'ll drive the truck this winter.':'Ready. In winter you ride it instead of the truck.'}</small></div><div class=r><button class=btn data-a=sledt>${S.sledOff?'Ride it in winter':'Park it'}</button></div></div>`;
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{upg:()=>upgradesTab(),craft:n=>{const c=CRAFTS.find(x=>x[0]===n);if(!c||l<c[1]||inv('Firewood')<c[2])return;if(!useEnergy(6))return;give('Firewood',-c[2]);give(n);xp('Woodcraft',8+c[2]*2);S.time+=(30+c[2]*5)*(cabinHas('shop')?.5:1);sfx.goal();toast(`You made a ${n}. Darlene and the town markets buy 'em.`);workbench()},
    sled:()=>{if(m<7||S.money<400)return;S.money-=400;S.up.sled=1;xp('Mechanics',40);sfx.goal();toast('She runs! Smokes like a tire fire, but she runs. You\'ll ride it come winter.');workbench()},
    sledt:()=>{S.sledOff=!S.sledOff;hudCache='';workbench()}});
}

/* ---------- cooking: recipes ---------- */
const MUSHES=['Morel','Oyster Mushroom','Chanterelle','King Bolete','Matsutake'];
const RECIPES=[
  {out:'Venison Stew',lv:3,need:[['Venison',1],['any mushroom',1]]},
  {out:'Huckleberry Pie',lv:4,need:[['Huckleberries',10]]},
  {out:'Cedar-Plank Salmon',lv:5,need:[['Chinook Salmon',1],['Firewood',1]]},
  {out:'Elk Chili',lv:7,need:[['Elk Meat',1],['Canned Chili',1]]},
  {out:'Morel Steelhead',lv:8,need:[['Steelhead',1],['Morel',1]]},
  {out:"Dale's Famous Feast",lv:10,need:[['Elk Meat',1],['Chinook Salmon',1],['Matsutake',1],['Huckleberry Pie',1]]}
];
const haveIng=([n,q])=>n==='any mushroom'?MUSHES.reduce((a,m)=>a+inv(m),0)>=q:inv(n)>=q;
function useIng([n,q]){if(n==='any mushroom'){for(const m of MUSHES)while(q>0&&inv(m)){give(m,-1);q--}return}give(n,-q)}
function recipesHTML(){const l=L_('Cooking');return'<h3>Recipes</h3>'+RECIPES.map((r,i)=>`<div class=row><div><b>${esc(r.out)}</b><small>${r.need.map(([n,q])=>`${q} ${esc(n)}`).join(' + ')} · +${ITEMS[r.out].en} energy · sells about $${sellPrice(r.out,'Cougar')}${l<r.lv?` · needs Cooking ${r.lv}`:''}</small></div><div class=r><button class=btn data-a=rec data-v=${i} ${l>=r.lv&&r.need.every(haveIng)?'':'disabled'}>Cook it</button></div></div>`).join('')}
function cookRecipe(i){const r=RECIPES[+i];if(!r||L_('Cooking')<r.lv||!r.need.every(haveIng))return;r.need.forEach(useIng);give(r.out);xp('Cooking',15+r.lv*4);S.time+=30;sfx.goal();toast(`${r.out}, comin\' right up.`)}
function cookFestBonus(){return L_('Cooking')>=9?30:0}

/* ---------- mechanics ---------- */
const sledOn=()=>!!(S&&S.up&&S.up.sled&&!S.sledOff&&act()!==1&&season()==='Winter');
function truckMax(max,mud,road){const l=L_('Mechanics');if(deepSnow(pl.x,pl.y)&&!road)max*=sledOn()?1.15:.45;if(sledOn())max=Math.max(max,road?11:9.5);if(mud&&l>=4)max*=1.2;if(l>=9)max*=1.1;return max}
function gasMult(){return(L_('Mechanics')>=8?.85:1)*(sledOn()?.7:1)*(cabinHas('garage')?.9:1)}
function gasPriceMult(){return L_('Mechanics')>=5?.8:1}
function mudPay(){return L_('Mechanics')>=6?20:10}
function wrenchPay(){const l=L_('Mechanics');return(15+10*l)*(l>=10?2:1)}
function wrenchRow(){if(act()===1||L_('Mechanics')<3)return'';const done=S.wrenchDay===S.day;return`<div class=row><div><b>Wrench on somebody\'s rig</b><small>${done?'You already turned wrenches today.':'Two hours of work. Pay grows with Mechanics.'}</small></div><div class=r><span class=price>$${wrenchPay()}</span><button class=btn data-a=wrench ${done?'disabled':''}>Work</button></div></div>`}
function doWrench(town){if(S.wrenchDay===S.day||!useEnergy(10))return;S.wrenchDay=S.day;const pay=wrenchPay();S.money+=pay;give('Scrap Parts',1+(rnd()<.5?1:0));S.time+=120;xp('Mechanics',20);addRep(town,4);sfx.pick();toast(pick(['Busted alternator. Fixed. +$','Swapped a fuel pump in the rain. +$','Somebody put diesel in a gas truck. +$'])+pay)}
function drawSled(sx,sy,h){
  const g=pc,f=Math.cos(h)<0?-1:1;g.save();g.translate(sx,sy);g.scale(f*p,p);
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(0,-.5,13,2.2,0,0,7);g.fill();
  g.strokeStyle='#222';g.lineWidth=1;g.beginPath();g.moveTo(-10,-1);g.lineTo(8,-1);g.quadraticCurveTo(12,-1,12,-4);g.stroke();
  g.fillStyle='#2a2a2a';g.fillRect(-11,-6,12,4);
  g.fillStyle='#c8322a';g.beginPath();g.moveTo(-4,-6);g.lineTo(11,-5);g.quadraticCurveTo(13,-8,9,-10);g.lineTo(-1,-10);g.closePath();g.fill();
  g.fillStyle='#8fb6c8';g.beginPath();g.moveTo(5,-10);g.lineTo(8,-15);g.lineTo(9.5,-10);g.closePath();g.fill();
  g.fillStyle='#1a1a1a';g.fillRect(-9,-9,9,3);
  const lk=S.look||{},o=OUTFITS[lk.outfit]||OUTFITS.flannel;g.fillStyle=o.pants||'#3f5c86';g.fillRect(-6,-12,5,4);g.fillStyle=o.shirt;g.fillRect(-6,-19,5,7);g.fillStyle='#e3b08a';g.beginPath();g.arc(-3.5,-21,2.2,0,7);g.fill();g.fillStyle=(HATS[lk.hat]||HATS.cap).col;g.fillRect(-6,-24,5,2);
  g.restore();
}
