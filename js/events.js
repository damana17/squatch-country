// 1980 flashback, festivals
/* ---------- 1980 flashback ---------- */
let FL=null;
function startFlash(){
  const s=ST();cutscene([{panel:'visit',who:'Uncle Dale',text:'Nineteen eighty. Mountain\'d been rumblin\' for two months. Bulging out the north side like a boil.\nThey were still up there. The old one, and its young. Livin\' right in the blast zone.'},{who:'Uncle Dale',text:'May 18th I snuck past the roadblock before dawn to run \'em off the mountain. Didn\'t know when she\'d blow. Turned out to be 8:32 that mornin\'.'},{panel:'eyes',text:'Sunday, May 18, 1980. 7:40 AM. Dale is thirty-six.\nReach the family near the St. Helens viewpoint, warn them, and get back to the truck before 8:32.'}],()=>{
    FL0={x:pl.x,y:pl.y,scene:S.scene,time:S.time};FL={saved:FL0,t:75,stage:'warn'};S.scene=null;S.time=460;mode='foot';exitFP();pl.x=44.5;pl.y=52.6;pl.dx=-1;pl.dy=-1;sq=null;hudCache='';toastQ.length=0;toast('Go northwest up the trail. Clock\'s tickin\'.')});
}
function updFlash(dt){
  FL.t-=dt;S.time=460+(75-Math.max(0,FL.t))/75*52;if(FL.stage==='warn'&&dist(pl.x,pl.y,24,19)<3.2){FL.stage='run';sfx.goal();toast('You holler and bang a pot. They stand up, look at you a long second, and go. East, fast. Now RUN.')}
  if(FL.stage==='run'&&dist(pl.x,pl.y,44.5,52.6)<2.5){FL.stage='done';cutscene([{panel:'arrest',text:'You make the truck at the roadblock. A state trooper\'s waitin\'. "Red Zone\'s closed, mister. You\'re under arrest."'},{panel:'eyes',text:'From the back of the cruiser you hear it. 8:32. A sound like the whole world tearin\'. The north face slides away.\nThey made it. Somewhere east, into the Dark Divide.'},{panel:'visit',who:'Uncle Dale',text:'Second time I got locked up for that animal. Now you know why they look east of the river these days.\nGo on, kid. Find \'em.'}],endFlash)}
  if(FL.t<=0&&FL.stage!=='done'){FL.stage='done';cutscene([{panel:'felony',text:'8:32 AM. The north face of the mountain slides away. You didn\'t make it out.'}],()=>{FL=null;startFlashRetry()})}
  if(FL.stage==='run'||FL.stage==='warn'){for(let i=0;i<2;i++)parts.push({x:pl.x+rr(-8,8),y:pl.y+rr(-9,2),vx:rr(-.5,.5),vy:rr(.5,1.5),life:rr(.6,1.4),c:'#9a9690',s:rr(.6,1.4)});if(FL.t<30&&rnd()<dt*2)sfx.thud()}
}
function startFlashRetry(){const s=ST();if(!s)return;say('Try again?','Dale\'s memory gets hazy. Want to run it again?',[['Run it again','r'],['Back to the present','b']],{r:()=>{closeModal();FL={saved:FL0,t:75,stage:'warn'};pl.x=44.5;pl.y=52.6;S.time=460;hudCache=''},b:()=>{closeModal();FL={saved:FL0};endFlash(true)}})}
let FL0=null;
function endFlash(fail){const sv=FL.saved;FL=null;pl.x=sv.x;pl.y=sv.y;S.scene=sv.scene;S.time=sv.time;hudCache='';const s=ST();if(!fail&&s){s.f1980=true;save();toast('Memory unlocked: they moved east. Sign and sightings are thicker east of the Wind River now.')}}
function flashGoal(){return FL?(FL.stage==='warn'?'Reach the family near the St. Helens viewpoint (northwest)':'Get back to the truck at the trailhead!'):''}
function flashClock(){return'May 18, 1980'}
/* ---------- festivals ---------- */
function festMenu(f){
  if(f.kind==='market')return say(f.name,`${f.blurb||'Bluegrass on the waterfront stage'} and folks with money in their pockets. Everything sells for half again as much in ${f.town} today.`,[['Open the market','m'],['Dance a while (+20 energy)','d'],['Later','close']],{m:()=>marketMenu(f.town),d:()=>{closeModal();S.energy=Math.min(100,S.energy+20);S.time+=45;addRep(f.town,5);toast('You two-step with a retired logger named Phyllis. She leads.')}});
  if(f.kind==='derby'){const best=(S.fishLog||[]).filter(x=>x.day===S.day&&x.name===f.fish).reduce((m,x)=>Math.max(m,x.len),0);return say(f.name,`Biggest ${f.fish} caught today wins $250. Weigh-in at dark.\nYour best today: ${best?best+' inches':'nothin\' yet'}.`)}
  if(f.kind==='pie'||f.kind==='chili'){const need=f.kind==='pie'?(inv('Huckleberry Pie')?'Huckleberry Pie':inv('Huckleberries')>=20?'Huckleberries':null):(inv('Canned Chili')&&['Venison','Elk Meat','Bear Meat','Ribeye'].some(m=>inv(m))?'chili':null);
    if(S.fest&&S.fest[f.name+S.day])return say(f.name,'You already entered. Ribbon\'s on your truck mirror.');
    return say(f.name,f.kind==='pie'?'Pie contest! Bring a huckleberry pie, or 20 huckleberries and they\'ll bake it for you.':'Chili cook-off! Bring canned chili and some real meat to doctor it up.',need?[['Enter','e'],['Later','close']]:[['Later','close']],{e:()=>{if(need==='Huckleberries')give('Huckleberries',-20);else if(need==='chili'){give('Canned Chili',-1);const m=['Venison','Elk Meat','Bear Meat','Ribeye'].find(x=>inv(x));give(m,-1)}else give(need,-1);S.fest=S.fest||{};S.fest[f.name+S.day]=1;const sc=lv('Cooking')*9+rnd()*45+cookFestBonus();const pl_=sc>60?1:sc>40?2:3,prize=[0,150,75,25][pl_];S.money+=prize;addRep(f.town,[0,15,8,4][pl_]);xp('Cooking',20);closeModal();say(f.name,`The judges chew real slow... ${['','First place','Second place','Third place'][pl_]}! $${prize} and a ribbon.`)}})}
  if(f.kind==='shoot')return squirrelShoot(f);
}
function squirrelShoot(f){
  if(S.fest&&S.fest[f.name+S.day])return say(f.name,'One entry per shooter. Rules.');
  openModal(`<h2>${f.name}</h2><p class=sub>Tap the squirrels. 20 seconds.${buzz>=2?' You\'ve had a few. Aim wobbles.':''}</p><canvas id=sqc width=320 height=200 style="width:100%;border-radius:4px;border:3px solid #2e1c0d;touch-action:none"></canvas><p id=sqs>Score: 0</p>`,{_lock:1});
  const c=$('#sqc'),g=c.getContext('2d');let score=0,t=20,sqs=[],last=performance.now(),run=true;
  const draw=()=>{g.fillStyle='#7c9e4a';g.fillRect(0,0,320,200);g.fillStyle='#5a3e2b';for(let i=0;i<5;i++)g.fillRect(20+i*64,40,14,160);for(const s of sqs){g.fillStyle='#8a5a3a';g.beginPath();g.ellipse(s.x,s.y,10,8,0,0,6.3);g.fill();g.beginPath();g.ellipse(s.x-12,s.y-6,6,10,-.5,0,6.3);g.fill();g.fillStyle='#111';g.fillRect(s.x+5,s.y-3,2,2)}g.fillStyle='#fff';g.font='14px sans-serif';g.fillText(Math.ceil(t)+'s',290,18)};
  const tick=now=>{if(!run)return;const dt=(now-last)/1000;last=now;t-=dt;if(rnd()<dt*1.6&&sqs.length<3)sqs.push({x:30+rnd()*270,y:40+rnd()*140,l:1.3});for(const s of sqs)s.l-=dt;sqs=sqs.filter(s=>s.l>0);draw();if(t<=0){run=false;S.fest=S.fest||{};S.fest[f.name+S.day]=1;const prize=score>=10?120:score>=6?50:0;S.money+=prize;xp('Hunting',score*2);addRep(f.town,score>=6?8:2);closeModal();say(f.name,`${score} squirrels. ${prize?`Prize: $${prize}!`:'No prize. Dusty beat you with a slingshot.'}`);return}requestAnimationFrame(tick)};
  c.addEventListener('pointerdown',e=>{const r=c.getBoundingClientRect(),w=buzz>=2?(buzz*6):0,x=(e.clientX-r.left)*320/r.width+rr(-w,w),y=(e.clientY-r.top)*200/r.height+rr(-w,w);sfx.shot();for(const s of sqs)if(Math.hypot(s.x-x,s.y-y)<14){s.l=0;score++;$('#sqs').textContent='Score: '+score;break}});
  requestAnimationFrame(tick);
}
function festDay(){const f=festToday();let m='';if(f)m+=`\nToday: ${f.name} in ${f.town}! Check the ${f.town} board.`;S.festYesterday=!!FESTS.find(x=>x.s===season()&&x.d===dom()-1);return m}
function derbyResult(){const f=FESTS.find(x=>x.kind==='derby'&&x.s===season()&&x.d===dom());if(!f)return'';const best=(S.fishLog||[]).filter(x=>x.day===S.day&&x.name===f.fish).reduce((m,x)=>Math.max(m,x.len),0);if(!best)return'';const other=rr(26,33);if(best>other){S.money+=250;addRep(f.town,10);return`\n${f.name}: your ${best}" ${f.fish} won! +$250.`}return`\n${f.name}: your ${best}" fish lost to a ${other.toFixed(1)}" monster from a guy from Portland.`}
