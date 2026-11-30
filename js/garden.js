// Gardening: beds at camp you plant, tend every couple of days, and harvest. Crops only grow on days they're cared for;
// neglect them and they wilt and die. Deer raid unfenced gardens. New Gardening skill.
SKILLS.push('Gardening');
PERK.Gardening='Grow food at camp. Tend it every couple of days';
SKILL_PERKS.Gardening=[[2,'Tending keeps beds happy 3 days instead of 2'],[3,'Tomatoes and sunflowers; bigger harvests'],[4,'Two more beds'],[5,'Squash and garlic; crops grow 20% faster'],[6,'Huckleberry bushes that keep bearing'],[7,'Two more beds'],[8,'Giant pumpkins; prize harvests sometimes double up'],[9,'Deer and pests do half the damage'],[10,'Master gardener: your produce sells for 25% more']];
// [name, seed $, days to grow, seasons it grows in, harvest count, Gardening level, sell, energy, colors [leaf, fruit]]
const CROPS=[
  ['Radishes',3,2,['Spring','Fall'],3,1,4,5,['#5a9a3a','#d8405a']],
  ['Lettuce',4,3,['Spring','Summer','Fall'],2,1,6,8,['#7ac84a','#9ad85a']],
  ['Carrots',5,5,['Spring','Summer','Fall'],3,1,9,12,['#5a9a3a','#e8802a']],
  ['Potatoes',6,6,['Spring','Summer'],4,2,10,18,['#4a8a3a','#a8885a']],
  ['Beans',6,5,['Summer'],4,2,9,10,['#4a8a3a','#6aa83a']],
  ['Tomatoes',8,7,['Summer'],4,3,14,12,['#3a7a2a','#d8302a']],
  ['Sunflowers',6,8,['Summer'],3,3,12,0,['#4a8a2a','#f0c030']],
  ['Sweet Corn',8,8,['Summer'],3,4,15,16,['#5a9a3a','#f0d060']],
  ['Squash',10,10,['Summer','Fall'],2,5,30,20,['#3a7a2a','#e8a030']],
  ['Garlic',8,10,['Fall','Winter'],4,5,18,4,['#7aa85a','#efe6d2']],
  ['Huckleberry Bush',40,14,['Spring','Summer','Fall'],6,6,0,0,['#2a5a2a','#5b4a9c']],
  ['Giant Pumpkin',25,14,['Summer','Fall'],1,8,150,0,['#3a7a2a','#e8701a']]
];
for(const c of CROPS)if(c[0]!=='Huckleberry Bush'){ITEMS[c[0]]=Object.assign(ITEMS[c[0]]||{},{sell:c[6]},c[7]?{en:c[7]}:{});ITEMS[c[0]].crop=1}
const GAR=()=>lv('Gardening');
const GARDEN={x:55.4,y:68.4};
function gardenState(){S.garden=S.garden||{beds:[],lastTend:0,fence:0};const G=S.garden,n=4+(GAR()>=4?2:0)+(GAR()>=7?2:0);while(G.beds.length<n)G.beds.push(null);return G}
const cropOf=b=>b&&CROPS.find(c=>c[0]===b.crop);
const careDays=()=>GAR()>=2?3:2;
const inSeason=c=>c[3].includes(season())||(cabinHas('garden')&&season()==='Winter');

/* ---------- the menu ---------- */
function bedStatus(b){if(!b)return'Empty';const c=cropOf(b);if(b.ready)return`${c[0]}: ready to pick!`;const pct=Math.min(99,Math.round(b.grown/c[2]*100));return`${c[0]}: ${pct}% grown${b.health<60?' · wiltin\'':''}${b.health<30?' badly':''}`}
function gardenMenu(sel){
  const G=gardenState(),since=S.day-(G.lastTend||-99),tended=since===0,due=since>=careDays();
  let h=`<h2>Your garden</h2><p class=sub>Crops only grow on days they\'re cared for. Water and weed at least every ${careDays()} days. ${G.lastTend?`Last tended ${since===0?'today':since===1?'yesterday':since+' days ago'}.`:'Never tended yet.'}${due&&G.beds.some(Boolean)?' <b>It needs you.</b>':''}${G.fence?'':' No fence: deer help themselves.'}</p>`;
  h+=`<div class=btns><button class="btn${due?' hot':''}" data-a=tend ${tended?'disabled':''}>${tended?'Tended today':'Water and weed (30 min)'}</button>${G.beds.some(b=>b&&b.ready)?'<button class="btn hot" data-a=harvest>Pick everything ripe</button>':''}${G.fence?'':`<button class=btn data-a=fence ${S.money>=30&&inv('Firewood')>=10?'':'disabled'}>Build a fence ($30, 10 firewood)</button>`}</div>`;
  h+='<h3>Beds</h3>'+G.beds.map((b,i)=>`<div class=row><div><b>Bed ${i+1}</b><small>${esc(bedStatus(b))}${b&&!inSeason(cropOf(b))?' · out of season!':''}</small></div><div class=r>${b?(b.ready?`<button class=btn data-a=pick data-v=${i}>Pick</button>`:`<button class=btn data-a=pull data-v=${i}>Pull it</button>`):`<button class=btn data-a=bed data-v=${i}>Plant</button>`}</div></div>`).join('');
  if(sel!=null){h+=`<h3>Plant bed ${+sel+1}</h3><p class=sub>${season()} now.${cabinHas('garden')?' Your greenhouse keeps things growin\' through winter.':''}</p>`+CROPS.map((c,ci)=>{const ok=GAR()>=c[5],seas=inSeason(c);return`<div class=row><div><b>${esc(c[0])}</b><small>${c[2]} days · grows in ${c[3].join(', ')} · ${c[0]==='Huckleberry Bush'?'keeps bearing huckleberries':c[6]?`sells about $${sellPrice(c[0],'Cougar')}`:''}${ok?'':` · needs Gardening ${c[5]}`}${seas?'':' · wrong season'}</small></div><div class=r><span class=price>$${c[1]}</span><button class=btn data-a=plant data-v=${ci} ${ok&&seas&&S.money>=c[1]?'':'disabled'}>Plant</button></div></div>`}).join('')}
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{
    tend:()=>{if(G.lastTend===S.day)return;if(!useEnergy(Math.max(3,7-Math.floor(GAR()/3))))return;G.lastTend=S.day;S.time+=30;for(const b of G.beds)if(b)b.health=Math.min(100,b.health+25);xp('Gardening',8+G.beds.filter(Boolean).length*2);sfx.pick();toast(pick(['Watered, weeded, and you talked to the tomatoes a little.','Pulled a bucket of weeds and soaked every bed.','Dale supervised from his chair. Mostly he napped.']));gardenMenu()},
    bed:i=>gardenMenu(+i),
    plant:ci=>{const c=CROPS[+ci];if(S.money<c[1])return;S.money-=c[1];G.beds[+sel]={crop:c[0],grown:0,health:100,planted:S.day};xp('Gardening',4);sfx.pick();gardenMenu()},
    pull:i=>{G.beds[+i]=null;gardenMenu()},
    pick:i=>{harvestBed(+i);gardenMenu()},
    harvest:()=>{G.beds.forEach((b,i)=>{if(b&&b.ready)harvestBed(i)});gardenMenu()},
    fence:()=>{if(S.money<30||inv('Firewood')<10)return;S.money-=30;give('Firewood',-10);G.fence=1;xp('Gardening',15);sfx.goal();toast('Split-rail fence around the garden. Take that, deer.');gardenMenu()}
  });
}
function harvestBed(i){const G=S.garden,b=G.beds[i],c=cropOf(b);if(!b||!b.ready)return;
  let n=Math.round(c[4]*(1+.06*(GAR()-1))+(GAR()>=3?1:0)*(c[4]>1?1:0));if(GAR()>=8&&rnd()<.2){n*=2;toast('Prize harvest! Double the haul.')}
  if(c[0]==='Huckleberry Bush'){give('Huckleberries',n);b.ready=false;b.grown=c[2]-4;toast(`Picked ${n} huckleberries off your bush.`)}
  else{give(c[0],n);G.beds[i]=null;toast(`Picked ${n} ${c[0].toLowerCase()}.`)}
  xp('Gardening',6+c[2]*2);sfx.pick()}

/* ---------- each morning ---------- */
function gardenDay(){
  if(act()===1||!S.garden)return'';const G=S.garden,lines=[];const watered=S.day-1-(G.lastTend||-99)<careDays()||S.wxY==='rain'||S.wxY==='storm';
  const pest=GAR()>=9?.5:1;let died=0,ripe=0;
  G.beds.forEach((b,i)=>{if(!b)return;const c=cropOf(b);
    if(!inSeason(c)){b.health-=50;if(b.health<=0){G.beds[i]=null;died++;return}}
    if(b.ready){b.over=(b.over||0)+1;if(b.over>4&&c[0]!=='Huckleberry Bush'){b.health-=30;if(b.health<=0){G.beds[i]=null;died++}}return}
    if(watered){b.grown+=GAR()>=5?1.2:1;if(b.grown>=c[2]){b.ready=true;b.over=0;ripe++}}
    else{b.health-=35;if(b.health<=0){G.beds[i]=null;died++}}});
  if(died)lines.push(`${died} bed${died>1?'s':''} wilted and died. They need water every ${careDays()} days.`);
  if(ripe)lines.push(`${ripe} bed${ripe>1?'s are':' is'} ready to pick.`);
  if(!watered&&G.beds.some(Boolean))lines.push('The garden\'s thirsty. Go water it.');
  // pests: deer in an unfenced garden, and once in a while somethin\' much bigger
  const growing=G.beds.map((b,i)=>b?i:-1).filter(i=>i>=0);
  if(growing.length&&!G.fence&&rnd()<.18*pest){const i=pick(growing);lines.push(`Deer got into the garden and ate your ${G.beds[i].crop.toLowerCase()}. A fence would help.`);G.beds[i]=null}
  else if(growing.length&&rnd()<.03){const i=pick(growing),cr=G.beds[i].crop;if(/Carrots|Huckleberry|Sweet Corn/.test(cr)){S.ev++;lines.push(`Somethin\' pulled up your ${cr.toLowerCase()} in the night and left bare footprints the size of snowshoes. Squatch sign +1.`);if(cr==='Huckleberry Bush')G.beds[i].ready=false;else G.beds[i]=null}}
  return lines.length?'\nGarden: '+lines.join(' '):''}

/* ---------- drawing the beds at camp ---------- */
function drawGarden(o,sx,sy){
  if(act()===1||!S)return;const G=gardenState(),u=16*p,n=G.beds.length,cols=n/2;
  const bx0=sx+(54.2-o.x)*u,by0=sy+(67.2-o.y)*u,bw=1.05*u,bh=.8*u,gap=.12*u;
  if(G.fence){pc.strokeStyle='#7a5a32';pc.lineWidth=Math.max(1,u*.06);const fx=bx0-.2*u,fy=by0-.35*u,fw=cols*(bw+gap)+.3*u,fh=2*(bh+gap)+.5*u;pc.strokeRect(fx,fy,fw,fh);pc.beginPath();pc.moveTo(fx,fy+fh*.5);pc.lineTo(fx+fw,fy+fh*.5);pc.stroke();pc.fillStyle='#5a3a22';for(let k=0;k<=cols*2;k++){pc.fillRect(fx+k*fw/(cols*2)-u*.04,fy-u*.15,u*.08,u*.2);pc.fillRect(fx+k*fw/(cols*2)-u*.04,fy+fh-u*.05,u*.08,u*.2)}}
  G.beds.forEach((b,i)=>{const c_=i%cols,r_=Math.floor(i/cols),x=bx0+c_*(bw+gap),y=by0+r_*(bh+gap);
    pc.fillStyle='#5a3e26';pc.fillRect(x,y,bw,bh);pc.fillStyle='#4a321e';for(let k=1;k<4;k++)pc.fillRect(x,y+k*bh/4-u*.02,bw,u*.04);
    if(!b)return;const c=cropOf(b),f=Math.min(1,b.grown/c[2]),sick=b.health<60,leaf=sick?'#8a8a3a':c[8][0];
    for(let k=0;k<6;k++){const px=x+(.12+(k%3)*.38)*bw,py=y+(.3+Math.floor(k/3)*.45)*bh;
      if(c[0]==='Sweet Corn'||c[0]==='Sunflowers'){pc.fillStyle=leaf;pc.fillRect(px-u*.03,py-u*(.1+.55*f),u*.06,u*(.1+.55*f));if(b.ready){pc.fillStyle=c[8][1];pc.beginPath();pc.arc(px,py-u*.6,u*(c[0]==='Sunflowers'?.13:.07),0,6.283);pc.fill()}}
      else{pc.fillStyle=leaf;pc.beginPath();pc.ellipse(px,py-u*.05*f,u*(.05+.12*f),u*(.04+.09*f),0,0,6.283);pc.fill();
        if(b.ready&&c[0]!=='Lettuce'){pc.fillStyle=c[8][1];const big=c[0]==='Giant Pumpkin'&&k===0?.25:c[0]==='Squash'?.1:.05;if(c[0]==='Giant Pumpkin'&&k>0)continue;pc.beginPath();pc.arc(px+u*.04,py+u*.02,u*big,0,6.283);pc.fill()}}}
    if(b.ready){pc.fillStyle='#f3dc8f';pc.beginPath();pc.arc(x+bw-u*.08,y+u*.08,u*.07,0,6.283);pc.fill()}});
}
OBJ.push({t:'garden',x:GARDEN.x,y:GARDEN.y,lab:'Your garden',fn:()=>gardenMenu(),draw:drawGarden});
