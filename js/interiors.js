// Interiors for the town storefronts: stores, gas stations, museum, church, ranger office, post office, hatcheries
/* ---------- town interiors ----------
   Each interior is a small text grid, like the ones in js/towns.js.
     #  wall          .  floor        E  door (walk down through it to leave)
     H  store shelf   k  counter      1-6  museum exhibit case
     w  pew           a  altar        n  collection plate / donation box
     Q  wall map      m  mailboxes    B  bulletin board
     ~  hatchery raceway              i  info placard
     f  file cabinet  T  table
   spots: which grid letters do something when you walk up and press the
   action button: { letter: [button label, action name] }. The actions are
   the functions in INTERIOR_ACTS below.
   npc: people standing in the room. act = the action they open.
   Buildings point at an interior with scene:'id' in js/town-maps.js.
*/
const SHOP_ROWS=["##############","#HHHHHHHHHHHH#","#............#","#.HH..HH..HH.#","#.HH..HH..HH.#","#............#","#........kkk.#","#............#","######EE######"];
const KIOSK_ROWS=["##########","#HHHHHHHH#","#........#","#.HH..kk.#","#........#","####EE####"];
Object.assign(SCN,{
  hardware:{name:'Gorge Hardware',kind:'shop',rows:SHOP_ROWS,floor:['#c8b89a','#bcac8e'],wall:'#6a4a32',town:'Stevenson',gear:1,
    stock:['Gas Can','Ammo','Worms','Grunt Call','Rattling Antlers','Elk Bugle','Predator Call','Cover Scent','Deer Decoy','Bait Apples','Ground Blind'],spots:{H:['Browse the shelves','store'],k:['Talk to Norm','store']},
    npc:[{x:10.5,y:5.7,d:'d',o:{shirt:'#c8402a',plaid:null,apron:'#6a5a3a',cap:'#2a2a2a',beard:'#7a6a5a'},name:'Norm',act:'store',
      lines:['If it\'s broke, I sell the part. If it ain\'t broke, I sell you somethin\' to break it.','Lantern\'s the best twenty bucks you\'ll spend out here. Well. Thirty-five.','Lift kit\'s in the back. Your truck\'s been askin\' for it.']}]},
  gas_stevenson:{name:'Stevenson Gas',kind:'shop',rows:KIOSK_ROWS,floor:['#e0dcd0','#d0ccc0'],wall:'#8a2a24',town:'Stevenson',
    stock:['Coffee','Jerky','Gas Can',['Energy Drink',4,1],['Soda',2,1],['Candy Bar',2,1]],spots:{H:['Browse the snacks','store'],k:['Pay at the counter','store']},
    npc:[{x:6.5,y:2.4,d:'d',o:{shirt:'#2a4a8a',plaid:null,cap:'#c8402a',hair:'#3a2a1a'},name:'Gil',act:'store',
      lines:['Coffee\'s from this mornin\'. Which mornin\', I couldn\'t say.','Pump\'s out front. Pull the truck up close.','Trucker came through at 3 AM white as a sheet. Wouldn\'t say why.']}]},
  gas_carson:{name:'Carson Gas',kind:'shop',rows:KIOSK_ROWS,floor:['#d8d4c4','#c8c4b4'],wall:'#5a4632',town:'Carson',honor:1,
    stock:['Coffee','Jerky','Worms',['Soda',2,1],['Trail Mix',4,1]],spots:{H:['Browse the shelves','store'],k:['Leave money in the honor box','store']},
    npc:[{x:6.5,y:2.4,cat:1,name:'The cat',act:'cat'}]},
  carson_store:{name:'Carson Store',kind:'shop',rows:SHOP_ROWS,floor:['#b89a70','#a88a60'],wall:'#5a3a22',town:'Carson',
    stock:['Worms','Ammo','Jerky','Coffee','Beer','Donuts','Gas Can','Grunt Call','Elk Bugle','Cover Scent','Bait Apples',['Canned Chili',3,1],['Instant Ramen',1,1]],spots:{H:['Browse the shelves','store'],k:['Talk to Wanda','store']},
    npc:[{x:10.5,y:5.7,d:'d',o:{shirt:'#a85a3a',plaid:'#7a3a2a',hair:'#b8b0a0',bun:1,apron:'#e8e0c8'},name:'Wanda',act:'store',
      lines:['We stock the basics. Stevenson\'s got more. Stevenson\'s got a lot of things.','Donuts are for the squatch, hon. I don\'t ask, you don\'t tell.','Doc Marla buys more jerky than any one woman should.']}]},
  hv_store:{name:'Home Valley Store',kind:'shop',rows:SHOP_ROWS,floor:['#d8c8a8','#c8b898'],wall:'#4a3a2a',town:'Home Valley',
    stock:['Worms','Coffee','Jerky','Beer',['Soda',2,1]],menu:[['Slice of Pie',5,25],['Chili Dog',6,30],['Bottomless Coffee',2,15]],
    spots:{H:['Browse the shelves','store'],k:['Talk to Marge','store']},
    npc:[{x:10.5,y:5.7,d:'d',o:{shirt:'#b85a7a',plaid:null,hair:'#c8a070',bun:1,apron:'#ffffff'},name:'Marge',act:'store',
      lines:['Store, cafe, bait. One-stop shopping, if your one stop is worms.','Pie\'s gone by nine. Every day. Don\'t ask me who\'s eatin\' it.','Steelhead are stackin\' up at the mouth of the Wind. Worms are on aisle one. Aisle one is the only aisle.']}]},
  museum:{name:'Gorge Museum',kind:'hall',rows:["################","#11..22..33....#","#..............#","#..............#","#44..55..66..n.#","#..............#","#..............#","#.kk...........#","#..............#","#######EE#######"],
    floor:['#d8cfba','#ccc2ac'],wall:'#4a3a2e',town:'Stevenson',
    spots:{1:['Look at the exhibit','exhibit'],2:['Look at the exhibit','exhibit'],3:['Look at the exhibit','exhibit'],4:['Look at the exhibit','exhibit'],5:['Look at the exhibit','exhibit'],6:['Look at the exhibit','exhibit'],n:['Drop $5 in the donation box','donate'],k:['Talk to Agnes','docent']},
    npc:[{x:2.5,y:6.7,d:'d',o:{shirt:'#6a5a8a',plaid:null,hair:'#d8d8d8',bun:1},name:'Agnes',act:'docent',
      lines:['The Gorge was carved by the Ice Age floods. Walls of water, hundreds of feet high.','Skamania comes from a Chinook word for swift water.','Lewis and Clark came through here. They complained about the rain too.']}]},
  church:{name:'Church',kind:'hall',rows:["##############","#.....aa.....#","#............#","#.wwww..wwww.#","#............#","#.wwww..wwww.#","#............#","#............#","#n...........#","######EE######"],
    floor:['#a8885a','#9a7a4e'],wall:'#e8e2d2',town:'Stevenson',
    spots:{w:['Sit a spell','pew'],a:['Look at the altar','altar'],n:['Put $5 in the collection plate','plate']},
    npc:[{x:10.5,y:1.7,d:'d',o:{shirt:'#a83a5a',plaid:null,pants:'#3a3a5a',hat:'none',hair:'#5a3a22',beard:null,stache:'#4a2e1a'},name:'Pastor Glenn',act:'cot',lines:['Door\'s always open. Cot\'s always made.','Cold one out there. You got somewhere to sleep?','Saw a big set of tracks by the parsonage last winter. Didn\'t tell the sheriff.']}]},
  forest_service:{name:'Forest Service Office',kind:'hall',rows:["##############","#QQQQQQ..ff..#","#............#","#....kkkk....#","#............#","#.TT......ff.#","#............#","######EE######"],
    floor:['#a89a7a','#9a8c6c'],wall:'#2f4a35',town:'Carson',
    spots:{Q:['Study the district map','map'],k:['Talk to the ranger','ranger']},
    npc:[{x:7.5,y:2.4,d:'d',o:{shirt:'#7a8a5a',plaid:null,pants:'#4a4a3a',hat:'cowboy',cap:'#6a5a3a',hair:'#3a2a1a'},name:'Ranger Pat',act:'ranger'}]},
  post_office:{name:'Carson Post Office',kind:'hall',rows:["##############","#mmmmmmmmmmmm#","#............#","#.......kkkk.#","#............#","#B...........#","#............#","######EE######"],
    floor:['#d0c8b0','#c4bca4'],wall:'#3a4a5a',town:'Carson',
    spots:{m:['Check general delivery','mail'],k:['Check general delivery','mail'],B:['Read the bulletin board','bulletin']},
    npc:[{x:10.5,y:2.4,d:'d',o:{shirt:'#3a5a8a',plaid:null,hair:'#5a3a2a',bun:1},name:'Ida',act:'mail'}]},
  hatchery_lws:{name:'Little White Salmon Hatchery',kind:'hall',rows:["################","#~~~~~~~~~~~~~~#","#..............#","#~~~~~~~~~~~~~~#","#..............#","#..kkk......i..#","#..............#","#######EE#######"],
    floor:['#b8b8b0','#acaca4'],wall:'#3f5a3f',town:'Cook',
    spots:{'~':['Watch the young salmon','fish'],k:['Talk to Inez','hatch'],i:['Read the placard','placard']},
    npc:[{x:4.5,y:4.4,d:'d',o:{shirt:'#4a7a6a',plaid:null,overalls:'#3a4a5a',hair:'#2a1a10',bun:1},name:'Inez',act:'hatch',
      lines:['We\'ve been raisin\' Chinook up this river since the 1890s.','Herons, ospreys, otters. Everybody wants a fish we raised.','Drano Lake out front fills up with boats when the steelhead come in.']}]},
  hatchery_carson:{name:'Carson National Fish Hatchery',kind:'hall',rows:["################","#~~~~~~~~~~~~~~#","#..............#","#~~~~~~~~~~~~~~#","#..............#","#..kkk......i..#","#..............#","#######EE#######"],
    floor:['#b4b8ac','#a8aca0'],wall:'#3f5a3f',town:'Carson',
    spots:{'~':['Watch the young salmon','fish'],k:['Talk to Lorna','hatch'],i:['Read the placard','placard']},
    npc:[{x:4.5,y:4.4,d:'d',o:{shirt:'#6a7a4a',plaid:null,overalls:'#3a4a3a',hair:'#8a5a3a',bun:1},name:'Lorna',act:'hatch',
      lines:['Spring Chinook come all the way back up the Wind to this hatchery. Every year, like clockwork.','We\'re the last stop before the wilderness. Elk walk right past the raceways.','Folks ask if Bigfoot eats our fish. I tell \'em the otters got there first.']}]},
  stabler_store:{name:'Stabler Store',kind:'shop',rows:KIOSK_ROWS,floor:['#c8b090','#b8a080'],wall:'#4a3a2a',town:'Stabler',
    stock:['Coffee','Jerky','Worms','Gas Can',['Soda',2,1],['Trail Mix',4,1]],spots:{H:['Browse the shelves','store'],k:['Talk to Bev','store']},
    npc:[{x:6.5,y:2.4,d:'d',o:{shirt:'#7a5a8a',plaid:null,hair:'#c8c8c0',bun:1,apron:'#e8e0c8'},name:'Bev',act:'store',
      lines:['Last coffee before the woods. Make it count.','Crane crew comes in for jerky by the pound. Scientists eat like loggers.','You headed up to Panther Creek? Tell the hikers we got ice cream.']}]},
  hatchery_sc:{name:'Spring Creek Hatchery',kind:'hall',rows:["################","#~~~~~~~~~~~~~~#","#..............#","#~~~~~~~~~~~~~~#","#..............#","#..kkk......i..#","#..............#","#######EE#######"],
    floor:['#c0bcb0','#b4b0a4'],wall:'#2f5a6a',town:'Underwood',
    spots:{'~':['Watch the young salmon','fish'],k:['Talk to Tom','hatch'],i:['Read the placard','placard']},
    npc:[{x:4.5,y:4.4,d:'d',o:{shirt:'#5a6a7a',plaid:null,overalls:'#3a3a4a',cap:'#2f5a6a',beard:'#6a5a4a'},name:'Tom',act:'hatch',
      lines:['Millions of little tule fall Chinook go out of here every year.','Saw tracks in the mud by the outflow once. Big. Bare. I measured \'em and then I went home.','Every gull in the Gorge knows when we feed.']}]}
});
Object.assign(TOWN_OF,Object.fromEntries(Object.entries(SCN).filter(([,s])=>s.town).map(([id,s])=>[id,s.town])));

const MUSEUM_EXHIBITS={
  1:['The Ice Age Floods','Around fifteen thousand years ago, glacial Lake Missoula broke through its ice dam again and again. Each time, a wall of water tore down the Columbia and scoured the Gorge to bare rock.'],
  2:['Lewis and Clark','The Corps of Discovery came down the Columbia through here in the fall of 1805 and back up in the spring of 1806. Their journals mostly complain about the rain, the rapids and the fleas.'],
  3:['Fish Wheels','Big wooden wheels turned by the current used to scoop salmon out of the Columbia by the ton. Oregon banned them in 1926, and Washington voters followed in 1934.'],
  4:['Bonneville Dam','Bonneville Dam was finished in 1938. The lake behind it drowned the Cascade Rapids, the wild water that gave the Cascade Range its name.'],
  5:['Ape Canyon, 1924','A case of newspaper clippings: miners near Mount St. Helens swore a band of hairy "apes" bombarded their cabin with rocks all night. The gorge got a new name and the story never died.'],
  6:['Ordinance 69-01','A framed copy of the Skamania County ordinance passed on April 1, 1969: killing a Sasquatch is a crime, with a fine of up to $10,000 and up to five years in jail. Somebody penciled "NOT A JOKE" in the margin.']
};
const MAIL=[
  ['A letter from your mom','"Are you eating? Are you wearing socks? Here\'s a little something." Ten dollars is folded inside.',10],
  ['A sporting goods catalog','Forty pages of camo. Page 12 has a Bigfoot call with a picture of a man in a gorilla suit on the box.',0],
  ['A postcard','A picture of Multnomah Falls. On the back, in shaky pencil: "Saw your truck in town. Keep lookin\'. -A friend." No return address.',0],
  ['A rebate check','Three dollars and fifty cents from a tire company you don\'t remember doing business with.',3.5],
  ['Nothing','Ida shakes her head. "Nothin\' today, hon. Mail\'s slow. Mail\'s always slow."',0],
  ['A county notice','"Reminder: firewood cutting requires a permit." There\'s a coffee ring on it. Probably Dale\'s.',0]
];
// Once-a-day things (a pew nap, a shift, the mail)
function onceToday(k){S.daily=S.daily||{};if(S.daily[k]===S.day)return false;S.daily[k]=S.day;return true}
function sceneTown(){return TOWN_OF[S.scene]}
function clerkLine(sc){const n=(sc.npc||[]).find(n=>n.lines);return n?`<p class="sub quote">${esc(n.name)}: "${esc(keepPick('clerk:'+n.name,n.lines))}"</p>`:''}

// The store menu used by every shop interior
function storeMenu(){
  const sc=sc_(),pn=$('#panel'),keep=$('#modal').hidden?0:pn.scrollTop,town=sceneTown();
  const list=sc.stock.map(s=>Array.isArray(s)?s:[s,ITEMS[s].buy[0],ITEMS[s].buy[1]]);
  let h=`<h2>${esc(sc.name)}</h2>${sc.honor?'<p class=sub>A coffee can with HONOR SYSTEM written on it. The cat watches you count your change.</p>':clerkLine(sc)}<p><b>You've got $${S.money}</b>${sc.menu?` · Energy ${Math.round(S.energy)}`:''}</p>`;
  if(sc.menu){h+='<h3>Cafe</h3>';for(const[n,pr,en]of sc.menu)h+=`<div class=row><div><b>${esc(n)}</b><small>+${en} energy, eat it here</small></div><div class=r><span class=price>$${pr}</span><button class=btn data-a=eat data-v="${esc(n)}" ${S.money<pr?'disabled':''}>Order</button></div></div>`;h+='<h3>Store</h3>'}
  for(const[n,pr,q]of list){const it=ITEMS[n]||{};const d=it.desc||(it.en?`+${it.en} energy`:it.raw?`Cook it at camp: ${it.raw}`:'');h+=`<div class=row><div><b>${esc(n)}${q>1?' x'+q:''}</b><small>${esc(d)} Have ${inv(n)}.</small></div><div class=r><span class=price>$${pr}</span><button class=btn data-a=buy data-v="${esc(n)}" ${S.money<pr?'disabled':''}>Buy</button></div></div>`}
  if(sc.gear){h+='<h3>Gear</h3>';for(const g of GEAR)h+=`<div class=row><div><b>${esc(g.name)}</b><small>${esc(g.desc)}</small></div><div class=r>${S.up[g.id]?'<span class=price>Owned</span>':`<span class=price>$${g.cost}</span><button class=btn data-a=gear data-v="${g.id}" ${S.money<g.cost?'disabled':''}>Buy</button>`}</div></div>`}
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{
    buy:n=>{const e=list.find(x=>x[0]===n);if(!e||S.money<e[1])return;S.money-=e[1];give(n,e[2]);addRep(town,.5);sfx.pick();storeMenu()},
    gear:id=>{const g=GEAR.find(x=>x.id===id);if(!g||S.up[id]||S.money<g.cost)return;S.money-=g.cost;S.up[id]=1;addRep(town,3);sfx.goal();storeMenu()},
    eat:n=>{const e=sc.menu.find(x=>x[0]===n);closeModal();eatOut(...e)}});
  pn.scrollTop=keep;
}
function workShift(title,hours,pay,skill,flavor){
  if(S.time>(20-hours)*60)return say(title,'Too late in the day for a shift. Come back in the morning.');
  if(!onceToday(S.scene+':shift'))return say(title,'You already put in a shift here today. Come back tomorrow.');
  closeModal();S.time+=hours*60;S.energy=Math.max(0,S.energy-hours*7);S.money+=pay;addRep(sceneTown(),5);xp(skill,16);
  say(title,`${hours} hours of work. +$${pay}. ${pick(flavor)}`);
}
const INTERIOR_ACTS={
  store:()=>storeMenu(),
  cat:()=>say('The cat',pick(['The cat blinks at you, slowly. You have been judged.','The cat is sitting on the honor box. Honor is the cat\'s now.','Purr. Then a bite. Then more purr.']),[['Shop','store'],['Leave it be','close']],{store:storeMenu}),
  exhibit:c=>{const[t,txt]=MUSEUM_EXHIBITS[c];if(onceToday('exhibit'+c)){S.seenEx=S.seenEx||{};if(!S.seenEx[c]){S.seenEx[c]=1;addRep('Stevenson',3);xp('Charm',4)}}say(t,txt)},
  donate:()=>{if(S.money<5)return toast('You\'re a little light for a donation.');S.money-=5;addRep('Stevenson',3);sfx.pick();toast('Agnes beams. "Every bit helps keep the lights on."')},
  docent:()=>{const n=sc_().npc[0];say(n.name,`${pick(n.lines)}\n\n${Object.keys(S.seenEx||{}).length}/6 exhibits seen.`)},
  pew:()=>{if(!onceToday('pew'))return toast('You already sat a spell today. Your back thanks you anyway.');S.energy=Math.min(100,S.energy+20);S.time+=30;toast(pick(['Quiet in here. You rest your eyes. +20 energy','The pew creaks. The stained glass glows. +20 energy','Somebody\'s practicin\' on the organ. Badly. Peacefully. +20 energy']))},
  altar:()=>say('The altar','White cloth, two candles and a hymnal left open to "How Great Thou Art". A small carved wooden bear sits off to one side. Nobody remembers who put it there.'),
  cot:()=>churchCot(),
  plate:()=>{if(S.money<5)return toast('Not much to give today.');S.money-=5;addRep('Stevenson',3);sfx.pick();toast('Five dollars in the plate. You feel a little lighter.')},
  map:()=>say('Wind River district map','Pins mark the campgrounds: Beaver, Paradise Creek, Panther Creek. Red pins mark fires going back decades. Somebody stuck a little paper Bigfoot up near Trapper Creek and nobody took it down.'),
  ranger:()=>{const ok=S.time<=16*60;say('Ranger Pat',pick(['We\'re short-handed. Always short-handed.','Fire danger\'s up. Drown your campfire, stir it, drown it again.','Folks call in Bigfoot sightings every week. I write \'em all down.']),[['Ask about the backcountry','tip'],[ok?'Work a trail crew shift (4 hrs)':'Trail crew (come back before 4 PM)','work'],['Ask about hunting tags','tags'],['Bye','close']],{
    tip:()=>{if(!onceToday('ranger:tip'))return say('Ranger Pat','I already told you what I heard today. Go look.');closeModal();rangerTip()},
    work:()=>workShift('Trail crew',4,30+4*lv('Outdoors'),'Outdoors',['You cleared blowdown off a mile of trail.','Rebuilt a water bar and only hit your thumb twice.','Found a footprint in the mud. Ranger Pat said "elk". It wasn\'t elk.']),
    tags:()=>say('Ranger Pat','Deer and elk are fair game in season. Bears and cougars take a tag, and I don\'t hand those out to rookies. Get your Hunting skill up: bear at level 3, cougar at 5. No tag, the game warden writes you a ticket.')})},
  mail:()=>{if(!onceToday('mail'))return say('Ida','Already gave you everything that came in today, hon.');const[t,txt,$m]=pick(MAIL);if($m)S.money+=$m;addRep('Carson',1);say(t,txt+($m?`\n+$${$m}`:''))},
  bulletin:()=>say('Bulletin board','LOST: brown dog, answers to Biscuit.\nFOR SALE: 1962 Ford, runs, mostly.\nBINGO: Thursdays at the Grange.\nAnd a blurry black-and-white photo of something big and dark between the trees. Somebody wrote "WIND RIVER, 1958?" on the back.'),
  fish:()=>{if(S.money>=1&&onceToday(S.scene+':feed')){S.money-=1;toast('A quarter-handful of feed for a dollar. The water boils with little salmon.')}else toast(pick(['Thousands of little Chinook, all facing upstream.','A heron watches from the fence like it pays rent here.','The fish dart away from your shadow all at once.']))},
  hatch:()=>{const sc=sc_(),n=sc.npc[0];say(n.name,pick(n.lines),[['Volunteer a shift (3 hrs)','work'],['Bye','close']],{
    work:()=>workShift(sc.name,3,24+3*lv('Fishing'),'Fishing',['You hosed out a raceway and counted fish until the numbers blurred.','You hauled feed sacks. The heron watched the whole time.','You clipped fins for tagging. They wiggle. A lot.'])})},
  placard:()=>say('How salmon come home','Salmon hatch in river gravel, head down the Columbia to the ocean as young smolts, and spend a few years at sea. Then they swim all the way back, past the dams, to the same stream they were born in. Hatcheries like this one raise them through the risky early months.'),
  horseshoes:b=>{S.time+=15;const s=Math.floor(rr(0,4)+lv('Outdoors')*.3);addRep(b.town,1);toast(s>=3?'Ringer! The campers by the shelter cheer.':s>=2?'Two leaners. Respectable.':'Clang. Clang. Dirt. You blame the wind.')}
};
// Like a bar rumor, but from the sightings log at the ranger station
function rangerTip(){
  const o=S.sceneRet||pl;
  if(!evid.length)return say('Ranger Pat','Quiet week. Nobody\'s called anything in. Check back tomorrow.');
  const e=evid.reduce((a,b)=>dist(o.x,o.y,a.x,a.y)<dist(o.x,o.y,b.x,b.y)?a:b);S.rumor={x:e.x,y:e.y};
  const dirs=['east','southeast','south','southwest','west','northwest','north','northeast'],k=((Math.round(Math.atan2(e.y-o.y,e.x-o.x)/(Math.PI/4))%8)+8)%8;
  say('Ranger Pat',`Ranger Pat flips open the sightings log. "Fire lookout called this one in. Something big near ${zoneAt(e.x,e.y)}, ${dirs[k]} of here. Off the record."\nIt\x27s marked on your map with a red X.`);
}
// Hooked into sceneAction and drawFurn in js/towns.js
function interiorCands(sc,c,d,cand){const s=sc.spots&&sc.spots[c];if(s)cand(d+.05,s[0],()=>INTERIOR_ACTS[s[1]](c))}
function drawCat(sx,sy){bx=sx-8*p;by=sy-11*p;fl=Math.sin(T*.4)>0;fw=16;SHD(8,10.6,5,1.2);E('#e08a3a',8,8,4.4,2.6);E('#e08a3a',11.6,5.4,2.6,2.4);PG('#e08a3a',[[10,4],[10.6,1.6],[11.8,3.6]]);PG('#e08a3a',[[12.4,3.6],[13.2,1.6],[13.6,4.2]]);LN('#e08a3a',1.1,[[4,8],[2,5+Math.sin(T*2)],[2.6,3]]);E('#2a2a2a',11,5.2,.4,.6,0,0);E('#2a2a2a',12.8,5.2,.4,.6,0,0);LN('#b8682a',.5,[[6,7],[6,10]],.6);LN('#b8682a',.5,[[8,6.6],[8,10.4]],.6)}
function drawFurnX(sc,c,x,y,r){
  switch(c){
    case'H':RR('#6a4a30',.5,1,15,14,1);for(let row=0;row<3;row++)for(let i=0;i<4;i++)RR(['#c8402a','#e8c030','#2a6ad8','#5a9a3a','#d8d0b8','#8a5a3a'][Math.floor(r()*6)],1.8+i*3.4,2.4+row*4,2.6,3,.5,0);break;
    case'k':RR('#7a5a3a',0,3,16,11,.8);LN('#9a7a50',.8,[[0,4],[16,4]]);if(sc.rows[y][x+1]!=='k'){RR('#3a3a3a',8,0,6,5,.8);RR('#7ab070',9,.8,4,2,.3,0)}break;
    case'1':case'2':case'3':case'4':case'5':case'6':{RR('#5a4030',.5,8,15,7,.6);RR('rgba(200,230,240,.55)',1,1,14,8,.6);const k=+c;if(k===1)E('#6a8aa8',8,6,5,2);else if(k===2)RR('#e8dcc0',4,3,8,5,.4);else if(k===3)E('#8a6a42',8,5,4,4,0,0);else if(k===4)RR('#8a8a8a',3,4,10,4,.4);else if(k===5)RR('#d8d0b8',3,3,10,6,.3);else RR('#f0e8d0',4,2,8,7,.3);break}
    case'n':RR('#6a4a2a',4,6,8,8,1);RR('#2a2a2a',6,6,4,1.2,.3,0);break;
    case'w':RR('#6a4424',0,4,16,7,.6);RR('#5a3820',0,2,16,2.6,.4);break;
    case'a':RR('#f4f0e4',0,3,16,11,.6);if(sc.rows[y][x+1]==='a'){E('#ffd060',14,2,1,1.6,0,0)}else E('#ffd060',2,2,1,1.6,0,0);break;
    case'Q':RR('#d8ccaa',0,1,16,13,.4);E('#6a9a5a',5+r()*6,6,4,3,0,0);LN('#4a8fae',.8,[[2,4+r()*6],[14,6+r()*4]]);E('#c8402a',3+r()*10,4+r()*6,.8,.8,0,0);break;
    case'm':RR('#a88a4a',0,0,16,15,.3);for(let i=0;i<3;i++)for(let j=0;j<2;j++){RR('#c8aa60',1+i*5,1+j*7,4,6,.3);E('#3a3a3a',3+i*5,4+j*7,.5,.5,0,0)}break;
    case'B':RR('#a8784a',1,1,14,13,.6);RR('#f4f0e4',3,3,4,5,.2,0);RR('#e8d070',9,2,4,4,.2,0);RR('#d8d8d8',8,8,5,4,.2,0);RR('#2a2a2a',3.6,9,3,3,.2,0);break;
    case'~':RR('#8a8a86',0,0,16,16,0);RR('#3a6a7a',1,2,14,12,.4,0);for(let i=0;i<3;i++)E('#9ab0b8',3+r()*10,4+r()*8,1.4,.5,0,0);break;
    default:if(typeof drawFurnMore==='function')drawFurnMore(sc,c,x,y,r);break;
    case'i':RR('#5a4030',7,6,2,9,.3);RR('#3f5a3f',2,1,12,7,.6);RR('#e8e0c8',3,2,10,5,.3,0);break;
  }
}
