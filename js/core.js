// Helpers, world map generation, game data, save state
const $=s=>document.querySelector(s);
const cv=$('#c'),ctx=cv.getContext('2d');
const dk=document.createElement('canvas'),dctx=dk.getContext('2d');
const W=230,H=190;
const G=0,F=1,TR=2,LK=3,DP=4,RV=5,MD=6,RD=7,TL=8,RK=9,LV=10,SH=11,BR=12,BD=13,BU=14,DK=15,CV=16,CR=17,NTILE=18;
const map=new Uint8Array(W*H);
const at=(x,y)=>(x<0||y<0||x>=W||y>=H)?TR:map[y*W+x];
const set=(x,y,t)=>{if(x>=0&&y>=0&&x<W&&y<H)map[y*W+x]=t};
const tAt=(x,y)=>at(Math.floor(x),Math.floor(y));
const FB=new Set([TR,LK,DP,RV,RK,BD,BU,CR]);
const footOK=t=>!FB.has(t);
const TK=new Set([G,F,TL,RD,MD,BR,SH,LV,CV,DK,BU]);
const truckOK=t=>TK.has(t);
const canoeOK=t=>t===LK||t===DP||t===RV||t===BR||t===CR;
const sqOK=t=>!WATER(t)&&t!==RK&&t!==BD;
const WATER=t=>t===LK||t===DP||t===RV||t===CR;
const rnd=Math.random,rr=(a,b)=>a+rnd()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,dist=(a,b,c,d)=>Math.hypot(a-c,b-d),pick=a=>a[Math.floor(rnd()*a.length)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash(x,y){let h=(x*374761393+y*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,s=t=>t*t*(3-2*t);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1),u=s(xf),v=s(yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const fbm=(x,y)=>vnoise(x,y)*.6+vnoise(x*2.1+7,y*2.1+3)*.3+vnoise(x*4.3+1,y*4.3+9)*.1;
function line(pts,w,fn){const R=Math.ceil(w);for(let i=0;i<pts.length-1;i++){const[ax,ay]=pts[i],[ex,ey]=pts[i+1],L=Math.hypot(ex-ax,ey-ay)||1;for(let s=0;s<=L;s+=.4){const x=ax+(ex-ax)*s/L,y=ay+(ey-ay)*s/L;for(let oy=-R;oy<=R;oy++)for(let ox=-R;ox<=R;ox++)if(ox*ox+oy*oy<=w*w)fn(Math.floor(x+ox),Math.floor(y+oy))}}}
const disc=(cx,cy,r,fn)=>{for(let y=Math.floor(cy-r-1);y<=Math.ceil(cy+r+1);y++)for(let x=Math.floor(cx-r-1);x<=Math.ceil(cx+r+1);x++){const d=Math.hypot(x+.5-cx,y+.5-cy)/r;if(d<=1.3)fn(x,y,d)}};

/* ---------- world ---------- */
const BLDGS=[
  {x:75,y:94,w:6,h:4,name:'LAVA ROCK TAVERN',kind:'bar',scene:'bar_cougar',wall:'#5a4a3a',roof:'#2e2a26',sign:'#7a2a1e'},
  {x:84,y:156,w:8,h:4,name:'GORGE GROCERY',kind:'grocery',scene:'grocery',wall:'#c8bfa8',roof:'#4a5a6a',sign:'#2a5a3a'},
  {x:96,y:156,w:6,h:4,name:'RIVERSIDE DINER',kind:'diner',scene:'diner',wall:'#d8c8a0',roof:'#8a2a24',sign:'#2a3a5a'},
  {x:126,y:143,w:6,h:4,name:'WIND RIVER SALOON',kind:'bar',scene:'bar_carson',wall:'#7a5a3a',roof:'#3a2a1e',sign:'#3a2a1a'},
  {x:74,y:155,w:6,h:4,name:'SHERIFF',kind:'sheriff',scene:'jail',wall:'#c8c0a8',roof:'#3a4a3a',sign:'#3a3a3a'},
  {x:63,y:89,w:5,h:3,name:'COUGAR MOTEL',kind:'lodge',town:'Cougar',price:20,wall:'#b8a078',roof:'#3a5a3a',sign:'#2a4a2a'},
  {x:86,y:151,w:6,h:3,name:'COLUMBIA GORGE INN',kind:'lodge',town:'Stevenson',price:35,wall:'#d8d0c0',roof:'#3a4a6a',sign:'#2a3a5a'},
  {x:132,y:139,w:5,h:3,name:'HOT SPRINGS RESORT',kind:'lodge',town:'Carson',price:45,wall:'#c8b898',roof:'#6a3a2a',sign:'#5a2a1a'},
  {x:199,y:99,w:5,h:3,name:'MT. ADAMS LODGE',kind:'lodge',town:'Trout Lake',price:30,wall:'#8a6a4a',roof:'#2e3a2e',sign:'#3a2a1a'},
  {x:192,y:96,w:6,h:4,name:'HUCKLEBERRY CAFE',kind:'diner',scene:'cafe',wall:'#e0d6c0',roof:'#5b4a9c',sign:'#5b4a9c'},
  ...[[57,93],[80,164],[102,164],[86,165],[124,152],[137,145],[186,107],[206,97],[76,88]].map(([x,y],i)=>({x,y,w:3,h:2,kind:'house',wall:['#c9b28a','#a8b8c0','#d8c8b0','#b89a7a'][i%4],roof:['#6a3a2a','#3a4a5a','#5a5a5a'][i%3]}))
];
const TOWNS=[[68,98],[92,163],[130,150],[197,102]];
function gen(){
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const n=fbm(x/9,y/9),m=fbm(x/13+40,y/13+40);let t=F;if(m>.64)t=G;else if(hash(x+999,y+31)<.2+.55*n)t=TR;if(x<3||y<3||x>=W-3||y>=H-3)t=TR;map[y*W+x]=t}
  const notW=(x,y)=>!WATER(at(x,y));
  for(let y=15;y<48;y++)for(let x=76;x<118;x++){const d=Math.hypot((x+.5-96)/14,(y+.5-30)/8.5)+(vnoise(x/4,y/4)-.5)*.3;if(d<.62)set(x,y,DP);else if(d<1)set(x,y,LK);else if(d<1.22)set(x,y,SH)}
  const RIV=[[0,47],[12,45],[24,48],[36,47],[46,51],[56,55],[66,58],[78,63],[90,66],[102,70],[116,71],[130,75],[150,76]];
  line(RIV,3,(x,y)=>{if(at(x,y)===TR)set(x,y,F)});line(RIV,1.6,(x,y)=>set(x,y,RV));
  const clear=(cx,cy,r)=>disc(cx,cy,r,(x,y,d)=>{if(d<1&&notW(x,y))set(x,y,G)});
  clear(60,67,6);clear(66,99,7.5);clear(26,86,11);clear(120,52,8);clear(116,13,4.5);clear(22,15,4.5);clear(47,55,3);
  disc(26,86,10,(x,y,d)=>{if(d<.95&&fbm(x/3.5,y/3.5)>.42)set(x,y,MD)});
  disc(124,86,12,(x,y,d)=>{if(d<1&&notW(x,y))set(x,y,fbm(x/3+5,y/3)>.64&&d>.35?RK:LV)});
  disc(120,52,7,(x,y,d)=>{if(d<.95&&hash(x*3,y*7)<.16)set(x,y,BU)});
  disc(116,13,4.5,(x,y,d)=>{if(d>.85&&d<1.15&&y<13)set(x,y,RK)});disc(22,15,4.5,(x,y,d)=>{if(d>.85&&d<1.15&&y<15)set(x,y,RK)});
  const road=pts=>{line(pts,2.6,(x,y)=>{const t=at(x,y);if(t===TR||t===BU||t===RK)set(x,y,F)});line(pts,1.05,(x,y)=>{const t=at(x,y);set(x,y,WATER(t)||t===BR?BR:RD)})};
  road([[70,106],[70,92],[64,77],[60,70],[62,60],[66,55],[76,48],[88,44],[96,43]]);
  road([[64,77],[50,82],[36,85],[24,86]]);
  line([[36,85],[31,78],[20,80],[17,90],[27,94],[36,85]],2.6,(x,y)=>{if(at(x,y)===TR)set(x,y,G)});line([[36,85],[31,78],[20,80],[17,90],[27,94],[36,85]],1.2,(x,y)=>{if(!WATER(at(x,y)))set(x,y,MD)});
  road([[70,92],[85,93],[100,90],[114,88],[121,87]]);
  const trail=pts=>{line(pts,1.6,(x,y)=>{const t=at(x,y);if(t===TR||t===BU||t===RK)set(x,y,F)});line(pts,1.1,(x,y)=>{if(WATER(at(x,y)))set(x,y,BR)});line(pts,.5,(x,y)=>{const t=at(x,y);if(t!==RD&&t!==BR&&t!==DK&&t!==G)set(x,y,TL)})};
  trail([[57,63],[50,58],[44,52],[40,46],[34,36],[28,26],[23,17]]);
  trail([[52,60],[48,56]]);
  trail([[97,43],[106,44],[114,40],[118,30],[117,20],[116,14]]);
  trail([[90,44],[104,49],[113,52]]);
  line([[150,76],[162,78],[172,74],[182,70]],3,(x,y)=>{if(at(x,y)===TR)set(x,y,F)});line([[150,76],[162,78],[172,74],[182,70]],1.4,(x,y)=>set(x,y,RV));
  const WR=[[128,108],[126,122],[121,138],[118,150],[114,162],[110,179]];line(WR,2.6,(x,y)=>{if(at(x,y)===TR)set(x,y,F)});line(WR,1.2,(x,y)=>set(x,y,RV));
  for(let x=0;x<W;x++){const e=175+vnoise(x/9,7)*3;for(let y=Math.floor(e)-2;y<H;y++){if(y>=e)set(x,y,CR);else if(y>=e-1.6&&at(x,y)!==RV)set(x,y,SH)}}
  clear(68,98,11.5);clear(92,163,13);clear(80,159,8);road([[77,160],[80,161]]);clear(130,150,9.5);
  disc(198,100,24,(x,y,d)=>{if(d<1&&notW(x,y)&&fbm(x/12+9,y/12)>.4)set(x,y,G)});clear(197,102,11);
  for(let y=82;y<95;y++)for(let x=200;x<222;x++){const d=Math.hypot((x+.5-210)/5.5,(y+.5-88)/3.2);if(d<1)set(x,y,d<.5?DP:LK);else if(d<1.3)set(x,y,SH)}
  road([[70,106],[72,118],[85,130],[100,138],[112,142],[121,147],[130,149],[134,153],[131,161],[124,167],[118,170]]);
  road([[3,171],[40,170],[80,169],[92,170],[110,169],[118,170],[150,170],[190,171],[227,171]]);
  road([[92,170],[92,161]]);road([[79,161],[106,161]]);
  road([[121,87],[140,92],[160,96],[180,100],[198,104]]);road([[186,104],[210,104]]);road([[198,104],[200,125],[205,150],[210,171]]);
  road([[71,99],[80,99]]);
  trail([[133,147],[135,136],[134,126],[132,116],[131,112]]);clear(134,125,3);clear(131.5,111.5,2.4);clear(192.5,98.5,1.6);
  for(const b of BLDGS)for(let x=b.x;x<b.x+b.w;x++)for(let y=b.y;y<b.y+b.h;y++)set(x,y,BD);
  for(let x=61;x<=67;x++)for(let y=97;y<=100;y++)set(x,y,BD);
  for(let y=37;y<=41;y++)set(96,y,DK);
  for(let x=95;x<=98;x++)for(let y=33;y<=36;y++)if(at(x,y)!==DP)set(x,y,LK);
  set(126,83,CV);set(127,83,CV);
}
const ZONES=[['Camp Hollow',60,67,8],['Cougar',68,98,12],['Stevenson',92,163,14],['Carson',130,150,11],['Trout Lake',197,101,16],['Wind River',122,128,6],['Takhlakh Lake',96,30,17],['Lower Lewis Falls',47,53,5],['Lewis River',78,62,9],['Lewis River',20,47,9],['Lewis River',118,72,9],['Mud Hole Flats',26,86,12],['Ape Cave Lava Flow',124,86,13],['Huckleberry Meadow',120,52,9],['Mt. Adams Viewpoint',116,13,7],['Mt. St. Helens Viewpoint',22,15,7]];
const OBJ=[
  {t:'tent',x:57.5,y:65.3,lab:'Sleep in the tent',fn:()=>sleepAsk()},
  {t:'fire',x:61,y:66.4,lab:'Campfire',fn:()=>fireMenu()},
  {t:'log',x:59.4,y:67.2},
  {t:'dale',x:64,y:65.6,lab:'Talk to Uncle Dale',fn:()=>talkDale()},
  {t:'sign',x:55.5,y:70.6,lab:'Read sign',text:'CAMP HOLLOW\nPack it in, pack it out. Fires in the ring only.\nTrail north: Lower Lewis Falls and the St. Helens Viewpoint.'},
  {t:'store',x:64.5,y:101},
  ...BLDGS.filter(b=>b.kind==='lodge').map(b=>({t:'lodgedoor',b,x:b.x+b.w/2,y:b.y+b.h+.4,lab:`Rent a room at the ${b.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())} ($${b.price})`,fn:()=>rentRoom(b)})),
  ...BLDGS.map(b=>({t:'bldg',b,x:b.x+b.w/2,y:b.y+b.h,lab:b.scene?`Go into ${b.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())}`:null,fn:b.scene?()=>enterScene(b.scene):null})),
  {t:'pump',x:136.5,y:151},{t:'pump',x:203.5,y:102},
  ...[['Cougar',73.5,102],['Stevenson',104.5,160.4],['Carson',133.5,148.6],['Trout Lake',200.5,101.6]].map(([town,x,y])=>({t:'board',x,y,town,lab:`Read the ${town} Help Wanted board`,fn:()=>boardMenu(town)})),
  {t:'sign',x:89.5,y:171.6,lab:'Read sign',text:'STEVENSON\nOn the Columbia River. Gorge Grocery and the Riverside Diner up Main Street.'},
  {t:'sign',x:123.5,y:149.6,lab:'Read sign',text:'CARSON\nWind River Saloon. Gas. Hot springs up the road somewhere.'},
  {t:'sign',x:185.5,y:102.6,lab:'Read sign',text:'TROUT LAKE\nGateway to Mt. Adams. Huckleberry Cafe on the left. Lake out back.'},
  {t:'sign',x:72.5,y:90.6,lab:'Read sign',text:'COUGAR\nCougar Store, Lava Rock Tavern. Highway south to Carson and Stevenson.'},
  {t:'darlene',x:64.5,y:101.9,lab:'Shop with Darlene',fn:()=>openShop()},
  {t:'pump',x:72.8,y:100.6,lab:'Fill up the truck',fn:()=>pump()},
  {t:'view',x:116.5,y:14.8,id:'adams',lab:'Look out at Mt. Adams',fn:()=>vista('adams')},
  {t:'view',x:22.5,y:16.8,id:'helens',lab:'Look out at Mt. St. Helens',fn:()=>vista('helens')},
  {t:'view',x:47.5,y:56.8,id:'falls',lab:'Look at the falls',fn:()=>vista('falls')},
  {t:'cave',x:126.5,y:84,lab:'Explore Ape Cave',fn:()=>cave()},
  {t:'sign',x:38,y:82.6,lab:'Read sign',text:'MUD HOLE FLATS\nFour-wheel drive recommended. Locals film everything.'},
  {t:'sign',x:117.5,y:90.4,lab:'Read sign',text:'APE CAVE\nLava tube, about 2,000 years old. Bring a light. Report anything big and hairy to Uncle Dale.'},
  {t:'sign',x:99.5,y:45.4,lab:'Read sign',text:'TAKHLAKH LAKE\nCanoe at the dock. Trail east to the Mt. Adams Viewpoint. Huckleberry Meadow down the path southeast.'}
];

/* ---------- data ---------- */
const ITEMS={
  Worms:{buy:[4,10],desc:'Bait. Fish bite way faster.'},
  Ammo:{buy:[15,10],desc:'Rifle rounds, box of 10.'},
  Coffee:{buy:[3,1],en:30,desc:'Gas station coffee. +30 energy.'},
  Jerky:{buy:[2,1],en:20,desc:'Teriyaki jerky. +20 energy.'},
  Beer:{buy:[8,6],desc:'Six-pack of cheap lager. Best enjoyed sittin\' by the fire.'},
  'Gas Can':{buy:[12,1],desc:'Pours 40% into the truck tank. Walk up to the truck to use it.'},
  Donuts:{buy:[8,1],desc:'Squatch bait. Set it out at night and lie low.'},
  'Rainbow Trout':{sell:10,fish:1},'Brook Trout':{sell:12,fish:1},Kokanee:{sell:18,fish:1},'Brown Trout':{sell:25,fish:1},'Lunker Rainbow':{sell:40,fish:1},'Cutthroat Trout':{sell:14,fish:1},Steelhead:{sell:30,fish:1},'Chinook Salmon':{sell:55,fish:1},
  Venison:{sell:35,raw:'Venison Steak'},'Elk Meat':{sell:60,raw:'Elk Steak'},
  Huckleberries:{sell:3,en:4},
  Walleye:{sell:18,fish:1},'Smallmouth Bass':{sell:14,fish:1},'American Shad':{sell:6,fish:1},
  Soda:{en:8},'Energy Drink':{en:35},Apples:{en:6},Bananas:{en:6},'Canned Chili':{en:25},'Instant Ramen':{en:12},'Pancake Mix':{raw:'Flapjacks'},Flapjacks:{en:35},'Potato Chips':{en:12},'Candy Bar':{en:14},'Trail Mix':{en:20},Ribeye:{raw:'Grilled Ribeye'},'Grilled Ribeye':{en:60},'Hot Dogs':{raw:'Campfire Hot Dogs'},'Campfire Hot Dogs':{en:25},'Deli Sandwich':{en:40},Eggs:{raw:'Camp Breakfast'},'Camp Breakfast':{en:40},Cheese:{en:18},'Huckleberry Pie':{en:45},Bread:{en:10},
  'Campfire Fish':{en:30},'Venison Steak':{en:45},'Elk Steak':{en:60},
  Firewood:{sell:4},'Blobsquatch Photo':{sell:25},'Blurry Squatch Photo':{sell:150}
};
const GEAR=[{id:'axe',name:'Felling Axe',cost:25,desc:'Chop down trees for firewood. Clears a path for the truck too.'},{id:'lantern',name:'Lantern',cost:35,desc:'Light up way more of the woods at night. Opens up Ape Cave.'},{id:'rod',name:'Ultralight Rod',cost:60,desc:'Bigger catch zone when you reel.'},{id:'lift',name:'6-inch Lift Kit',cost:120,desc:'Faster through the mud, more mud cred.'}];
const FISH={columbia:[['Chinook Salmon',24,.85],['Steelhead',18,.65],['Walleye',20,.5],['Smallmouth Bass',20,.45],['American Shad',10,.4],['White Sturgeon',8,.95]],shore:[['Rainbow Trout',60,.3],['Brook Trout',30,.35],['Kokanee',10,.5]],deep:[['Rainbow Trout',30,.3],['Kokanee',35,.5],['Brown Trout',15,.55],['Lunker Rainbow',20,.75]],river:[['Cutthroat Trout',45,.45],['Steelhead',28,.65],['Chinook Salmon',12,.85],['Bull Trout',15,.6]]};
const GOALS=[['fish1','Catch your first fish',0],['fish10','Catch 10 fish',20],['chinook','Land a Chinook salmon',25],['deer','Bag a blacktail deer',0],['elk','Bag a Roosevelt elk',30],['camp','Cook a meal over the campfire',0],['canoe','Paddle around Takhlakh Lake',10],['berries','Pick 20 huckleberries',10],['miles','Hike 3 miles of trail',20],['views','Visit all three viewpoints',50],['mud100','Earn 100 mud cred',25],['mud500','Earn 500 mud cred, Mud Boss',100],['rocks','Chuck 20 rocks in the campfire',5],['evid5','Find 5 pieces of Squatch sign',0],['photo','Get a clear picture of Sasquatch',0]];
const TOOLS=['Hands','Rod','Rifle','Camera','Eat','Bait','Axe'];
const DARLENE=["Coffee's fresh. Ish.","You smell like a mud bog, hon.","Dale owes me eleven dollars, tell him.","Lotta folks come lookin' for him. Most just find a stump.","Worms are in the cooler by the pop."];
const DALE_TIPS=["Hold the A button to reel. Keep the green box on the fish.","Fish bite quicker on worms. Darlene sells 'em by the ten.","Deer spook easy. Walk soft with Shift, or tilt the stick just a little.","Truck's for muddin'. Mud Hole Flats, southwest. Locals pay for good footage.","River's got steelhead and Chinook. Bull trout too, but those are protected. Throw 'em back.","Huckleberry Meadow's east of the lake. Good eatin' and Darlene buys 'em.","Grab a lantern before you go in Ape Cave. Black as the inside of a cow in there.","Back in 1924 some miners swore a pack of apes chucked rocks at their cabin up Ape Canyon. Swore it till they died.","Skamania County outlawed killin' a Sasquatch back in 1969. You want him, you get him on film."];

/* ---------- state ---------- */
let S,mode='foot',animals=[],evid=[],bait=null,sq=null,parts=[],fishing=null,started=false,paused=true,T=0,muted=false;
const pl={x:60.5,y:69.5,dx:0,dy:1,anim:0,moving:false,sneak:false,still:0};
let lastZone='',sqCheck=0,gasWarn=false,flash=0,dayLog={fish:0,meat:0,money0:0};
function newState(){return{day:1,time:360,money:50,energy:100,gas:100,dirt:0,inv:{Worms:10,Ammo:5,Jerky:3},up:{},flags:{},st:{fish:0,deer:0,elk:0,mud:0,trail:0,paddle:0,berries:0,photos:0,views:{}},ev:0,picked:{},player:{x:60.5,y:69.5},truck:{x:62.5,y:71.5,dx:0,dy:1,h:Math.PI/2},canoe:{x:96.5,y:36.5},tool:1,chopped:[],caveDay:0,mudPaid:0,mode:'foot'}}
const inv=n=>S.inv[n]||0;
const give=(n,c=1)=>{S.inv[n]=inv(n)+c;if(S.inv[n]<=0)delete S.inv[n]};
function saveKey(){return S&&S.dev?'squatchCountryDev':'squatchCountry1'}
function save(){if(!started)return;S.player={x:pl.x,y:pl.y};S.mode=mode;try{localStorage.setItem(saveKey(),JSON.stringify(S))}catch(e){}}
function loadSave(){try{const s=localStorage.getItem(saveKey());return s?JSON.parse(s):null}catch(e){return null}}

