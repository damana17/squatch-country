/* ---------- Camp Hollow compound: a planned homestead around a fire courtyard ----------
   Site plan: the main house sits on the north rise facing the lake, its front door on the courtyard
   and the fire ring. Outbuildings sit on fixed lots around the courtyard, each a short walk away,
   joined by footpaths. The house doesn't sprawl, it grows: porch, stove, cellar, a second-story loft,
   a lookout cupola on the roof, and a deck with a hot tub off the side.
   Trees chopped inside the camp never grow back; trees elsewhere regrow in about 20 days. */
const CZ={x0:44,y0:57,x1:77,y1:79};
const inCamp=(x,y)=>x>=CZ.x0&&x<=CZ.x1&&y>=CZ.y0&&y<=CZ.y1;
const REGROW=20,HAND_PAY=45,MAX_HANDS=4;
const HUB=[63,66],HUBW=[57,66];   // two courtyards: east by the house steps, west by the garden; one crossing joins them
// [id, name, width, height, cost, firewood, Woodcraft, work days, what it does]
const CAMP_B=[
  ['cabin','Main house',5,3,1500,30,3,14,'The heart of the place: sleep, cook, decorate, store, wardrobe. Grows up and out with add-ons.'],
  ['chest','Woodshed',2,2,150,5,0,1,'Dry firewood and a big storage chest. Your crew drops their work here.'],
  ['smoke','Smokehouse',2,2,400,10,0,3,'Load raw fish or meat at night; by morning it\'s worth 2-3x.'],
  ['shop','Workshop',3,2,1200,15,5,5,'Workbench crafts sell for 15% more and take half the time.'],
  ['garage','Garage',3,2,2000,20,5,6,'Truck and snowmobile burn 10% less gas.'],
  ['garden','Greenhouse',3,2,1500,10,5,5,'Grows 4 garden veggies every day, and your garden keeps going in winter.'],
  ['guest','Guest cabin',3,2,3000,25,6,8,'Rent it to tourists: about $45 a night. Tucked in the trees for privacy.']
];
// lots: [id, x, y, w, h, name]. The house lot is fixed; outbuildings pick a lot of their size.
const HOUSE_LOT=['H',63,61,5,3,'North rise, facing the lake'];
const LOTS=[
  ['A',66,65,2,2,'East yard, off the house'],
  ['F',57,69,2,2,'By the fire, across the road'],
  ['K',53,62,2,2,'Up the trail, behind the garden'],
  ['B',62,69,3,2,'South yard'],
  ['C',56,61,3,2,'Roadside, where the truck pulls in'],
  ['D',55,64,3,2,'Garden row, west of the road'],
  ['E',50,65,3,2,'In the trees, west'],
  ['G',46,66,3,2,'Deep woods, out of earshot']
];
// built onto the house itself: id -> work days (and what has to come first)
const ATTACHED={porch:2,stove:1,cellar:3,bunk:6,hottub:3,tower:5};
const NEEDS={tower:'bunk'};
const cbDef=k=>CAMP_B.find(b=>b[0]===k);
const lotOf=id=>id==='H'?HOUSE_LOT:LOTS.find(l=>l[0]===id);
const doorOf=(x,y,w,h)=>[x+Math.floor(w/2),y+h];
function campState(){
  if(!S.camp){S.camp={b:[],jobs:[],v:2};
    // older saves: trees chopped outside camp start their regrow clock today
    S.chopped=(S.chopped||[]).map(k=>{const a=k.split(',');return a.length===2&&!inCamp(+a[0],+a[1])?k+','+S.day:k})}
  if(S.camp.v!==2)migrateCamp();
  return S.camp}
// the first camp plan let you put anything anywhere; move it all onto the site plan
function migrateCamp(){
  const old=S.camp.b||[];S.camp.b=[];S.camp.jobs=S.camp.jobs||[];delete S.camp.garden;S.camp.v=2;
  for(const b of old){
    if(b.k in ATTACHED){if(b.left>0)S.camp.jobs.push({k:b.k,left:b.left,days:b.days,help:b.help||0});continue}
    if(!cbDef(b.k))continue;const lot=b.k==='cabin'?'H':freeLot(b.k);if(!lot)continue;
    const L=lotOf(lot),d=cbDef(b.k);S.camp.b.push({k:b.k,lot,x:L[1],y:L[2],left:b.left,days:b.days||d[7],help:b.help||0})}}
const campB=k=>campState().b.find(b=>b.k===k);
const campDone=k=>{const b=campB(k);return!!(b&&b.left<=0)};
function campTentGone(){return act()!==1&&!!S&&campDone('cabin')}
function flagOf(k){const B=S.base=S.base||{};return k==='cabin'?B.cabin:k==='chest'?B.chest:k==='smoke'?B.smoke:(B.add||{})[k]}
function setFlag(k){const B=S.base=S.base||{};if(k==='cabin')B.cabin=1;else if(k==='chest'){B.chest=1;S.storage=S.storage||{}}else if(k==='smoke')B.smoke=1;else{B.add=B.add||{};B.add[k]=1}}
function gardenSpot(){return[54,67]}

/* --- lots --- */
const lotsFor=k=>{if(k==='cabin')return[HOUSE_LOT];const d=cbDef(k);return LOTS.filter(l=>l[3]===d[2]&&l[4]===d[3])};
const lotTaken=id=>campState().b.some(b=>b.lot===id);
function freeLot(k){const l=lotsFor(k).find(l=>!lotTaken(l[0]));return l?l[0]:null}
function lotTrees(L){const[id,x,y,w,h]=L,t=[];for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)if(at(xx,yy)===TR)t.push([xx,yy]);const[dx,dy]=doorOf(x,y,w,h);if(at(dx,dy)===TR)t.push([dx,dy]);return t}
// why a lot won't work right now, or '' if it will
function lotFit(L){if(lotTaken(L[0]))return'Already built on.';const n=lotTrees(L).length;return n?`${n} tree${n>1?'s':''} on the lot. Chop ${n>1?'them':'it'} first.`:''}

/* --- putting it on the map --- */
function applyCamp(){
  if(!S||act()===1)return;campState();
  for(const d of CAMP_B)if(flagOf(d[0])&&!campB(d[0]))autoPlace(d[0]);
  for(const b of S.camp.b)stampB(b);
  for(let i=OBJ.length-1;i>=0;i--)if(OBJ[i].t==='campb')OBJ.splice(i,1);
  for(const b of S.camp.b){const d=cbDef(b.k);OBJ.push({t:'campb',cb:b,x:b.x+d[2]/2,y:b.y+d[3],draw:drawCampB,get lab(){return campLab(b)},fn:()=>campUse(b)})}
  if(typeof GARDEN!=='undefined'){GARDEN.x=55.4;GARDEN.y=68.4;const g=OBJ.find(o=>o.t==='garden');if(g){g.x=GARDEN.x;g.y=GARDEN.y}}
  // the tent moves out of the way of a building
  const tn=OBJ.find(o=>o.t==='tent');if(tn){tn.x=57.5;tn.y=65.3;if(at(57,65)===BD){const f=freeNear(59,64);tn.x=f[0]+.5;tn.y=f[1]+.3}}
  campPaths();mmCanvas=null;chunks.clear();groundPx=null}
function stampB(b){const d=cbDef(b.k);for(let y=b.y;y<b.y+d[3];y++)for(let x=b.x;x<b.x+d[2];x++)set(x,y,BD)}
// footpaths from every finished door to the courtyard, trees cleared along the way
function campPaths(){
  const ps=[];
  const path=(a,h,w)=>{const pts=[a,h];pts.w=w;pts.camp=1;ps.push(pts);
    for(let i=0;i<=20;i++){const t=i/20,x=Math.floor(a[0]+(h[0]-a[0])*t+.5),y=Math.floor(a[1]+(h[1]-a[1])*t+.5);if(at(x,y)===TR){set(x,y,F);const k=x+','+y;if(!S.chopped.includes(k))S.chopped.push(k)}}};
  let west=false;
  for(const b of S.camp.b){if(b.left>0)continue;const d=cbDef(b.k),door=doorOf(b.x,b.y,d[2],d[3]),w_=door[0]<60;if(w_)west=true;path(door,w_?HUBW:HUB,b.k==='cabin'?.7:.5)}
  if(west)path(HUBW,HUB,.6);
  // the deck needs open ground off the east wall
  if(campDone('cabin'))for(let x=63;x<=67;x++)if(at(x,64)===TR){set(x,64,F);const k=x+',64';if(!S.chopped.includes(k))S.chopped.push(k)}
  if(cabinHas('hottub'))for(let y=61;y<=64;y++)for(let x=68;x<=70;x++)if(at(x,y)===TR){set(x,y,F);const k=x+','+y;if(!S.chopped.includes(k))S.chopped.push(k)}
  const plaza=h=>{const pts=[[h[0]-.5,h[1]],[h[0]+.5,h[1]]];pts.w=2.1;pts.camp=1;ps.unshift(pts)};if(ps.length){plaza(HUB);if(west)plaza(HUBW)}
  TRAILS=TRAILS.filter(t=>!t.camp).concat(ps)}
function freeNear(x0,y0){for(let r=0;r<12;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const x=x0+dx,y=y0+dy,t=at(x,y);if((t===G||t===F)&&inCamp(x,y))return[x,y]}return[x0,y0+3]}
function autoPlace(k){const id=k==='cabin'?'H':freeLot(k);if(!id)return null;const L=lotOf(id),d=cbDef(k);
  for(const[x,y]of lotTrees(L)){set(x,y,F);S.chopped.push(x+','+y)}
  const nb={k,lot:id,x:L[1],y:L[2],left:0,days:d[7],help:0};S.camp.b.push(nb);return nb}
function campWake(){
  if(!S||act()===1||!S.camp)return;const c=campB('cabin');
  if(c&&c.left<=0){const d=cbDef('cabin');pl.x=c.x+d[2]/2;pl.y=c.y+d[3]+.6;return}
  if(!footOK(at(Math.floor(pl.x),Math.floor(pl.y)))){const f=freeNear(Math.floor(pl.x),Math.floor(pl.y));pl.x=f[0]+.5;pl.y=f[1]+.5}}

/* --- using the buildings --- */
function campLab(b){const d=cbDef(b.k);if(b.left>0)return`${d[1]}: under construction`;
  return{cabin:'Go in the house',chest:'Open the woodshed',smoke:'Smokehouse',shop:'Workshop',garden:'Greenhouse',garage:'Garage',guest:'Guest cabin'}[b.k]}
function campUse(b){
  if(b.left>0)return jobMenu(b);
  switch(b.k){
    case'cabin':return cabinMenu();case'chest':return storageMenu();case'smoke':return smokeMenu();case'shop':return workbench();
    case'garden':return say('Greenhouse','Warm and wet in here. Tomatoes, peppers, lettuce. It puts 4 garden veggies in your stash every morning.');
    case'garage':return say('Garage','Oil stains, a calendar from 1987, and every tool you\'ve ever lost. The truck runs leaner for it.');
    case'guest':return say('Guest cabin','Clean sheets, a Bigfoot print on the wall. Tourists pay about $45 a night.')}}
function soak(){if(S.camp.soak===S.day)return toast('Already soaked today. Any longer and you\'ll turn into a prune.');S.camp.soak=S.day;S.time+=45;S.energy=Math.min(100,S.energy+30);sfx.pick();closeModal();toast('Ahhh. +30 energy.')}
function climbCupola(){S.time+=20;say('Lookout cupola','Up the ladder and out the hatch. You can see clear across the lake to Mount Adams. Easier to spot sign: one extra piece is out there every day.')}

/* --- construction --- */
const addName=k=>CABIN_ADDONS.find(a=>a[0]===k)[1];
const jobName=j=>j.k in ATTACHED?addName(j.k):cbDef(j.k)[1];
const jobRate=j=>1+(j.help||0)+(lv('Woodcraft')>=6?.25:0);
const jobDays=j=>Math.max(1,Math.ceil(j.left/jobRate(j)));
function jobMenu(j){
  const pc_=Math.round((1-j.left/j.days)*100);
  let h=`<h2>${esc(jobName(j))}</h2><p class=sub>${pc_}% built. About ${jobDays(j)} day${jobDays(j)>1?'s':''} to go at this pace.</p>
  <div style="height:10px;background:#3a2a1a;border-radius:5px;overflow:hidden;margin:6px 0 10px"><div style="height:100%;width:${pc_}%;background:#e0b050"></div></div>
  <div class=row><div><b>Hired hands: ${j.help||0}/${MAX_HANDS}</b><small>Local help, $${HAND_PAY} a day each, paid every mornin'. Each one adds a full day's work per day.</small></div><div class=r><button class=btn data-a=less ${j.help?'':'disabled'}>−</button><button class=btn data-a=more ${(j.help||0)<MAX_HANDS?'':'disabled'}>+</button></div></div>
  <div class=row><div><b>Pitch in yourself</b><small>4 hours and 30 energy: half a day's work, plus Woodcraft XP.</small></div><div class=r><button class=btn data-a=work ${S.energy>=30?'':'disabled'}>Work</button></div></div>
  <div class=btns><button class="btn hot" data-a=close>Done</button></div>`;
  openModal(h,{less:()=>{j.help=Math.max(0,(j.help||0)-1);jobMenu(j)},more:()=>{j.help=Math.min(MAX_HANDS,(j.help||0)+1);jobMenu(j)},
    work:()=>{if(!useEnergy(30))return;S.time+=240;j.left-=.5;xp('Woodcraft',12);sfx.thud();if(j.left<=0){finishJob(j);applyCamp();closeModal();toast(`${jobName(j)} is done!`)}else jobMenu(j)}})}
function finishJob(j){j.left=0;j.help=0;setFlag(j.k);xp('Woodcraft',30+(j.days||1)*4);sfx.goal();
  if(j.k in ATTACHED)S.camp.jobs=S.camp.jobs.filter(x=>x!==j)}
function campDay(){
  if(!S.camp||act()===1)return'';const out=[];
  for(const j of[...S.camp.b,...S.camp.jobs])if(j.left>0){
    if(j.help){const c=j.help*HAND_PAY;if(S.money>=c)S.money-=c;else{out.push(`couldn't make payroll, the hands on the ${jobName(j).toLowerCase()} went home`);j.help=0}}
    j.left-=jobRate(j);
    if(j.left<=0){finishJob(j);out.push(`the ${jobName(j).toLowerCase()} is finished`)}else out.push(`${jobName(j).toLowerCase()}, ${jobDays(j)} day${jobDays(j)>1?'s':''} to go`)}
  regrowTrees();applyCamp();
  return out.length?`\nCamp: ${out.join('; ')}.`:''}
function regrowTrees(){
  if(!S.chopped)return;let n=0;
  S.chopped=S.chopped.filter(k=>{const a=k.split(',').map(Number);if(a.length<3||S.day-a[2]<REGROW)return true;
    const[x,y]=a;if(at(x,y)!==F||dist(x+.5,y+.5,S.truck.x,S.truck.y)<1.5)return true;growTree(x,y);n++;return false});
  if(n){mmCanvas=null;chunks.clear()}}

/* --- the site plan --- */
function campPlan(){
  campState();const w=lv('Woodcraft'),cab=campDone('cabin'),house=campB('cabin');
  let h=`<h2>Camp plan</h2><p class=sub>The house sits on the rise by the lake; outbuildings go on the lots around the fire courtyard, with paths between. $${S.money.toLocaleString()} · ${inv('Firewood')} firewood · Woodcraft ${w}.</p>`+sitePlanCanvas();
  h+='<h3>Outbuildings</h3>';
  for(const d of CAMP_B){const[k,n,bw,bh,c,fw,need,days,desc]=d,b=campB(k);
    let r;if(b&&b.left>0)r=`<span class=price>${jobDays(b)}d left</span><button class=btn data-a=job data-v=${k}>Crew</button>`;
    else if(b)r='<span class=price>Built</span>';
    else{const ok=(k==='cabin'||cab)&&w>=need&&S.money>=c&&inv('Firewood')>=fw;r=`<span class=price>$${c.toLocaleString()}</span><button class=btn data-a=place data-v=${k} ${ok?'':'disabled'}>Build</button>`}
    if(k==='cabin')h=h.replace('<h3>Outbuildings</h3>',`<h3>The house</h3><div class=row><div><b>${esc(n)}</b><small>${esc(desc)}${b?'':` · ${fw} firewood · ${days} days${w<need?` · needs Woodcraft ${need}`:''}`}</small></div><div class=r>${r}</div></div>${cab?'<div class=btns><button class=btn data-a=adds>House add-ons</button></div>':''}<h3>Outbuildings</h3>`);
    else h+=`<div class=row><div><b>${esc(n)}</b><small>${esc(desc)}${b?'':` · ${fw} firewood · ${days} days${w<need?` · needs Woodcraft ${need}`:''}${!cab?' · needs the house':''}`}</small></div><div class=r>${r}</div></div>`}
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{place:k=>campPlace(k),job:k=>jobMenu(campB(k)),adds:()=>cabinAddons()});drawSitePlan(null,null)}
const sitePlanCanvas=()=>{const cs=14;return`<canvas id=campGrid width=${(CZ.x1-CZ.x0+1)*cs} height=${(CZ.y1-CZ.y0+1)*cs} style="width:100%;image-rendering:pixelated;touch-action:none;border-radius:6px;display:block;margin:6px 0"></canvas>`};
function drawSitePlan(k,sel){
  const cv_=$('#campGrid');if(!cv_)return;const g=cv_.getContext('2d'),cs=14,cols=CZ.x1-CZ.x0+1,rows=CZ.y1-CZ.y0+1,X=x=>(x-CZ.x0)*cs,Y=y=>(y-CZ.y0)*cs;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const t=at(CZ.x0+x,CZ.y0+y);
    g.fillStyle=t===TR?'#2e5a30':t===G?'#86ad66':t===F?'#6a9454':t===RD?'#b0a084':t===TL?'#bca578':t===BD?'#6b4423':(t===LK||t===RV||t===DP)?'#4f80ad':'#666';g.fillRect(x*cs,y*cs,cs,cs);
    if(t===TR){g.fillStyle='#1f3f22';g.beginPath();g.arc(x*cs+cs/2,y*cs+cs/2,cs*.34,0,6.283);g.fill()}}
  // paths, courtyard, fire, garden
  g.strokeStyle='rgba(200,170,120,.9)';g.lineWidth=cs*.35;g.lineCap='round';
  for(const t of TRAILS)if(t.camp){g.beginPath();g.moveTo(X(t[0][0]+.5),Y(t[0][1]+.5));for(const q of t.slice(1))g.lineTo(X(q[0]+.5),Y(q[1]+.5));g.stroke()}
  g.fillStyle='rgba(210,180,130,.55)';for(const h of[HUB,HUBW]){g.beginPath();g.arc(X(h[0]+.5),Y(h[1]+.5),cs*1.1,0,6.283);g.fill()}
  g.fillStyle='#e8783a';g.beginPath();g.arc(X(61),Y(66.4),cs*.35,0,6.283);g.fill();
  g.fillStyle='#6a4a2a';g.fillRect(X(54.2),Y(67.2),cs*2.4,cs*1.8);
  g.font=`bold ${cs*.62}px sans-serif`;g.textAlign='center';g.textBaseline='middle';
  for(const L of[HOUSE_LOT,...LOTS]){const[id,x,y,w,h,name]=L,b=S.camp.b.find(b=>b.lot===id),ok=k&&lotsFor(k).includes(L);
    if(b){g.fillStyle=b.left>0?'#c8963a':'#7a5030';g.fillRect(X(x)+1,Y(y)+1,w*cs-2,h*cs-2);g.fillStyle='#f6e6c0';g.fillText(cbDef(b.k)[1].split(' ')[0],X(x+w/2),Y(y+h/2))}
    else{g.setLineDash([3,3]);g.strokeStyle=ok?(lotFit(L)?'#ff8a5a':'#8aff8a'):'rgba(255,240,200,.55)';g.lineWidth=ok?2.5:1.5;g.strokeRect(X(x)+1.5,Y(y)+1.5,w*cs-3,h*cs-3);g.setLineDash([])}
    if(sel===id){g.fillStyle=lotFit(L)?'rgba(230,80,50,.45)':'rgba(90,230,100,.45)';g.fillRect(X(x),Y(y),w*cs,h*cs)}
    const[dx,dy]=doorOf(x,y,w,h);if(!b&&ok){g.fillStyle='#fff';g.fillRect(X(dx)+cs*.3,Y(dy)+cs*.15,cs*.4,cs*.35)}}
  g.fillStyle='#fff';g.beginPath();g.arc(X(pl.x),Y(pl.y),cs*.3,0,6.283);g.fill()}
function campPlace(k){
  const d=cbDef(k),lots=lotsFor(k);let sel=null;
  const h=`<h2>Build: ${esc(d[1])}</h2><p class=sub id=cpMsg>${k==='cabin'?'The house goes on the north rise, facing the lake. Tap it.':`Pick a lot (dashed and bright). ${d[2]}×${d[3]}.`}</p>${sitePlanCanvas()}
  <div class=btns><button class="btn hot" data-a=ok id=cpOk disabled>Build ($${d[4].toLocaleString()})</button><button class=btn data-a=back>Back</button></div>`;
  openModal(h,{back:()=>campPlan(),ok:()=>{const L=lots.find(l=>l[0]===sel);if(!L||lotFit(L))return;
    if(S.money<d[4]||inv('Firewood')<d[5])return toast('Not enough money or firewood.');
    S.money-=d[4];give('Firewood',-d[5]);S.camp.b.push({k,lot:L[0],x:L[1],y:L[2],left:d[7],days:d[7],help:0});applyCamp();
    const inside=(x,y)=>x>=L[1]&&x<L[1]+L[3]&&y>=L[2]&&y<L[2]+L[4];
    if(inside(Math.floor(pl.x),Math.floor(pl.y))){const[dx,dy]=doorOf(L[1],L[2],L[3],L[4]);pl.x=dx+.5;pl.y=dy+.6}
    if(inside(Math.floor(S.truck.x),Math.floor(S.truck.y))){const f=freeNear(L[1]+L[3]+1,L[2]+L[4]+1);S.truck.x=f[0]+.5;S.truck.y=f[1]+.5}
    sfx.thud();closeModal();say(d[1],`Stakes in, string lines up on the ${L[5].toLowerCase()} lot. About ${d[7]} days of work if it's just you. Hire hands at the site to go faster.`)}});
  const cv_=$('#campGrid');drawSitePlan(k,null);
  cv_.addEventListener('pointerdown',e=>{const rc=cv_.getBoundingClientRect(),tx=CZ.x0+(e.clientX-rc.left)/rc.width*(CZ.x1-CZ.x0+1),ty=CZ.y0+(e.clientY-rc.top)/rc.height*(CZ.y1-CZ.y0+1);
    let best=null,bd=4;for(const L of lots){const dd=dist(tx,ty,L[1]+L[3]/2,L[2]+L[4]/2);if(dd<bd){bd=dd;best=L}}
    if(!best)return;sel=best[0];drawSitePlan(k,sel);const r=lotFit(best);$('#cpMsg').textContent=r?`${best[5]}: ${r}`:`${best[5]}. Good spot. The white mark is the door.`;$('#cpOk').disabled=!!r});
  if(lots.length===1)cv_.dispatchEvent(Object.assign(new Event('pointerdown'),{clientX:cv_.getBoundingClientRect().left+((lots[0][1]+lots[0][3]/2-CZ.x0)/(CZ.x1-CZ.x0+1))*cv_.getBoundingClientRect().width,clientY:cv_.getBoundingClientRect().top+((lots[0][2]+lots[0][4]/2-CZ.y0)/(CZ.y1-CZ.y0+1))*cv_.getBoundingClientRect().height}))}

/* --- add-ons build the house up and out --- */
function cabinAddons(){
  const b=S.base,w=lv('Woodcraft');b.add=b.add||{};campState();
  let h=`<h2>Add on to the house</h2><p class=sub>The house grows instead of sprawlin'. $${S.money.toLocaleString()} · ${inv('Firewood')} firewood · Woodcraft ${w}.</p>`;
  for(const[k,n,c,fw,need,d]of CABIN_ADDONS){if(!(k in ATTACHED))continue;const j=S.camp.jobs.find(x=>x.k===k),pre=NEEDS[k]&&!b.add[NEEDS[k]];
    h+=`<div class=row><div><b>${esc(n)}</b><small>${esc(d)}${!b.add[k]&&!j?` · ${fw} firewood · ${ATTACHED[k]} day${ATTACHED[k]>1?'s':''}${w<need?` · needs Woodcraft ${need}`:''}${pre?` · needs the ${addName(NEEDS[k]).toLowerCase()}`:''}`:''}</small></div><div class=r>${b.add[k]?'<span class=price>Built</span>':j?`<span class=price>${jobDays(j)}d left</span><button class=btn data-a=job data-v=${k}>Crew</button>`:`<span class=price>$${c.toLocaleString()}</span><button class=btn data-a=b data-v=${k} ${w>=need&&!pre&&S.money>=c&&inv('Firewood')>=fw?'':'disabled'}>Build</button>`}</div></div>`}
  h+='<div class=btns><button class=btn data-a=plan>Camp plan</button><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{plan:()=>campPlan(),job:k=>jobMenu(S.camp.jobs.find(x=>x.k===k)),b:k=>{const a=CABIN_ADDONS.find(x=>x[0]===k);if(!a||b.add[k]||S.camp.jobs.some(x=>x.k===k)||w<a[4]||(NEEDS[k]&&!b.add[NEEDS[k]])||S.money<a[2]||inv('Firewood')<a[3])return;S.money-=a[2];give('Firewood',-a[3]);S.camp.jobs.push({k,left:ATTACHED[k],days:ATTACHED[k],help:0});sfx.thud();toast(`${a[1]} started. ${ATTACHED[k]} day${ATTACHED[k]>1?'s':''} of work.`);cabinAddons()}})}

/* --- drawing --- */
function drawCampB(o,sx,sy){
  const b=o.cb,d=cbDef(b.k),Wd=d[2]*16,Bt=d[3]*16+10;
  if(b.left>0)return drawSite(b,d,sx,sy);
  if(b.k==='cabin')return drawHouse(sx,sy,Wd,Bt);
  const night=dark()>.3,box=()=>{bx=sx-Wd/2*p;by=sy-Bt*p;fl=false;fw=Wd};
  if(b.k==='garden'){box();SHD(Wd/2,Bt,Wd/2+2,2);RR('#7a766a',0,Bt-4,Wd,4,.3);RR('rgba(205,235,240,.7)',1,14,Wd-2,Bt-18,.4);PG('rgba(220,240,245,.8)',[[0,15],[Wd/2,4],[Wd,15]]);for(let x=1;x<=Wd;x+=Wd/5-.2)LN('#8a9aa0',.5,[[x,14],[x,Bt-4]]);LN('#8a9aa0',.5,[[0,Bt*.6],[Wd,Bt*.6]]);for(let i=0;i<7;i++){E('#3f8a3a',5+i*(Wd-10)/6,Bt-8,2.4,2,0,0);if(i%2)E('#d84a3a',5+i*(Wd-10)/6+1,Bt-8.6,.9,.9,0,0)}RR('#5a6a6a',Wd/2-4,Bt-18,8,14,.3);return}
  if(b.k==='garage'){box();SHD(Wd/2,Bt,Wd/2+3,2);RR('#7a5434',0,14,Wd,Bt-14,.6);for(let y=16;y<Bt;y+=3.2)LN('#5a3c22',.4,[[0,y],[Wd,y]],.6);PG('#3e4a40',[[-3,16],[Wd/2,4],[Wd+3,16]]);RR('#4a2e1a',Wd*.12-1,Bt-21,Wd*.6+2,21,.4);RR('#9a9488',Wd*.12,Bt-20,Wd*.6,20,.3);for(let i=0;i<4;i++)LN('#7a766a',.4,[[Wd*.12,Bt-16+i*4],[Wd*.72,Bt-16+i*4]]);RR(night?'#ffd97a':'#a8cad8',Wd*.78,Bt-18,6,5,.4,0);return}
  const bb={x:b.x,y:b.y,w:d[2],h:d[3],kind:b.k==='shop'?'shop':'house',style:b.k==='chest'?'west':'log',name:b.k==='shop'?'SHOP':'',sign:'#d8c090'};
  drawBldg(bb,sx,sy);
  if(b.k==='chest')for(let i=0;i<4;i++)for(let j=0;j<3;j++)E(j%2?'#a8804a':'#8a6a3a',Wd+3+i*2.6,Bt-2-j*2.4,1.3,1.1,0,0);
  if(b.k==='smoke')for(let i=0;i<3;i++)E('rgba(200,200,200,.45)',Wd*.74+1+Math.sin(T*2+i),-4-((T*1.6+i)%4)*2.4,1.8+i*.4,1.4+i*.3,0,0);
}
// The main house: log walls on a stone footing, one or two stories, and everything you've added
function drawHouse(sx,sy,Wd,Bt){
  const night=dark()>.3,wc=night?'#ffd97a':'#a8cad8',wall='#7a5434',logD='#5a3c22',logL='#94683e',roof='#3e5a40',trim='#4a2e1a',
    two=cabinHas('bunk'),sh_=22,stories=two?2:1,top=Bt-4-sh_*stories;
  bx=sx-Wd/2*p;by=sy-Bt*p;fl=false;fw=Wd;SHD(Wd/2,Bt,Wd/2+(cabinHas('hottub')?16:4),2.6);
  const win=(x,y,w,h)=>{RR(trim,x-1,y-1,w+2,h+2,.6);RR(wc,x,y,w,h,.4,0);LN(trim,.5,[[x+w/2,y],[x+w/2,y+h]]);LN(trim,.4,[[x,y+h/2],[x+w,y+h/2]])};
  // deck and hot tub off the east side (behind the house body)
  if(cabinHas('hottub')){const x0=Wd-2,x1=Wd+30;RR('#8a6a42',x0,Bt-9,x1-x0,3,.3);for(const x of[x0+4,x0+16,x1-2])LN('#5a3a22',1,[[x,Bt-6],[x,Bt]]);E('#5a3a22',x0+16,Bt-12,10,4.6);E('#7ac8d8',x0+16,Bt-12.6,8.4,3.4,0,0);for(let i=0;i<3;i++)E('rgba(240,240,240,.35)',x0+11+i*5+Math.sin(T*1.5+i),Bt-17-((T*1.2+i)%3)*2,1.6,1.1,0,0);LN('#6a4a2a',.5,[[x1-1,Bt-9],[x1-1,Bt-16],[x0+26,Bt-16]])}
  // chimney goes up the east wall
  if(cabinHas('stove')){RR('#8a8478',Wd*.8,top-16,9,Bt-4-top+16,.4);for(let y=top-14;y<Bt-4;y+=4)LN('#6a665c',.3,[[Wd*.8,y],[Wd*.8+9,y]],.6)}
  // footing and log walls
  RR('#8a8478',-1,Bt-4,Wd+2,4,.4);for(let i=0;i<Wd/6;i++)E('#9a9488',3+i*6,Bt-2,2.4,1.4,0,0);
  RR(wall,0,top,Wd,Bt-4-top,.6);
  for(let y=top+1.6;y<Bt-4;y+=3.2){LN(logD,.5,[[0,y+1.4],[Wd,y+1.4]],.8);LN(logL,.35,[[0,y],[Wd,y]],.6);E(logL,-.6,y,1.7,1.5,0,0);E(logL,Wd+.6,y,1.7,1.5,0,0)}
  if(two)LN(trim,1,[[0,Bt-4-sh_],[Wd,Bt-4-sh_]]);
  // roof: one long gable, ridge running across
  PG(roof,[[-6,top+3],[Wd/2,top-18],[Wd+6,top+3]]);PG(sh(roof,-.15),[[Wd/2,top-18],[Wd+6,top+3],[Wd/2+3,top+3]],0);LN(sh(roof,-.3),.9,[[-6,top+3],[Wd+6,top+3]]);
  if(season&&season()==='Winter')PG('#f4f6fa',[[Wd/2-12,top-9],[Wd/2,top-18],[Wd/2+12,top-9]],0);
  if(cabinHas('stove')){RR('#7a766c',Wd*.8-1,top-18,11,3,.3);for(let i=0;i<3;i++)E('rgba(210,210,210,.5)',Wd*.8+4.5+Math.sin(T+i)*.8,top-22-((T*1.4+i)%4)*2.6,1.8+i*.4,1.3+i*.3,0,0)}
  // lookout cupola on the ridge
  if(cabinHas('tower')){const cx=Wd/2;RR(wall,cx-8,top-30,16,14,.4);RR(wc,cx-6,top-27,12,6,.3,0);for(const x of[cx-2,cx+2])LN(trim,.4,[[x,top-27],[x,top-21]]);RR('#8a6a42',cx-10,top-17,20,2,.3);PG(roof,[[cx-11,top-29],[cx,top-38],[cx+11,top-29]]);E('#e8c040',cx,top-38,.8,.8,0,0)}
  // upstairs: three windows under the eave
  if(two){const y=Bt-4-sh_*2+6;for(const x of[Wd*.12,Wd*.43,Wd*.74])win(x,y,9,8)}
  else{RR(trim,Wd/2-4,top-8,8,7,.5);RR(wc,Wd/2-3,top-7,6,5,.3,0)}
  // ground floor: windows either side of the front door
  const gy=Bt-4-sh_+5;win(Wd*.1,gy,12,9);win(Wd*.7,gy,12,9);
  RR(trim,Wd/2-7,Bt-4-17,14,17,.6);RR('#4a2e1a',Wd/2-6,Bt-4-16,12,16,.4);E('#d8b070',Wd/2+3.6,Bt-12,.6,.6,0,0);
  // cellar storm doors on the west side
  if(cabinHas('cellar')){PG('#5a3a22',[[-12,Bt],[-2,Bt-6],[-2,Bt]]);LN('#3a2412',.4,[[-7,Bt-3],[-7,Bt]])}
  // front porch: deck, posts and a shed roof
  if(cabinHas('porch')){RR('#8a6a42',-4,Bt-3,Wd+8,3,.4);const ry=Bt-4-sh_-1;PG('#4a6a4c',[[-5,ry+5],[-5,ry+2],[Wd+5,ry+2],[Wd+5,ry+5]]);for(const x of[-3,Wd*.3,Wd*.7,Wd+3])LN('#5a3a22',1,[[x,ry+5],[x,Bt-3]]);LN('#6a4a2a',.5,[[-3,Bt-9],[Wd/2-8,Bt-9]]);LN('#6a4a2a',.5,[[Wd/2+8,Bt-9],[Wd+3,Bt-9]]);E('#6a4a2a',Wd*.2,Bt-6,3,2.4)}
  // a stone step to the courtyard path, and the HOME plank over the door
  RR('#9a9488',Wd/2-6,Bt-1,12,2,.5);
  RR('#d8c090',Wd/2-7,Bt-4-21,14,3.4,.5);signText('HOME',bx+Wd/2*p,by+(Bt-4-19.3)*p,12*p,3.4*p);}
function drawSite(b,d,sx,sy){
  const Wd=d[2]*16,Ht=d[3]*16,Bt=Ht+10,f=1-b.left/b.days;bx=sx-Wd/2*p;by=sy-Bt*p;fl=false;fw=Wd;
  RR('rgba(120,88,58,.75)',0,10,Wd,Ht,1.5,0);for(const[x,y]of[[0,10],[Wd,10],[0,Bt],[Wd,Bt]])LN('#e8d8b0',.7,[[x,y],[x,y-3]]);LN('#f0f0e8',.25,[[0,7],[Wd,7],[Wd,Bt-3],[0,Bt-3],[0,7]],.8);
  RR('#8a8478',-1,Bt-4,Wd+2,4,.3);
  const top=Bt-4-(Bt-16)*Math.max(.2,Math.min(1,f*1.6)),n=Math.max(2,Math.round(Wd/8));
  for(let i=0;i<=n;i++){const x=i*Wd/n;if(i/n<=f*1.8+.1)LN('#c8a070',1,[[x,Bt-4],[x,top]])}
  if(f>.3){LN('#b8905a',.9,[[0,top],[Wd,top]]);LN('#b8905a',.6,[[0,(top+Bt)/2],[Wd,(top+Bt)/2]])}
  if(f>.6)for(let i=0;i<n;i++)LN('#b8905a',.5,[[i*Wd/n,top],[Wd/2,top-12],[(i+1)*Wd/n,top]]);
  if(f>.8)PG('rgba(62,90,64,.85)',[[-3,top+1],[Wd/2,top-12],[Wd+3,top+1]]);
  for(let i=0;i<3;i++)RR('#c8a070',Wd+2,Bt-2-i*1.6,9,1.4,.3);
  if(b.help)for(let i=0;i<b.help;i++){const x=Wd*(.2+i*.2),bob=Math.abs(Math.sin(T*4+i))*1.5;RR('#d8a030',x-2,Bt-13-bob,4,6,1);E('#e8c098',x,Bt-15-bob,1.6,1.6);RR('#f0d040',x-2,Bt-17-bob,4,1.6,.6)}}
