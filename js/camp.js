/* ---------- Camp build-out: grid layout, construction time, hired help, camp trees ---------- */
// The camp zone: build anywhere in here on open ground. Trees chopped inside it never grow back.
const CZ={x0:44,y0:57,x1:77,y1:79};
const inCamp=(x,y)=>x>=CZ.x0&&x<=CZ.x1&&y>=CZ.y0&&y<=CZ.y1;
const REGROW=20,HAND_PAY=45,MAX_HANDS=4;
// [id, name, width, height (tiles), cost, firewood, Woodcraft level, work days, what it does]
const CAMP_B=[
  ['cabin','Cabin',6,4,1500,30,3,14,'Home base: sleep, cook, decorate, store, wardrobe. Everything else needs it.'],
  ['chest','Storage shed',2,2,150,5,0,1,'A big chest. Your crew drops their work here.'],
  ['smoke','Smokehouse',3,2,400,10,0,3,'Load raw fish or meat at night; by morning it\'s worth 2-3x.'],
  ['shop','Workshop',4,3,1200,15,5,5,'Workbench crafts sell for 15% more and take half the time.'],
  ['bunk','Bunkhouse',5,3,1500,20,4,6,'Room for 2 more crew.'],
  ['garden','Greenhouse',4,3,1500,10,5,5,'Grows 4 garden veggies every day, and your garden keeps going in winter.'],
  ['garage','Garage',5,3,2000,20,5,6,'Truck and snowmobile burn 10% less gas.'],
  ['hottub','Hot tub',2,2,2500,10,6,3,'Always wake up with full energy, even after a rough night.'],
  ['guest','Guest cabin',5,3,3000,25,6,8,'Rent it to tourists: about $45 a night.'],
  ['tower','Lookout tower',2,2,2000,25,7,5,'Spot more squatch sign: one extra piece out there every day.']
];
// add-ons built onto the cabin itself: [id, work days]
const ATTACHED={porch:2,stove:1,cellar:3};
const cbDef=k=>CAMP_B.find(b=>b[0]===k);
function campState(){
  if(!S.camp){S.camp={b:[],jobs:[],v:1};
    // older saves: trees chopped outside camp start their regrow clock today
    S.chopped=(S.chopped||[]).map(k=>{const a=k.split(',');return a.length===2&&!inCamp(+a[0],+a[1])?k+','+S.day:k})}
  return S.camp}
const campB=k=>campState().b.find(b=>b.k===k);
const campDone=k=>{const b=campB(k);return!!(b&&b.left<=0)};
function campTentGone(){return act()!==1&&!!S&&campDone('cabin')}
function flagOf(k){const B=S.base=S.base||{};return k==='cabin'?B.cabin:k==='chest'?B.chest:k==='smoke'?B.smoke:(B.add||{})[k]}
function setFlag(k){const B=S.base=S.base||{};if(k==='cabin')B.cabin=1;else if(k==='chest'){B.chest=1;S.storage=S.storage||{}}else if(k==='smoke')B.smoke=1;else{B.add=B.add||{};B.add[k]=1}}

/* --- what's in the way --- */
function campBlockers(skip){
  const s=new Set(),add=(x,y)=>s.add(Math.floor(x)+','+Math.floor(y));
  for(const o of OBJ){if(!inCamp(o.x,o.y)||o.t==='campb'||o.t==='tent'||o.t==='garden')continue;if(['fire','log','dale','sign'].includes(o.t))add(o.x,o.y)}
  for(const b of campState().b){const d=cbDef(b.k);add(b.x+Math.floor(d[2]/2),b.y+d[3])}
  return s}
function gardenTiles(){const s=new Set(),[gx,gy]=gardenSpot(),n=typeof gardenState==='function'&&S.garden?S.garden.beds.length:4,w=Math.ceil(n/2*1.17+.3);for(let x=gx;x<gx+w;x++)for(let y=gy;y<gy+2;y++)s.add(x+','+y);return s}
function gardenSpot(){return(S.camp&&S.camp.garden)||[54,67]}
// why a spot doesn't work, or '' if it does
function campFit(k,x,y){
  const[w,h]=k==='gardenplot'?[5,2]:cbDef(k).slice(2,4),bl=campBlockers(k),gt=k==='gardenplot'?new Set():gardenTiles();let trees=0;
  for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++){
    if(!inCamp(xx,yy))return'Outside the camp.';const t=at(xx,yy);
    if(bl.has(xx+','+yy))return'Something\'s in the way.';
    if(gt.has(xx+','+yy))return'Your garden is there. Move it on the camp plan first.';
    if(t===TR){trees++;continue}
    if(t===BD)return'Another building is there.';
    if(t===RD||t===TL)return'Can\'t build on the road or trail.';
    if(t!==G&&t!==F)return'Ground\'s no good there.'}
  if(trees)return`${trees} tree${trees>1?'s':''} in the way. Chop ${trees>1?'them':'it'} first.`;
  if(k!=='gardenplot'){const dx=x+Math.floor(w/2),dy=y+h,dt=at(dx,dy);if(!footOK(dt)||bl.has(dx+','+dy)||!inCamp(dx,dy))return'The door would be blocked.'}
  return''}

/* --- putting buildings on the map --- */
function applyCamp(){
  if(!S||act()===1)return;campState();
  // saves from before the camp plan: put what you already own on the grid
  for(const b of S.camp.b)stampB(b);
  for(const d of CAMP_B)if(flagOf(d[0])&&!campB(d[0]))stampB(autoPlace(d[0]));
  for(let i=OBJ.length-1;i>=0;i--)if(OBJ[i].t==='campb')OBJ.splice(i,1);
  for(const b of S.camp.b){const d=cbDef(b.k);OBJ.push({t:'campb',cb:b,x:b.x+d[2]/2,y:b.y+d[3],draw:drawCampB,get lab(){return campLab(b)},fn:()=>campUse(b)})}
  const[gx,gy]=gardenSpot();if(typeof GARDEN!=='undefined'){GARDEN.x=gx+1.2;GARDEN.y=gy+1.4;const g=OBJ.find(o=>o.t==='garden');if(g){g.x=GARDEN.x;g.y=GARDEN.y}}
  // the tent moves out of the way of a building site
  const tn=OBJ.find(o=>o.t==='tent');if(tn){tn.x=57.5;tn.y=65.3;if(at(57,65)===BD){const f=freeNear(57,65);tn.x=f[0]+.5;tn.y=f[1]+.3}}
  mmCanvas=null;chunks.clear();groundPx=null}
function stampB(b){const d=cbDef(b.k);for(let y=b.y;y<b.y+d[3];y++)for(let x=b.x;x<b.x+d[2];x++)set(x,y,BD)}
function freeNear(x0,y0){const bl=campBlockers();for(let r=1;r<12;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const x=x0+dx,y=y0+dy,t=at(x,y);if((t===G||t===F)&&!bl.has(x+','+y)&&inCamp(x,y))return[x,y]}return[x0,y0+3]}
function autoPlace(k){
  const d=cbDef(k),c=campB('cabin')||{x:56,y:62};let best=null,bd=1e9;
  for(let y=CZ.y0;y<=CZ.y1-d[3];y++)for(let x=CZ.x0;x<=CZ.x1-d[2];x++){
    let r=campFit(k,x,y);if(r&&/tree/.test(r))r='';
    if(r)continue;const dd=dist(x,y,c.x,c.y);if(dd<bd){bd=dd;best=[x,y]}}
  if(!best)best=k==='cabin'?[53,62]:[CZ.x0+1,CZ.y0+1];
  clearTrees(best[0],best[1],d[2],d[3]);const nb={k,x:best[0],y:best[1],left:0,days:d[7],help:0};S.camp.b.push(nb);return nb}
function clearTrees(x0,y0,w,h){for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(at(x,y)===TR){set(x,y,F);S.chopped.push(x+','+y)}}
function campWake(){
  if(!S||act()===1||!S.camp)return;const c=campB('cabin');
  if(c&&c.left<=0){const d=cbDef('cabin');pl.x=c.x+d[2]/2;pl.y=c.y+d[3]+.6;return}
  if(!footOK(at(Math.floor(pl.x),Math.floor(pl.y)))){const f=freeNear(Math.floor(pl.x),Math.floor(pl.y));pl.x=f[0]+.5;pl.y=f[1]+.5}}

/* --- using the buildings --- */
function campLab(b){const d=cbDef(b.k);if(b.left>0)return`${d[1]}: under construction`;
  return{cabin:'Go in your cabin',chest:'Open the storage shed',smoke:'Smokehouse',shop:'Workshop',bunk:'Bunkhouse',garden:'Greenhouse',garage:'Garage',hottub:'Soak in the hot tub',guest:'Guest cabin',tower:'Climb the lookout tower'}[b.k]}
function campUse(b){
  if(b.left>0)return jobMenu(b);
  switch(b.k){
    case'cabin':return cabinMenu();case'chest':return storageMenu();case'smoke':return smokeMenu();case'shop':return workbench();
    case'bunk':return say('Bunkhouse',`Bunks for the crew. ${S.crew.length} on the payroll.`);
    case'garden':return say('Greenhouse','Warm and wet in here. Tomatoes, peppers, lettuce. It puts 4 garden veggies in your stash every morning.');
    case'garage':return say('Garage','Oil stains, a calendar from 1987, and every tool you\'ve ever lost. The truck runs leaner for it.');
    case'guest':return say('Guest cabin','Clean sheets, a Bigfoot print on the wall. Tourists pay about $45 a night.');
    case'tower':S.time+=20;return say('Lookout tower','You can see clear to Mount Adams from up here. Easier to spot sign: one extra piece is out there every day.');
    case'hottub':if(S.camp.soak===S.day)return toast('Already soaked today. Any longer and you\'ll turn into a prune.');S.camp.soak=S.day;S.time+=45;S.energy=Math.min(100,S.energy+30);sfx.pick();return toast('Ahhh. +30 energy.')}}

/* --- construction --- */
const jobName=j=>j.k in ATTACHED?CABIN_ADDONS.find(a=>a[0]===j.k)[1]:cbDef(j.k)[1];
const jobRate=j=>1+(j.help||0)+(lv('Woodcraft')>=6?.25:0);
const jobDays=j=>Math.max(1,Math.ceil(j.left/jobRate(j)));
function jobMenu(j){
  const done=1-j.left/j.days,pc_=Math.round(done*100);
  let h=`<h2>${esc(jobName(j))}</h2><p class=sub>${pc_}% built. About ${jobDays(j)} day${jobDays(j)>1?'s':''} to go at this pace.</p>
  <div class=bar style="height:10px;background:#3a2a1a;border-radius:5px;overflow:hidden;margin:6px 0 10px"><div style="height:100%;width:${pc_}%;background:#e0b050"></div></div>
  <div class=row><div><b>Hired hands: ${j.help||0}/${MAX_HANDS}</b><small>Local help, $${HAND_PAY} a day each, paid every mornin'. Each one adds a full day's work per day.</small></div><div class=r><button class=btn data-a=less ${j.help?'':'disabled'}>−</button><button class=btn data-a=more ${(j.help||0)<MAX_HANDS?'':'disabled'}>+</button></div></div>
  <div class=row><div><b>Pitch in yourself</b><small>4 hours and 30 energy: half a day's work, plus Woodcraft XP.</small></div><div class=r><button class=btn data-a=work ${S.energy>=30?'':'disabled'}>Work</button></div></div>
  <div class=btns><button class="btn hot" data-a=close>Done</button></div>`;
  openModal(h,{less:()=>{j.help=Math.max(0,(j.help||0)-1);jobMenu(j)},more:()=>{j.help=Math.min(MAX_HANDS,(j.help||0)+1);jobMenu(j)},
    work:()=>{if(!useEnergy(30))return;S.time+=240;j.left-=.5;xp('Woodcraft',12);sfx.thud();if(j.left<=0){finishJob(j);closeModal();toast(`${jobName(j)} is done!`)}else jobMenu(j)}})}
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
    const[x,y]=a;if(at(x,y)!==F||dist(x+.5,y+.5,S.truck.x,S.truck.y)<1.5)return true;set(x,y,TR);n++;return false});
  if(n){mmCanvas=null;chunks.clear();groundPx=null}}

/* --- the camp plan --- */
function campPlan(){
  campState();const w=lv('Woodcraft'),cab=campDone('cabin');
  let h=`<h2>Camp plan</h2><p class=sub>Pick a building, then pick its spot on the grid. Chop trees to make room: trees in camp never grow back. $${S.money.toLocaleString()} · ${inv('Firewood')} firewood · Woodcraft ${w}.</p>`;
  for(const d of CAMP_B){const[k,n,bw,bh,c,fw,need,days,desc]=d,b=campB(k);
    let r;if(b&&b.left>0)r=`<span class=price>${jobDays(b)}d left</span><button class=btn data-a=job data-v=${k}>Crew</button>`;
    else if(b)r='<span class=price>Built</span>';
    else{const ok=(k==='cabin'||cab)&&w>=need&&S.money>=c&&inv('Firewood')>=fw;r=`<span class=price>$${c.toLocaleString()}</span><button class=btn data-a=place data-v=${k} ${ok?'':'disabled'}>Place</button>`}
    h+=`<div class=row><div><b>${esc(n)} <span class=price>${bw}×${bh}</span></b><small>${esc(desc)}${b?'':` · ${fw} firewood · ${days} days of work${w<need?` · needs Woodcraft ${need}`:''}${k!=='cabin'&&!cab?' · needs the cabin':''}`}</small></div><div class=r>${r}</div></div>`}
  h+=`<div class=row><div><b>Garden plot</b><small>Move your garden beds somewhere else in camp. Free.</small></div><div class=r><button class=btn data-a=place data-v=gardenplot>Move</button></div></div>`;
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{place:k=>campPlace(k),job:k=>jobMenu(campB(k))})}
function campPlace(k){
  const isG=k==='gardenplot',d=isG?null:cbDef(k),[bw,bh]=isG?[5,2]:d.slice(2,4),cols=CZ.x1-CZ.x0+1,rows=CZ.y1-CZ.y0+1,cs=14;
  let sel=null;
  const h=`<h2>${isG?'Move the garden':'Place: '+esc(d[1])}</h2><p class=sub id=cpMsg>Tap the grid where it goes (${bw}×${bh}). Dark green squares are trees.</p>
  <canvas id=campGrid width=${cols*cs} height=${rows*cs} style="width:100%;image-rendering:pixelated;touch-action:none;border-radius:6px;display:block"></canvas>
  <div class=btns><button class="btn hot" data-a=ok id=cpOk disabled>${isG?'Move it here':`Build here ($${d[4].toLocaleString()})`}</button><button class=btn data-a=back>Back</button></div>`;
  openModal(h,{back:()=>campPlan(),ok:()=>{if(!sel||campFit(k,sel[0],sel[1]))return;
    if(isG){S.camp.garden=sel;applyCamp();closeModal();return toast('Garden beds moved. The plants made it, mostly.')}
    if(S.money<d[4]||inv('Firewood')<d[5])return toast('Not enough money or firewood.');
    S.money-=d[4];give('Firewood',-d[5]);S.camp.b.push({k,x:sel[0],y:sel[1],left:d[7],days:d[7],help:0});applyCamp();
    // nobody gets walled in
    const inside=(x,y)=>x>=sel[0]&&x<sel[0]+bw&&y>=sel[1]&&y<sel[1]+bh;
    if(inside(Math.floor(pl.x),Math.floor(pl.y))){pl.x=sel[0]+bw/2;pl.y=sel[1]+bh+.6}
    if(inside(Math.floor(S.truck.x),Math.floor(S.truck.y))){const f=freeNear(sel[0]+bw,sel[1]+bh+1);S.truck.x=f[0]+.5;S.truck.y=f[1]+.5}
    sfx.thud();closeModal();say(d[1],`Stakes in the ground, string lines up. About ${d[7]} days of work if it's just you. Hire hands at the site to go faster.`)}});
  const cv_=$('#campGrid'),g=cv_.getContext('2d'),bl=campBlockers(k),gt=isG?new Set():gardenTiles();
  const draw=()=>{for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const X=CZ.x0+x,Y=CZ.y0+y,t=at(X,Y);
      g.fillStyle=t===TR?'#244a26':t===G?'#7aa35a':t===F?'#5e8a48':t===RD?'#a8987a':t===TL?'#b8a070':t===BD?'#6b4423':(t===LK||t===RV||t===DP)?'#4a7aa8':'#555';
      if(bl.has(X+','+Y))g.fillStyle='#c8873a';else if(gt.has(X+','+Y))g.fillStyle='#8a5a3a';g.fillRect(x*cs,y*cs,cs,cs);
      if(t===TR){g.fillStyle='#1a3a1c';g.beginPath();g.arc(x*cs+cs/2,y*cs+cs/2,cs*.32,0,6.283);g.fill()}}
    g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;for(let x=0;x<=cols;x++){g.beginPath();g.moveTo(x*cs+.5,0);g.lineTo(x*cs+.5,rows*cs);g.stroke()}for(let y=0;y<=rows;y++){g.beginPath();g.moveTo(0,y*cs+.5);g.lineTo(cols*cs,y*cs+.5);g.stroke()}
    g.font=`bold ${cs*.7}px sans-serif`;g.textAlign='center';g.textBaseline='middle';
    for(const b of S.camp.b){const dd=cbDef(b.k);g.fillStyle='#f3dc8f';g.fillText(dd[1][0],(b.x-CZ.x0+dd[2]/2)*cs,(b.y-CZ.y0+dd[3]/2)*cs)}
    g.fillStyle='#fff';g.beginPath();g.arc((pl.x-CZ.x0)*cs,(pl.y-CZ.y0)*cs,cs*.3,0,6.283);g.fill();
    if(sel){const r=campFit(k,sel[0],sel[1]);g.fillStyle=r?'rgba(220,60,40,.5)':'rgba(80,230,90,.5)';g.fillRect((sel[0]-CZ.x0)*cs,(sel[1]-CZ.y0)*cs,bw*cs,bh*cs);g.strokeStyle=r?'#ff5a40':'#7aff8a';g.lineWidth=2;g.strokeRect((sel[0]-CZ.x0)*cs+1,(sel[1]-CZ.y0)*cs+1,bw*cs-2,bh*cs-2);
      if(!isG){g.fillStyle='#fff';g.fillRect((sel[0]-CZ.x0+Math.floor(bw/2))*cs+cs*.3,(sel[1]-CZ.y0+bh)*cs+cs*.1,cs*.4,cs*.4)}
      $('#cpMsg').textContent=r||'Fits. The white square is the door.';$('#cpOk').disabled=!!r}};
  cv_.addEventListener('pointerdown',e=>{const rc=cv_.getBoundingClientRect(),tx=Math.floor((e.clientX-rc.left)/rc.width*cols),ty=Math.floor((e.clientY-rc.top)/rc.height*rows);
    sel=[clamp(CZ.x0+tx-Math.floor(bw/2),CZ.x0,CZ.x1-bw+1),clamp(CZ.y0+ty-Math.floor(bh/2),CZ.y0,CZ.y1-bh+1)];draw()});
  draw()}

/* --- add-ons built onto the cabin take time too --- */
function cabinAddons(){
  const b=S.base,w=lv('Woodcraft');b.add=b.add||{};campState();
  let h=`<h2>Add on to the cabin</h2><p class=sub>You have $${S.money} and ${inv('Firewood')} firewood. Woodcraft ${w}. Bigger buildings (bunkhouse, workshop, garage...) go on the camp plan.</p>`;
  for(const[k,n,c,fw,need,d]of CABIN_ADDONS){if(!(k in ATTACHED))continue;const j=S.camp.jobs.find(x=>x.k===k);
    h+=`<div class=row><div><b>${esc(n)}</b><small>${esc(d)}${!b.add[k]&&!j?` · ${fw} firewood · ${ATTACHED[k]} day${ATTACHED[k]>1?'s':''}${w<need?` · needs Woodcraft ${need}`:''}`:''}</small></div><div class=r>${b.add[k]?'<span class=price>Built</span>':j?`<span class=price>${jobDays(j)}d left</span><button class=btn data-a=job data-v=${k}>Crew</button>`:`<span class=price>$${c.toLocaleString()}</span><button class=btn data-a=b data-v=${k} ${w>=need&&S.money>=c&&inv('Firewood')>=fw?'':'disabled'}>Build</button>`}</div></div>`}
  h+='<div class=btns><button class=btn data-a=plan>Camp plan</button><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{plan:()=>campPlan(),job:k=>jobMenu(S.camp.jobs.find(x=>x.k===k)),b:k=>{const a=CABIN_ADDONS.find(x=>x[0]===k);if(!a||b.add[k]||S.camp.jobs.some(x=>x.k===k)||w<a[4]||S.money<a[2]||inv('Firewood')<a[3])return;S.money-=a[2];give('Firewood',-a[3]);S.camp.jobs.push({k,left:ATTACHED[k],days:ATTACHED[k],help:0});sfx.thud();toast(`${a[1]} started. ${ATTACHED[k]} day${ATTACHED[k]>1?'s':''} of work.`);cabinAddons()}})}

/* --- drawing: same scale as the buildings in town --- */
function drawCampB(o,sx,sy){
  const b=o.cb,d=cbDef(b.k),w=d[2],h=d[3],Wd=w*16,Ht=h*16,Bt=Ht+10;
  if(b.left>0)return drawSite(b,d,sx,sy);
  const night=dark()>.3,wc=night?'#ffd97a':'#a8cad8',box=()=>{bx=sx-Wd/2*p;by=sy-Bt*p;fl=false;fw=Wd};
  if(b.k==='hottub'){box();SHD(Wd/2,Bt,Wd/2,2);RR('#8a6a42',0,Bt-20,Wd,20,1);for(let x=3;x<Wd;x+=4)LN('#6a4a2a',.3,[[x,Bt-20],[x,Bt]]);E('#5a3a22',Wd/2,Bt-10,11,6);E('#7ac8d8',Wd/2,Bt-10.6,9.4,4.6,0,0);for(let i=0;i<3;i++)E('rgba(240,240,240,.35)',Wd/2-6+i*6+Math.sin(T*1.5+i),Bt-16-((T*1.2+i)%3)*2,1.8,1.2,0,0);return}
  if(b.k==='tower'){box();SHD(Wd/2,Bt,Wd/2+2,2);for(const x of[3,Wd-3])LN('#5a3a22',1.2,[[x,Bt],[x+(x<Wd/2?4:-4),-26]]);for(let y=Bt-8;y>-20;y-=11){LN('#5a3a22',.5,[[4,y],[Wd-4,y-9]]);LN('#5a3a22',.5,[[Wd-4,y],[4,y-9]])}RR('#7a5434',2,-40,Wd-4,14,.6);RR(wc,5,-37,Wd-10,6,.4,0);PG('#3e5a40',[[-1,-40],[Wd/2,-52],[Wd+1,-40]]);RR('#8a6a42',0,-28,Wd,2,.3);return}
  if(b.k==='garden'){box();SHD(Wd/2,Bt,Wd/2+2,2);RR('#7a766a',0,Bt-4,Wd,4,.3);RR('rgba(205,235,240,.7)',1,10,Wd-2,Bt-14,.4);PG('rgba(220,240,245,.8)',[[0,11],[Wd/2,-2],[Wd,11]]);for(let x=1;x<=Wd;x+=Wd/6-.2)LN('#8a9aa0',.5,[[x,10],[x,Bt-4]]);LN('#8a9aa0',.5,[[0,Bt*.55],[Wd,Bt*.55]]);for(let i=0;i<9;i++){E('#3f8a3a',5+i*(Wd-10)/8,Bt-8,2.4,2,0,0);if(i%2)E('#d84a3a',5+i*(Wd-10)/8+1,Bt-8.6,.9,.9,0,0)}RR('#5a6a6a',Wd/2-5,Bt-20,10,16,.3);return}
  const kind=b.k==='shop'?'shop':'house',bb={x:b.x,y:b.y,w,h,kind,style:b.k==='chest'?'west':'log',name:b.k==='shop'?'WORKSHOP':'',sign:'#d8c090'};
  drawBldg(bb,sx,sy);
  if(b.k==='garage'){RR('#4a2e1a',Wd*.08-1,Bt-23,Wd*.42+2,23,.4);RR('#9a9488',Wd*.08,Bt-22,Wd*.42,22,.3);for(let i=0;i<5;i++)LN('#7a766a',.4,[[Wd*.08,Bt-18+i*4],[Wd*.5,Bt-18+i*4]])}
  if(b.k==='smoke')for(let i=0;i<3;i++)E('rgba(200,200,200,.45)',Wd*.74+1+Math.sin(T*2+i),-4-((T*1.6+i)%4)*2.4,1.8+i*.4,1.4+i*.3,0,0);
  if(b.k==='cabin'){
    if(cabinHas('stove'))for(let i=0;i<3;i++)E('rgba(210,210,210,.5)',Wd*.74+1.3+Math.sin(T+i)*.8,-6-((T*1.4+i)%4)*2.6,1.8+i*.4,1.3+i*.3,0,0);
    if(cabinHas('porch')){RR('#8a6a42',-3,Bt-3,Wd+6,3,.4);RR('#6a4a2a',-3,Bt-14,Wd+6,2,.3);for(const x of[-2,Wd*.3,Wd*.7,Wd+1])LN('#5a3a22',1,[[x,Bt-13],[x,Bt-2]]);for(let x=0;x<Wd*.55;x+=3)LN('#6a4a2a',.4,[[x,Bt-8],[x,Bt-3]]);LN('#6a4a2a',.5,[[-2,Bt-8],[Wd*.56,Bt-8]])}
    if(cabinHas('cellar'))PG('#5a3a22',[[Wd+1,Bt],[Wd+1,Bt-7],[Wd+9,Bt]]);
    RR('#d8c090',Wd*.1,Bt-30,14,4,.6);signText('HOME',bx+(Wd*.1+7)*p,by+(Bt-28)*p,13*p,4*p)}
}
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
