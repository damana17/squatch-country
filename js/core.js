// Helpers, world map generation, game data, save state
const $=s=>document.querySelector(s);
const cv=$('#c'),ctx=cv.getContext('2d');
const dk=document.createElement('canvas'),dctx=dk.getContext('2d');
const W=250,H=190;
const G=0,F=1,TR=2,LK=3,DP=4,RV=5,MD=6,RD=7,TL=8,RK=9,LV=10,SH=11,BR=12,BD=13,BU=14,DK=15,CV=16,CR=17,PZ=18,RL=19,OR=20,NTILE=21;
const map=new Uint8Array(W*H);
const UND=new Uint8Array(W*H); // tree kind on each tile + 1 (js/trees.js)
let TRAILS=[];const TBR=new Set(); // water tiles a trail crosses on a footbridge (tile index y*W+x)
const at=(x,y)=>(x<0||y<0||x>=W||y>=H)?TR:map[y*W+x];
const set=(x,y,t)=>{if(x>=0&&y>=0&&x<W&&y<H){map[y*W+x]=t;UND[y*W+x]=0}};
const tAt=(x,y)=>at(Math.floor(x),Math.floor(y));
const FB=new Set([TR,LK,DP,RV,RK,BD,BU,CR,OR]);
const footOK=t=>!FB.has(t);
const TK=new Set([G,F,TL,RD,MD,BR,SH,LV,CV,DK,BU,PZ,RL]);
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
// Stevenson and Carson come from js/town-maps.js; everything else is placed here.
const TOWN_AT=Object.fromEntries(TOWN_MAPS.map(t=>[t.id,t]));
// World position of a spot given in a town's own tile coordinates: inTown('carson',20,14)
const inTown=(id,x,y)=>[TOWN_AT[id].x0+x,TOWN_AT[id].y0+y];
// River center lines, shared by the map generator and the water-flow animation
const WIND_RIVER=[[147,85],[141,90],[137,97],[132,103],[128,108],[127,118],[129,127],[131.5,133],[131.5,166],[131.5,178]];
const PANTHER_CREEK=[[163,110],[155,107.5],[146,106],[138,104.5],[132.5,103.5]];
const FALLS_CREEK=[[91,95],[92,101],[92,104],[90,108],[88,114]];
const ROCK_CREEK=[[35,128],[35,142],[35,176]];
const LITTLE_WHITE_SALMON=[[193,126],[197,150],[197,174]];
// Wind River valley campgrounds past Beaver. Each gets a clearing, a camp host booth (campsite for the
// night), fire rings and a sign. Their camp hosts stand in js/npcs.js (AMB).
const CAMPS=[
  {name:'Government Mineral Springs',x:104,y:103,r:5.5,oldGrowth:1,host:[101,99],price:10,rings:[[106.4,105.6],[102.6,106.8]],sign:[107.6,100.8],
    text:'GOVERNMENT MINERAL SPRINGS\nTrapper Creek old growth, some of these trees 500 years old. Mineral spring by the guard station.\nTrail west to Falls Creek Falls.',
    lines:['These cedars were old when Lewis and Clark came through.','Spring water tastes like a rusty nail. Folks swear by it.','Trapper Creek trail goes up into the wilderness. Go light, go early.']},
  {name:'Panther Creek Campground',x:147.5,y:111,r:5,host:[144,108],price:12,rings:[[149.6,112.6],[146.4,113.6]],sign:[142.6,112.8],
    text:'PANTHER CREEK CAMPGROUND\nPacific Crest Trail crossing. Thru-hikers welcome.\nPanther Creek Falls upstream to the east.',
    lines:['PCT hikers roll through all summer. They\'ll trade you a story for a soda.','Panther Creek Falls is just upstream. Wide as a barn, lacy as a doily.','Bear came through camp Tuesday. Ate a hiker\'s whole bag of oatmeal. Hiker was fine.']},
  {name:'Paradise Creek Campground',x:149.5,y:88,r:4.5,host:[148,84],price:12,rings:[[151.4,89.6],[147.8,90.6]],sign:[152.6,91.6],
    text:'PARADISE CREEK CAMPGROUND\nWhere Paradise Creek meets the upper Wind River. End of the road.\nOld growth on all sides.',
    lines:['End of the road. Quietest camp on the Wind.','Old-timers say the big fella walks the creek bottom up here. I just say the mice are bad.','Bring a jacket. The cold settles in this hollow every night.']}
];
const BLDGS=[
  {x:75,y:94,w:6,h:4,name:'LAVA ROCK TAVERN',kind:'bar',scene:'bar_cougar',wall:'#5a4a3a',roof:'#2e2a26',sign:'#7a2a1e'},
  {x:63,y:89,w:5,h:3,name:'COUGAR MOTEL',kind:'lodge',town:'Cougar',price:20,wall:'#b8a078',roof:'#3a5a3a',sign:'#2a4a2a'},
  {x:199,y:99,w:5,h:3,name:'MT. ADAMS LODGE',kind:'lodge',town:'Trout Lake',price:30,wall:'#8a6a4a',roof:'#2e3a2e',sign:'#3a2a1a'},
  {x:192,y:96,w:6,h:4,name:'HUCKLEBERRY CAFE',kind:'diner',scene:'cafe',wall:'#e0d6c0',roof:'#5b4a9c',sign:'#5b4a9c'},
  // Beaver Campground: the camp host's booth sells a campsite for the night
  {x:117,y:115,w:3,h:2,name:'CAMP HOST',kind:'lodge',camp:1,town:'Carson',price:12,style:'log',campName:'Beaver Campground',
    campLines:['Big leaf maples, the Wind River right there, and the hatchery just up the road.','Fires in the rings only. Don\'t feed the bears. Or anything bigger.','Had a fella last week swear something walked through camp on two legs. He left early.'],wall:'#7a5030',roof:'#3a2a1a',sign:'#5a4632'},
  // Carson National Fish Hatchery, just up the Wind River Highway from Beaver
  {x:113,y:103,w:6,h:3,name:'FISH HATCHERY',kind:'hatchery',scene:'hatchery_carson',town:'Carson',style:'log',wall:'#a8b0a0',roof:'#3f5a3f',sign:'#3f5a3f'},
  ...CAMPS.map(c=>({x:c.host[0],y:c.host[1],w:3,h:2,name:'CAMP HOST',kind:'lodge',camp:1,town:'Carson',price:c.price,style:'log',campName:c.name,campLines:c.lines,wall:'#7a5030',roof:'#3a2a1a',sign:'#5a4632'})),
  ...[[57,93],[80,164],[102,164],[86,165],[124,152],[137,145],[186,107],[206,97],[76,88]].map(([x,y],i)=>({x,y,w:3,h:2,kind:'house',wall:['#c9b28a','#a8b8c0','#d8c8b0','#b89a7a'][i%4],roof:['#6a3a2a','#3a4a5a','#5a5a5a'][i%3]}))
    .filter(b=>b.y<140),// the old Stevenson and Carson houses were replaced by the town maps
  ...TOWN_MAPS.flatMap(t=>t.buildings.map(b=>({...b,x:t.x0+b.x,y:t.y0+b.y,town:t.name,style:b.style||t.style,
    wall:b.wall||['#c9b28a','#a8b8c0','#d8c8b0','#b89a7a'][(b.x+b.y)%4],roof:b.roof||['#6a3a2a','#3a4a5a','#5a5a5a'][(b.x+b.y)%3],sign:b.sign||'#3a2a1a'})))
];
// Town centers, same order as TOWNS_N in js/world-extras.js
const TOWNS=[[68,98],[60,160],[116,150],[197,102],[146,168],[188,168],[226,168]];
// Turns a town's text rows into map tiles (see the legend in js/town-maps.js)
function stampTown(t,earlier=[]){
  const inside=(o,x,y)=>x>=o.x0&&y>=o.y0&&x<o.x0+o.rows[0].length&&y<o.y0+o.rows.length;
  const TCH={'g':OR,'.':G,',':G,'T':TR,'Y':TR,'=':RD,':':RD,'p':RD,'-':TL,'s':SH,'o':G,'_':PZ,'x':RL,'B':BR,'d':DK,'r':RK,'^':RK,'h':LK,'u':BU,'W':CR};
  t.rows.forEach((row,ry)=>{for(let rx=0;rx<row.length;rx++){const c=row[rx],x=t.x0+rx,y=t.y0+ry;if(earlier.some(o=>inside(o,x,y)))continue;let tt=TCH[c];
    if(c==='~'){if(t.seaRow!==undefined&&ry>=t.seaRow)tt=CR;else{let run=0;for(let i=rx;i<row.length&&row[i]==='~';i++)run++;for(let i=rx-1;i>=0&&row[i]==='~';i--)run++;tt=run>=4?LK:RV}}
    set(x,y,tt===undefined?G:tt)}});
}
function gen(){
  TRAILS=[];TBR.clear();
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
  const trail=pts=>{TRAILS.push(pts);line(pts,1.6,(x,y)=>{const t=at(x,y);if(t===TR||t===BU||t===RK)set(x,y,F)});line(pts,1.1,(x,y)=>{if(WATER(at(x,y))){set(x,y,BR);TBR.add(y*W+x)}});line(pts,.5,(x,y)=>{const t=at(x,y);if(t!==RD&&t!==BR&&t!==DK&&t!==G)set(x,y,TL)})};
  trail([[57,63],[50,58],[44,52],[40,46],[34,36],[28,26],[23,17]]);
  trail([[52,60],[48,56]]);
  trail([[97,43],[106,44],[114,40],[118,30],[117,20],[116,14]]);
  trail([[90,44],[104,49],[113,52]]);
  line([[150,76],[162,78],[172,74],[182,70]],3,(x,y)=>{if(at(x,y)===TR)set(x,y,F)});line([[150,76],[162,78],[172,74],[182,70]],1.4,(x,y)=>set(x,y,RV));
  line(WIND_RIVER,2.6,(x,y)=>{if(at(x,y)===TR)set(x,y,F)});line(WIND_RIVER,1.2,(x,y)=>set(x,y,RV));
  for(const cr of[PANTHER_CREEK,FALLS_CREEK]){line(cr,1.8,(x,y)=>{if(at(x,y)===TR)set(x,y,F)});line(cr,.6,(x,y)=>set(x,y,RV))}
  disc(92,102.6,1.8,(x,y,d)=>{if(d<1)set(x,y,LK)});
  line(LITTLE_WHITE_SALMON,2.4,(x,y)=>{if(at(x,y)===TR)set(x,y,F)});line(LITTLE_WHITE_SALMON,.8,(x,y)=>set(x,y,RV));
  line(ROCK_CREEK.slice(0,2),1.8,(x,y)=>{if(at(x,y)===TR)set(x,y,F)});line(ROCK_CREEK.slice(0,2),.7,(x,y)=>set(x,y,RV));
  for(let x=0;x<W;x++){const e=175+vnoise(x/9,7)*3;for(let y=Math.floor(e)-2;y<H;y++){if(y>=e)set(x,y,CR);else if(y>=e-1.6&&at(x,y)!==RV)set(x,y,SH)}}
  clear(68,98,11.5);
  disc(198,100,24,(x,y,d)=>{if(d<1&&notW(x,y)&&fbm(x/12+9,y/12)>.4)set(x,y,G)});clear(197,102,11);
  for(let y=82;y<95;y++)for(let x=200;x<222;x++){const d=Math.hypot((x+.5-210)/5.5,(y+.5-88)/3.2);if(d<1)set(x,y,d<.5?DP:LK);else if(d<1.3)set(x,y,SH)}
  road([[3,171],[40,170],[80,169],[92,170],[110,169],[118,170],[150,170],[190,171],[227,171],[247,171]]);
  TOWN_MAPS.forEach((t,i)=>stampTown(t,TOWN_MAPS.slice(0,i)));
  // The railroad runs unbroken from the west edge to Underwood: each town stamps its own stretch, so stitch the stretches together
  // (water gets a bridge, trees and open ground get track, and the two one-row jogs are single connected tiles)
  {const rail=(x0,x1,y)=>{for(let x=x0;x<=x1;x++){const t=at(x,y);if(t===RL||t===BR||t===BD)continue;set(x,y,WATER(t)?BR:RL)}};
   rail(30,125,172);set(125,173,RL);rail(125,207,173);set(207,174,RL);set(207,175,RL);rail(207,243,175)}
  // Highway south from Cougar: one branch into Stevenson's main street, one into Carson,
  // then the Wind River Highway on north from Carson to Beaver Campground
  road([[70,106],[72,118],[85,130],[100,131],[113,131.5]]);
  road([[72,118],[62,128],[49.5,138],[49.5,141.5]]);
  road([[113,166.5],[113,171]]);
  road([[112.5,124.5],[115.4,124.5]]);
  road([[113,131.5],[115,125],[118,121]]);
  disc(120,119,7,(x,y,d)=>{if(d<1&&notW(x,y)&&at(x,y)!==RD)set(x,y,d>.8&&hash(x*5,y*3)<.5?TR:G)});
  // Wind River valley: hatchery grounds with raceways, the campgrounds, and the roads and trails between them
  disc(117,107,6.2,(x,y,d)=>{if(d<1&&notW(x,y))set(x,y,G)});for(const ry of[108,110])for(let x=112;x<=121;x++)set(x,ry,LK);
  for(const c of CAMPS)disc(c.x,c.y,c.r,(x,y,d)=>{if(d<1&&notW(x,y))set(x,y,d>(c.oldGrowth?.7:.8)&&hash(x*5,y*3)<(c.oldGrowth?.75:.5)?TR:G)});
  for(let x=100;x<=101;x++)for(let y=102;y<=103;y++)set(x,y,LK);
  road([[118,121],[122,114],[123,108],[122.6,106.3],[110,105.6],[106,104.4]]);
  road([[123,108],[129,106.6],[136,108],[143,110.6]]);
  road([[150.5,94.6],[149.6,91],[149,89.6]]);
  trail([[103,104.6],[98,104],[94.6,103.6]]);
  trail([[147,95],[146.6,100],[146.2,105.8],[147.4,110],[150,117],[151,124]]);
  road([[121,87],[140,92],[160,96],[180,100],[198,104]]);road([[186,104],[210,104]]);road([[198,104],[200,125],[205,150],[214.5,158.6]]);road([[186.5,159.6],[188,150],[196,141],[202.2,136]]);
  road([[71,99],[80,99]]);
  trail([[140,147.5],[140.5,139],[137,131],[134.5,126.5],[132,116],[131,112]]);clear(134,125,3);clear(131.5,111.5,2.4);clear(192.5,98.5,1.6);
  for(const b of BLDGS)for(let x=b.x;x<b.x+b.w;x++)for(let y=b.y;y<b.y+b.h;y++)set(x,y,BD);
  for(let x=61;x<=67;x++)for(let y=97;y<=100;y++)set(x,y,BD);
  for(let y=37;y<=41;y++)set(96,y,DK);
  for(let x=95;x<=98;x++)for(let y=33;y<=36;y++)if(at(x,y)!==DP)set(x,y,LK);
  set(126,83,CV);set(127,83,CV);
  if(typeof placeTrees==='function')placeTrees();
}
const ZONES=[['Camp Hollow',60,67,8],['Cougar',68,98,12],['Beaver Campground',120,118,8],['Carson National Fish Hatchery',117,107,5.5],['Government Mineral Springs',104,103,6],['Falls Creek Falls',92.5,103,5.5],['Panther Creek Campground',147.5,111,6],['Panther Creek Falls',158,108,4],['Paradise Creek Campground',149.5,88,5.5],['Stevenson',60,159,25],['Carson',116,149,19],['Trout Lake',197,101,16],['Wind River',129,124,5],['Takhlakh Lake',96,30,17],['Lower Lewis Falls',47,53,5],['Lewis River',78,62,9],['Lewis River',20,47,9],['Lewis River',118,72,9],['Mud Hole Flats',26,86,12],['Ape Cave Lava Flow',124,86,13],['Huckleberry Meadow',120,52,9],['Mt. Adams Viewpoint',116,13,7],['Mt. St. Helens Viewpoint',22,15,7]];
const OBJ=[
  {t:'tent',x:57.5,y:65.3,lab:'Sleep in the tent',fn:()=>sleepAsk()},
  {t:'fire',x:61,y:66.4,lab:'Campfire',fn:()=>fireMenu()},
  {t:'log',x:59.4,y:67.2},
  {t:'dale',x:64,y:65.6,lab:'Talk to Uncle Dale',fn:()=>talkDale()},
  {t:'sign',x:55.5,y:70.6,lab:'Read sign',text:'CAMP HOLLOW\nPack it in, pack it out. Fires in the ring only.\nTrail north: Lower Lewis Falls and the St. Helens Viewpoint.'},
  {t:'store',x:64.5,y:101},
  ...BLDGS.filter(b=>b.kind==='lodge').map(b=>({t:'lodgedoor',b,x:b.x+b.w/2,y:b.y+b.h+.4,lab:b.camp?`Pay for a campsite ($${b.price})`:`Rent a room at ${/^THE /.test(b.name)?'':'the '}${b.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())} ($${b.price})`,fn:()=>rentRoom(b)})),
  ...BLDGS.map(b=>({t:'bldg',b,x:b.x+b.w/2,y:b.y+b.h,lab:b.scene?`Go into ${b.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())}`:b.act?b.actLabel:b.blurb?'Look in the window':null,fn:b.scene?()=>enterScene(b.scene):b.act?()=>INTERIOR_ACTS[b.act](b):b.blurb?()=>say(b.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()),b.blurb):null})),
  {t:'pump',x:203.5,y:102},
  ...[inTown('stevenson',15.6,26.2),inTown('carson',35.4,19.6)].map(([x,y])=>({t:'pump',x,y,lab:'Fill up the truck',fn:()=>pump()})),
  ...[['Cougar',73.5,102],['Stevenson',...inTown('stevenson',23.4,25.7)],['Carson',...inTown('carson',22.6,20.4)],['Trout Lake',195.4,101.6],['Home Valley',...inTown('homevalley',20.5,11.6)],['Cook',...inTown('cook',16.5,8.4)],['Underwood',...inTown('underwood',17.5,15.4)]].map(([town,x,y])=>({t:'board',x,y,town,lab:`Read the ${town} Help Wanted board`,fn:()=>boardMenu(town)})),
  {t:'sign',x:inTown('stevenson',58.5,29.6)[0],y:inTown('stevenson',58.5,29.6)[1],lab:'Read sign',text:'STEVENSON\nSkamania County seat, on the Columbia River. Gorge Grocery, the Riverside Diner and the sheriff on Highway 14. Museum and the Lodge up the hill.'},
  {t:'sign',x:inTown('carson',22.5,32.6)[0],y:inTown('carson',22.5,32.6)[1],lab:'Read sign',text:'CARSON\nWind River Saloon, gas and the Carson Store. Hot springs across the Wind River bridge.\nWind River Highway north to Beaver Campground.'},
  {t:'sign',x:115.5,y:121.6,lab:'Read sign',text:'BEAVER CAMPGROUND\nGifford Pinchot National Forest. Wind River.\nCampsites $12 a night at the camp host. Quiet hours at ten. Fires in the rings only.'},
  ...[['homevalley',38.5,14.6,'HOME VALLEY\nWhere the Wind River meets the Columbia. Store, cafe and bait, a motel, and the county park campground down by the river.'],
      ['cook',2.5,11.6,'COOK\nAt the mouth of the Little White Salmon. Drano Lake next door, fish hatchery up the river.\nGravel road north toward Trout Lake.'],
      ['underwood',1.5,15.6,'UNDERWOOD\nOrchards up on the bluff, windsurfers down on the river.\nRoad up the bluff and north to Trout Lake.']]
    .map(([id,lx,ly,text])=>{const[x,y]=inTown(id,lx,ly);return{t:'sign',x,y,lab:'Read sign',text}}),
  ...CAMPS.flatMap(c=>[{t:'sign',x:c.sign[0],y:c.sign[1],lab:'Read sign',text:c.text},...c.rings.map(([x,y])=>({t:'firering',x,y}))]),
  {t:'sign',x:148.6,y:96.6,lab:'Read sign',text:'PACIFIC CREST TRAIL\nMexico 2,147 miles. Canada 505 miles.\nSouth to Panther Creek, north to Indian Heaven.'},
  {t:'firering',x:121.5,y:120.4},{t:'firering',x:123.6,y:117.2},{t:'firering',x:123.4,y:121.8},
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

