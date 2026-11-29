// Winter: snow cover, frozen lakes, deep snowfields in the high country, two sno-parks with skiing, snowboarding,
// snowshoeing, sledding and snowmobiling, a downhill run minigame, ski races, winter rescues, ice fishing and snowmen.
const snowOn=()=>!!(S&&started&&act()!==1&&season()==='Winter');
let groundSnow=false,lastSnow=null,winterKey='',snowPrints=[];

/* ---------- skill and gear ---------- */
SKILLS.push('Winter Sports');
PERK['Winter Sports']='Ski, snowboard, snowshoe and ride the snowfields';
SKILL_PERKS['Winter Sports']=[[2,'Steadier on skis: sharper turns'],[3,'Snowboard tricks score more'],[4,'Deep snow costs less energy'],[5,'Faster top speed on the hill'],[6,'One more avalanche probe'],[7,'Backcountry tours pay XP double'],[8,'Move through deep snow faster without snowshoes'],[9,'Another avalanche probe, and tricks score more again'],[10,'Sno-Park legend: race and contest prizes pay double']];
Object.assign(ITEMS,{
  Snowshoes:{buy:[60,1],sell:25,desc:'Walk on top of deep snow instead of wallowin\' in it.'},
  Skis:{buy:[180,1],sell:70,desc:'Downhill and cross-country. Fast across snowfields.'},
  Snowboard:{buy:[200,1],sell:80,desc:'For the Big Air contest and showin\' off.'},
  Sled:{buy:[25,1],sell:8,desc:'A plastic toboggan. Pure joy.'},
  'Ice Auger':{buy:[45,1],sell:15,desc:'Drill through lake ice to fish in winter.'}
});
const WS=()=>lv('Winter Sports');

/* ---------- where the snow is deep ---------- */
// The high country (north of the Lewis River and up toward the mountains) is a deep snowfield in winter. Roads are plowed.
function deepSnow(x,y){if(!snowOn())return false;const t=tAt(x,y);if(t===RD||t===BR||t===BD||t===PZ||t===DK||WATER(t))return false;return y+(vnoise(x/11,y/11)-.5)*14<48||dist(x,y,193,86)<9}
const frozen=t=>snowOn()&&(t===LK||t===DP);
function snowSpeed(){if(!snowOn()||mode!=='foot')return 1;if(!deepSnow(pl.x,pl.y))return inv('Skis')?1.08:1;if(inv('Skis'))return 1.15;if(inv('Snowshoes'))return .95;return .5+(WS()>=8?.2:0)}

/* ---------- snow on the ground, trees and lakes ---------- */
function paintSnow(gc,lay,tx0,ty0,S_,tw,th){
  for(let i=0;i<lay.length;i+=3){const x=lay[i],y=lay[i+1];if(x<tx0-1||y<ty0-1||x>tx0+tw||y>ty0+th)continue;const t=map[y*W+x],ox=(x-tx0)*S_,oy=(y-ty0)*S_,hh=k=>h3(x,y,k+90);
    if(t===RV||t===CR||t===BD)continue;
    if(t===LK||t===DP){gc.globalAlpha=.92;gc.fillStyle=t===DP?'#cfe0ea':'#dfeaf0';gc.fillRect(Math.floor(ox),Math.floor(oy),Math.floor(ox+S_)-Math.floor(ox),Math.floor(oy+S_)-Math.floor(oy));gc.globalAlpha=.35;gc.strokeStyle='#9ab8c8';gc.lineWidth=Math.max(.6,S_*.02);if(hh(1)<.35){gc.beginPath();gc.moveTo(ox+hh(2)*S_,oy+hh(3)*S_);gc.lineTo(ox+hh(4)*S_,oy+hh(5)*S_);gc.lineTo(ox+hh(6)*S_,oy+hh(7)*S_);gc.stroke()}continue}
    const deep=deepSnow(x+.5,y+.5),road=t===RD||t===BR||t===PZ;
    const fx=Math.floor(ox),fy=Math.floor(oy),fw_=Math.floor(ox+S_)-fx,fh=Math.floor(oy+S_)-fy;
    gc.globalAlpha=road?.74:deep?.96:.86;gc.fillStyle=road?'#e8eaee':'#f3f6fa';gc.fillRect(fx,fy,fw_,fh);
    if(!road){gc.globalAlpha=.5;gc.fillStyle='#ffffff';gc.beginPath();gc.ellipse(ox+hh(0)*S_,oy+hh(3)*S_,S_*.5,S_*.18,0,0,6.283);gc.fill()}
    gc.globalAlpha=.18;gc.fillStyle='#a8bcd8';gc.beginPath();gc.ellipse(ox+hh(8)*S_,oy+hh(9)*S_,S_*.35,S_*.12,0,0,6.283);gc.fill();
    if(!deep&&!road&&hh(10)<.25){gc.globalAlpha=.4;gc.fillStyle=t===G?'#7a8a5a':'#5a5040';gc.beginPath();gc.arc(ox+hh(11)*S_,oy+hh(12)*S_,S_*.12,0,6.283);gc.fill()}
    if(road){gc.globalAlpha=.25;gc.strokeStyle='#8a8a90';gc.lineWidth=Math.max(.6,S_*.05);gc.beginPath();gc.moveTo(ox+.35*S_,oy);gc.lineTo(ox+.35*S_,oy+S_);gc.moveTo(ox+.65*S_,oy);gc.lineTo(ox+.65*S_,oy+S_);gc.stroke()}
  }
  drawTrails(gc,tx0,ty0,S_,true);
  gc.globalAlpha=1;
}
// Snow-capped copies of tree sprites: white wherever a pixel has open sky a few rows above it
const snowCache=new Map();
function snowify(img){if(snowCache.has(img))return snowCache.get(img);const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const g=c.getContext('2d');g.drawImage(img,0,0);
  const d=g.getImageData(0,0,c.width,c.height),a=d.data,w=c.width,h=c.height,k=Math.max(2,Math.round(h/40));
  for(let y=h-1;y>=k;y--)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(a[i+3]<120)continue;const up=((y-k)*w+x)*4;if(a[up+3]<60&&y<h*.85){const f=.85;a[i]=a[i]*(1-f)+244*f;a[i+1]=a[i+1]*(1-f)+248*f;a[i+2]=a[i+2]*(1-f)+252*f}}
  g.putImageData(d,0,0);snowCache.set(img,c);return c}
const treeImg=img=>snowOn()?snowify(img):img;

/* ---------- sno-parks ---------- */
const SNOPARKS=[{id:'marble',name:'Marble Mountain Sno-Park',x:30.5,y:29.6,town:'Cougar'},{id:'atkisson',name:'Atkisson Sno-Park',x:193.5,y:88.6,town:'Trout Lake'}];
function drawSnoSign(o,sx,sy){bx=sx-8*p;by=sy-18*p;fl=false;fw=16;SHD(8,17.6,7,1.2);RR('#5a3a22',2,9,1.6,9,.5);RR('#5a3a22',12.4,9,1.6,9,.5);RR('#2a5a9a',-.6,1,17.2,9.4,1.2);RR('#f4f6fa',.6,2.2,14.8,2.6,.4,0);for(let i=0;i<3;i++){LN('#f4f6fa',.35,[[4+i*4,6],[4+i*4,9]]);LN('#f4f6fa',.35,[[2.6+i*4,7.5],[5.4+i*4,7.5]])}if(snowOn())RR('#f4f7fb',-.8,.4,17.6,1.4,.6,0)}
function snoPark(sp){
  if(act()===1)return;
  if(!snowOn())return say(sp.name,'Closed till the snow flies. Come back in winter for skiing, snowboarding, snowshoeing and sledding.');
  const d=dom(),race=d%7===6,air=d%7===0,need=(n,fee)=>inv(n)?'Your own gear':`Rent for $${fee}`,sit=S.wsit&&S.wsit.k==='avalanche'&&S.wsit.park===sp.id;
  let h=`<h2>${esc(sp.name)}</h2><p class=sub>Groomed runs, a warming hut and a coffee can for donations. Winter Sports ${WS()}.${race?' <b>Ski race today!</b>':''}${air?' <b>Big Air contest today!</b>':''}</p>`;
  if(sit)h+=`<div class=row><div><b>Avalanche! Somebody\'s buried</b><small>A slide came down the bowl. Grab a probe and find 'em fast.</small></div><div class=r><button class="btn hot" data-a=aval>Help</button></div></div>`;
  const row=(k,n,d2,b)=>`<div class=row><div><b>${n}</b><small>${d2}</small></div><div class=r><button class=btn data-a=${k}>${b||'Go'}</button></div></div>`;
  h+=row('ski',race?'Ski race':'Downhill ski run',`Slalom the gates, dodge the trees. ${need('Skis',25)}.${race?' Top 3 win prize money.':''}`);
  h+=row('board',air?'Big Air contest':'Snowboard the terrain park',`Hit the jumps and throw tricks. ${need('Snowboard',30)}.${air?' Top 3 win prize money.':''}`);
  h+=row('sled','Sledding hill',`${inv('Sled')?'Your own sled':'Rent a sled for $5'}. Just for fun, and it clears your head.`);
  h+=row('shoe','Snowshoe hike',`2 hours in the backcountry. ${need('Snowshoes',10)}. Big prints show up great in fresh snow.`);
  h+=row('xc','Cross-country ski loop',`Fast miles through the trees. ${need('Skis',25)}.`);
  if(S.up.sled)h+=row('mob','Snowmobile the backcountry','Ride the high trails. Sometimes you find folks who need a hand.');
  h+='<div class=btns><button class="btn hot" data-a=close>Done</button></div>';
  const pay=(n,fee)=>{if(inv(n))return true;if(S.money<fee){toast('Can\'t afford the rental.');return false}S.money-=fee;return true};
  openModal(h,{aval:()=>avalanche(sp),
    ski:()=>{if(useEnergy(6)&&pay('Skis',25))snowRun('ski',race,sp)},board:()=>{if(useEnergy(6)&&pay('Snowboard',30))snowRun('board',air,sp)},sled:()=>{if(useEnergy(3)&&pay('Sled',5))snowRun('sled',false,sp)},
    shoe:()=>{if(pay('Snowshoes',10))backcountry(sp,'shoe')},xc:()=>{if(pay('Skis',25))backcountry(sp,'xc')},mob:()=>backcountry(sp,'mob')});
}
function backcountry(sp,k){
  const en={shoe:15,xc:12,mob:6}[k];if(!useEnergy(en))return;S.time+=k==='mob'?90:120;
  const mult=WS()>=7?2:1;xp('Winter Sports',(k==='mob'?15:22)*mult);xp(k==='mob'?'Mechanics':'Outdoors',10);
  const lines=[];
  if(rnd()<(k==='shoe'?.4:.25)){S.ev++;lines.push('Then you see it: a line of bare footprints, sixteen inches long, crossin\' the snowfield and into the timber. Squatch sign +1.')}
  if(rnd()<.3)lines.push(pick(['A herd of elk pawin\' through the snow for grass. They watch you go by.','Fresh cougar tracks follow a snowshoe hare\'s. You don\'t follow either.','The mountain comes out of the clouds, pink in the low sun. You just stand there a minute.']));
  if(k==='mob'&&!S.wsit&&rnd()<.35){winterSituation('stuck');lines.push('Over the radio: a snowmobiler\'s buried his sled up the ridge. Check your journal.')}
  closeModal();say({shoe:'Snowshoe hike',xc:'Cross-country loop',mob:'Backcountry ride'}[k],(lines.length?lines:['Quiet woods, cold air, your own breath. Good day.']).join('\n'));
}

/* ---------- downhill run minigame ---------- */
function snowRun(kind,contest,sp){
  const l=WS(),Wd=300,Hh=420,L=kind==='sled'?2400:3600,vmax=210+l*7+(l>=5?15:0),turn=150+l*12,seed=(Math.random()*1e9)|0,r=mulberry(seed);
  const trees=[],gates=[],jumps=[];
  for(let y=500;y<L;y+=40){for(let k=0;k<3;k++)if(r()<.7)trees.push({x:r()<.5?r()*45:Wd-r()*45,y:y+r()*40});if(r()<(kind==='sled'?.35:.18))trees.push({x:60+r()*(Wd-120),y:y+r()*40})}
  if(kind==='ski')for(let y=600;y<L-200;y+=260)gates.push({y,x:80+r()*(Wd-160),done:0});
  if(kind!=='ski')for(let y=700;y<L-200;y+=kind==='board'?420:700)jumps.push({y,x:70+r()*(Wd-140)});
  // keep the course clear around gates and jumps
  const clear=(x,y)=>!gates.some(g=>Math.abs(g.y-y)<50&&Math.abs(g.x-x)<70)&&!jumps.some(j=>Math.abs(j.y-y)<60&&Math.abs(j.x-x)<50);
  for(let i=trees.length-1;i>=0;i--)if(!clear(trees[i].x,trees[i].y))trees.splice(i,1);
  let jumpPts=0,x=Wd/2,vx=0,v=0,dy=0,t=0,crash=0,crashes=0,air=0,tricks=0,trickPts=0,missed=0,gatesOk=0,run=true,steer=0,trickDown=false,spin=0;
  openModal(`<h2>${{ski:contest?'Ski race':'Downhill run',board:contest?'Big Air contest':'Terrain park',sled:'Sledding hill'}[kind]}</h2><p class=sub>${kind==='ski'?'Steer through the blue gates. Missin\' one costs 2 seconds.':kind==='board'?'Hit the jumps, then press Trick while you\'re in the air.':'Don\'t hit a tree.'} ${isTouch?'Hold the arrows to steer.':'Left and right to steer'}${kind==='board'?(isTouch?'.':', Space for tricks.'):'.'}</p><canvas id=snc width=${Wd} height=${Hh} style="width:100%;max-width:${Wd}px;display:block;margin:0 auto;border-radius:6px;border:3px solid #2e1c0d;touch-action:none"></canvas><div class=btns style="justify-content:center"><button class=btn id=snL style="min-width:72px">◀</button>${kind==='board'?'<button class="btn hot" id=snT>Trick</button>':''}<button class=btn id=snR style="min-width:72px">▶</button></div>`,{_lock:1,quit:()=>{run=false;removeEventListener('keydown',kd);removeEventListener('keyup',kd);closeModal();toast('You unclip and walk off the hill.')}});
  const cv=$('#snc'),g=cv.getContext('2d'),keys_={};
  const kd=e=>{if(['ArrowLeft','ArrowRight','KeyA','KeyD','Space'].includes(e.code)){e.preventDefault();keys_[e.code]=e.type==='keydown'}};addEventListener('keydown',kd);addEventListener('keyup',kd);
  const hold=(id,k)=>{const b=$('#'+id);if(!b)return;b.addEventListener('pointerdown',e=>{e.preventDefault();keys_[k]=true});for(const ev of['pointerup','pointerleave','pointercancel'])b.addEventListener(ev,()=>{keys_[k]=false})};
  hold('snL','ArrowLeft');hold('snR','ArrowRight');hold('snT','Space');
  const tree=(tx,ty)=>{g.fillStyle='rgba(60,80,120,.2)';g.beginPath();g.ellipse(tx+4,ty+4,10,4,0,0,7);g.fill();g.fillStyle='#1d452a';g.beginPath();g.moveTo(tx,ty-30);g.lineTo(tx-11,ty);g.lineTo(tx+11,ty);g.fill();g.fillStyle='#f4f7fb';g.beginPath();g.moveTo(tx,ty-30);g.lineTo(tx-5,ty-18);g.lineTo(tx+5,ty-18);g.fill();g.beginPath();g.ellipse(tx-5,ty-8,5,2,0,0,7);g.fill()};
  let last=performance.now();
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    steer=(keys_.ArrowLeft||keys_.KeyA?-1:0)+(keys_.ArrowRight||keys_.KeyD?1:0);
    if(crash>0){crash-=dt;v=Math.max(0,v-400*dt)}else{v=Math.min(vmax*(kind==='sled'?.85:1),v+(kind==='sled'?110:90)*dt)}
    if(air<=0){vx+=(steer*turn-vx)*Math.min(1,dt*6)}x=clamp(x+vx*dt,10,Wd-10);dy+=v*dt;
    if(air>0){air-=dt;const tk=keys_.Space;if(kind==='board'&&tk&&!trickDown&&tricks<2&&spin<=0){tricks++;spin=1;const pts=Math.round(60*(1+(l>=3?.3:0)+(l>=9?.3:0))*(1+air));jumpPts+=pts;trickPts+=pts}trickDown=tk;if(spin>0)spin-=dt*(2.2+l*.08);if(air<=0){if(spin>0){crash=.9;crashes++;trickPts-=jumpPts;sfx.thud();spin=0}tricks=0;jumpPts=0}}
    const py=Hh*.3,wy=dy+py;
    if(air<=0&&crash<=0)for(const tr of trees)if(Math.abs(tr.y-wy)<10&&Math.abs(tr.x-x)<12){crash=.9;crashes++;sfx.thud();break}
    for(const gt of gates)if(!gt.done&&wy>=gt.y){gt.done=1;if(Math.abs(x-gt.x)<32){gatesOk++;sfx.pick()}else{missed++;sfx.miss()}}
    if(air<=0)for(const j of jumps)if(!j.hit&&Math.abs(j.y-wy)<10&&Math.abs(j.x-x)<26){j.hit=1;air=kind==='sled'?.5:.75+v/vmax*.35;sfx.goal()}
    // draw
    g.fillStyle='#f4f7fb';g.fillRect(0,0,Wd,Hh);g.fillStyle='rgba(150,175,210,.25)';for(let i=0;i<14;i++){const yy=((i*97-dy*.9)%Hh+Hh)%Hh;g.fillRect(((i*53)%Wd),yy,40,2)}
    for(const j of jumps){const sy=j.y-dy;if(sy<-30||sy>Hh+30)continue;g.fillStyle='#cfdcee';g.beginPath();g.moveTo(j.x-26,sy+8);g.lineTo(j.x+26,sy+8);g.lineTo(j.x+20,sy-8);g.lineTo(j.x-20,sy-8);g.fill();g.fillStyle='#e07a2a';g.fillRect(j.x-26,sy+6,52,3)}
    for(const gt of gates){const sy=gt.y-dy;if(sy<-30||sy>Hh+30)continue;g.fillStyle=gt.done?'#9ab':'#2a5ad8';for(const s of[-32,32]){g.fillRect(gt.x+s-2,sy-16,4,18);g.beginPath();g.moveTo(gt.x+s+2,sy-16);g.lineTo(gt.x+s+12,sy-12);g.lineTo(gt.x+s+2,sy-8);g.fill()}}
    for(const tr of trees){const sy=tr.y-dy;if(sy<-10||sy>Hh+40)continue;tree(tr.x,sy)}
    const lift=air>0?Math.sin(Math.min(1,air)*Math.PI)*14:0,ang=vx/turn*.5;
    g.save();g.translate(x,py-lift);g.fillStyle='rgba(60,80,120,.25)';g.beginPath();g.ellipse(0,8+lift,10,3,0,0,7);g.fill();g.rotate(crash>0?Math.sin(t*20)*.6:spin>0?spin*6.283:ang);
    if(kind==='sled'){g.fillStyle='#d83a2a';g.fillRect(-9,-4,18,12);g.fillStyle='#3a6a9a';g.fillRect(-5,-12,10,9)}
    else{g.strokeStyle=kind==='board'?'#2a2a2a':'#c83a2a';g.lineWidth=kind==='board'?6:3;if(kind==='board'){g.beginPath();g.moveTo(-11,6);g.lineTo(11,6);g.stroke()}else{g.beginPath();g.moveTo(-5,-6);g.lineTo(-5,12);g.moveTo(5,-6);g.lineTo(5,12);g.stroke()}
      const o=OUTFITS[(S.look||{}).outfit]||OUTFITS.flannel;g.fillStyle=o.shirt;g.fillRect(-6,-10,12,12);g.fillStyle='#e3b08a';g.beginPath();g.arc(0,-14,4.5,0,7);g.fill();g.fillStyle=(HATS[(S.look||{}).hat]||HATS.cap).col;g.fillRect(-5,-19,10,4)}
    g.restore();
    g.fillStyle='#2e1c0d';g.font="14px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='left';g.fillText(`${t.toFixed(1)}s`,8,18);g.textAlign='right';g.fillText(kind==='ski'?`Gates ${gatesOk}/${gates.length}`:kind==='board'?`Tricks ${trickPts}`:`${Math.round(dy/L*100)}%`,Wd-8,18);
    g.fillStyle='#2a5ad8';g.fillRect(0,Hh-4,Wd*Math.min(1,dy/L),4);
    if(dy>=L){run=false;finish();return}
    requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
  const finish=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',kd);
    const time=t+missed*2,legend=l>=10?2:1;let place=0,prize=0,msg='';
    if(kind==='ski'){const pars=[L/255+2.2,L/240+3,L/225+4];place=contest?pars.findIndex(pp=>time<=pp)+1:0;msg=`${time.toFixed(1)} seconds with ${missed} missed gate${missed===1?'':'s'} and ${crashes} crash${crashes===1?'':'es'}.`}
    else if(kind==='board'){const pars=[700,480,300];place=contest?pars.findIndex(pp=>trickPts>=pp)+1:0;msg=`${trickPts} trick points, ${crashes} crash${crashes===1?'':'es'}.`}
    else msg=crashes?`You ate ${crashes} tree${crashes>1?'s':''}, but you\'re grinnin\'.`:'Clean run, wind in your face. Best feelin\' in the world.';
    if(place>0){prize=[300,150,75][place-1]*legend;S.money+=prize;addRep(sp.town,place===1?8:4)}
    const gain=kind==='sled'?8:15+gatesOk*3+Math.round(trickPts/25)+(place?20:0);xp('Winter Sports',gain);if(kind==='sled')S.energy=Math.min(100,S.energy+8);
    S.energy=Math.max(0,S.energy-crashes*3);S.time+=30;
    closeModal();say(place?['First place!','Second place!','Third place!'][place-1]:contest?'Off the podium':'Run done',`${msg}${place?`\nPrize: $${prize}.`:contest?'\nNo prize this time. Keep practicin\'.':''}`,[['Again','again'],['Done','close']],{again:()=>snoPark(sp)});
  };
}

/* ---------- winter situations ---------- */
function snowTile(near,rad){return randTile((t,x,y)=>(t===G||t===F||t===TL)&&deepSnow(x+.5,y+.5)&&(!near||dist(x,y,near.x,near.y)<rad))}
function winterSituation(k){
  k=k||pick(['lost','stuck','avalanche']);const sp=pick(SNOPARKS);
  if(k==='avalanche'){S.wsit={k,park:sp.id,day:S.day};return`\nAvalanche warning at ${sp.name}. Folks are skiin\' the bowl anyway.`}
  const t=snowTile(sp,30)||snowTile();if(!t)return'';
  if(k==='lost'){const m=[];for(let j=1;j<=6;j++){const fx=sp.x+(t.x+.5-sp.x)*j/7,fy=sp.y+(t.y+.5-sp.y)*j/7;m.push([fx,fy])}S.wsit={k,x:t.x+.5,y:t.y+.5,park:sp.id,m,day:S.day};return`\nSearch and Rescue call: a snowshoer never came back to ${sp.name}. Their tracks lead off into the snowfield.`}
  S.wsit={k:'stuck',x:t.x+.5,y:t.y+.5,park:sp.id,day:S.day};return`\nA snowmobiler is stuck in deep snow ${dirTo(t.x,t.y)}, out past ${sp.name}. Bring your truck or snowmobile to tow him out.`;
}
function winterDay(){if(act()===1)return'';S.snowman=S.snowman&&season()==='Winter'?S.snowman:null;if(!snowOn()){S.wsit=null;return''}if(S.wsit&&S.day-S.wsit.day>=2){S.wsit=null}if(S.wsit||rnd()>.55)return'';return winterSituation()}
function rescueDone(title,text,pay,town){const W_=S.wsit;S.wsit=null;S.money+=pay;addRep(town,10);addShady(-3);xp('Winter Sports',30);xp('Outdoors',20);sfx.goal();syncWinter(true);say(title,text+`\n+$${pay}. ${town} heard about it.`)}
function avalanche(sp){
  const n=6,probes=5+(WS()>=6?1:0)+(WS()>=9?1:0),vx=Math.floor(rnd()*n),vy=Math.floor(rnd()*n),hit={};let left=probes;
  const draw=()=>{let h=`<h2>Avalanche rescue</h2><p class=sub>Your beacon picks up a signal. Probe the debris. Each probe tells you how far off you are. ${left} probe${left===1?'':'s'} left.</p><div style="display:grid;grid-template-columns:repeat(${n},1fr);gap:4px;max-width:300px;margin:0 auto">`;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=x+','+y;h+=`<button class=btn data-a=pr data-v=${k} style="aspect-ratio:1;padding:0" ${k in hit?'disabled':''}>${k in hit?hit[k]+'m':''}</button>`}
    h+='</div>';openModal(h,{_lock:1,quit:()=>{closeModal();toast('You step back. The ski patrol takes over.')},pr:k=>{const[x,y]=k.split(',').map(Number);const d=Math.abs(x-vx)+Math.abs(y-vy);hit[k]=d*3;left--;sfx.thud();
      if(d===0){closeModal();return rescueDone('Found \'em!','Your probe hits somethin\' soft. You dig like a badger. A skier gasps for air, cold but alive.',300,sp.town)}
      if(left<=0){closeModal();S.wsit=null;return say('Too late','The ski patrol finds them a minute after your last probe. They\'re hurt bad, but breathin\'. You did what you could.')}draw()}})};
  draw();
}
function situationObj(){const W_=S.wsit;if(!W_||W_.k==='avalanche'||!snowOn())return[];
  if(W_.k==='lost')return[{t:'w',w:1,x:W_.x,y:W_.y,lab:'Help the lost snowshoer',fn:()=>rescueDone('Found them','A snowshoer huddled under a big fir, soaked and shakin\'. You share your coat and walk \'em back to the sno-park.',150,(SNOPARKS.find(s=>s.id===W_.park)||SNOPARKS[0]).town),draw:(o,sx,sy)=>drawPerson(sx,sy,'d',0,{shirt:'#2a6ad8',pants:'#2a2a2a',hat:'beanie',cap:'#d83a2a'})}];
  return[{t:'w',w:1,x:W_.x,y:W_.y,lab:'Tow out the stuck snowmobile',fn:()=>{if(mode!=='truck'&&!sledOn())return toast('You\'ll need your truck or snowmobile to tow him out.');rescueDone('Towed out','Chain on, a little throttle, and his sled pops out of the drift. He hands you some cash and a thermos of coffee.',120,(SNOPARKS.find(s=>s.id===W_.park)||SNOPARKS[0]).town);xp('Mechanics',20)},draw:(o,sx,sy)=>{const op=p;drawSled(sx,sy,0);drawPerson(sx+12*p,sy,'d',0,{shirt:'#d8a02a',pants:'#2a2a2a',hat:'beanie',cap:'#2a2a2a'});p=op}}];
}
function situationHTML(){const W_=S.wsit;if(!W_||!snowOn())return'';const sp=SNOPARKS.find(s=>s.id===W_.park)||SNOPARKS[0];return`<h3>Winter callout</h3><p class=sub>${W_.k==='lost'?`Lost snowshoer. Follow their tracks out of ${esc(sp.name)}.`:W_.k==='stuck'?`Stuck snowmobiler ${dirTo(W_.x,W_.y)}. Bring the truck or snowmobile.`:`Avalanche at ${esc(sp.name)}. Get there and help.`}</p>`}

/* ---------- snowman ---------- */
const SNOWMAN={x:64.5,y:69.6};
function snowmanObj(){if(!snowOn())return[];const built=S.snowman;return[{t:'w',w:1,x:SNOWMAN.x,y:SNOWMAN.y,lab:built?null:'Roll a snowman',fn:()=>{if(!useEnergy(5))return;S.snowman=S.day;xp('Winter Sports',10);sfx.goal();syncWinter(true);toast(pick(['Three balls, two rocks for eyes and a carrot from the cooler. Dale says it looks like your mother.','He\'s got a flannel scarf and a stick for a rifle. He\'s guardin\' camp now.']))},draw:(o,sx,sy)=>{if(!S.snowman)return;bx=sx-6*p;by=sy-18*p;fl=false;fw=12;SHD(6,17.6,5,1);E('#f4f7fb',6,14.6,4.2,3.4);E('#f4f7fb',6,9.4,3.2,2.8);E('#f4f7fb',6,5,2.4,2.2);E('#222',5.2,4.4,.35,.35,0,0);E('#222',6.8,4.4,.35,.35,0,0);PG('#e07a2a',[[6,5.2],[8.6,5.6],[6,5.8]]);RR('#b4352c',3.6,6.6,4.8,1,.3,0);LN('#5a3a22',.35,[[3,9],[.4,7]])}}]}

/* ---------- keep the world in sync with the season ---------- */
function syncWinter(force){
  const key=[snowOn(),S&&S.wsit&&S.wsit.k,S&&S.wsit&&S.wsit.x,S&&S.snowman].join('|');if(!force&&key===winterKey)return;winterKey=key;
  for(let i=OBJ.length-1;i>=0;i--)if(OBJ[i].w)OBJ.splice(i,1);
  for(const sp of SNOPARKS)OBJ.push({t:'w',w:1,x:sp.x,y:sp.y,lab:`${sp.name}`,fn:()=>snoPark(sp),draw:drawSnoSign});
  if(S)OBJ.push(...snowmanObj(),...situationObj());
}
function winterTick(dt){
  if(!started||!S)return;const on=snowOn();
  if(on!==lastSnow){lastSnow=on;if(on){FB.delete(LK);FB.delete(DP)}else{FB.add(LK);FB.add(DP)}chunks.clear();syncWinter(true)}
  syncWinter();
  if(!on||paused)return;
  winterNightWarn();
  // footprints and snowshoe tracks behind you in the snow
  if(mode==='foot'&&pl.moving&&tAt(pl.x,pl.y)!==RD){const lp=snowPrints[snowPrints.length-1];if(!lp||dist(lp.x,lp.y,pl.x,pl.y)>.45){snowPrints.push({x:pl.x,y:pl.y+.1,a:Math.atan2(pl.dy,pl.dx),s:inv('Snowshoes')&&deepSnow(pl.x,pl.y)});if(snowPrints.length>80)snowPrints.shift()}}
  if(mode==='foot'&&pl.moving&&deepSnow(pl.x,pl.y)&&!inv('Snowshoes')&&!inv('Skis'))S.energy=Math.max(0,S.energy-dt*(WS()>=4?.25:.5));
}
function drawSnowPrints(x0,y0,x1,y1,ox,oy){if(!snowOn())return;const a=pc.globalAlpha;
  for(const f of snowPrints){if(f.x<x0-1||f.x>x1+1||f.y<y0-1||f.y>y1+1)continue;pc.globalAlpha=a*.35;pc.fillStyle='#8a9ab8';pc.beginPath();pc.ellipse(f.x*ts+ox,f.y*ts+oy,ts*(f.s?.16:.08),ts*(f.s?.1:.05),f.a,0,6.283);pc.fill()}
  const W_=S.wsit;if(W_&&W_.k==='lost'&&W_.m)for(const m of W_.m){pc.globalAlpha=a*.5;pc.fillStyle='#6a7a98';for(const o of[-.15,.15]){pc.beginPath();pc.ellipse((m[0]+o)*ts+ox,(m[1]+o*.4)*ts+oy,ts*.14,ts*.09,0,0,6.283);pc.fill()}}
  pc.globalAlpha=a}
