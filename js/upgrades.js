// Upgrades: every tool and piece of gear has tiers, and food, bait, ammo and materials can be refined into better versions.
// Each upgrade needs a skill level, money and materials you gather. Materials: Tanned Leather, Seasoned Lumber, Scrap Parts,
// plus hides, antler sheds and the like from the woods.

/* ---------- materials ---------- */
Object.assign(ITEMS,{
  'Scrap Parts':{buy:[25,1],sell:10,desc:'Bolts, wire and old truck bits. Wrench jobs pay some in parts.'},
  'Tanned Leather':{sell:30},'Elk Leather':{sell:85},'Bear Rug':{sell:260},'Seasoned Lumber':{sell:22},
  'Nightcrawlers':{sell:1,desc:'Fat worms. Fish bite faster.'},'Salmon Roe':{sell:3,desc:'The best bait there is. Big, rare fish go for it.'},
  'Premium Ammo':{sell:2},'Match Ammo':{sell:4},
  'Maple Bars':{en:30,sell:4,desc:'Squatch bait. He likes these better.'},'Huckleberry Fritters':{en:40,sell:8,desc:'Squatch bait. He can\'t resist.'},
  'Huckleberry Flapjacks':{en:45,sell:12},'Gourmet Trail Mix':{en:35,sell:10},'Camp Espresso':{en:30,sell:6},
  'Dried Morels':{sell:70},'Canned Salmon':{sell:170},'Antler Chandelier':{sell:620,craft:1}
});

/* ---------- gear tiers ---------- */
// tier 0 is what you start with (or nothing). Each tier: [name, skill, level, money, materials, what it does]
const GEAR_TIERS={
  rod:{label:'Fishing rod',legacy:'rod',tiers:[['Starter rod'],['Ultralight rod','Fishing',1,60,[],'Bigger catch zone.'],['Graphite rod','Fishing',4,250,[['Deer Shed',1],['Tanned Leather',1]],'Bigger catch zone, faster bites.'],['Custom fly rod','Fishing',7,900,[['Elk Shed',1],['Seasoned Lumber',2]],'Biggest catch zone, fastest bites, rare fish bite more.']]},
  rifle:{label:'Rifle',tiers:[['Dale\'s old .30-30'],['Scoped .270','Hunting',3,350,[['Tanned Leather',1]],'Bigger kill zone, animals spook less.'],['7mm Magnum','Hunting',6,900,[['Elk Hide',1],['Scrap Parts',2]],'Much bigger kill zone, animals spook less.'],['Custom long-range rifle','Hunting',9,2200,[['Elk Shed',1],['Seasoned Lumber',3],['Scrap Parts',3]],'Biggest kill zone. Dead-on from way out.']]},
  camera:{label:'Camera',tiers:[['Disposable camera'],['Point-and-shoot','Photography',2,150,[['Scrap Parts',1]],'Steadier frame, better photos, sharper squatch shots from farther.'],['DSLR','Photography',5,600,[['Scrap Parts',2],['Tanned Leather',1]],'Much steadier, better photos, clear squatch shots from farther.'],['Mirrorless with telephoto','Photography',8,1800,[['Scrap Parts',4]],'Rock steady. Clear squatch shots from way out.']]},
  axe:{label:'Axe',legacy:'axe',tiers:[['No axe'],['Felling axe','Woodcraft',1,25,[],'Chop trees for firewood.'],['Double-bit axe','Woodcraft',3,150,[['Seasoned Lumber',2]],'One less swing per tree.'],['Chainsaw','Woodcraft',5,700,[['Scrap Parts',3],['Gas Can',2]],'Drops a tree in one pull, plus an extra firewood.']]},
  lantern:{label:'Light',legacy:'lantern',tiers:[['Flashlight'],['Lantern','Outdoors',1,35,[],'Light up more of the woods. Opens Ape Cave.'],['LED headlamp','Outdoors',3,90,[['Scrap Parts',1]],'Lights up a lot more at night.'],['Spotlight','Outdoors',6,350,[['Scrap Parts',2]],'Turns night into day around you.']]},
  truck:{label:'Truck',legacy:'lift',tiers:[['Stock truck'],['6-inch lift kit','Mechanics',1,120,[],'Faster in the mud, more mud cred.'],['Mud tires','Mechanics',4,800,[['Scrap Parts',2]],'Faster in mud and through the woods.'],['Rebuilt V8','Mechanics',7,2500,[['Scrap Parts',5]],'Faster everywhere.']]},
  canoe:{label:'Canoe',tiers:[['Aluminum canoe'],['Kevlar canoe','Outdoors',4,600,[['Seasoned Lumber',2]],'Paddles faster.'],['Cedar-strip canoe','Outdoors',7,1400,[['Seasoned Lumber',6],['Canoe Paddle',1]],'Paddles fastest. A beauty.']]},
  cam:{label:'Trail cams',tiers:[['Basic trail cams'],['Cellular trail cams','Tracking',4,250,[['Trail Cam',1],['Scrap Parts',1]],'Catch more at night.'],['Thermal trail cams','Tracking',7,700,[['Trail Cam',1],['Scrap Parts',3]],'Catch a lot more at night.']]},
  ice:{label:'Cooler',legacy:'ice',tiers:[['No cooler'],['Ice chest','Fishing',1,40,[],'Raw fish and meat don\'t spoil overnight.'],['Rotomolded cooler','Fishing',3,250,[['Scrap Parts',1]],'Raw fish and meat stay so fresh they sell for 10% more.'],['Chest freezer','Cooking',5,800,[['Scrap Parts',3]],'Raw fish and meat sell for 20% more.']]}
};
function tierOf(id){const G=GEAR_TIERS[id];const t=(S&&S.gear&&S.gear[id])||0;return Math.max(t,G.legacy&&S&&S.up&&S.up[G.legacy]?1:0)}
function hasMats(m){return m.every(([n,q])=>inv(n)>=q)}
function canTier(id){const G=GEAR_TIERS[id],t=tierOf(id),nx=G.tiers[t+1];return nx&&lv(nx[1])>=nx[2]&&S.money>=nx[3]&&hasMats(nx[4])}
function buyTier(id){if(!canTier(id))return;const G=GEAR_TIERS[id],t=tierOf(id)+1,nx=G.tiers[t];S.money-=nx[3];for(const[n,q]of nx[4])give(n,-q);S.gear=S.gear||{};S.gear[id]=t;if(G.legacy)S.up[G.legacy]=1;xp(nx[1],20+t*15);sfx.goal();toast(`New ${nx[0]}! ${nx[5]}`);hudCache='';if(typeof updHotbar==='function')updHotbar()}

/* ---------- gear effects (called from the game code) ---------- */
function rodZone(){return[.24,.32,.36,.4][tierOf('rod')]}
function rodBite(){return[1,1,1.12,1.25][tierOf('rod')]}
function rodRare(diff){return tierOf('rod')>=3&&diff>=.6?1.3:1}
function rifleSpook(){return 1-.06*tierOf('rifle')}
function camTier(){return tierOf('camera')}
function camShake(){return[1,.8,.6,.4][camTier()]}
function camQuality(){return[0,.3,.6,.9][camTier()]}
function camClear(){return 5.2+1.2*camTier()}
function camBlurry(){return 8+1.5*camTier()}
function chopSwings(){const base=lv('Woodcraft')>=4?2:3,t=tierOf('axe');return t>=3?1:Math.max(1,base-(t>=2?1:0))}
function axeBonus(){return tierOf('axe')>=3?1:0}
function lightR(fp){const t=tierOf('lantern');return fp?[3.6,6,7.5,9][t]:[3.2,5,6,7][t]}
// How much your own light cuts the dark at its center (1 would be daylight). Night always shows.
function lightStr(){return[.55,.62,.66,.7][tierOf('lantern')]}
function truckTier(max,mud,rough){const t=tierOf('truck');if(t>=2&&(mud||rough))max*=1.15;if(t>=3)max*=1.12;return max}
function canoeSpeed(){return[3.3,4.1,4.8][tierOf('canoe')]}
function camChance(){return[0,.06,.12][tierOf('cam')]}
function coolerMult(n){const t=tierOf('ice'),it=ITEMS[n]||{};if(t<2||!(it.fish||/^(Venison|Elk Meat|Bear Meat|Squirrel Meat|Turkey Meat|Duck Meat|Trophy |Record )/.test(n)))return 1;return t>=3?1.2:1.1}

/* ---------- bait, ammo and squatch bait: use the best you've got ---------- */
const BAITS=['Salmon Roe','Nightcrawlers','Worms'],AMMOS=['Match Ammo','Premium Ammo','Ammo'],DONUTS=['Huckleberry Fritters','Maple Bars','Donuts'];
const best=list=>list.find(n=>inv(n)>0)||null;
function bestBait(){return best(BAITS)}
function baitSpeed(b){return b==='Salmon Roe'?1.4:b==='Nightcrawlers'?1.2:1}
function baitRare(b,diff){return b==='Salmon Roe'&&diff>=.6?1.6:1}
function bestAmmo(){return best(AMMOS)}
function gunHB(a){if(a==='Shotgun Shells')return 1.1;if(a==='.22 Rounds')return 1.05;if(a==='Broadhead Arrows')return 1.3;if(a==='Arrows')return 1.12;return([1,1.15,1.3,1.5][tierOf('rifle')])*(a==='Match Ammo'?1.25:a==='Premium Ammo'?1.12:1)}
function bestDonut(){return best(DONUTS)}
function baitPull(k){return k==='Huckleberry Fritters'?.3:k==='Maple Bars'?.15:0}

/* ---------- refine: better versions of food, bait, ammo and materials ---------- */
// [makes, how many, skill, level, money, inputs, what it's for]
const REFINE=[
  ['Nightcrawlers',5,'Fishing',2,0,[['Worms',10]],'Bait: fish bite faster than on worms.'],
  ['Salmon Roe',5,'Fishing',5,0,[['Chinook Salmon',1]],'Best bait: fastest bites, rare fish bite more.'],
  ['Premium Ammo',10,'Hunting',3,30,[['Ammo',10]],'Bigger kill zone.'],
  ['Match Ammo',10,'Hunting',6,60,[['Premium Ammo',10],['Scrap Parts',1]],'Biggest kill zone.'],
  ['Maple Bars',2,'Cooking',2,6,[['Donuts',2]],'Squatch bait: draws him in more than donuts.'],
  ['Huckleberry Fritters',2,'Cooking',5,0,[['Maple Bars',2],['Huckleberries',5]],'Best squatch bait.'],
  ['Tanned Leather',1,'Hunting',2,10,[['Deer Hide',1]],'Material for gear. Sells for more than a raw hide.'],
  ['Elk Leather',1,'Hunting',4,20,[['Elk Hide',1]],'Sells for way more than a raw hide.'],
  ['Bear Rug',1,'Hunting',6,40,[['Bear Hide',1]],'Sells big.'],
  ['Seasoned Lumber',1,'Woodcraft',2,0,[['Firewood',4]],'Material for gear and boats.'],
  ['Antler Chandelier',1,'Woodcraft',7,0,[['Elk Shed',3],['Seasoned Lumber',2]],'Sells for a fortune.'],
  ['Huckleberry Flapjacks',1,'Cooking',2,0,[['Flapjacks',1],['Huckleberries',3]],'More energy than plain flapjacks.'],
  ['Camp Espresso',1,'Cooking',3,0,[['Coffee',2]],'More energy than coffee.'],
  ['Gourmet Trail Mix',1,'Foraging',3,0,[['Trail Mix',1],['Huckleberries',3]],'More energy than trail mix.'],
  ['Dried Morels',1,'Foraging',4,0,[['Morel',3]],'Sells for more than fresh.'],
  ['Canned Salmon',1,'Cooking',6,5,[['Smoked Salmon',1]],'Sells for more than smoked.']
];
function canRefine(r){return lv(r[2])>=r[3]&&S.money>=r[4]&&hasMats(r[5])}
function doRefine(i){const r=REFINE[+i];if(!r||!canRefine(r))return;S.money-=r[4];for(const[n,q]of r[5])give(n,-q);give(r[0],r[1]);xp(r[2],6+r[3]*2);S.time+=15;sfx.pick();toast(`Made ${r[1]} ${r[0]}.`)}

/* ---------- the Upgrades screen ---------- */
const matTxt=m=>m.map(([n,q])=>`<span style="opacity:${inv(n)>=q?1:.6}">${q} ${esc(n)} (${inv(n)})</span>`).join(', ');
function upgradesTab(sec){
  sec=sec||'gear';let h=menuTabs('upgrades')+`<h2>Upgrades</h2><p class=sub>Better gear and better goods. Each needs a skill level, money and materials. You have $${S.money}.</p><div class=chips><button class="btn${sec==='gear'?' on':''}" data-a=sec data-v=gear>Gear</button><button class="btn${sec==='refine'?' on':''}" data-a=sec data-v=refine>Food, bait and materials</button></div>`;
  if(sec==='gear')for(const[id,G]of Object.entries(GEAR_TIERS)){const t=tierOf(id),nx=G.tiers[t+1];
    h+=`<div class=row><div><b>${esc(G.label)}: ${esc(G.tiers[t][0])}</b><small>Tier ${t} of ${G.tiers.length-1}${nx?` · Next: ${esc(nx[0])}. ${esc(nx[5])}<br>Needs ${esc(nx[1])} ${nx[2]} (you\'re ${lv(nx[1])})${nx[4].length?' · '+matTxt(nx[4]):''}`:' · Maxed out'}</small></div><div class=r>${nx?`<span class=price>$${nx[3].toLocaleString()}</span><button class=btn data-a=tier data-v=${id} ${canTier(id)?'':'disabled'}>Upgrade</button>`:'<span class=price>Best</span>'}</div></div>`}
  else REFINE.forEach((r,i)=>{h+=`<div class=row><div><b>${esc(r[0])}${r[1]>1?' x'+r[1]:''}</b><small>${esc(r[6])}<br>${matTxt(r[5])}${r[4]?` · $${r[4]}`:''} · ${esc(r[2])} ${r[3]}${lv(r[2])<r[3]?` (you\'re ${lv(r[2])})`:''}</small></div><div class=r><button class=btn data-a=ref data-v=${i} ${canRefine(r)?'':'disabled'}>Make</button></div></div>`});
  h+='<p class=sub>Materials: tan hides and season firewood here. Scrap parts come from wrench jobs, or Darlene sells \'em.</p><div class=btns><button class="btn hot" data-a=close>Back to the woods</button></div>';
  openModal(h,{tab:t=>openMenu(t),sec:s=>upgradesTab(s),tier:id=>{buyTier(id);upgradesTab('gear')},ref:i=>{doRefine(i);upgradesTab('refine')}});
}
