// Character & outfits, skills, calendar, economy, crew, cabin
/* ---------- character & outfits ---------- */
const SKINS=['#f2cfaa','#e3b08a','#c48c62','#8e5c3a','#5e3c26'],HAIRS=['#2a1a10','#6b4a2b','#a8703a','#d8b060','#a0a0a0','#b8402a'];
const OUTFITS={flannel:{name:'Red flannel',shirt:'#b4352c',plaid:'#6e1c18',pants:'#3f5c86',cost:0},blueflannel:{name:'Blue flannel',shirt:'#3a5a8a',plaid:'#22385e',pants:'#3a3a3a',cost:0},camo:{name:'Hunter camo',shirt:'#5a6a3a',camo:1,pants:'#4a5530',cost:60},blaze:{name:'Blaze orange vest',shirt:'#5a5a5a',vest:'#f07a22',pants:'#3f5c86',cost:30},denim:{name:'Denim jacket',shirt:'#4a6a9a',pants:'#2f476e',cost:45},duck:{name:'Brown work jacket',shirt:'#8a6a3a',pants:'#3f5c86',cost:70},overalls:{name:'Overalls',shirt:'#e8e0d0',overalls:'#3a5a8a',pants:'#3a5a8a',cost:40},hoodie:{name:'Bigfoot hoodie',shirt:'#2e4a30',logo:1,pants:'#3a3a3a',cost:35},fishing:{name:'Fishing vest',shirt:'#6a7a5a',vest:'#b8a070',pants:'#5a5040',cost:50},buffalo:{name:'Buffalo check',shirt:'#c02a2a',plaid:'#1a1a1a',pants:'#2a2a2a',cost:55}};
const HATS={cap:{name:'Blaze cap',col:'#f07a22',style:'cap',cost:0},trucker:{name:'Trucker cap',col:'#2e5a2e',style:'cap',cost:0},none:{name:'No hat',col:'#000000',style:'none',cost:0},beanie:{name:'Beanie',col:'#8a2a2a',style:'beanie',cost:15},cowboy:{name:'Cowboy hat',col:'#8a6a3a',style:'cowboy',cost:45},bucket:{name:'Bucket hat',col:'#9a8a5a',style:'bucket',cost:20},camocap:{name:'Camo cap',col:'#5a6a3a',style:'cap',cost:18}};
function lookOpts(){const L=S&&S.look;if(!L||act()===1||FL)return{};return lookFor(L)}
function lookFor(L){const o=OUTFITS[L.outfit]||OUTFITS.flannel,h=HATS[L.hat]||HATS.cap,hair=HAIRS[L.hair??1];
  return{skin:SKINS[L.skin??1],hair,beard:L.kin==='niece'||!L.beard?null:hair,long:L.kin==='niece',shirt:o.shirt,plaid:o.plaid||null,pants:o.pants,camo:o.camo,vest:o.vest,overalls:o.overalls,logo:o.logo,hat:h.style,cap:h.col}}
const kinWord=()=>S.look&&S.look.kin==='niece'?'niece':'nephew';
const pName=()=>(S.look&&S.look.name)||'kid';
function creator(mode,done){
  S.look=S.look||{name:'',kin:'nephew',skin:1,hair:1,beard:true,outfit:'flannel',hat:'cap'};
  S.closet=S.closet||{outfits:['flannel','blueflannel'],hats:['cap','trucker','none']};
  const L=S.look,full=mode!=='wardrobe';
  const sw=(arr,key)=>arr.map((c,i)=>`<button class="btn sw${L[key]===i?' on':''}" style="background:${c}" data-a=${key} data-v=${i} aria-label="${key} ${i+1}"></button>`).join('');
  const chips=(list,key,owned)=>owned.map(id=>`<button class="btn${L[key]===id?' on':''}" data-a=${key} data-v=${id}>${esc(list[id].name)}</button>`).join('');
  const nm=$('#cName')?$('#cName').value:L.name;
  let h=`<h2>${full?'Who\'s headed to Skamania County?':'Change clothes'}</h2><div class=creator><canvas id=cprev width=120 height=150></canvas><div>`;
  if(full)h+=`<label class=lab>Name<input id=cName maxlength=14 value="${esc(nm||'')}" placeholder="Your name"></label><div class=chips><button class="btn${L.kin==='nephew'?' on':''}" data-a=kin data-v=nephew>Nephew</button><button class="btn${L.kin==='niece'?' on':''}" data-a=kin data-v=niece>Niece</button>${L.kin==='nephew'?`<button class="btn${L.beard?' on':''}" data-a=beard>Beard</button>`:''}</div><p class=lab>Skin</p><div class=chips>${sw(SKINS,'skin')}</div><p class=lab>Hair</p><div class=chips>${sw(HAIRS,'hair')}</div>`;
  h+=`<p class=lab>Outfit</p><div class=chips>${chips(OUTFITS,'outfit',S.closet.outfits)}</div><p class=lab>Hat</p><div class=chips>${chips(HATS,'hat',S.closet.hats)}</div>${full?'':'<p class=sub>Buy more clothes at the Cougar Store.</p>'}</div></div><div class=btns><button class="btn hot" data-a=go>${full?'Let\'s go':'Done'}</button></div>`;
  const upd=()=>{if($('#cName'))L.name=$('#cName').value.trim().slice(0,14);creator(mode,done)};
  openModal(h,{_lock:full?1:0,kin:v=>{L.kin=v;upd()},beard:()=>{L.beard=!L.beard;upd()},skin:v=>{L.skin=+v;upd()},hair:v=>{L.hair=+v;upd()},outfit:v=>{L.outfit=v;upd()},hat:v=>{L.hat=v;upd()},go:()=>{if($('#cName'))L.name=$('#cName').value.trim().slice(0,14)||(L.kin==='niece'?'Jo':'Bubba');closeModal();hudCache='';done&&done()}});
  const c=$('#cprev'),g=c.getContext('2d');g.fillStyle='#e8dcc0';g.fillRect(0,0,120,150);const op=p,opc=pc;pc=g;p=5;drawPerson(60,140,'d',0,lookOpts());pc=opc;p=op;
}
function buyCloth(v){const[k,id]=v.split(':'),o=k==='o'?OUTFITS[id]:HATS[id];if(S.money<o.cost)return;S.money-=o.cost;S.closet=S.closet||{outfits:['flannel','blueflannel'],hats:['cap','trucker','none']};S.closet[k==='o'?'outfits':'hats'].push(id);S.look=S.look||{name:'',kin:'nephew',skin:1,hair:1,beard:true,outfit:'flannel',hat:'cap'};S.look[k==='o'?'outfit':'hat']=id;sfx.goal();toast(`${o.name}. Lookin\' sharp.`)}
function tryOn(kind,id,back){const L=Object.assign({name:'',kin:'nephew',skin:1,hair:1,beard:true,outfit:'flannel',hat:'cap'},S.look||{});L[kind==='o'?'outfit':'hat']=id;const o=kind==='o'?OUTFITS[id]:HATS[id];
  openModal(`<h2>Fitting room</h2><div class=creator><canvas id=fit width=120 height=150></canvas><div><p><b>${esc(o.name)}</b></p><p class=sub>Darlene holds up the mirror. "Well, look at you."</p><p><span class=price>$${o.cost}</span> · you have $${S.money}</p></div></div><div class=btns><button class="btn hot" data-a=buy ${S.money<o.cost?'disabled':''}>Buy it</button><button class=btn data-a=back>Back to the rack</button></div>`,{buy:()=>{back.buy(kind+':'+id)},back:()=>back.ret()});
  paintLook($('#fit'),L,5)}
function paintLook(c,L,sc){const g=c.getContext('2d');g.fillStyle='#e8dcc0';g.fillRect(0,0,c.width,c.height);const op=p,opc=pc;pc=g;p=sc;drawPerson(c.width/2,c.height-c.height*.07,'d',0,lookFor(L));pc=opc;p=op}
/* ---------- skills ---------- */
const SKILLS=['Fishing','Hunting','Tracking','Foraging','Woodcraft','Cooking','Mechanics','Outdoors','Trade','Hospitality','Charm'];
// XP needed for each level: quick early levels, steeper from 6 to 10
const XPT=[0,40,100,180,290,486,724,1004,1354,1774];
// skills that earn XP in small bites get a little extra per action
const XP_MULT={Hospitality:1.4,Entrepreneur:1.4,'Winter Sports':1.4};
const PERK={Fishing:'Bigger catch zone and quicker bites',Hunting:'Animals spook less. Extra meat at level 5. Bear tag at 3, cougar tag at 5',Tracking:'Reads more kinds of sign: elk at 2, bear at 4, cougar at 6',Foraging:'More berries per bush',Woodcraft:'Two swings per tree at 4, extra firewood at 6, cabin at 3',Cooking:'Cooked food gives more energy, better festival entries',Mechanics:'Less gas, a little more top speed',Outdoors:'Everything costs less energy',Trade:'Better prices when you sell',Hospitality:'Better bar-shift pay and tips',Charm:'Folks warm up to you faster'};
function lv(k){const x=(S.xp&&S.xp[k])||0;let l=1;for(let i=1;i<10;i++)if(x>=XPT[i])l=i+1;return l}
function xp(k,n){if(!S||act()===1||!(n>0))return;n*=XP_MULT[k]||1;S.xp=S.xp||{};const b=lv(k);S.xp[k]=(S.xp[k]||0)+n;const a=lv(k);if(a>b){sfx.goal();toast(`${k} up! Level ${a}.`)}}
function skillsHTML(){return'<h2>Skills</h2>'+SKILLS.map(k=>{const l=lv(k),x=(S.xp&&S.xp[k])||0,lo=XPT[l-1],hi=XPT[l]||XPT[9];return`<div class=row><div style="flex:1"><b>${k} <span class=price>Lv ${l}</span></b>${perkHTML(k)}<div class=bar style="margin-top:4px;position:relative"><i style="width:${l>=10?100:Math.round((x-lo)/(hi-lo)*100)}%"></i></div></div></div>`}).join('')}
/* ---------- calendar ---------- */
const SEASONS=['Spring','Summer','Fall','Winter'];
const season=()=>SEASONS[Math.floor((S.day-1)/28)%4],dom=()=>((S.day-1)%28)+1;
const FESTS=[{s:'Spring',d:20,town:'Stevenson',name:'Steelhead Derby',kind:'derby',fish:'Steelhead'},{s:'Summer',d:14,town:'Stevenson',name:'Bluegrass Festival',kind:'market'},{s:'Summer',d:24,town:'Trout Lake',name:'Huckleberry Festival',kind:'pie'},{s:'Fall',d:10,town:'Carson',name:'Squirrel Shoot',kind:'shoot'},{s:'Fall',d:20,town:'Cougar',name:'Chili Cook-off',kind:'chili'},{s:'Winter',d:12,town:'Stevenson',name:'Winter Lights Market',kind:'market'},
  {s:'Spring',d:8,town:'Cook',name:'Drano Lake Steelhead Derby',kind:'derby',fish:'Steelhead'},
  {s:'Summer',d:6,town:'Home Valley',name:'Wind River Mouth Fishing Derby',kind:'derby',fish:'Chinook Salmon'},
  {s:'Fall',d:4,town:'Underwood',name:'Underwood Harvest Fair',kind:'market',blurb:'Cider, pears and a fiddle band in the orchard up on the bluff,'}];
function festToday(){if(!S||act()===1)return null;return FESTS.find(f=>f.s===season()&&f.d===dom())||null}
const ripe=()=>!S||act()===1||season()==='Summer'||season()==='Fall';
/* ---------- town economy ---------- */
const CAT=n=>{const it=ITEMS[n]||{};if(it.raw==='Fried Mushrooms'||n==='Fly Agaric')return'mushroom';if(n==='Christmas Tree')return'xmas';if(/Shed|Head$/.test(n))return'hide';if(it.fish)return'fish';if(/^(Venison|Elk Meat|Bear Meat)$/.test(n))return'meat';if(/Smoked|Jerky/.test(n)&&n!=='Jerky')return'smoked';if(n==='Huckleberries')return'berries';if(n==='Firewood')return'firewood';if(/Photo/.test(n))return'photo';if(/Hide|Pelt/.test(n))return'hide';return'other'};
const TOWN_MULT={Cougar:{},Stevenson:{fish:1.3,meat:1.3,firewood:1.4,smoked:1.15,mushroom:1.3,xmas:1.4},Carson:{berries:1.4,firewood:1.25,photo:1.4,hide:1.3,mushroom:1.2},'Trout Lake':{berries:.8,fish:.9,smoked:1.35,meat:1.15,mushroom:1.1,xmas:1.2},
  'Home Valley':{firewood:1.45,fish:1.1,smoked:1.2,berries:1.1,xmas:1.1},
  Cook:{fish:.9,smoked:1.45,meat:1.1,firewood:1.15,hide:1.1},
  Underwood:{berries:1.3,meat:1.2,firewood:1.3,mushroom:1.25,xmas:1.3,fish:.95}};
// What things sell for, season by season (1 = normal). Out-of-season goods are scarce and pricey;
// whatever everybody's bringing in that season is cheap.
const SEASON_MULT={
  Spring:{fish:.9,meat:1.15,berries:1.3,mushroom:1.2,smoked:1.05,hide:1.1},
  Summer:{fish:1.1,berries:.85,firewood:.8,smoked:1.1,mushroom:1.1},
  Fall:{meat:.85,hide:1.2,berries:.95,firewood:1.2,mushroom:.95},
  Winter:{fish:1.25,meat:1.2,firewood:1.5,smoked:1.25,berries:1.4,mushroom:1.3}};
// When each town is busiest: everything there sells for 15% more
const TOWN_PEAK={Cougar:'Fall',Stevenson:'Summer',Carson:'Fall','Trout Lake':'Summer','Home Valley':'Summer',Cook:'Spring',Underwood:'Fall'};
const PEAK_WHY={Cougar:'hunters in town',Stevenson:'summer tourists',Carson:'hunters and hot-springs crowds','Trout Lake':'huckleberry pickers and climbers','Home Valley':'the county park is full','Cook':'the steelhead crowd on Drano Lake','Underwood':'harvest crews in the orchards'};
function seasonNote(town){const se=season(),m=SEASON_MULT[se],up=Object.keys(m).filter(k=>m[k]>1),dn=Object.keys(m).filter(k=>m[k]<1);return`${se}: ${up.length?up.join(', ')+' sell high':''}${up.length&&dn.length?'; ':''}${dn.length?dn.join(', ')+' sell low':''}.${TOWN_PEAK[town]===se?` Busy season in ${town} (${PEAK_WHY[town]}): everything here pays 15% more.`:''}`}
function sellPrice(n,town){const b=(ITEMS[n]&&ITEMS[n].sell)||0;const m=(TOWN_MULT[town]||{})[CAT(n)]||1;const fl=Math.max(.5,1-.04*(((S.sold||{})[town]||{})[n]||0));const tr=1+.03*(lv('Trade')-1);const f=festToday(),fest=f&&f.kind==='market'&&f.town===town?1.5:1;const se=S&&act()!==1?((SEASON_MULT[season()]||{})[CAT(n)]||1)*(TOWN_PEAK[town]===season()?1.15:1):1;return Math.max(1,Math.round(b*m*fl*tr*fest*se*skillSellMult(n)*(town==='Cougar'&&owns('store')?1.1:1)))}
function sellItem(n,town,count=1){let tot=0;for(let i=0;i<count&&inv(n);i++){const pr=sellPrice(n,town);give(n,-1);S.money+=pr;tot+=pr;S.sold=S.sold||{};const t=S.sold[town]=S.sold[town]||{};t[n]=(t[n]||0)+1}if(tot){addRep(town,Math.min(8,tot/25));xp('Trade',tot/10)}return tot}
function marketMenu(town){
  const pn=$('#panel'),sc=$('#modal').hidden?0:pn.scrollTop;const items=Object.keys(S.inv).filter(k=>ITEMS[k]&&ITEMS[k].sell);
  let h=`<h2>${esc(town)} market</h2><p class=sub>${esc(TOWN_BLURB[town])} Prices drop if you flood the market. They recover over a few days.</p>${act()!==1?`<p class=sub><b>${esc(seasonNote(town))}</b></p>`:''}`;
  h+=items.length?items.map(k=>`<div class=row><div><b>${esc(k)}</b><small>Have ${inv(k)} · elsewhere ${TOWNN.filter(t=>t!==town).map(t=>`${t} $${sellPrice(k,t)}`).join(', ')}</small></div><div class=r><span class=price>$${sellPrice(k,town)}</span><button class=btn data-a=s1 data-v="${esc(k)}">Sell 1</button><button class=btn data-a=sa data-v="${esc(k)}">All</button></div></div>`).join(''):'<p class=sub>Nothin\' to sell.</p>';
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{s1:n=>{sellItem(n,town,1);sfx.pick();marketMenu(town)},sa:n=>{const t=sellItem(n,town,inv(n));sfx.pick();toast(`Sold for $${t}.`);marketMenu(town)}});pn.scrollTop=sc;
}
const TOWN_BLURB={Cougar:'Darlene buys a little of everything at fair prices.',Stevenson:'The fish counter, butcher and restaurants pay top dollar for fish, meat, mushrooms, firewood and Christmas trees.',Carson:'Hot springs tourists want huckleberries, mushrooms, hides, antlers and anything Bigfoot.',"Trout Lake":'Berries are cheap here, but they pay well for smoked goods and meat.',
  'Home Valley':'Campers at the county park burn through firewood and buy any fish you bring up from the Wind River mouth.',
  Cook:'Every boat on Drano Lake brings its own fish, so fresh fish is cheap. Smoked fish and meat sell high.',
  Underwood:'Orchard crews and the windsurf crowd pay well for berries, meat, mushrooms and firewood.'};
/* ---------- crew & businesses ---------- */
const CANDS=[{n:'Tammy',town:'Cougar',trait:'honest'},{n:'Earl Jr.',town:'Cougar',trait:'lazy'},{n:'Dusty',town:'Carson',trait:'sticky'},{n:'Kyle',town:'Carson',trait:'hungover'},{n:'Marco',town:'Stevenson',trait:'tourists'},{n:'Dwayne',town:'Stevenson',trait:'honest'},{n:'Rory',town:'Trout Lake',trait:'honest'},{n:'Bobbi',town:'Trout Lake',trait:'tourists'},{n:'Lupe',town:'Home Valley',trait:'honest'},{n:'Ricky',town:'Cook',trait:'sticky'},{n:'Hazel',town:'Underwood',trait:'tourists'}];
const TRAITS={honest:'Honest',lazy:'Lazy',sticky:'Sticky fingers',hungover:'Hungover after festivals',tourists:'Great with tourists'};
const STATIONS={firewood:{name:'Firewood crew',out:'4 firewood a day'},pickers:{name:'Huckleberry picker',out:'8 huckleberries a day, summer and fall'},guide:{name:'Fishing guide',out:'about $45 a day',need:'boat'},tours:{name:'Bigfoot tours',out:'$30 a day, plus $5 per piece of sign you\'ve found',need:'van'},bartender:{name:'Bartender at your tavern',out:'about $70 a day',need:'tavern'},smoker:{name:'Smokehouse hand',out:'smokes 4 raw fish or meat from storage a day',need:'smoke'},foreman:{name:'Foreman',out:'lets you run 6 workers instead of 3'}};
const BIZ={boat:{name:'Guide boat',cost:1200,desc:'Lets a hire run fishing trips.'},van:{name:'Bigfoot tour van',cost:1500,desc:'Lets a hire run Bigfoot tours.'},tavern:{name:'Buy the Lava Rock Tavern',cost:6000,desc:'Hire a bartender and it earns every day. Hank stays on as a regular.'}};
const wage=w=>w.station==='foreman'?35:20;
function canHire(c){return!ST()||act()>=2&&rep(c.town)>=40}
function crewMenu(){
  S.crew=S.crew||[];S.biz=S.biz||{};const cap=(S.crew.some(w=>w.station==='foreman')?6:3)+(cabinHas('bunk')?2:0);
  let h=`<h2>Your crew</h2><p class=sub>Payday is every morning, $20 a head ($35 for a foreman). Miss payroll and they walk.</p>`;
  h+=S.crew.length?S.crew.map((w,i)=>`<div class=row><div><b>${esc(w.n)} <span class=price>Lv ${w.lvl||0}</span></b><small>${TRAITS[w.trait]} · ${esc(w.town)} · ${STATIONS[w.station].name}: ${STATIONS[w.station].out}${STATIONS[w.station].need&&!(S.biz[STATIONS[w.station].need]||(STATIONS[w.station].need==='smoke'&&S.base&&S.base.smoke))?' (idle: need '+(BIZ[STATIONS[w.station].need]?BIZ[STATIONS[w.station].need].name:'a smokehouse')+')':''}</small></div><div class=r><button class=btn data-a=job data-v=${i}>Job</button><button class=btn data-a=fire data-v=${i}>Let go</button></div></div>`).join(''):'<p>No crew yet.</p>';
  const av=CANDS.filter(c=>!S.crew.some(w=>w.n===c.n));
  h+=`<h3>Hire (${S.crew.length}/${cap})</h3>`+av.map(c=>`<div class=row><div><b>${esc(c.n)}</b><small>${TRAITS[c.trait]} · ${esc(c.town)}${canHire(c)?'':` · needs ${c.town} trust 40 (${rep(c.town)})`}</small></div><div class=r><button class=btn data-a=hire data-v="${esc(c.n)}" ${canHire(c)&&S.crew.length<cap?'':'disabled'}>Hire</button></div></div>`).join('');
  h+='<h3>Businesses</h3>'+Object.entries(BIZ).filter(([k])=>k!=='tavern').map(([k,b])=>`<div class=row><div><b>${b.name}</b><small>${b.desc}</small></div><div class=r>${S.biz[k]?'<span class=price>Owned</span>':`<span class=price>$${b.cost}</span><button class=btn data-a=buy data-v=${k} ${S.money<b.cost?'disabled':''}>Buy</button>`}</div></div>`).join('');
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  const keys=Object.keys(STATIONS);
  openModal(h,{hire:n=>{const c=CANDS.find(x=>x.n===n);S.crew.push({...c,station:'firewood',lvl:0,days:0});addRep(c.town,3);sfx.goal();crewMenu()},fire:i=>{const w=S.crew.splice(+i,1)[0];addRep(w.town,-5);crewMenu()},job:i=>{const w=S.crew[+i];w.station=keys[(keys.indexOf(w.station)+1)%keys.length];crewMenu()},buy:k=>{const b=BIZ[k];if(S.money<b.cost)return;S.money-=b.cost;S.biz[k]=1;sfx.goal();crewMenu()}});
}
function stash(n,c){if(c<=0)return;if(S.base&&S.base.chest){S.storage=S.storage||{};S.storage[n]=(S.storage[n]||0)+c}else give(n,c)}
function crewDay(){
  if(!S.crew||!S.crew.length)return'';const lines=[];let pay=0,earn=0;const festY=!!FESTS.find(x=>x.s===season()&&x.d===dom()-1);
  for(const w of S.crew){
    const st=w.station,need=STATIONS[st].need,has=!need||S.biz[need]||(need==='smoke'&&S.base&&S.base.smoke);w.days=(w.days||0)+1;w.lvl=Math.min(5,Math.floor(w.days/7));
    let e=(1+.06*w.lvl)*(w.trait==='lazy'?.55:1)*(w.trait==='tourists'?((st==='guide'||st==='tours')?1.3:.9):1);
    if(w.trait==='hungover'&&festY){e=0;lines.push(`${w.n} was hungover from the festival. Did nothin'.`)}
    pay+=wage(w);if(!has||!e)continue;
    const money=x=>{let m=Math.round(x*e*(w.trait==='sticky'?.85:1));earn+=m};
    if(st==='firewood'){const n=Math.round(4*e);stash('Firewood',n);lines.push(`${w.n} split ${n} firewood.`)}
    else if(st==='pickers'){if(ripe()){const n=Math.round(8*e);stash('Huckleberries',n);lines.push(`${w.n} picked ${n} huckleberries.`)}}
    else if(st==='guide')money(45);else if(st==='tours')money(30+5*Math.min(S.ev,20));else if(st==='bartender')money(70);
    else if(st==='smoker'){let k=Math.round(4*e);const src=S.base&&S.base.chest?(S.storage=S.storage||{}):S.inv;for(const n of Object.keys(src)){if(k<=0)break;const o=smokeOut(n);if(!o)continue;const c=Math.min(k,src[n]);src[n]-=c;if(src[n]<=0)delete src[n];stash(o,c);k-=c;lines.push(`${w.n} smoked ${c} ${n}.`)}}
    if(rnd()<.05){const ev=pick([`${w.n} backed the work truck into a stump. -$60.`,`${w.n} asked for a raise. You said maybe.`,`${w.n} brought you a coffee. Nice.`,`${w.n} got in a fight at the tavern. ${w.town} folks noticed.`]);lines.push(ev);if(ev.includes('-$60'))S.money-=60;if(ev.includes('fight'))addRep(w.town,-3)}
  }
  S.money+=earn;
  if(S.money<pay){lines.push(`Payroll bounced. Your whole crew walked off.`);for(const w of S.crew)addRep(w.town,-10);S.crew=[]}else S.money-=pay;
  return`\n\nCrew report: earned $${earn}, payroll $${pay}.\n`+lines.slice(0,6).join('\n');
}
/* ---------- cabin, smokehouse, trail cams ---------- */
const SMOKE={'Chinook Salmon':'Smoked Salmon',Steelhead:'Smoked Salmon',Venison:'Venison Jerky','Elk Meat':'Elk Jerky','Bear Meat':'Bear Jerky','Turkey Meat':'Turkey Jerky','Duck Meat':'Duck Jerky'};
function smokeOut(n){return SMOKE[n]||(ITEMS[n]&&ITEMS[n].fish?'Smoked Fish':null)}
function cabinMenu(){
  S.base=S.base||{};const b=S.base;
  if(!b.cabin){const cj=campB('cabin');return say('Your camp',cj?`Sleep in the tent while the cabin goes up: about ${jobDays(cj)} more day${jobDays(cj)>1?'s':''}.`:`Sleep in the tent, or lay out your camp.\nCabin: $1,500 and 30 firewood, Woodcraft level 3 (you\'re ${lv('Woodcraft')}), and about two weeks of work. Pick the spot on the camp plan; chop trees to make room.`,[['Sleep','sleep'],['Camp plan','plan'],['Workbench','bench'],['Change clothes','ward'],['Not now','close']],{bench:()=>workbench(),plan:()=>campPlan(),sleep:()=>{if(winterNoCamp())return;closeModal();endDay(false)},ward:()=>creator('wardrobe')})}
  const opts=[['Sleep','sleep'],['Add on','addon'],['Camp plan','plan'],...(cabinHas('hottub')?[['Soak in the tub','soak']]:[]),...(cabinHas('tower')?[['Climb the cupola','cupola']]:[]),...(cabinHas('stove')?[['Cook','cook']]:[]),['Workbench','bench'],['Decorate','deco'],['Storage','store'],['Smokehouse','smoke'],['Corkboard','cork'],['Change clothes','ward'],['Done','close']];
  say('Your house','Home sweet home. Smells like woodsmoke and wet dog.',opts,{addon:()=>cabinAddons(),plan:()=>campPlan(),soak:()=>soak(),cupola:()=>climbCupola(),cook:()=>cookMenu(),bench:()=>workbench(),sleep:()=>{closeModal();endDay(false)},deco:()=>homeMenu(),store:()=>storageMenu(),smoke:()=>smokeMenu(),cork:()=>corkboard(),ward:()=>creator('wardrobe')});
}
function storageMenu(){
  S.base=S.base||{};if(!S.base.chest)return say('Storage','No storage chest yet. A big one costs $150 and 5 firewood. Your crew drops their work here.',S.money>=150&&inv('Firewood')>=5?[['Build it','b'],['Later','close']]:[['Later','close']],{b:()=>{S.money-=150;give('Firewood',-5);S.base.chest=1;S.storage=S.storage||{};storageMenu()}});
  S.storage=S.storage||{};const pn=$('#panel'),sc=$('#modal').hidden?0:pn.scrollTop;
  let h='<h2>Storage chest</h2><h3>In the chest</h3>'+(Object.keys(S.storage).length?Object.keys(S.storage).map(k=>`<div class=row><div><b>${esc(k)}</b></div><div class=r><span class=price>x${S.storage[k]}</span><button class=btn data-a=take data-v="${esc(k)}">Take all</button></div></div>`).join(''):'<p class=sub>Empty.</p>');
  h+='<h3>In your pack</h3>'+Object.keys(S.inv).map(k=>`<div class=row><div><b>${esc(k)}</b></div><div class=r><span class=price>x${S.inv[k]}</span><button class=btn data-a=put data-v="${esc(k)}">Stash all</button></div></div>`).join('')+'<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{take:k=>{give(k,S.storage[k]);delete S.storage[k];storageMenu()},put:k=>{S.storage[k]=(S.storage[k]||0)+inv(k);delete S.inv[k];storageMenu()}});pn.scrollTop=sc;
}
function smokeMenu(){
  S.base=S.base||{};if(!S.base.smoke)return say('Smokehouse','No smokehouse yet. $400 and 10 firewood. Load it with raw fish or meat at night, and come mornin\' it\'s worth two or three times as much.',S.money>=400&&inv('Firewood')>=10?[['Build it','b'],['Later','close']]:[['Later','close']],{b:()=>{S.money-=400;give('Firewood',-10);S.base.smoke=1;xp('Woodcraft',30);smokeMenu()}});
  S.smoking=S.smoking||[];const raws=Object.keys(S.inv).filter(k=>smokeOut(k));
  let h=`<h2>Smokehouse</h2><p class=sub>Holds 10. ${S.smoking.reduce((a,x)=>a+x[1],0)} in there now. Ready tomorrow mornin'.</p>`+(raws.length?raws.map(k=>`<div class=row><div><b>${esc(k)}</b><small>Becomes ${esc(smokeOut(k))} ($${ITEMS[smokeOut(k)].sell} base)</small></div><div class=r><span class=price>x${inv(k)}</span><button class=btn data-a=load data-v="${esc(k)}">Load</button></div></div>`).join(''):'<p class=sub>No raw fish or meat on you.</p>')+'<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{load:k=>{const room=10-S.smoking.reduce((a,x)=>a+x[1],0);const c=Math.min(room,inv(k));if(c<=0)return toast('Smokehouse is full.');give(k,-c);S.smoking.push([k,c]);xp('Cooking',c*3);smokeMenu()}});
}
function smokeDay(){if(!S.smoking||!S.smoking.length)return'';const out=[];for(const[k,c]of S.smoking){const o=smokeOut(k);stash(o,c);out.push(`${c} ${o}`)}S.smoking=[];return`\nSmokehouse: ${out.join(', ')} ready.`}
function corkboard(){const s=ST();let h='<h2>The corkboard</h2><p class=sub>Red string and thumbtacks. You\'re gettin\' into this.</p>';h+=`<dl class=stats><dt>Squatch sign found</dt><dd>${S.ev}</dd><dt>Squatch photos</dt><dd>${S.st.photos}</dd><dt>Trail cams out</dt><dd>${(S.cams||[]).length}</dd>${s?`<dt>1969 clues</dt><dd>${s.clues.length}/4</dd><dt>Journal pages</dt><dd>${s.pages.length}/${PAGES.length}</dd>`:''}</dl>`;if(s)h+=s.clues.map(t=>`<p class=sub>${esc(CLUES[t][0])}: ${esc(CLUES[t][1])}</p>`).join('');if(s&&s.f1980)h+='<p class=sub>May 18, 1980: Dale warned them off the mountain. They moved east, into the Dark Divide.</p>';h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';openModal(h)}
function placeCam(){S.cams=S.cams||[];if(S.cams.length>=3)return toast('You\'ve already got 3 trail cams out.');if(!inv('Trail Cam'))return;give('Trail Cam',-1);S.cams.push({x:pl.x,y:pl.y});closeModal();toast('Trail cam strapped to a tree. It\'s marked on your map.')}
function camDay(){if(!S.cams||!S.cams.length)return'';const out=[];for(const c of S.cams){c.hit=0;const r=rnd(),east=c.x>110;if(r<.12+(east&&ST()&&ST().f1980?.08:0)+Math.min(S.ev,10)*.01+trackCam()){give('Trail Cam Photo');S.ev++;c.hit=1;out.push(`a big dark shape on two legs near ${zoneAt(c.x,c.y)}!`)}else if(r<.3)out.push('a black bear sniffin\' the cam');else if(r<.6)out.push(pick(['two deer','a cow elk','a raccoon with attitude']));}return out.length?`\nTrail cams caught: ${out.join('; ')}.`:''}
