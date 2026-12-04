// Story mode, story panels, goals, acts 1-4
/* ---------- story mode ---------- */
const CAMP={x:60,y:67};
const TOWN_OF={bar_cougar:'Cougar',grocery:'Stevenson',diner:'Stevenson',jail:'Stevenson',bar_carson:'Carson',cafe:'Trout Lake'};
const TOWNN=['Cougar','Carson','Stevenson','Trout Lake','Home Valley','Cook','Underwood'];
const ST=()=>S&&S.story;
const act=()=>ST()?S.story.act:0;
function rep(t){return Math.round((S.rep&&S.rep[t])||0)}
function repName(v){return v>=75?'Trusted':v>=50?'Friendly':v>=25?'Tolerated':'Suspicious'}
function addRep(t,n){if(!t)return;S.rep=S.rep||{};if(n>0){n*=1+.06*(lv('Charm')-1);xp('Charm',n*.6)}const o=S.rep[t]||0,v=clamp(o+n,0,100);S.rep[t]=v;for(const th of[25,50,75])if(o<th&&v>=th){sfx.goal();toast(`${t} now sees you as ${repName(v)}.`)}}
const BOARD_POOL={Cougar:[['Rainbow Trout',3,30],['Firewood',4,25],['Venison',1,40],['Huckleberries',10,35],['Brook Trout',2,25]],Carson:[['Elk Meat',1,70],['Huckleberries',8,30],['Firewood',6,35],['Blobsquatch Photo',1,40],['Cutthroat Trout',2,30]],Stevenson:[['Steelhead',1,40],['Chinook Salmon',1,70],['Walleye',2,40],['Venison',2,80],['Smallmouth Bass',2,30]],'Trout Lake':[['Huckleberries',15,50],['Brook Trout',2,30],['Kokanee',2,40],['Elk Meat',1,70],['Firewood',5,30]],
  'Home Valley':[['Firewood',6,40],['Steelhead',1,45],['Chinook Salmon',1,75],['Cutthroat Trout',2,30],['Smallmouth Bass',2,30]],
  Cook:[['Steelhead',2,85],['Smoked Salmon',1,130],['Chinook Salmon',1,70],['Walleye',2,40],['Firewood',4,30]],
  Underwood:[['Huckleberries',12,45],['Huckleberry Pie',1,25],['Firewood',6,35],['Venison',1,45],['Elk Meat',1,70]]};
// Can you actually get this right now? (season, gear, skill) Boards and odd jobs only ask for things you can.
function canSupply(n){if(n==='Huckleberries')return ripe();if(n==='Smoked Salmon'||n==='Venison Jerky')return!!(S.base&&S.base.smoke);if(n==='Blobsquatch Photo')return S.ev>=3;if(n==='Bear Meat')return lv('Hunting')>=3&&season()!=='Winter';return true}
// The fewest days a board job will give you for things that take a while
const MIN_DAYS={'Smoked Salmon':4,'Blobsquatch Photo':5,'Elk Meat':4,Venison:3,'Chinook Salmon':3,Steelhead:3,Kokanee:3,Firewood:2};
function boardMenu(town){
  S.boards=S.boards||{};let b=S.boards[town];if(!b){b=S.boards[town]=[];}
  for(const j of b)if(j[3]===undefined)j[3]=S.day+3+Math.floor(rnd()*3);
  const gone=b.filter(j=>j[3]<S.day);if(gone.length)S.boards[town]=b=b.filter(j=>j[3]>=S.day);
  const pool=BOARD_POOL[town];while(b.length<2){const c=pick(pool.filter(x=>canSupply(x[0])&&!b.some(y=>y[0]===x[0]))),days=Math.max(MIN_DAYS[c[0]]||2,2+Math.floor(rnd()*5)),rush=days<=3;b.push([c[0],c[1],rush?Math.round(c[2]*1.3):c[2],S.day+days,rush])}
  let h=`<h2>${esc(town)} Help Wanted</h2><p class=sub>Folks around here trust ${esc(town)} people who help out. Your standing: <b>${repName(rep(town))}</b> (${rep(town)}/100)</p>`;
  if(gone.length)h+=`<p class=sub>Somebody else filled ${gone.map(j=>j[0]).join(' and ')} before you got here.</p>`;
  const dueTxt=d=>{const k=d-S.day;return k<=0?'due today':k===1?'due tomorrow':`due in ${k} days`};
  b.forEach(([n,q,pay,due,rush],i)=>{h+=`<div class=row><div><b>${esc(n)} x${q}${rush?' <span class=price>RUSH</span>':''}</b><small>You have ${inv(n)} · pays $${pay} and goodwill · ${dueTxt(due)}</small></div><div class=r><button class=btn data-a=dl data-v=${i} ${inv(n)<q?'disabled':''}>Deliver</button></div></div>`});
  const f=festToday();h+=`<div class=btns><button class=btn data-a=mk>Sell at the ${esc(town)} market</button>${act()!==1?'<button class=btn data-a=photo>Pioneer photo desk</button>':''}${act()!==1&&(!ST()||act()>=2)?'<button class=btn data-a=crew>Hire help</button>':''}${f&&f.town===town?`<button class="btn hot" data-a=fest>${esc(f.name)}!</button><button class=btn data-a=corn>Cornhole ($5)</button>`:''}</div>`;
  h+=wrenchRow();
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{wrench:()=>{doWrench(town);boardMenu(town)},photo:()=>photoDesk(()=>boardMenu(town)),mk:()=>marketMenu(town),crew:()=>crewMenu(),fest:()=>festMenu(f),corn:()=>{closeModal();cornholeGame(f)},dl:i=>{const r=b[+i];if(!r||inv(r[0])<r[1])return;give(r[0],-r[1]);S.money+=r[2];addRep(town,15);sfx.goal();toast(`Delivered. +$${r[2]}. ${town} folks noticed.`);b.splice(+i,1);boardMenu(town)}});
}
/* ---------- painted story panels ---------- */
function paintPanel(c,kind){
  const g=c.getContext('2d'),w=c.width,h=c.height,op=p,opc=pc;pc=g;
  const grd=(a,b)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.fillRect(0,0,w,h)};
  const tree=(x,y,s,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x,y-s*3);g.lineTo(x-s*.7,y);g.lineTo(x+s*.7,y);g.closePath();g.fill()};
  const person=(x,y,s,d,o)=>{p=s;drawPerson(x,y,d,0,o||{})};
  const YOUNG={shirt:'#b4352c',plaid:'#6e1c18',beard:'#6b4a2b',cap:'#f07a22'},BUD={shirt:'#3a6a9a',plaid:'#264a6e',cap:'#2a4a2a',beard:'#8a5a2a'},WALT={shirt:'#c8a040',plaid:'#9a7a20',cap:'#8a2a2a',beard:'#3a2a1a'},EARL={shirt:'#5a7a3a',plaid:'#3a5a2a',cap:'#d8d0b0',beard:'#c8a070'},DEP={shirt:'#b8a878',plaid:'#9a8a60',pants:'#5a4a30',cap:'#6a5a3a',beard:'#e3b08a'},OLD={shirt:'#e07a2a',plaid:'#c0601a',pants:'#e07a2a',beard:'#ececec',hair:'#e0e0e0',nocap:1};
  switch(kind){
    case'tavern69':grd('#5a3a24','#2a1a10');g.fillStyle='#3a2416';g.fillRect(0,h*.62,w,h*.38);g.fillStyle='#6b4423';g.fillRect(0,h*.55,w,h*.1);for(let i=0;i<14;i++){g.fillStyle=['#2a6a3a','#8a5a2a','#d8c070','#6a2a2a'][i%4];g.fillRect(14+i*21,h*.2,8,h*.18)}g.fillStyle='rgba(255,210,120,.25)';g.beginPath();g.arc(w*.5,h*.1,60,0,6.3);g.fill();person(w*.18,h*.98,4.2,'r',BUD);person(w*.4,h*.98,4.2,'d',WALT);person(w*.6,h*.98,4.2,'d',EARL);person(w*.84,h*.98,4.2,'l',YOUNG);g.fillStyle='#f3dc8f';g.font='bold 12px serif';g.fillText('APR 1 1969',w*.72,h*.12);break;
    case'camp69':grd('#e8a868','#5a6a7a');for(let i=0;i<16;i++)tree(i*22+hash(i,1)*10,h*.7,10+hash(i,2)*8,'#2a4a34');g.fillStyle='#4a5a32';g.fillRect(0,h*.68,w,h*.32);p=3.4;bx=w*.3-14*p;by=h*.9-17*p;PG('#3f7a3a',[[14,1.4],[27.4,16.4],[.6,16.4]]);g.fillStyle='#ff9a2a';g.beginPath();g.ellipse(w*.62,h*.86,10,16,0,0,6.3);g.fill();person(w*.75,h*.95,3.4,'l',YOUNG);person(w*.52,h*.95,3.2,'r',BUD);break;
    case'arrest':grd('#0c1428','#1a2030');for(let i=0;i<16;i++)tree(i*22,h*.7,12+hash(i,4)*6,'#0a140e');g.fillStyle='#1a2418';g.fillRect(0,h*.68,w,h*.32);g.fillStyle='rgba(255,150,60,.35)';g.beginPath();g.arc(w*.5,h*.86,70,0,6.3);g.fill();g.fillStyle='#ff9a2a';g.beginPath();g.ellipse(w*.5,h*.88,8,13,0,0,6.3);g.fill();g.fillStyle='rgba(255,255,220,.5)';g.beginPath();g.moveTo(w*.08,h*.62);g.lineTo(w*.4,h*.5);g.lineTo(w*.4,h*.8);g.closePath();g.fill();person(w*.3,h*.97,3.6,'r',DEP);person(w*.42,h*.97,3.6,'l',YOUNG);person(w*.68,h*.97,3.3,'l',BUD);person(w*.82,h*.97,3.3,'l',WALT);g.fillStyle='#c03030';g.fillRect(w*.04,h*.58,8,4);g.fillStyle='#3050c0';g.fillRect(w*.04+9,h*.58,8,4);break;
    case'jail69':grd('#6a6050','#3a3428');g.fillStyle='#8a8070';g.fillRect(w*.08,h*.62,w*.4,h*.1);person(w*.3,h*.9,3.6,'d',YOUNG);g.fillStyle='#2a2a2a';for(let i=0;i<12;i++)g.fillRect(i*w/12,0,5,h);g.fillRect(0,h*.06,w,5);g.fillStyle='#e8e0c8';g.fillRect(w*.7,h*.6,14,16);g.fillStyle='#6a4a2a';g.fillRect(w*.7+2,h*.6+2,10,5);break;
    case'eyes':grd('#05080f','#0c1410');for(let i=0;i<22;i++)tree(i*16+hash(i,9)*8,h*.8+hash(i,3)*20,14+hash(i,5)*10,'#03060a');g.fillStyle='#ff9a3c';g.beginPath();g.ellipse(w*.58,h*.42,3,1.6,0,0,6.3);g.fill();g.beginPath();g.ellipse(w*.62,h*.42,3,1.6,0,0,6.3);g.fill();g.fillStyle='rgba(255,120,40,.2)';g.beginPath();g.arc(w*.3,h*.95,30,0,6.3);g.fill();break;
    case'years':grd('#1a2a30','#0a1014');g.fillStyle='#f3dc8f';g.font=`${Math.round(h*.16)}px 'Alfa Slab One',serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('57 years later',w/2,h*.45);g.font=`${Math.round(h*.08)}px 'Tiny5','Pixelify Sans',sans-serif`;g.fillStyle='#c8b88a';g.fillText('Present day',w/2,h*.65);break;
    case'phone':grd('#8ab0c8','#d8d0b8');g.fillStyle='#9a9488';g.fillRect(w*.5,h*.2,w*.22,h*.8);g.fillStyle='#2a3a6a';g.fillRect(w*.53,h*.26,w*.16,h*.24);g.fillStyle='#222';g.fillRect(w*.56,h*.55,w*.1,h*.2);person(w*.32,h*.98,4,'r',{shirt:'#4a6a8a',plaid:'#3a5a7a',cap:'#2a2a2a',beard:'#e3b08a'});break;
    case'sheriff':grd('#c8c0a8','#8a8270');g.fillStyle='#6b4423';g.fillRect(w*.45,h*.6,w*.5,h*.14);person(w*.7,h*.6,3.6,'d',{shirt:'#b8a878',plaid:'#9a8a60',cap:'#6a5a3a',beard:'#a07050'});person(w*.25,h*.98,4,'r',{shirt:'#4a6a8a',plaid:'#3a5a7a',cap:'#2a2a2a',beard:'#e3b08a'});g.fillStyle='#d8b040';g.beginPath();g.arc(w*.7,h*.38,3,0,6.3);g.fill();break;
    case'visit':grd('#7a7060','#3a3428');person(w*.5,h*.92,4.2,'d',OLD);g.fillStyle='#2a2a2a';for(let i=0;i<12;i++)g.fillRect(i*w/12,0,5,h);g.fillRect(0,h*.06,w,5);break;
    case'clue':grd('#efe4c8','#d8c8a0');g.strokeStyle='rgba(80,60,30,.25)';for(let i=1;i<9;i++){g.beginPath();g.moveTo(10,i*h/9);g.lineTo(w-10,i*h/9);g.stroke()}g.fillStyle='#3a2a1a';g.font='italic 15px serif';g.fillText('Mar 1969 — juvenile, wounded,',24,h*.32);g.fillText('Ape Canyon. Bud had his rifle.',24,h*.48);g.fillText('I told him put it down. — D.',24,h*.64);break;
    case'reveal':grd('#3a4a4a','#1a2420');for(let i=0;i<16;i++)tree(i*22+hash(i,7)*10,h*.75,14+hash(i,8)*8,'#142018');p=3.2;drawSquatch({fx:-1,sp:0,anim:0},w*.66,h*.98);g.fillStyle='rgba(200,200,200,.25)';g.beginPath();g.ellipse(w*.66,h*.2,16,10,0,0,6.3);g.fill();person(w*.3,h*.98,3.6,'r',{shirt:'#4a6a8a',plaid:'#3a5a7a',cap:'#2a2a2a',beard:'#e3b08a'});g.fillStyle='#f0e6c8';g.beginPath();g.ellipse(w*.43,h*.58,4,2,.5,0,6.3);g.fill();break;
    case'keeper':grd('#e8a868','#4a5a6a');for(let i=0;i<16;i++)tree(i*22,h*.75,13,'#24402c');person(w*.38,h*.98,3.8,'r',OLD);person(w*.25,h*.98,3.8,'r',{shirt:'#4a6a8a',plaid:'#3a5a7a',cap:'#2a2a2a',beard:'#e3b08a'});g.fillStyle='#ffb040';g.beginPath();g.ellipse(w*.78,h*.5,2.4,1.3,0,0,6.3);g.fill();g.beginPath();g.ellipse(w*.81,h*.5,2.4,1.3,0,0,6.3);g.fill();break;
    case'fame':grd('#8ab0d8','#e8e0d0');for(let i=0;i<5;i++){g.fillStyle='#e8e8e8';g.fillRect(20+i*60,h*.55,46,26);g.fillStyle='#c03030';g.fillRect(20+i*60,h*.55,46,6)}g.fillStyle='#222';for(let i=0;i<6;i++){g.beginPath();g.arc(40+i*48,h*.25+Math.sin(i)*8,4,0,6.3);g.fill()}break;
    case'felony':grd('#2a1414','#0a0606');g.fillStyle='#c8b8a8';g.font=`${Math.round(h*.12)}px 'Alfa Slab One',serif`;g.textAlign='center';g.fillText('ORDINANCE 69-01',w/2,h*.5);break;
  }
  if(act()===1||kind.endsWith('69')||kind==='arrest'){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=.6;g.fillStyle='hsl(0,0%,50%)';g.fillRect(0,0,w,h);g.globalCompositeOperation='multiply';g.globalAlpha=.4;g.fillStyle='#e8c890';g.fillRect(0,0,w,h);g.restore()}
  p=op;pc=opc;
}
function cutscene(steps,done){
  let i=0;const show=()=>{const st=steps[i];openModal(`${st.panel?'<canvas class=vista id=cutc width=320 height=180></canvas>':''}${st.who?`<h2>${esc(st.who)}</h2>`:''}${st.text.split('\n').map(l=>`<p>${esc(l)}</p>`).join('')}<div class=btns><button class="btn hot" data-a=nx>${i<steps.length-1?'Next':'Continue'}</button></div>`,{_lock:1,nx:()=>{i++;if(i<steps.length)show();else{closeModal();done&&done()}}});if(st.panel)paintPanel($('#cutc'),st.panel)};show();
}
/* ---------- goals ---------- */
const A1GOAL={tent:'Pitch your tent at camp',sticks:'Gather 3 armloads of firewood around camp',fire:'Light the campfire',fish:'Catch dinner in the Lewis River, just north of camp',cook:'Cook your fish at the campfire',track:'Follow the deer tracks out of camp',dark:'Sit by the fire till dark',knock:'Do a wood knock: face a tree with bare hands and press A',token:'Somethin\' glinted by camp. Go see what it is'};
function storyGoal(){
  if(FL)return flashGoal();
  const s=ST();if(!s)return'';
  if(s.act===1)return A1GOAL[s.step]||'';
  if(s.act===2){const c=s.clues.length;return c>=4||TOWNN.reduce((a,t)=>a+rep(t),0)>=260?'Go see the sheriff in Stevenson':`Earn trust, find 1969 clues (${c}/4)`}
  if(s.act===3){if(!inv('Carved Tooth'))return'Get the carved tooth from Dale\'s tackle box at camp';if(!s.f1980)return'Visit Dale\'s cell. Ask him about 1980';return sagaGoal()}
  if(s.act>=4&&s.act<=6)return sagaGoal();
  if(s.act===7)return s.ending==='keeper'?'Keeper: protect the woods. Visit Dale at camp.':'Free roam';
  return'';
}
/* ---------- act 1 ---------- */
function newStory(){
  S.story={act:1,step:'tent',clues:[],pages:[],sticks:[[56.5,63.5],[64.5,71.5],[54.5,68.5]],gathered:0,fireLit:false,tentUp:false};
  S.rep={};S.time=15*60;S.inv={Worms:10,Jerky:2};S.money=12;S.tool=0;pl.x=60.5;pl.y=69.5;S.player={x:60.5,y:69.5};
  cutscene([
    {panel:'tavern69',who:'April 1, 1969',text:'Lava Rock Tavern, Cougar, Washington.'},
    {who:'Bud',text:'County commissioners passed a law today. Illegal to kill a Sasquatch! Ten thousand dollar fine and five years!'},
    {who:'Walt',text:'On April Fools\' Day. Ha!'},
    {who:'Earl',text:'Bet Dale couldn\'t find one if it sat on his truck.'},
    {who:'Dale (you)',text:'Bet I could.'},
    {who:'Bud',text:'Then go bag one, big shot. We\'ll come camp with ya and watch you fail.'},
    {panel:'camp69',text:'You\'re Dale, twenty-five years old. Make camp, catch dinner and find some sign before your buddies get bored.\nYour rifle\'s in the truck. Funny thing: you never did load it.'}
  ],()=>toast('Goal: '+A1GOAL.tent));
}
function a1(step){const s=ST();if(!s||s.act!==1)return;s.step=step;hudCache='';toast('Goal: '+A1GOAL[step]);if(step==='track')setupTrack()}
function setupTrack(){
  const s=ST();let deer=animals.find(a=>!a.dead&&a.k==='deer'&&dist(a.x,a.y,CAMP.x,CAMP.y)<20);
  if(!deer){const t=randTile((t,x,y)=>(t===F||t===G)&&dist(x,y,CAMP.x,CAMP.y)>13&&dist(x,y,CAMP.x,CAMP.y)<18);if(t){deer={...trophyStats('deer'),k:'deer',x:t.x,y:t.y,vx:0,vy:0,fx:1,t:99,flee:0,anim:0,sp:0,dead:false};animals.push(deer)}}
  if(!deer)return a1('dark');
  deer.tame=1;s.deer={x:deer.x,y:deer.y};s.tracks=[];
  for(let i=1;i<=4;i++){const x=CAMP.x+(deer.x-CAMP.x)*i/5,y=CAMP.y+(deer.y-CAMP.y)*i/5;let best=null,bd=9;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const tx=Math.floor(x)+dx,ty=Math.floor(y)+dy;if(footOK(at(tx,ty))){const d=Math.hypot(dx,dy);if(d<bd){bd=d;best=[tx+.5,ty+.6]}}}if(best)s.tracks.push(best)}
}
function wakeAct1(){/* time guard */const s=ST();if(s&&s.act===1&&S.time>=25*60&&s.step!=='arrested'){s.step='token';arrest()}}
function arrest(){
  toastQ.length=0;
  const s=ST();s.step='arrested';give('Carved Tooth',0);
  cutscene([
    {panel:'arrest',text:'Headlights cut through the trees. A county cruiser crunches up the gravel. Deputy Gus Pruitt steps out, hat brim low.'},
    {who:'Deputy Pruitt',text:'Dale. Skamania County Ordinance 69-01. Killin\' a Sasquatch is a felony now.'},
    {who:'Dale (you)',text:'I ain\'t killed nothin\'! My rifle ain\'t even loaded!'},
    {who:'Bud',text:'Read him his rights, Gus! Ha!'},
    {who:'Deputy Pruitt',text:'Somebody called it in. You\'re comin\' with me.'},
    {panel:'jail69',text:'Night one in the Stevenson lockup. The coffee tastes like a tire. The deputy\'s radio plays the same country song three times.'},
    {who:'Dale',text:'Wasn\'t me they oughta lock up.'},
    {panel:'eyes',text:'Back at the empty camp, the fire burns down to coals. In the trees, two eyes catch the last of the light.\nIt watched the whole thing.'},
    {panel:'years',text:'Fifty-seven years later.'},
    {panel:'phone',who:'Mom (on the phone)',text:'Your Uncle Dale\'s been arrested again. He\'s eighty-two years old! Get up to Skamania County and bail him out. And call me.'},
    {text:'You\'re Dale\'s kin, fresh from the city. The locals won\'t like you much. Earn their trust, figure out why Dale\'s really locked up, and get him out.'}
  ],startAct2);
}
function startAct2(){
  toastQ.length=0;
  const s=ST();s.act=2;s.step='';S.day=1;S.time=10*60;S.money=80;S.energy=100;S.inv={Worms:10,Jerky:3,Ammo:5,'Carved Tooth':0};delete S.inv['Carved Tooth'];
  S.ev=0;S.up={};{const[tx,ty]=inTown('stevenson',41,27.6);S.truck={x:tx,y:ty,dx:1,dy:0,h:0}}S.canoe={x:96.5,y:36.5};S.canoeOnTruck=false;S.dirt=0;S.gas=80;
  mode='foot';[pl.x,pl.y]=inTown('stevenson',36,25.8);pl.dx=0;pl.dy=-1;S.scene=null;buzz=0;
  spawnAnimals();spawnEvidence();buildNPCs();hudCache='';lastZone='';updZone();save();
  if(!S.look||!S.look.name)creator('new');
  toast('Goal: '+storyGoal());toast('The sheriff\'s office is right here in Stevenson. Help Wanted boards in each town are a good way to earn trust.');
}
/* ---------- act 1/3 world objects ---------- */
function storyObjs(){
  const s=ST(),o=[];if(!s)return o;
  if(s.act===1){
    s.sticks.forEach((st,i)=>{if(st)o.push({t:'stick',x:st[0],y:st[1],lab:'Gather firewood',fn:()=>{s.sticks[i]=null;s.gathered++;sfx.pick();toast(`Firewood ${s.gathered}/3`);if(s.gathered>=3&&s.step==='sticks')a1('fire')}})});
    o.push(...[[63.9,68.8,'Bud',{shirt:'#3a6a9a',plaid:'#264a6e',cap:'#2a4a2a',beard:'#8a5a2a'}],[58.4,63.8,'Walt',{shirt:'#c8a040',plaid:'#9a7a20',cap:'#8a2a2a',beard:'#3a2a1a'}],[65.2,64.6,'Earl',{shirt:'#5a7a3a',plaid:'#3a5a2a',cap:'#d8d0b0',beard:'#c8a070'}]].map(([x,y,n,oo])=>({t:'buddy',x,y,name:n,o:oo,lab:`Talk to ${n}`,fn:()=>say(n,pick(BUDDY[n]))})));
    if(s.step==='track'&&s.tracks)s.tracks.forEach(t=>o.push({t:'trk',x:t[0],y:t[1]}));
    if(s.step==='token')o.push({t:'token',x:58.5,y:71,lab:'Pick up the glinting thing',fn:()=>{give('Carved Tooth');sfx.goal();say('A carved tooth','It\'s a big tooth, bigger than a bear\'s, with little lines carved in it like somebody made it on purpose. Somebody, or somethin\'.\nYou pocket it.',[['Huh','close']],{});s.step='arrestwait';setTimeout(()=>{if(ST()&&S.story.step==='arrestwait')arrest()},400)}});
  }
  if(s.act>=2)PAGES.forEach((pg,i)=>{if(!s.pages.includes(i))o.push({t:'page',x:pg[0],y:pg[1],lab:'Pick up a weathered journal page',fn:()=>{s.pages.push(i);sfx.goal();say(`Dale's journal, page ${s.pages.length} of ${PAGES.length}`,pg[2]+'\n\nTip: '+pg[3])}})});
  if(s.act===3&&!inv('Carved Tooth'))o.push({t:'tackle',x:57.4,y:68.6,lab:'Open Dale\'s tackle box',fn:()=>{give('Carved Tooth');sfx.goal();say('Dale\'s tackle box','Under the bobbers and a 1972 fishing license: the carved tooth. Same one you found in 1969. Er, Dale found.\nGoal: '+(S.ev<3?'find Squatch sign in the woods':'find it at night and photograph it'))}});
  if(s.ending==='keeper'&&!s.daleFree)o.push({t:'oldDale',x:64,y:65.6,lab:'Talk to Uncle Dale',fn:()=>say('Uncle Dale',pick(['Heard it knock last night. Three times. I knocked back.','You did right, kid. Your granddad would\'ve too. Well. Maybe.','Keep them drones off the ridge for me, would ya?']))});
  o.push(...sagaObjs());
  return o;
}
const BUDDY={Bud:['Bigfoot hunter! Ha! You can\'t even light a fire.','My daddy says there ain\'t no such thing. My daddy\'s never wrong.','Where\'d you go off to last month, Dale? Ever since March you been weird.'],Walt:['Catch somethin\' for dinner, would ya? I\'m starvin\'.','Rainier\'s gettin\' warm. That\'s your fault somehow.','If you see him, ask if he wants a beer.'],Earl:['Read the tracks, Dale. Deer go where the grass is.','Knock on a tree after dark. Old timers say they knock back.','I ain\'t sayin\' I believe. I ain\'t sayin\' I don\'t.']};
const PAGES=[
  [47.5,54.6,'"Apr 2 \'69. Steelhead stacked below the falls. Big prints in the sand on the far bank. Not a bear. Bears don\'t walk on two."','Fish hold in the slow water below falls.'],
  [121.5,90.6,'"Apr 5. Rock clacks at night by the lava tube. Three knocks, then quiet. I knocked back. Somethin\' answered."','Wood knocks at night carry a long way. Listen for the reply.'],
  [100.5,45.6,'"Mar 14. Little one by the lake, bleedin\' from the leg. Bud had his rifle. I told him put it down. He didn\'t."','The lake country is where it started.'],
  [115.5,56.6,'"Aug \'69. They eat berries same as us. Found a bush stripped clean seven feet up."','Huckleberry meadows draw everything that eats.'],
  [30.5,91.6,'"Sep. Tracks cross the mud road every new moon. Big one walks alone now."','Fresh mud holds prints best.'],
  [124.5,120.6,'"Oct. Moved my camp up the Wind River. Bud keeps askin\' where I go. I don\'t tell him."','The Wind River valley is quiet country. Good for sign.']
];
function drawStoryObj(o,sx,sy){
  if(o.t==='saga')return drawSaga(o,sx,sy);
  switch(o.t){
    case'stick':bx=sx-6*p;by=sy-4*p;fl=false;fw=12;LN('#6b4a2b',1,[[1,3],[11,1]]);LN('#5a3a22',1,[[2,1],[10,4]]);LN('#7a5a3a',.8,[[3,4],[9,0]]);break;
    case'buddy':drawPerson(sx,sy,'d',0,o.o);break;
    case'trk':bx=sx-6*p;by=sy-4*p;fl=false;fw=12;E('#3a2a1a',4,3,1,1.6,.3,0);E('#3a2a1a',8,2,1,1.6,.3,0);if((T*2)%2<.4){LN('#ffffff',.25,[[6,-3],[6,0]])}break;
    case'token':case'page':case'tackle':bx=sx-6*p;by=sy-6*p;fl=false;fw=12;if(o.t==='page'){RR('#efe4c8',2,3,8,6,.3);LN('#8a7a5a',.25,[[3,5],[9,5]]);LN('#8a7a5a',.25,[[3,7],[8,7]])}else if(o.t==='tackle'){RR('#3a6a3a',1,3,10,6,.8);RR('#c8c8c8',5,2.4,2,1.2,.3,0)}else E('#f0e6c8',6,6,1.4,.8,.5);if((T+o.x)%2.2<.3){LN('#ffffff',.3,[[6,-2],[6,2]]);LN('#ffffff',.3,[[4,0],[8,0]])}break;
    case'oldDale':drawPerson(sx,sy,'d',0,{shirt:'#c8b98c',plaid:'#a8986c',pants:'#3f5f8f',beard:'#ececec',hair:'#e0e0e0',nocap:1});break;
  }
}
/* ---------- act 2: clues, sheriff ---------- */
const CLUES={
  Cougar:['Hank','My old man Bud was one of the four who called the deputy on your uncle back in \'69. Told it as a prank his whole life. Then one night, drunk, he said "We had to shut Dale up." Never said why.'],
  Carson:['Doc Marla','I\'ve got the county\'s old sighting cards. Look at this one: March 1969, three weeks before that ordinance. Reporter: Dale. "Juvenile, wounded, near Ape Canyon. Requesting protection." Nobody followed up.'],
  Stevenson:['Peg','Granddaddy ran the paper here. He kept a photo nobody printed: three boys at a tailgate, a tarp over somethin\' big. On the back, in pencil: "Bud shot it. I\'m telling. D."'],
  'Trout Lake':['June','Grandpa Walt finally told me, halfway through his second slice. That "prank" arrest was to make Dale the town joke so nobody\'d believe him. And Dale went along with it, to keep the hunters out of those woods.']
};
function clueRow(town){const s=ST();if(!s||s.act!==2||s.clues.includes(town))return'';return`<div class=row><div><b>Ask about 1969</b><small>${rep(town)>=50?'They might open up now':`They clam up around strangers (${rep(town)}/50 trust)`}</small></div><div class=r><button class=btn data-a=clue>Ask</button></div></div>`}
function askClue(town){
  const s=ST(),[who,txt]=CLUES[town];closeModal();
  if(rep(town)<50)return say(who,pick(['Nineteen sixty-what? Never heard of it.','You ain\'t from here. Why you askin\'?','Some things are better left in the timber, city kid.'])+`\n(Earn more trust in ${town}: ${rep(town)}/50. Try the Help Wanted board.)`);
  if(!sagaClue(town,who))return;
  cutscene([{panel:town==='Carson'?'clue':null,who,text:txt}],()=>{s.clues.push(town);sfx.goal();hudCache='';toast(`Clue ${s.clues.length}/4.`);if(s.clues.length>=4)toast('Goal: Go see the sheriff in Stevenson.')});
}
function sheriffTalk(){
  const s=ST();
  if(!s)return say('Sheriff Pruitt',pick(['Keep your nose clean.','Bigfoot ain\'t real and it\'s also illegal to shoot. Figure that one out.','Quiet week. I like quiet weeks.']));
  if(s.act===2){const tot=TOWNN.reduce((a,t)=>a+rep(t),0);
    if(s.clues.length<4&&tot<260)return say('Sheriff Pruitt',`Your uncle\'s in for interferin\' with a lawful hunt and assaultin\' a drone. Bail\'s twenty-five thousand. No visitors.\nAnd don\'t go stirrin\' up old stories around here.\n(${s.clues.length}/4 clues · town trust ${tot}/260)`);
    return cutscene([{panel:'sheriff',who:'You',text:'I know about 1969. The tarp on the tailgate. Bud Pruitt shot a young one, and the town made Dale the joke so nobody\'d believe him.'},{who:'Sheriff Pruitt',text:'...Bud was my granddad. ...Five minutes. And this conversation didn\'t happen.'},{panel:'visit',who:'Uncle Dale',text:'Took you long enough. Your mother called here eleven times.'},{who:'Uncle Dale',text:'Listen, kid. Somethin\'s washed out of the mudflow up by the mountain. Bones. The old secret\'s comin\' up, and Pruitt\'s family knows it. That\'s why I\'m in here.'},{who:'Uncle Dale',text:'I found it. It\'s still out there. Old as me. Find it before that YouTube fella with the drones does.\nMy carved tooth is in the tackle box at camp. Take it with you. It\'ll know.'}],()=>{s.act=3;hudCache='';save();toast('Goal: '+storyGoal())})}
  if(s.act>=4&&s.act<=6)return sagaSheriff();
  if(s.act===3)return say('Sheriff Pruitt','Five minutes was yesterday. Go do whatever he told you to do.');
  return say('Sheriff Pruitt',s.ending==='keeper'?'Charges dropped. Don\'t make me regret it.':'Busy week. TV trucks everywhere. Thanks for that.');
}
function marlaMenu(){
  const opts=[['Blobsquatch Photo',60],['Blurry Squatch Photo',250]];
  let h=`<h2>Doc Marla</h2><p class=sub>"Sasquatch researcher, thirty-one years. I pay for evidence. Good evidence, anyway."</p>`;
  for(const[n,pr]of opts)h+=`<div class=row><div><b>Sell a ${esc(n)}</b><small>You have ${inv(n)}</small></div><div class=r><span class=price>$${pr}</span><button class=btn data-a=sell data-v="${esc(n)}" ${inv(n)?'':'disabled'}>Sell</button></div></div>`;
  h+=`<div class=row><div><b>Talk with her</b></div><div class=r><button class=btn data-a=tip>Talk</button></div></div>`+clueRow('Carson')+'<div class=btns><button class="btn hot" data-a=close>Thanks, Doc</button></div>';
  openModal(h,{sell:n=>{const pr=opts.find(x=>x[0]===n)[1];if(!inv(n))return;give(n,-1);S.money+=pr;addRep('Carson',5);addTrust('Doc Marla',n==='Blurry Squatch Photo'?10:4);sfx.goal();marlaMenu()},tip:()=>{closeModal();talkOpen({name:'Doc Marla'},pick(['She caps her pen. "Yes?"','"Sit, if you\'re sitting. I\'ve got casts drying."']))},clue:()=>askClue('Carson')});
}
function cellTalk(){const s=ST();if(!s||s.act<3)return say('Sheriff Pruitt','Step away from the cell.');if(s.daleFree||s.ending==='keeper')return toast('The cell\'s empty. Dale\'s home.');if(s.act===3&&inv('Carved Tooth')&&!s.f1980)return say('Uncle Dale',`You got the tooth. Good. Sit down, ${pName()}. There\'s somethin\' you oughta know about 1980.`,[['Hear it','go'],['Later','close']],{go:()=>{closeModal();startFlash()}});say('Uncle Dale',pick(['Find it, kid.','Bring donuts. Maple bars. It\'s got a sweet tooth.','Hold still and let it come to you. Like fishin\'.']))}
function momCall(){const s=ST();if(!s||s.act<2||s.act>4||s.daleFree)return'';return'\n\n'+pick(['Mom calls the motel: "'+pName()+', is he out yet? Why isn\'t he out yet? Are you eating?"','Mom calls: "Your Uncle Dale once drove a tractor into the Columbia. Just so you know what you\'re dealing with."','Mom calls: "Have you tried being nice to people? Bring them pie."','Mom calls: "Twenty-five THOUSAND? For an eighty-two-year-old? Keep working on it, sweetie."'])}
/* ---------- act 4 ---------- */
function storyPhoto(shot){
  const s=ST();if(!s||s.act!==3||!sagaPhotoReady())return false;
  if(!inv('Carved Tooth')){toast('Somethin\'s missin\'. Dale said bring the tooth.');return false}
  cutscene([
    {panel:'reveal',text:'It\'s old. Gray around the face, movin\' slow. It stops and looks at the carved tooth in your hand.'},
    {text:'It reaches out, real gentle, and touches the carving. It knows it. It knows Dale.'},
    {text:'And now you get it. Uncle Dale was never huntin\' it. In 1969 he was keepin\' the hunters away, and that\'s why they locked him up. Now somebody\'s diggin\' up the old secret, and they locked him up again.'},
    {text:'You\'ve got the clearest picture of a Sasquatch anybody ever took. Nobody has to know. Not yet.'}
  ],()=>sagaContact());
  return true;
}
function ending(k){
  const s=ST();s.act=7;s.ending=k;s.daleFree=1;closeModal();
  if(k==='keeper'){award('photo');cutscene([{panel:'keeper',who:'The Keeper ending',text:'You never show anybody the picture. As commissioner you sign one order: the Divide closes to motors, drones and cages. Forever.\nYou drive Uncle Dale out to the timber one last time. Somethin\' big knocks three times. Dale knocks back.'},{text:'You stay on. Somebody\'s got to keep the drones off the ridge.\nThe woods are yours to protect now. Dale\'s back at camp.'}],()=>{hudCache='';save()})}
  else if(k==='fame'){S.money+=1000000;award('photo');cutscene([{panel:'fame',who:'The Fame ending',text:'Front page of every paper in the country. $1,000,000 from the networks and your own TV special.\nTV trucks clog Highway 14. Drones buzz the ridges every night. The woods get worse.'},{text:'The hollow is empty within a month. Dale won\'t speak to you for a year.\nThe game keeps going, but it\'ll never quite be the same up there.'}],()=>{hudCache='';save()})}
  else{cutscene([{panel:'felony',who:'The Felony ending',text:'The shot echoes off the ridge. Then nothin\'.\nSkamania County Ordinance 69-01 finally gets used for real. Sheriff Pruitt smiles for the first time.'},{text:'That\'s a dead end, partner. Back to your last morning.'}],()=>{const sv2=loadSave();closeModal();if(sv2)startGame(sv2);else{s.act=3;s.ending=null}})}
}

