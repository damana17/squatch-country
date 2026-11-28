// Entrepreneur skill, owned businesses (tavern -> general store -> lodge) with upgrades, and cabin add-ons.
SKILLS.push('Entrepreneur');
PERK.Entrepreneur='Own businesses, earn more from them, buy bigger ones';
SKILL_PERKS.Entrepreneur=[[2,'Business income +5% per level'],[3,'Upgrades cost 10% less'],[4,'Buy the Cougar Store from Darlene'],[5,'Second-tier upgrades'],[6,'Upgrades cost 20% less'],[7,'Buy the Mt. Adams Lodge'],[8,'Top-tier upgrades'],[9,'Business income +10% more'],[10,'Tycoon: every business earns 25% more']];

/* ---------- businesses ---------- */
const BUSINESS={
  tavern:{name:'Lava Rock Tavern',town:'Cougar',cost:6000,ent:1,base:160,upkeep:40,
    pitch:'Hank\'s been tendin\' this bar thirty years and his knees are done. He\'ll sell it to somebody who\'ll keep the Rainier cold.',
    ups:[['jukebox','Jukebox',400,1,15,'Old country on 45s. Folks stay for one more.'],['pool','Pool table',800,1,22,'Quarters add up.'],['kitchen','Bar kitchen',2000,2,45,'Burgers, fries and a fish fry on Fridays.'],['patio','Patio and fire pit',1500,3,35,'Summer nights out back under the stars.'],['stage','Live music stage',3000,5,60,'Local bands every weekend.'],['brewery','Brewhouse',6000,6,110,'Brew your own Squatch Stout and sell kegs up and down the river.'],['rooms','Rooms upstairs',5000,8,90,'Four rooms for folks who shouldn\'t drive home.']]},
  store:{name:'Cougar Store',town:'Cougar',cost:15000,ent:4,need:'tavern',base:300,upkeep:80,
    pitch:'Darlene wants to retire to Arizona. She\'ll sell you the store if you promise to keep stockin\' the good jerky. She\'ll stay on and run the till.',
    ups:[['tackle','Bait and tackle counter',1500,4,40,'Fresh bait, local flies, fishin\' licenses.'],['espresso','Espresso stand',2500,4,55,'A coffee shop in the corner. Loggers love a mocha.'],['books','Book nook',2000,5,35,'Used paperbacks, trail guides and Bigfoot books.'],['gift','Bigfoot gift shop',3500,5,70,'T-shirts, casts of footprints, your photos on postcards.'],['rental','Outfitter and rentals',5000,6,90,'Rent out bikes, kayaks, skis and snowshoes.'],['pumps','New gas pumps',4000,7,80,'More pumps, and gas at the Cougar Store costs you 25% less.'],['deli','Deli and bakery',4500,8,85,'Huckleberry pie by the slice. Lines out the door.']]},
  lodge:{name:'Mt. Adams Lodge',town:'Trout Lake',cost:40000,ent:7,need:'store',base:650,upkeep:200,
    pitch:'The owners are movin\' to Bend. Thirty rooms, a view of Mt. Adams, and a boiler older than you. You sleep here free once it\'s yours.',
    ups:[['hottub','Hot tubs',5000,7,90,'Steam under the stars with the mountain in view.'],['restaurant','Restaurant',9000,7,160,'Elk steaks and huckleberry everything.'],['spa','Sauna and spa',8000,8,140,'Folks drive up from Portland for this.'],['tours','Guide desk',6000,8,110,'Book hikes, fishin\' trips and Bigfoot tours from the lobby.'],['wing','New guest wing',15000,8,260,'Twenty more rooms.'],['shuttle','Ski and snowmobile shuttle',10000,9,170,'Pays double in winter.'],['events','Wedding and event barn',14000,10,240,'Big weekends, big money.']]}
};
const BIZ_ORDER=['tavern','store','lodge'];
const ENT=()=>lv('Entrepreneur');
function owns(id){return!!(S&&S.biz&&S.biz[id])}
function bizUps(id){S.bizUp=S.bizUp||{};return S.bizUp[id]=S.bizUp[id]||{}}
function upCost(c){const e=ENT();return Math.round(c*(e>=6?.8:e>=3?.9:1))}
function bizMult(){const e=ENT();return(1+.05*(e-1))*(e>=9?1.1:1)*(e>=10?1.25:1)}
function bizSeason(id){const s=season();if(id==='lodge')return{Summer:1.3,Winter:1.2,Spring:.9,Fall:1}[s];if(id==='store')return s==='Summer'?1.2:s==='Winter'?.85:1;return 1}
function bizIncome(id,rand){const B=BUSINESS[id],u=bizUps(id);let inc=B.base;for(const[k,,,,v]of B.ups)if(u[k])inc+=k==='shuttle'&&season()==='Winter'?v*2:v;
  const repF=.8+rep(B.town)/250,f=festToday(),fest=f&&f.town===B.town?1.5:1;
  return Math.round(inc*bizMult()*repF*bizSeason(id)*fest*(rand?rr(.85,1.15):1))}
// Daily payout, called from the morning report
function bizDay(){
  if(act()===1)return'';const lines=[];let tot=0;
  for(const id of BIZ_ORDER)if(owns(id)){const inc=bizIncome(id,1),net=inc-BUSINESS[id].upkeep;tot+=net;lines.push(`${BUSINESS[id].name}: $${inc} in, $${BUSINESS[id].upkeep} out`)}
  if(cabinHas('guest')){const g=Math.round(45*bizMult()*(season()==='Summer'?1.3:1));tot+=g;lines.push(`Guest cabin rented: $${g}`)}
  if(cabinHas('garden')){stash('Garden Veggies',4);lines.push('Greenhouse: 4 garden veggies')}
  if(!lines.length)return'';S.money+=tot;if(tot>0)xp('Entrepreneur',tot/8);S.bizLog=(S.bizLog||[]).concat([{day:S.day,net:tot}]).slice(-14);
  return`\nBusiness: ${tot>=0?'+':'-'}$${Math.abs(tot)}. `+lines.join('; ')+'.'}
function bizNeedText(id){const B=BUSINESS[id];if(owns(id))return'';const bits=[];if(B.need&&!owns(B.need))bits.push(`own the ${BUSINESS[B.need].name} first`);if(ENT()<B.ent)bits.push(`Entrepreneur ${B.ent} (you\'re ${ENT()})`);return bits.join(', ')}
function canBuy(id){const B=BUSINESS[id];return!owns(id)&&(!B.need||owns(B.need))&&ENT()>=B.ent&&S.money>=B.cost}
function buyBiz(id){if(!canBuy(id))return;const B=BUSINESS[id];S.money-=B.cost;S.biz=S.biz||{};S.biz[id]=1;xp('Entrepreneur',120);addRep(B.town,10);sfx.goal();
  cutscene([{who:B.name,text:id==='tavern'?'Hank slides the keys across the bar. "Rainier\'s cold, the ice machine\'s moody, and Dale\'s got a tab. Good luck, boss."':id==='store'?'Darlene hands you the keys and a jar of jerky. "Don\'t you dare change the coffee." She\'s at the till the next morning anyway.':'The old owners toast you in the lobby. The mountain glows pink out the big windows. Thirty rooms, and every one of \'em is yours.'},{text:'It\'s yours. It earns every mornin\'. Add on to it from the Business tab in the menu.'}],()=>bizMenu(id))}
function buyUp(id,k){const B=BUSINESS[id],U=B.ups.find(x=>x[0]===k),u=bizUps(id);if(!U||u[k]||ENT()<U[3])return;const c=upCost(U[2]);if(S.money<c)return;S.money-=c;u[k]=1;xp('Entrepreneur',25+c/80);addRep(B.town,3);sfx.goal();toast(`${U[1]} is open for business.`);bizMenu(id)}
function bizRow(id){if(act()===1)return'';const B=BUSINESS[id];return`<div class=row><div><b>${owns(id)?'Run your '+esc(B.name):'Buy the '+esc(B.name)}</b><small>${owns(id)?`Makes about $${bizIncome(id)-B.upkeep} a day`:`$${B.cost.toLocaleString()}${bizNeedText(id)?' · needs '+bizNeedText(id):''}`}</small></div><div class=r><button class=btn data-a=biz>${owns(id)?'Open':'Talk'}</button></div></div>`}
function bizMenu(id){
  const B=BUSINESS[id],e=ENT();let h=`<h2>${esc(B.name)}</h2>`;
  if(!owns(id)){h+=`<p class=sub>${esc(B.pitch)}</p><dl class=stats><dt>Price</dt><dd>$${B.cost.toLocaleString()}</dd><dt>Earns about</dt><dd>$${bizIncome(id)-B.upkeep} a day to start</dd><dt>Needs</dt><dd>${esc(bizNeedText(id)||'Nothin\' else. Just the money.')}</dd></dl><div class=btns><button class="btn hot" data-a=buy ${canBuy(id)?'':'disabled'}>Buy it</button><button class=btn data-a=all>All businesses</button><button class=btn data-a=close>Not yet</button></div>`;
    return openModal(h,{buy:()=>buyBiz(id),all:()=>businessTab()})}
  const u=bizUps(id);h+=`<p class=sub>${esc(B.town)} · earns about <b>$${bizIncome(id)}</b> a day, costs $${B.upkeep} to run. Income grows with Entrepreneur, ${esc(B.town)}\'s trust in you, the season and festivals.</p><h3>Add on</h3>`;
  for(const[k,n,c,need,v,d]of B.ups)h+=`<div class=row><div><b>${esc(n)}</b><small>${esc(d)} +$${Math.round(v*bizMult())}/day${!u[k]&&e<need?` · needs Entrepreneur ${need}`:''}</small></div><div class=r>${u[k]?'<span class=price>Built</span>':`<span class=price>$${upCost(c).toLocaleString()}</span><button class=btn data-a=up data-v=${k} ${e>=need&&S.money>=upCost(c)?'':'disabled'}>Build</button>`}</div></div>`;
  h+='<div class=btns><button class=btn data-a=all>All businesses</button><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{up:k=>buyUp(id,k),all:()=>businessTab()});
}
function businessTab(){
  let h=menuTabs('business')+`<h2>Business</h2><p class=sub>Entrepreneur level ${ENT()}. Start with the tavern, work up to the general store, then the lodge. Every one earns each mornin\'.</p>`;
  const log=S.bizLog||[];if(log.length)h+=`<p>Last ${log.length} days: <b>$${log.reduce((a,x)=>a+x.net,0).toLocaleString()}</b> from business.</p>`;
  for(const id of BIZ_ORDER){const B=BUSINESS[id],n=owns(id)?B.ups.filter(x=>bizUps(id)[x[0]]).length:0;h+=`<div class=row><div><b>${esc(B.name)}</b><small>${esc(B.town)} · ${owns(id)?`Yours · ${n}/${B.ups.length} add-ons · about $${bizIncome(id)-B.upkeep}/day`:`$${B.cost.toLocaleString()}${bizNeedText(id)?' · needs '+bizNeedText(id):''}`}</small></div><div class=r><button class=btn data-a=open data-v=${id}>${owns(id)?'Manage':'Look'}</button></div></div>`}
  h+=`<h3>Your cabin</h3><p class=sub>${S.base&&S.base.cabin?`${CABIN_ADDONS.filter(a=>cabinHas(a[0])).length}/${CABIN_ADDONS.length} add-ons built. Add on from the cabin.`:'Build your cabin at camp first (Woodcraft 3, $1,500, 30 firewood).'}</p>`;
  h+='<div class=btns><button class="btn hot" data-a=close>Back to the woods</button></div>';
  openModal(h,{open:id=>bizMenu(id),tab:t=>openMenu(t)});
}
function lodgeDesk(b){say('Mt. Adams Lodge',owns('lodge')?'Your front desk clerk waves. "Your usual room, boss? On the house."':'The front desk clerk smiles. "Room for the night? Or are you the one askin\' about buyin\' the place?"',[[owns('lodge')?'Sleep here free':'Get a room','room'],['Talk business','biz'],['Never mind','close']],{room:()=>{closeModal();rentRoom(b,1)},biz:()=>bizMenu('lodge')});return true}

/* ---------- cabin add-ons ---------- */
// [id, name, cost, firewood, Woodcraft level, what it does]
const CABIN_ADDONS=[
  ['porch','Front porch',400,10,3,'Morning coffee on the porch. Everything costs 5% less energy.'],
  ['stove','Wood stove',600,6,3,'Cook right in the cabin, and cooked food gives 10% more energy.'],
  ['cellar','Root cellar',800,12,4,'Raw fish and meat don\'t spoil overnight.'],
  ['bunk','Bunkhouse',1500,20,4,'Room for 2 more crew.'],
  ['shop','Workshop shed',1200,15,5,'Workbench crafts sell for 15% more and take half the time.'],
  ['garage','Garage',2000,20,5,'Truck and snowmobile burn 10% less gas.'],
  ['garden','Greenhouse',1500,10,5,'Grows 4 garden veggies every day.'],
  ['hottub','Hot tub',2500,10,6,'Always wake up with full energy, even after a rough night.'],
  ['guest','Guest cabin',3000,25,6,'Rent it to tourists: about $45 a night.'],
  ['tower','Lookout tower',2000,25,7,'Spot more squatch sign: one extra piece out there every day.']
];
ITEMS['Garden Veggies']={sell:8,en:10};
function cabinHas(k){return!!(S&&S.base&&S.base.cabin&&S.base.add&&S.base.add[k])}
function cabinAddons(){
  const b=S.base,w=lv('Woodcraft');b.add=b.add||{};
  let h=`<h2>Add on to the cabin</h2><p class=sub>Money, firewood and know-how. You have $${S.money} and ${inv('Firewood')} firewood. Woodcraft ${w}.</p>`;
  for(const[k,n,c,fw,need,d]of CABIN_ADDONS)h+=`<div class=row><div><b>${esc(n)}</b><small>${esc(d)}${!b.add[k]?` · ${fw} firewood${w<need?` · needs Woodcraft ${need}`:''}`:''}</small></div><div class=r>${b.add[k]?'<span class=price>Built</span>':`<span class=price>$${c.toLocaleString()}</span><button class=btn data-a=b data-v=${k} ${w>=need&&S.money>=c&&inv('Firewood')>=fw?'':'disabled'}>Build</button>`}</div></div>`;
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{b:k=>{const a=CABIN_ADDONS.find(x=>x[0]===k);if(!a||b.add[k]||w<a[4]||S.money<a[2]||inv('Firewood')<a[3])return;S.money-=a[2];give('Firewood',-a[3]);b.add[k]=1;xp('Woodcraft',20+a[3]*2);S.time+=120;sfx.goal();toast(`${a[1]} built. It\'s lookin\' like a real homestead.`);cabinAddons()}});
}
// Drawn with the cabin sprite: things behind it first, then things in front
function cabinBack(){
  if(cabinHas('tower')){LN('#5a3a22',.8,[[-9,21],[-6,-14]]);LN('#5a3a22',.8,[[-1,21],[-4,-14]]);LN('#5a3a22',.4,[[-8,10],[-2,4]]);LN('#5a3a22',.4,[[-2,10],[-8,4]]);RR('#7a5030',-9,-20,8,6,.5);PG('#3a3a3a',[[-10,-20],[-5,-25],[0,-20]])}
  if(cabinHas('guest')){RR('#7a5030',36,-4,13,9,.6);for(let i=0;i<3;i++)LN('#4a2e1a',.3,[[36,-1+i*2.4],[49,-1+i*2.4]]);PG('#3a3a3a',[[35,-4],[42.5,-10],[50,-4]]);RR(dark()>.3?'#ffd97a':'#a8cad8',38,-1.4,3.4,2.6,.4,0);RR('#3a2412',44,0,3,5,.4)}
}
function cabinFront(){
  if(cabinHas('stove'))E('rgba(210,210,210,.55)',25.5+Math.sin(T)*.6,-3-((T*1.4)%3),1.6,1.2,0,0);
  if(cabinHas('bunk')){RR('#7a5030',-12,12,12,9.4,.8);for(let i=0;i<3;i++)LN('#4a2e1a',.35,[[-12,14+i*2.2],[0,14+i*2.2]]);PG('#3a3a3a',[[-13,12],[-6,6],[1,12]]);RR(dark()>.3?'#ffd97a':'#a8cad8',-9,14,4,3,.4,0)}
  if(cabinHas('shop')){RR('#8a6a42',-24,13,10,8.4,.6);PG('#4a4a4a',[[-25,13],[-19,9],[-13,13]]);RR('#3a2412',-21,16,4,5.4,.3);LN('#c8c8c8',.4,[[-23,15],[-22,14]])}
  if(cabinHas('garage')){RR('#6b4423',43,9,14,12.4,.6);PG('#3a3a3a',[[42,9],[50,4],[58,9]]);RR('#9a9488',45,12.6,10,8.8,.3);for(let i=0;i<4;i++)LN('#7a766a',.3,[[45,14.6+i*2],[55,14.6+i*2]])}
  if(cabinHas('porch')){RR('#8a6a42',-1,20.4,34,2.2,.4);for(const x of[0,8,24,32])LN('#5a3a22',.6,[[x,17.6],[x,20.6]]);LN('#5a3a22',.4,[[0,18.2],[12,18.2]]);LN('#5a3a22',.4,[[20,18.2],[32,18.2]])}
  if(cabinHas('cellar'))PG('#5a3a22',[[-4,22],[-1,19.4],[-1,22]]);
  if(cabinHas('garden')){RR('rgba(205,235,240,.75)',-24,23,11,6,.6);for(let i=0;i<5;i++)E('#4a8a3a',-22.5+i*2,26.6,.8,.8,0,0);LN('#8a9aa0',.3,[[-18.5,23],[-18.5,29]])}
  if(cabinHas('hottub')){E('#5a3a22',39,26,4.4,2.2);E('#7ac8d8',39,25.6,3.6,1.5,0,0);E('rgba(240,240,240,.4)',39+Math.sin(T*1.5),23-((T*1.2)%2),1.4,1,0,0)}
}
