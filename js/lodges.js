// Insides of the lodges and motels, camp host cabins, the Canopy Crane station and the Cougar Store
/* ---------- more interiors ----------
   Same text-grid rooms as js/interiors.js. New furniture letters here:
     F  stone fireplace   V  vending machine   I  ice machine     v  lobby TV
     W  big window        S  sofa              L  guestbook       A  soaking tub
     X  climbing gear     N  route map         U  wood stove      Y  crane gondola
     q  research bench    Z  chest freezer     H  shelf  k  counter  B  board
   LODGE_SCENES says which building opens which room. Renting a room happens
   at the front desk inside.
*/
const LOBBY_NEWS=['Channel 6: "Skamania County commissioners vote to repave the Wind River Highway. Again."','The weatherman points at a map of rain. Then more rain.','A news crew interviews a man holding a plaster footprint the size of a canoe paddle.','Fishing report: steelhead stacked up at the Wind River mouth. Everybody and his brother is out there.','A rerun of a show where three guys in camo shout at the woods for an hour.','Local news: "Bigfoot sighting near Trout Lake turns out to be a very large man named Gene."'];
const GUESTBOOK=['"Lovely view, quiet rooms. Heard knocking in the woods at 2 AM. Five stars." - The Hendersons, Ohio','"Saw a bald eagle take a salmon right off the water. Kids lost their minds." - D.R.','"Something walked past our window at night. Tall. My husband says it was the owner. The owner is five foot two." - M.','"Best huckleberry pancakes in the state, and I\'ve had them all." - anonymous','"Windsurfed the Hatchery. Got humbled. Coming back next year." - Kai, Hood River'];
const CAMP_HOSTS={
  'Beaver Campground':{name:'Vern',o:{shirt:'#5a7a3a',plaid:'#3a5a2a',cap:'#4a3a2a',beard:'#9a9a9a'},lines:['Welcome to Beaver Campground. Big old maples, the Wind River right there, quiet hours at ten.','The fish hatchery\'s up the road a ways. Spring Chinook come back to it every year.','Campsite\'s twelve bucks. Fires in the rings only, and don\'t feed the bears. Or anything bigger.'],
    board:'BEAVER CAMPGROUND\n- Quiet hours 10 PM to 6 AM\n- Firewood: buy local, don\'t haul in bugs\n- Wind River: catch and release for wild steelhead\n- Somebody pinned up a drawing of a big hairy shape by the river. Under it: "SITE 14, 3 AM. NOT A BEAR."'},
  'Home Valley Park':{name:'Gary',o:{shirt:'#6a7a3a',plaid:'#4a5a2a',cap:'#2e5a2e',beard:'#5a3a2a'},lines:['County campground. Fifteen bucks a night, quiet hours at ten.','Somebody keeps stackin\' rocks by the fire rings at night. Not me. Not the kids. I asked.','Trains go by all night. You get used to it by night three.'],
    board:'HOME VALLEY PARK\n- Day use closes at dusk\n- Swim at your own risk, the Columbia is COLD and FAST\n- Fishing derby at the Wind River mouth, Summer 6\n- LOST: blue cooler, has a sticker that says "I BRAKE FOR SASQUATCH"'},
  'Government Mineral Springs':{name:'Opal',o:{shirt:'#6a5a3a',plaid:null,hair:'#d8d8d8',bun:1},lines:['These cedars were old when Lewis and Clark came through.','Spring water tastes like a rusty nail. Folks swear by it.','Trapper Creek trail goes up into the wilderness. Go light, go early.'],
    board:'GOVERNMENT MINERAL SPRINGS\n- The hotel that stood here burned in 1935. The spring\'s still running.\n- Trapper Creek Wilderness: permits at the trailhead\n- Falls Creek Falls trail starts to the west\n- A note: "Elk herd crossing the meadow most evenings. Please don\'t chase them in your truck, Dwayne."'},
  'Panther Creek Campground':{name:'Dewey',o:{shirt:'#3a6a5a',plaid:'#2a4a3a',cap:'#c84a2a',beard:'#3a2a1a'},lines:['PCT hikers roll through all summer. They\'ll trade you a story for a soda.','Panther Creek Falls is just upstream. Wide as a barn, lacy as a doily.','Bear came through camp Tuesday. Ate a hiker\'s whole bag of oatmeal. Hiker was fine.'],
    board:'PANTHER CREEK CAMPGROUND\n- Pacific Crest Trail crossing. Hiker box by the outhouse: take what you need, leave what you don\'t\n- Bear country: hang your food\n- Panther Creek Falls viewpoint, short walk upstream\n- Hiker register, last entry: "Heard a whoop on the ridge at midnight. Answered it. Shouldn\'t have."'},
  'Paradise Creek Campground':{name:'Lars',o:{shirt:'#8a4a2a',plaid:'#5a2a1a',hat:'beanie',cap:'#3a3a5a',beard:'#c8a070'},lines:['End of the road. Quietest camp on the Wind.','Old-timers say the big fella walks the creek bottom up here. I just say the mice are bad.','Bring a jacket. The cold settles in this hollow every night.'],
    board:'PARADISE CREEK CAMPGROUND\n- End of the pavement. Beyond here, you\'re on your own\n- Old-growth trail loop, 1 mile\n- No cell service. There never will be.\n- Somebody carved into the board: 16 IN. TRACK, CREEK BOTTOM, OCT \'77'}
};
// In winter the sites are closed (js/winter-shelter.js); the hosts stay for the firewood and the stove
const CAMP_WINTER=['Sites are closed till the snow melts. Come in and thaw out, though.','Nobody camps in this. Get a room in town. I can sell you firewood, and the stove\'s free.','I stay on all winter to keep the roof shoveled. You\'re the first face I\'ve seen in a week.'];
const CAMP_ROWS=["##########","#H.U..B..#","#........#","#.kk.....#","#........#","####EE####"];
const LODGE_SCENES={'COUGAR MOTEL':'cougar_motel','COLUMBIA GORGE INN':'gorge_inn','THE LODGE':'the_lodge','HOT SPRINGS RESORT':'hot_springs','MT. ADAMS LODGE':'adams_lodge','MOTEL':'hv_motel','CANOPY CRANE':'crane_station'};

Object.assign(SCN,{
  cougar_motel:{name:'Cougar Motel',kind:'hall',rows:["############","#vS....VI..#","#..........#","#.kkk......#","#..........#","#####EE#####"],floor:['#8a7a5a','#7e6e50'],wall:'#3a5a3a',town:'Cougar',
    spots:{k:['Ring the bell at the desk','desk'],v:['Watch the lobby TV','tv'],S:['Watch the lobby TV','tv'],V:['Use the vending machine','vend'],I:['Try the ice machine','ice']},
    npc:[{x:3.5,y:2.4,d:'d',o:{shirt:'#c86a8a',plaid:null,hair:'#d8b060',bun:1},name:'Doreen',act:'desk',lines:['Room\'s twenty. TV gets two channels and one of \'em is fishing.','Ice machine\'s been broke since Carter. We call it the "nice" machine. It\'s nice to look at.','Lotta Bigfoot hunters stay here. Most of \'em check out early.']}]},
  gorge_inn:{name:'Columbia Gorge Inn',kind:'hall',rows:["##############","#WWWWWWWWWWWW#","#............#","#.SS..L...kk.#","#............#","#F...........#","######EE######"],floor:['#c8b89a','#bcac8e'],wall:'#2a3a5a',town:'Stevenson',
    spots:{W:['Look out at the river','gorgeview'],L:['Read the guestbook','guestbook'],F:['Warm up by the fire','fire'],k:['Talk to the front desk','desk'],S:['Look out at the river','gorgeview']},
    npc:[{x:10.5,y:2.4,d:'d',o:{shirt:'#2a3a5a',plaid:null,vest:'#8a2a2a',hair:'#5a4a3a'},name:'Mr. Haskell',act:'desk',lines:['Every room faces the river. I made sure of it in 1971.','Windsurfers in summer, eagles in winter. The view earns its keep.','Sign the guestbook. Folks write the darnedest things in it.']}]},
  the_lodge:{name:'The Lodge',kind:'hall',rows:["################","#FFF......WWWWW#","#..............#","#.SS..SS.......#","#..........kkk.#","#.AA...........#","#..............#","#######EE#######"],floor:['#a87c4c','#9a6e40'],wall:'#3a2a1a',town:'Stevenson',
    spots:{F:['Sit by the big stone fireplace','fire'],W:['Look out at the river','gorgeview'],A:['Book the spa ($25)','spa'],k:['Talk to Blaine at the front desk','desk'],S:['Sit by the big stone fireplace','fire']},
    menu:[['Columbia Salmon Dinner',28,80],['Elk Burger',18,60],['Huckleberry Cheesecake',12,35]],
    npc:[{x:12.5,y:3.4,d:'d',o:{shirt:'#f0f0f0',plaid:null,vest:'#2a2a2a',hair:'#3a2a1a'},name:'Blaine',act:'desk',lines:['Welcome to the Lodge. We have a spa. You have... pine needles in your hair.','The dining room serves until nine. Collared shirts encouraged. Flannel tolerated.','A guest asked if we offer Bigfoot tours. I said we offer a gift shop.']},
      {x:6.5,y:4.5,d:'u',o:{shirt:'#e8e0d0',plaid:null,hair:'#e8c890',long:1,beard:null},name:'Portland couple',act:'guests'}]},
  hot_springs:{name:'Hot Springs Resort',kind:'hall',rows:["##############","#AAAA..AAAA..#","#AAAA..AAAA..#","#............#","#.kk......SS.#","#............#","######EE######"],floor:['#e8e0d0','#dcd4c4'],wall:'#6a3a2a',town:'Carson',
    spots:{A:['Soak in the mineral bath ($8)','soak'],k:['Talk to Coral','desk'],S:['Rest on the cot','sheetwrap']},
    npc:[{x:2.5,y:3.4,d:'d',o:{shirt:'#c8a8c8',plaid:null,hair:'#3a2a1a',bun:1,apron:'#ffffff'},name:'Coral',act:'desk',lines:['These springs have been a resort since the 1890s. The water smells like eggs and cures everything else.','Soak first, then the wrap. Doctor\'s orders. I\'m not a doctor.','Loggers used to come down from the woods and soak the whole winter out.']}]},
  adams_lodge:{name:'Mt. Adams Lodge',kind:'hall',rows:["##############","#XXXX..NN..U.#","#............#","#.SS.....kkk.#","#............#","######EE######"],floor:['#8a6a4a','#7e5e40'],wall:'#2e3a2e',town:'Trout Lake',
    spots:{X:['Look over the climbing gear','gear'],N:['Study the route map','route'],U:['Warm up by the wood stove','fire'],k:['Talk to Gunnar at the desk','desk'],S:['Talk climbing with Jess','guide']},
    npc:[{x:10.5,y:2.4,d:'d',o:{shirt:'#8a3a2a',plaid:'#5a2a1a',beard:'#c8a070',hair:'#c8a070'},name:'Gunnar',act:'desk',lines:['Climbers up at three, back by dark, sunburned on the eyelids.','Room\'s thirty. Boots off at the door or I hose you down.','Mountain makes its own weather. Check with Jess before you go up.']},
      {x:3.5,y:2.4,d:'d',o:{shirt:'#2a8ad8',plaid:null,pants:'#3a3a3a',hat:'beanie',cap:'#e8c030',hair:'#8a5a3a',long:1},name:'Jess (climbing guide)',act:'guide'}]},
  hv_motel:{name:'Home Valley Motel',kind:'hall',rows:["############","#Z..v....I.#","#..........#","#.kkk....B.#","#..........#","#####EE#####"],floor:['#b8a888','#ac9c7c'],wall:'#3f5a3f',town:'Home Valley',
    spots:{Z:['Look in the anglers\' freezer','freezer'],v:['Watch the lobby TV','tv'],I:['Try the ice machine','iceok'],B:['Read the fishing report','fishreport'],k:['Ring the bell at the desk','desk']},
    npc:[{x:3.5,y:2.4,d:'d',o:{shirt:'#4a6a8a',plaid:null,cap:'#2a4a2a',beard:'#7a6a5a'},name:'Walt Sr.',act:'desk',lines:['My boy Walt Jr. fishes the Stevenson bank. Tell him to call his father.','Forty a night. Freezer\'s free for guests. Don\'t put bait in it.','Steelheaders up at four. Keep it down after nine, they\'re grumpy.']}]},
  crane_station:{name:'Wind River Canopy Crane',kind:'hall',rows:["############","#qqq..NN...#","#..........#","#.Y......k.#","#..........#","#####EE#####"],floor:['#c8c0a8','#bcb49c'],wall:'#2f4a35',town:'Stabler',
    spots:{Y:['Ride the gondola up into the canopy','gondola'],q:['Look at the research bench','bench'],N:['Read the canopy chart','chart'],k:['Talk to Priya','priya']},
    npc:[{x:9.5,y:2.4,d:'d',o:{shirt:'#d8a030',plaid:null,pants:'#3a4a3a',hat:'cap',cap:'#2f4a35',hair:'#1a1a1a',long:1},name:'Priya',act:'priya',lines:['I spend my days 250 feet up in the old growth, counting lichens. Best office in the world.','From the gondola you can see owls nesting. And once, something big walking below. It didn\'t look up.','On a clear day you can see Mt. Adams from the top of the crane.']}]},
  cougar_store:{name:'Cougar Store',kind:'hall',rows:SHOP_ROWS,floor:['#c8b890','#b8a880'],wall:'#5a4030',town:'Cougar',
    spots:{H:['Browse the shelves','darlene'],k:['Pay at the register','darlene']},
    npc:[{x:10.5,y:5.7,d:'d',o:{shirt:'#3a6a8a',plaid:'#2a4a6a',cap:'#c84a2a',hair:'#a8703a'},name:'Tommy',act:'darlene',lines:['Aunt Darlene\'s out front. She sees everything from that porch.','Worms are in the cooler by the pop. They\'re always in the cooler by the pop.','I ain\'t supposed to say, but Dale\'s tab is longer than the receipt roll.']}]}
});
// Camp host cabins, one per campground
BLDGS.filter(b=>b.camp).forEach((b,i)=>{const h=CAMP_HOSTS[b.campName]||{name:'Camp host',lines:b.campLines||['Quiet hours at ten.'],board:b.campName};
  SCN['camp'+i]={name:b.campName+' camp host',kind:'hall',rows:CAMP_ROWS,floor:['#9a7a52','#8e6e48'],wall:'#4a3420',town:b.town,campB:b,
    spots:{k:['Talk to '+h.name,'camphost'],H:['Buy firewood ($6 for 3)','firewood'],U:['Warm up by the stove','fire'],B:['Read the campground board','campboard']},
    npc:[{x:2.5,y:2.4,d:'d',o:h.o||{shirt:'#5a7a3a',plaid:null,cap:'#4a3a2a'},name:h.name,act:'camphost',lines:h.lines}],board:h.board};
  b.scene='camp'+i;b.newRoom=1});
for(const b of BLDGS)if(LODGE_SCENES[b.name]&&(b.name!=='MOTEL'||b.town==='Home Valley')){b.scene=LODGE_SCENES[b.name];b.newRoom=1}
Object.assign(TOWN_OF,Object.fromEntries(Object.entries(SCN).filter(([,s])=>s.town).map(([id,s])=>[id,s.town])));
// The doors: buildings that now have a room open it; renting moves to the desk inside
for(let i=OBJ.length-1;i>=0;i--){const o=OBJ[i];if(!o.b||!o.b.newRoom)continue;
  if(o.t==='lodgedoor')OBJ.splice(i,1);
  else if(o.t==='bldg'){const b=o.b;o.lab=b.camp?`Go into the camp host cabin`:`Go into ${SCN[b.scene].name}`;o.fn=()=>enterScene(b.scene)}}
OBJ.push({t:'door',x:62.4,y:101.2,lab:'Go into the Cougar Store',fn:()=>enterScene('cougar_store')});

/* ---------- what you can do in them ---------- */
const sceneBldg=()=>BLDGS.find(b=>b.scene===S.scene);
function deskMenu(){
  const sc=sc_(),b=sceneBldg(),n=sc.npc.find(n=>n.act==='desk'),ok=act()!==1;
  // Businesses you can buy (js/business.js): the desk offers the deal, and owners sleep free
  const biz=b.name==='MT. ADAMS LODGE'&&typeof bizMenu==='function'?'lodge':null,mine=!!biz&&owns(biz);
  const btns=[[!ok?'No vacancy':mine?'Sleep here free':`Get a room ($${b.price})`,'room']];if(sc.menu)btns.push(['Dining room','dine']);if(biz&&ok)btns.push(['Talk business','biz']);const hk=visitHook(n);if(hk)btns.unshift([hk.btn,'qhook']);btns.push(['Just lookin\'','close']);
  say(n.name,mine?'Your usual room, boss? On the house.':pick(chainLines(n.name,n.lines)),btns,{qhook:()=>hk.fn(),room:()=>{if(!ok)return toast('"Booked up with hunters, hon. Try next year."');closeModal();rentRoom(b,1)},dine:()=>dineMenu(),biz:()=>bizMenu(biz)});
}
function dineMenu(){const sc=sc_();let h=`<h2>${esc(sc.name)} dining room</h2><p class=sub>White tablecloths. A man at the next table is explaining wine to a waiter who knows more about wine.</p><p><b>You've got $${S.money}</b> · Energy ${Math.round(S.energy)}</p>`;
  for(const[n,pr,en]of sc.menu)h+=`<div class=row><div><b>${esc(n)}</b><small>+${en} energy</small></div><div class=r><span class=price>$${pr}</span><button class=btn data-a=eat data-v="${esc(n)}" ${S.money<pr?'disabled':''}>Order</button></div></div>`;
  h+='<div class=btns><button class="btn hot" data-a=close>Check, please</button></div>';openModal(h,{eat:n=>{const e=sc.menu.find(x=>x[0]===n);closeModal();eatOut(...e)}})}
function campHostMenu(){const sc=sc_(),n=sc.npc[0],b=sc.campB;
  const shut=snowOn();
  say(n.name,pick(shut?CAMP_WINTER:n.lines),[...(shut?[]:[[`Pay for a campsite ($${b.price})`,'site']]),['Buy firewood ($6 for 3)','wood'],['Bye','close']],{site:()=>{closeModal();rentRoom(b)},wood:()=>{closeModal();INTERIOR_ACTS.firewood()}})}
Object.assign(INTERIOR_ACTS,{
  desk:()=>deskMenu(),
  tv:()=>{S.time+=30;S.energy=Math.min(100,S.energy+4);toast(pick(LOBBY_NEWS))},
  vend:()=>{if(S.money<2)return toast('Machine wants two bucks. You have lint.');S.money-=2;const it=pick(['Soda','Candy Bar']);give(it);sfx.pick();toast(`Clunk. One ${it.toLowerCase()}. Mostly undented.`)},
  ice:()=>toast(pick(['The ice machine groans like a moose. Nothing comes out.','A single ice cube drops. It is warm somehow.','Taped sign: OUT OF ORDER. Under it, in pen: SINCE 1977.'])),
  iceok:()=>toast('Free ice for guests, says the sign. You fill a cup. It actually works. Home Valley is a different kind of place.'),
  gorgeview:()=>spotView('gorge'),
  guestbook:()=>say('Guestbook',pick(GUESTBOOK)+'\n\n'+pick(GUESTBOOK)),
  fire:()=>{if(!onceToday(S.scene+':fire'))return toast('You already warmed your bones here today.');S.energy=Math.min(100,S.energy+12);S.time+=20;toast(pick(['The fire pops. Your boots steam. +12 energy','You doze off for a minute in the warm. +12 energy','Somebody\'s dog falls asleep on your feet. +12 energy']))},
  spa:()=>{if(S.money<25)return toast('The spa is $25. The robe alone is worth $40.');if(!onceToday('spa'))return toast('"One treatment a day, sir. Doctor\'s orders." Blaine is not a doctor.');S.money-=25;S.energy=Math.min(100,S.energy+60);buzz=0;S.time+=60;sfx.goal();toast('Mud wrap, hot stones, cucumber water. You\'ve never felt cleaner. +60 energy')},
  guests:()=>say('Portland couple',pick(['"We came for the Bigfoot experience. Do you know where we can buy a Bigfoot experience?"','"Is the salmon wild? Like, emotionally?"','"We saw a hairy man by the road. Oh, that was you? Lovely."'])),
  soak:()=>{if(S.money<8)return toast('Eight bucks to soak. Coral doesn\'t do IOUs.');if(!onceToday('soak'))return toast('"One soak a day, hon, or you\'ll turn into a raisin."');S.money-=8;S.energy=Math.min(100,S.energy+40);buzz=0;S.time+=45;addRep('Carson',2);sfx.goal();toast('Hot mineral water up to your chin. Every ache from the woods melts out. +40 energy')},
  sheetwrap:()=>{S.time+=30;S.energy=Math.min(100,S.energy+8);toast('Coral wraps you in hot sheets like a burrito. You lie there and think about nothing. +8 energy')},
  gear:()=>say('Climbing gear','Ice axes, crampons, a rope that\'s seen things. A hand-lettered sign: "SUMMIT RENTALS - ASK GUNNAR." Gunnar says to ask Jess.'),
  route:()=>say('South Climb route','Cold Springs trailhead, up the South Spur to Lunch Counter at about 9,000 feet, where climbers camp. Then a long slog up to Piker\'s Peak, the false summit, and on to the top at 12,276 feet. Someone has drawn a tiny Bigfoot waving from the summit.'),
  guide:()=>{const n=sc_().npc.find(n=>n.act==='guide');say(n.name,pick(['Start early. By noon the snow turns to mashed potatoes and the rockfall starts.','Lunch Counter\'s the best campsite in the state. Wind tries to steal your tent all night.','Glissade down the south side on your rear end. Fastest four thousand feet of your life.','I saw tracks once up on the Mazama Glacier. Barefoot. In the snow. At 10,000 feet.']))},
  freezer:()=>say('Anglers\' freezer','Frozen steelhead in grocery bags, each one labeled in marker: "DALE - DO NOT TOUCH", "WALT", "NOT YOURS, RANDY". One bag just says "???" and it is very heavy.'),
  fishreport:()=>{const tips=[['steelhead','the Wind River mouth at dawn'],['Chinook','off the Stevenson bank'],['walleye','the slow water below Bonneville'],['kokanee','Takhlakh Lake, deep'],['cutthroat','the upper Wind past Beaver']],[f,w]=pick(tips);say('Fishing report',`Chalkboard by the door, updated this morning:\n${f.toUpperCase()}: hot at ${w}.\nWater: high and cold. Wind: up in the afternoon.\nBottom corner, smaller: "BIGFOOT: still no comment."`)},
  firewood:()=>{if(S.money<6)return toast('Six bucks for a bundle.');S.money-=6;give('Firewood',3);sfx.pick();toast('Three bundles of split fir. Dry, even.')},
  camphost:()=>campHostMenu(),
  campboard:()=>say('Campground board',sc_().board),
  gondola:()=>{if(act()===1)return toast('The crane isn\'t built yet. It\'s 1969.');if(!onceToday('gondola'))return say('Priya','One ride a day. The crane operator has a union.');S.time+=60;S.energy=Math.max(0,S.energy-5);spotView('canopy')},
  bench:()=>say('Research bench','Microscope slides of lichen. A jar labeled RED TREE VOLE (EMPTY, HE GOT OUT). Notebooks on spotted owls, flying squirrels and a fungus that only grows 200 feet up.'),
  chart:()=>say('Canopy chart','The crane stands 250 feet tall in a stand of old-growth Douglas-fir and western hemlock, some of the trees around 500 years old. From the gondola, researchers can reach almost any treetop in a circle the size of six football fields.'),
  priya:()=>{const n=sc_().npc[0];say(n.name,pick(n.lines),[['Ride the gondola','g'],['Bye','close']],{g:()=>{closeModal();INTERIOR_ACTS.gondola()}})},
  darlene:()=>openShop()
});

/* ---------- drawing the new furniture ---------- */
function drawFurnMore(sc,c,x,y,r){
  switch(c){
    case'F':{const l=sc.rows[y][x-1]==='F',rt=sc.rows[y][x+1]==='F';RR('#6a6460',l?-.5:0,1,16+(l?.5:0)+(rt?.5:0),14,l||rt?0:.6);for(let i=0;i<4;i++)RR(i%2?'#7a7470':'#5e5854',(i*4+(y%2)*2)%16,3+i*2.6,5,2.2,.3,0);if(l===rt){RR('#1a1210',3,7,10,7,2,0);E('#ff9a2a',8,11,3.4,2.4,0,0);E('#ffd060',8,11.6,1.8,1.2,0,0)}else RR('#8a8480',0,1,16,2.4,.3,0);break}
    case'V':RR('#c8302a',2,0,12,15,1);RR('#bfe0ee',4,2,6,9,.4,0);for(let i=0;i<3;i++)for(let j=0;j<2;j++)RR(['#e8c030','#2a6ad8','#5a9a3a'][(i+j)%3],4.6+j*2.8,2.6+i*2.8,2.2,2,.3,0);RR('#2a2a2a',11,4,2,4,.3,0);break;
    case'I':RR('#c8ccd0',2,1,12,14,1);RR('#8a9298',3,9,10,4,.4,0);E('#e8f4fa',8,5,3,2,0,0);break;
    case'v':RR('#4a3a2a',2,8,12,7,.6);RR('#2a2a2a',3,1,10,8,1);RR(['#5a8aaa','#8aaa5a','#aa8a5a'][Math.floor(r()*3)],4,2,8,6,.4,0);break;
    case'W':RR('#5a3a22',0,0,16,15,.3);RR('#8ac0d8',1,1,14,8,.3,0);RR('#4a7a8a',1,9,14,5,.3,0);LN('#5a3a22',.8,[[8,1],[8,14]]);break;
    case'S':RR('#7a3a2a',0,4,16,10,2);RR('#8a4a3a',1,2,14,4,1.5,0);break;
    case'L':RR('#5a3a22',5,7,6,8,.4);RR('#f4f0e4',3,3,10,5,.4);LN('#3a3a3a',.4,[[4,5],[12,5]]);break;
    case'A':{const l=sc.rows[y][x-1]==='A',rt=sc.rows[y][x+1]==='A',t=sc.rows[y-1][x]==='A',bt=sc.rows[y+1]&&sc.rows[y+1][x]==='A';RR('#e8e4dc',l?0:1,t?0:1,16-(l?0:1)-(rt?0:1),16-(t?0:1)-(bt?0:1),l||rt?0:2);RR('#7ab8c0',l?0:2.5,t?0:2.5,16-(l?0:2.5)-(rt?0:2.5),16-(t?0:2.5)-(bt?0:2.5),0,0);if(r()<.5)E('rgba(255,255,255,.6)',4+r()*8,4+r()*8,2,1,0,0);break}
    case'X':RR('#7a5a3a',0,0,16,15,.4);LN('#8a8a8a',1,[[3,2],[3,12]]);E('#c8302a',3,2,1.4,1,0,0);LN('#8a8a8a',1,[[8,2],[10,12]]);RR('#e8c030',11,3,4,8,1);break;
    case'N':RR('#f0e8d0',0,1,16,13,.4);PG('#e8eef4',[[3,12],[8,3],[13,12]]);LN('#c8302a',.5,[[8,12],[7,8],[8,5],[8,3]]);break;
    case'U':RR('#2a2a2a',3,3,10,11,1.5);RR('#ff8a2a',5,7,6,4,.5,0);LN('#3a3a3a',1.5,[[8,3],[8,0]]);break;
    case'Y':RR('#e8c030',1,4,14,10,1);RR('#8ac0d8',3,6,10,4,.4,0);LN('#3a3a3a',.8,[[8,4],[8,0]]);break;
    case'q':RR('#8a8478',0,4,16,10,.6);RR('#2a2a2a',3,1,3,5,.4);E('#5a9a3a',11,6,2,1.4,0,0);RR('#f4f0e4',8,7,5,3,.2,0);break;
    case'Z':RR('#e8ecee',0,3,16,11,1);RR('#c8ccd0',0,3,16,2.4,.6,0);RR('#8a8a8a',6,6,4,1,.3,0);break;
    default:return false;
  }
  return true;
}
