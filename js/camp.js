/* ---------- Camp Hollow: a hunting lodge compound along the drive ----------
   Site plan: the county road is the lodge drive, through a timber gate at the south end. The lodge sits on
   the north rise by the river, its porch facing a flagstone fire courtyard. Work buildings sit east of the
   courtyard toward the river; the garden, greenhouse and guest cabin sit off a gravel lane west of the drive.
   Every door gets its own gravel walk. As the place fills in, the meadow is cleared and mown around it.
   Trees chopped inside the camp never grow back; trees elsewhere regrow in about 20 days. */
const CZ={x0:44,y0:57,x1:77,y1:79};
const inCamp=(x,y)=>x>=CZ.x0&&x<=CZ.x1&&y>=CZ.y0&&y<=CZ.y1;
const REGROW=20,HAND_PAY=45,MAX_HANDS=4;
const YARD=[65.5,67.4];            // the fire courtyard in front of the lodge
const WLANE=[[59.2,68.1],[56.5,67.8],[52.5,67.6],[48.5,67],[46,66.6]];  // gravel lane west off the drive
const GATE=[61.9,74.8];            // timber entry gate over the drive
// [id, name, width, height, cost, firewood, Woodcraft, work days, what it does]
const CAMP_B=[
  ['cabin','The lodge',5,3,1500,30,3,14,'A log hunting lodge on the rise: sleep, cook, decorate, store, wardrobe. Grows up and out with add-ons.'],
  ['chest','Woodshed',2,2,150,5,0,1,'Dry firewood and a big storage chest. Your crew drops their work here.'],
  ['smoke','Smokehouse',2,2,400,10,0,3,'Load raw fish or meat at night; by morning it\'s worth 2-3x.'],
  ['shop','Workshop',3,2,1200,15,5,5,'Workbench crafts sell for 15% more and take half the time.'],
  ['garage','Garage',3,2,2000,20,5,6,'Truck and snowmobile burn 10% less gas.'],
  ['garden','Greenhouse',3,2,1500,10,5,5,'Grows 4 garden veggies every day, and your garden keeps going in winter.'],
  ['guest','Guest cabin',3,2,3000,25,6,8,'Rent it to tourists: about $45 a night. Tucked in the trees for privacy.']
];
// lots: [id, x, y, w, h, name]. The lodge lot is fixed; outbuildings pick a lot of their size.
const HOUSE_LOT=['H',63,61,5,3,'North rise, over the river'];
const LOTS=[
  ['A',71,65,2,2,'Down by the river'],
  ['F',71,69,2,2,'East yard, past the fire'],
  ['K',46,61,2,2,'Back in the woods, west'],
  ['B',65,71,3,2,'Facing the drive, south of the fire'],
  ['C',56,61,3,2,'Roadside, where the truck pulls in'],
  ['D',54,65,3,2,'Garden row, off the west lane'],
  ['E',49,63,3,2,'In the trees, west'],
  ['G',44,64,3,2,'Deep woods, out of earshot']
];
// built onto the house itself: id -> work days (and what has to come first)
const ATTACHED={porch:2,stove:1,cellar:3,bunk:6,hottub:3,tower:5};
const NEEDS={tower:'bunk'};
const cbDef=k=>CAMP_B.find(b=>b[0]===k);
const lotOf=id=>id==='H'?HOUSE_LOT:LOTS.find(l=>l[0]===id);
const doorOf=(x,y,w,h)=>[x+Math.floor(w/2),y+h];
function campState(){
  if(!S.camp){S.camp={b:[],jobs:[],v:3};
    // older saves: trees chopped outside camp start their regrow clock today
    S.chopped=(S.chopped||[]).map(k=>{const a=k.split(',');return a.length===2&&!inCamp(+a[0],+a[1])?k+','+S.day:k})}
  if(S.camp.v<2||!S.camp.v)migrateCamp();if(S.camp.v===2)relayCamp();
  return S.camp}
// the first camp plan let you put anything anywhere; move it all onto the site plan
function migrateCamp(){
  const old=S.camp.b||[];S.camp.b=[];S.camp.jobs=S.camp.jobs||[];delete S.camp.garden;S.camp.v=3;
  for(const b of old){
    if(b.k in ATTACHED){if(b.left>0)S.camp.jobs.push({k:b.k,left:b.left,days:b.days,help:b.help||0});continue}
    if(!cbDef(b.k))continue;const lot=b.k==='cabin'?'H':freeLot(b.k);if(!lot)continue;
    const L=lotOf(lot),d=cbDef(b.k);S.camp.b.push({k:b.k,lot,x:L[1],y:L[2],left:b.left,days:b.days||d[7],help:b.help||0})}}
// the lodge plan moved every lot: slide each building onto its lot's new spot
function relayCamp(){for(const b of S.camp.b){const L=lotOf(b.lot);if(L){b.x=L[1];b.y=L[2]}}S.camp.v=3}
const campB=k=>campState().b.find(b=>b.k===k);
const campDone=k=>{const b=campB(k);return!!(b&&b.left<=0)};
function campTentGone(){return act()!==1&&!!S&&campDone('cabin')}
function flagOf(k){const B=S.base=S.base||{};return k==='cabin'?B.cabin:k==='chest'?B.chest:k==='smoke'?B.smoke:(B.add||{})[k]}
function setFlag(k){const B=S.base=S.base||{};if(k==='cabin')B.cabin=1;else if(k==='chest'){B.chest=1;S.storage=S.storage||{}}else if(k==='smoke')B.smoke=1;else{B.add=B.add||{};B.add[k]=1}}
const GARDEN_AT=[50.4,70],GARDEN_BEDS=[49.2,68.8];   // the garden plot sits south of the west lane
function gardenSpot(){return[50,69]}

/* --- lots --- */
const lotsFor=k=>{if(k==='cabin')return[HOUSE_LOT];const d=cbDef(k);return LOTS.filter(l=>l[3]===d[2]&&l[4]===d[3])};
const lotTaken=id=>campState().b.some(b=>b.lot===id);
function freeLot(k){const l=lotsFor(k).find(l=>!lotTaken(l[0]));return l?l[0]:null}
function lotTrees(L){const[id,x,y,w,h]=L,t=[];for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)if(at(xx,yy)===TR)t.push([xx,yy]);const[dx,dy]=doorOf(x,y,w,h);if(at(dx,dy)===TR)t.push([dx,dy]);return t}
// why a lot won't work right now, or '' if it will
// the yard campClear mows around a building: those trees would vanish for free, so they have to be chopped first too
function lotYardTrees(L){const[id,x,y,w,h]=L,t=[];for(let yy=y-2;yy<=y+h+1;yy++)for(let xx=x-1;xx<=x+w;xx++)if(!(xx>=x&&xx<x+w&&yy>=y&&yy<y+h)&&at(xx,yy)===TR)t.push([xx,yy]);return t}
function lotFit(L){if(lotTaken(L[0]))return'Already built on.';const f=lotTrees(L).length,y=lotYardTrees(L).length,n=f+y;
  return n?`${n} tree${n>1?'s':''} on and around the lot${y?` (${f} on the lot, ${y} in the yard)`:''}. Chop ${n>1?'them':'it'} first.`:''}

/* --- putting it on the map --- */
function applyCamp(){
  if(!S||act()===1)return;campState();
  for(const d of CAMP_B)if(flagOf(d[0])&&!campB(d[0]))autoPlace(d[0]);
  for(const b of S.camp.b)stampB(b);
  for(let i=OBJ.length-1;i>=0;i--)if(OBJ[i].t==='campb'||OBJ[i].t==='campp')OBJ.splice(i,1);
  for(const b of S.camp.b){const d=cbDef(b.k);OBJ.push({t:'campb',cb:b,x:b.x+d[2]/2,y:b.y+d[3],draw:drawCampB,get lab(){return campLab(b)},fn:()=>campUse(b)})}
  const lodge=campDone('cabin');
  if(typeof GARDEN!=='undefined'){GARDEN.x=GARDEN_AT[0];GARDEN.y=GARDEN_AT[1];const g=OBJ.find(o=>o.t==='garden');if(g){g.x=GARDEN.x;g.y=GARDEN.y}}
  // once the lodge stands, the fire moves out of the road and into the courtyard, Dale's chair with it
  const fire=OBJ.find(o=>o.t==='fire'),log=OBJ.find(o=>o.t==='log'),dale=OBJ.find(o=>o.t==='dale');
  const fp=lodge?YARD:[61,66.4];if(fire){fire.x=fp[0];fire.y=fp[1]}FIRE_AT=[fp[0],fp[1]-.1];
  if(log){log.x=fp[0]-1.6;log.y=fp[1]+.8}
  const sg=OBJ.find(o=>o.t==='sign'&&/^CAMP HOLLOW/.test(o.text));if(sg){sg.x=lodge?58.3:55.5;sg.y=lodge?69.5:70.6}if(dale){dale.x=lodge?fp[0]+1.9:64;dale.y=lodge?fp[1]-.5:65.6}
  // the tent moves out of the way of a building
  const tn=OBJ.find(o=>o.t==='tent');if(tn){tn.x=57.5;tn.y=65.3;if(at(57,65)===BD){const f=freeNear(59,64);tn.x=f[0]+.5;tn.y=f[1]+.3}}
  campClear(lodge);campPaths(lodge);campProps(lodge);mmCanvas=null;chunks.clear();groundPx=null}
function stampB(b){const d=cbDef(b.k);for(let y=b.y;y<b.y+d[3];y++)for(let x=b.x;x<b.x+d[2];x++)set(x,y,BD)}
const chopAt=(x,y)=>{if(at(x,y)!==TR)return;set(x,y,F);const k=x+','+y;if(!S.chopped.includes(k))S.chopped.push(k)};
const mow=(x,y)=>{if(!inCamp(x,y))return;chopAt(x,y);if(at(x,y)===F)set(x,y,G)};
// Room to breathe: a mown yard around every building, the courtyard and the garden. With the lodge up,
// the whole meadow between the buildings opens up.
function campClear(lodge){
  for(const b of S.camp.b){const d=cbDef(b.k);for(let y=b.y-2;y<=b.y+d[3]+1;y++)for(let x=b.x-1;x<=b.x+d[2];x++)mow(x,y)}
  if(!lodge)return;
  for(let y=CZ.y0;y<=CZ.y1;y++)for(let x=CZ.x0;x<=CZ.x1;x++){
    const core=((x+.5-62.5)/8.5)**2+((y+.5-66.5)/6)**2<1,yard=dist(x+.5,y+.5,YARD[0],YARD[1])<3.6,
      gar=x>=GARDEN_BEDS[0]-2&&x<=GARDEN_BEDS[0]+6&&y>=GARDEN_BEDS[1]-1&&y<=GARDEN_BEDS[1]+4,
      deck=cabinHas('hottub')&&x>=68&&x<=70&&y>=61&&y<=64,gate=Math.abs(x+.5-GATE[0])<3.5&&Math.abs(y+.5-GATE[1])<1.2;
    if(core||yard||gar||deck||gate)mow(x,y)}}
// Gravel walks: each door gets its own walk, stepping out of the door and bending to the courtyard,
// the west lane or the drive. No straight stubs, no blobs. Points here are world coordinates.
function roadEdge(y,east){let w=null,e=null;for(let i=54;i<68;i++)if(at(i,Math.floor(y))===RD){if(w===null)w=i;e=i+1}return w===null?(east?63:59.5):east?e:w}
function campPaths(lodge){
  const ps=[];
  const walk=(pts,w)=>{const q=pts.map(([x,y])=>[x-.5,y-.5]);q.w=w;q.camp=1;ps.push(q);
    for(let i=0;i<pts.length-1;i++)for(let k=0;k<=12;k++){const t=k/12;chopAt(Math.floor(pts[i][0]+(pts[i+1][0]-pts[i][0])*t),Math.floor(pts[i][1]+(pts[i+1][1]-pts[i][1])*t))}};
  const done=S.camp.b.filter(b=>b.left<=0);let west=false;
  for(const b of done){const d=cbDef(b.k),dx=b.x+d[2]/2,dy=b.y+d[3],step=[dx,dy+.55];
    if(b.k==='cabin'){if(lodge)walk([[dx,dy+.1],[dx,dy+.9],[YARD[0],YARD[1]-1.3]],1);continue}
    if(dx<60){west=true;
      if(b.lot==='C'){const y=dy+.9;walk([[dx,dy+.1],step,[dx+1,y],[roadEdge(y,0)+.3,y]],.62);continue}
      let best=WLANE[0],bd=1e9;for(let i=0;i<WLANE.length-1;i++)for(let k=0;k<=10;k++){const q=[WLANE[i][0]+(WLANE[i+1][0]-WLANE[i][0])*k/10,WLANE[i][1]+(WLANE[i+1][1]-WLANE[i][1])*k/10],dd=dist(dx,dy,q[0],q[1]);if(dd<bd){bd=dd;best=q}}
      if(best[1]>dy){walk([[dx,dy+.1],[dx,(dy+best[1])/2+.1],best],.58);continue}
      // lane passes north of the door: go round the side of the building
      const sx_=b.x+d[2]+.4;walk([[dx,dy+.1],step,[sx_,dy+.3],[sx_,(dy+best[1])/2],[best[0]+.4,best[1]]],.55)}
    else if(b.lot==='B'){const y=dy+.7;walk([[dx,dy+.1],step,[dx-1.4,y],[roadEdge(y,1)-.3,y+.1]],.62)}
    else if(lodge)walk([[dx,dy+.1],step,[dx-1.1,dy+.9],[YARD[0]+2.2,(YARD[1]+dy)/2+.3],[YARD[0]+1.6,YARD[1]]],.58);
    else{const y=dy+1;walk([[dx,dy+.1],step,[dx-2,y],[roadEdge(y,1)-.3,y]],.58)}}
  if(west||lodge&&campDone('garden'))walk(WLANE.map(q=>q.slice()),.75);
  if(lodge){const y=YARD[1]+.4;walk([[YARD[0]-1.7,YARD[1]+.1],[YARD[0]-2.6,y],[roadEdge(y,1)-.3,y]],.85)}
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
  return{cabin:'Go in the lodge',chest:'Open the woodshed',smoke:'Smokehouse',shop:'Workshop',garden:'Greenhouse',garage:'Garage',guest:'Guest cabin'}[b.k]}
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
// One crew of one: you work the oldest project. Any other project only moves with hired hands on it.
const activeJobs=()=>[...campState().b,...S.camp.jobs].filter(j=>j.left>0);
const leadJob=()=>activeJobs().reduce((a,j)=>!a||(j.s||0)<(a.s||0)?j:a,null);
const jobRate=j=>(j.help||0)+(leadJob()===j?1+(lv('Woodcraft')>=6?.25:0):0);
const jobDays=j=>jobRate(j)>0?Math.max(1,Math.ceil(j.left/jobRate(j))):0;
// why a new project can't start yet, or ''
function jobBlock(){const a=activeJobs();if(!a.length)return'';const idle=a.find(j=>!j.help);if(!idle)return'';return`Finish the ${jobName(idle).toLowerCase().replace(/^the /,"")} first, or hire a hand on it. You can only work one project at a time.`}
const nextSeq=()=>{S.camp.seq=(S.camp.seq||0)+1;return S.camp.seq};
function jobMenu(j){
  const pc_=Math.round((1-j.left/j.days)*100);
  let h=`<h2>${esc(jobName(j))}</h2><p class=sub>${pc_}% built. ${jobDays(j)?`About ${jobDays(j)} day${jobDays(j)>1?'s':''} to go at this pace.`:'Nobody is working on this yet. Hire a hand, or pitch in yourself.'}</p>
  <div style="height:10px;background:#3a2a1a;border-radius:5px;overflow:hidden;margin:6px 0 10px"><div style="height:100%;width:${pc_}%;background:#e0b050"></div></div>
  <div class=row><div><b>Hired hands: ${j.help||0}/${MAX_HANDS}</b><small>Local help, $${HAND_PAY} a day each, paid every mornin'. Each one adds a full day's work per day. ${leadJob()===j?'You work this one yourself.':'You\'re busy on another project, so this one only moves with hands.'}</small></div><div class=r><button class=btn data-a=less ${j.help?'':'disabled'}>−</button><button class=btn data-a=more ${(j.help||0)<MAX_HANDS?'':'disabled'}>+</button></div></div>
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
    if(j.left<=0){finishJob(j);out.push(`the ${jobName(j).toLowerCase()} is finished`)}else out.push(jobDays(j)?`${jobName(j).toLowerCase()}, ${jobDays(j)} day${jobDays(j)>1?'s':''} to go`:`${jobName(j).toLowerCase()} is waiting on a crew`)}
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
  let h=`<h2>Camp plan</h2><p class=sub>The lodge sits on the rise by the river, the fire courtyard out front. Outbuildings go on lots along the drive and the west lane, each with its own gravel walk. $${S.money.toLocaleString()} · ${inv('Firewood')} firewood · Woodcraft ${w}.</p>`+sitePlanCanvas();
  h+='<h3>Outbuildings</h3>';
  for(const d of CAMP_B){const[k,n,bw,bh,c,fw,need,days,desc]=d,b=campB(k);
    let r;if(b&&b.left>0)r=`<span class=price>${jobDays(b)?jobDays(b)+'d left':'no crew'}</span><button class=btn data-a=job data-v=${k}>Crew</button>`;
    else if(b)r='<span class=price>Built</span>';
    else{const ok=(k==='cabin'||cab)&&w>=need&&S.money>=c&&inv('Firewood')>=fw&&!jobBlock();r=`<span class=price>$${c.toLocaleString()}</span><button class=btn data-a=place data-v=${k} ${ok?'':'disabled'}>Build</button>`}
    if(k==='cabin')h=h.replace('<h3>Outbuildings</h3>',`<h3>The lodge</h3><div class=row><div><b>${esc(n)}</b><small>${esc(desc)}${b?'':` · ${fw} firewood · ${days} days${w<need?` · needs Woodcraft ${need}`:''}`}</small></div><div class=r>${r}</div></div>${cab?'<div class=btns><button class=btn data-a=adds>Lodge add-ons</button></div>':''}<h3>Outbuildings</h3>`);
    else h+=`<div class=row><div><b>${esc(n)}</b><small>${esc(desc)}${b?'':` · ${fw} firewood · ${days} days${w<need?` · needs Woodcraft ${need}`:''}${!cab?' · needs the lodge':''}${cab&&jobBlock()?' · crew busy':''}`}</small></div><div class=r>${r}</div></div>`}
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
  if(campDone('cabin')){g.fillStyle='#a89e8a';g.beginPath();g.arc(X(YARD[0]),Y(YARD[1]-.2),cs*1.9,0,6.283);g.fill()}
  g.fillStyle='#e8783a';g.beginPath();g.arc(X(FIRE_AT[0]),Y(FIRE_AT[1]),cs*.35,0,6.283);g.fill();
  g.fillStyle='#6a4a2a';g.fillRect(X(GARDEN_BEDS[0]),Y(GARDEN_BEDS[1]),cs*4.6,cs*1.9);
  g.font=`bold ${cs*.62}px sans-serif`;g.textAlign='center';g.textBaseline='middle';
  for(const L of[HOUSE_LOT,...LOTS]){const[id,x,y,w,h,name]=L,b=S.camp.b.find(b=>b.lot===id),ok=k&&lotsFor(k).includes(L);
    if(b){g.fillStyle=b.left>0?'#c8963a':'#7a5030';g.fillRect(X(x)+1,Y(y)+1,w*cs-2,h*cs-2);g.fillStyle='#f6e6c0';g.fillText(cbDef(b.k)[1].replace(/^The l/,'L').split(' ')[0],X(x+w/2),Y(y+h/2))}
    else{g.setLineDash([3,3]);g.strokeStyle=ok?(lotFit(L)?'#ff8a5a':'#8aff8a'):'rgba(255,240,200,.55)';g.lineWidth=ok?2.5:1.5;g.strokeRect(X(x)+1.5,Y(y)+1.5,w*cs-3,h*cs-3);g.setLineDash([])}
    if(sel===id){g.fillStyle=lotFit(L)?'rgba(230,80,50,.45)':'rgba(90,230,100,.45)';g.fillRect(X(x),Y(y),w*cs,h*cs)}
    const[dx,dy]=doorOf(x,y,w,h);if(!b&&ok){g.fillStyle='#fff';g.fillRect(X(dx)+cs*.3,Y(dy)+cs*.15,cs*.4,cs*.35)}}
  g.fillStyle='#fff';g.beginPath();g.arc(X(pl.x),Y(pl.y),cs*.3,0,6.283);g.fill()}
function campPlace(k){
  const d=cbDef(k),lots=lotsFor(k);let sel=null;
  const h=`<h2>Build: ${esc(d[1])}</h2><p class=sub id=cpMsg>${k==='cabin'?'The lodge goes on the north rise, over the river. Tap it.':`Pick a lot (dashed and bright). ${d[2]}×${d[3]}.`}</p>${sitePlanCanvas()}
  <div class=btns><button class="btn hot" data-a=ok id=cpOk disabled>Build ($${d[4].toLocaleString()})</button><button class=btn data-a=back>Back</button></div>`;
  openModal(h,{back:()=>campPlan(),ok:()=>{const L=lots.find(l=>l[0]===sel);if(!L||lotFit(L))return;
    if(S.money<d[4]||inv('Firewood')<d[5])return toast('Not enough money or firewood.');
    const blk=jobBlock();if(blk)return toast(blk);S.money-=d[4];give('Firewood',-d[5]);S.camp.b.push({k,lot:L[0],x:L[1],y:L[2],left:d[7],days:d[7],help:0,s:nextSeq()});applyCamp();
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
  let h=`<h2>Add on to the lodge</h2><p class=sub>The lodge grows instead of sprawlin'. $${S.money.toLocaleString()} · ${inv('Firewood')} firewood · Woodcraft ${w}.</p>`;
  for(const[k,n,c,fw,need,d]of CABIN_ADDONS){if(!(k in ATTACHED))continue;const j=S.camp.jobs.find(x=>x.k===k),pre=NEEDS[k]&&!b.add[NEEDS[k]];
    h+=`<div class=row><div><b>${esc(n)}</b><small>${esc(d)}${!b.add[k]&&!j?` · ${fw} firewood · ${ATTACHED[k]} day${ATTACHED[k]>1?'s':''}${w<need?` · needs Woodcraft ${need}`:''}${pre?` · needs the ${addName(NEEDS[k]).toLowerCase()}`:''}`:''}</small></div><div class=r>${b.add[k]?'<span class=price>Built</span>':j?`<span class=price>${jobDays(j)?jobDays(j)+'d left':'no crew'}</span><button class=btn data-a=job data-v=${k}>Crew</button>`:`<span class=price>$${c.toLocaleString()}</span><button class=btn data-a=b data-v=${k} ${w>=need&&!pre&&S.money>=c&&inv('Firewood')>=fw&&!jobBlock()?'':'disabled'}>Build</button>`}</div></div>`}
  h+='<div class=btns><button class=btn data-a=plan>Camp plan</button><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{plan:()=>campPlan(),job:k=>jobMenu(S.camp.jobs.find(x=>x.k===k)),b:k=>{const a=CABIN_ADDONS.find(x=>x[0]===k);if(!a||b.add[k]||S.camp.jobs.some(x=>x.k===k)||w<a[4]||(NEEDS[k]&&!b.add[NEEDS[k]])||S.money<a[2]||inv('Firewood')<a[3])return;S.money-=a[2];give('Firewood',-a[3]);if(jobBlock())return toast(jobBlock());S.camp.jobs.push({k,left:ATTACHED[k],days:ATTACHED[k],help:0,s:nextSeq()});sfx.thud();toast(`${a[1]} started. ${ATTACHED[k]} day${ATTACHED[k]>1?'s':''} of work.`);cabinAddons()}})}
// drawing lives in js/camp-art.js
