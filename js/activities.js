// Vistas, fishing, hunting and photos
/* ---------- vistas ---------- */
function paintVista(c,kind){
  const g=c.getContext('2d'),w=c.width,h=c.height,r=mulberry(kind.length*99+7);
  const skies={adams:['#7fb6e0','#d8ecf6'],helens:['#e7845a','#f6d08a'],falls:['#9cc9d8','#e4f0e8'],title:['#2a2350','#e0784a']};
  const sk=skies[kind],gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,sk[0]);gr.addColorStop(1,sk[1]);g.fillStyle=gr;g.fillRect(0,0,w,h);
  const poly=(pts,col)=>{g.fillStyle=col;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x*w,y*h):g.moveTo(x*w,y*h));g.closePath();g.fill()};
  const ridge=(y0,amp,col,seed)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=Math.max(2,w/80)){g.lineTo(x,y0*h-amp*h*(vnoise(x/w*6+seed,seed)-.3))}g.lineTo(w,h);g.closePath();g.fill()};
  if(kind==='title'){g.fillStyle='#fff3c0';g.beginPath();g.arc(w*.78,h*.2,h*.05,0,7);g.fill();for(let i=0;i<60;i++){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(r()*w,r()*h*.4,1,1)}}
  else if(kind!=='falls'){g.fillStyle='rgba(255,250,220,.9)';g.beginPath();g.arc(w*.82,h*.18,h*.07,0,7);g.fill()}
  if(kind==='adams'){poly([[.12,.8],[.38,.36],[.47,.26],[.52,.24],[.6,.3],[.88,.8]],'#6b7a92');poly([[.36,.4],[.47,.26],[.52,.24],[.6,.3],[.66,.42],[.6,.39],[.55,.45],[.5,.38],[.44,.46],[.4,.4]],'#f2f4f7');poly([[.52,.24],[.6,.3],[.66,.42],[.6,.39]],'#cfd8e4')}
  if(kind==='helens'||kind==='title'){poly([[.1,.82],[.36,.44],[.43,.38],[.48,.44],[.55,.4],[.62,.46],[.9,.82]],kind==='title'?'#4a3a5a':'#8a8378');poly([[.36,.44],[.43,.38],[.48,.44],[.55,.4],[.62,.46],[.58,.5],[.52,.47],[.46,.52],[.4,.49]],kind==='title'?'#c8b8d8':'#eceae4');if(kind==='helens'){g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(w*.49,h*.32,w*.05,h*.05,0,0,7);g.fill()}}
  if(kind==='falls'){ridge(.35,.15,'#3d6b4a',3);g.fillStyle='#4b4b53';g.fillRect(0,h*.45,w,h*.25);for(let x=0;x<w;x+=3){g.fillStyle=r()<.5?'#e8f6fa':'#bfe2ee';g.fillRect(x,h*.45,2,h*.27)}g.fillStyle='#4a8fae';g.fillRect(0,h*.72,w,h*.28);for(let i=0;i<40;i++){g.fillStyle='#e8f6fa';g.fillRect(r()*w,h*.72+r()*h*.08,3,1)}}
  else{ridge(.7,.12,kind==='title'?'#2c2a48':'#4f6f7a',1);ridge(.8,.1,kind==='title'?'#1c2a30':'#2f5a44',5)}
  const trees=(y,s,col)=>{for(let x=-10;x<w+10;x+=s*.7+r()*s*.6){const th=s*(1.6+r());g.fillStyle=col;g.beginPath();g.moveTo(x,y*h-th);g.lineTo(x-s*.45,y*h);g.lineTo(x+s*.45,y*h);g.closePath();g.fill()}g.fillRect(0,y*h,w,h)};
  trees(kind==='falls'?1.02:.98,h*.12,kind==='title'?'#0f1d17':'#1d452a');
  if(kind==='title'){const x=w*.2,y=h*.86,s=h/120;g.fillStyle='#0a1410';g.fillRect(x,y-30*s,10*s,16*s);g.fillRect(x+2*s,y-38*s,6*s,8*s);g.fillRect(x-2*s,y-28*s,3*s,15*s);g.fillRect(x+9*s,y-28*s,3*s,15*s);g.fillRect(x+1*s,y-14*s,3*s,14*s);g.fillRect(x+6*s,y-14*s,3*s,12*s);g.fillStyle='#ffb040';g.fillRect(x+3*s,y-35*s,1*s,1*s);g.fillRect(x+6*s,y-35*s,1*s,1*s)}
}

/* ---------- fishing: the catch card and grading live here; casting, bites and the fight are in fishing-fp.js ---------- */
// Base fishing difficulty: 0.9 = every fish fights 10% less (moves slower, drains the line slower when you lose it)
const FISH_EASE=.9;
function endFish(){fishing=null}
const FSZ={Walleye:[14,26,1500],'Smallmouth Bass':[10,19,1500],'American Shad':[14,20,2400],'White Sturgeon':[36,84,2900],'Rainbow Trout':[9,16,1700],'Brook Trout':[7,12,1700],Kokanee:[9,14,1700],'Brown Trout':[12,22,1650],'Lunker Rainbow':[18,26,1600],'Cutthroat Trout':[9,16,1700],Steelhead:[22,34,1400],'Chinook Salmon':[26,40,1250],'Bull Trout':[14,26,1600]};
const FART={Walleye:['#7a7040','#e8e0b8','','spots'],'Smallmouth Bass':['#7a6236','#e0d0a0','','pale'],'American Shad':['#5a7a8a','#f0f2f4','',''],'White Sturgeon':['#6a6e70','#d8d8d0','','pale'],'Rainbow Trout':['#6f7a4a','#e8e4d0','#d86a7a','dots'],'Lunker Rainbow':['#66714a','#e8e4d0','#d8607a','dots'],'Brook Trout':['#3e5a3a','#e89a4a','#c84a3a','worms'],Kokanee:['#3d6a8a','#e4ecf0','',''],'Brown Trout':['#7a6232','#e8d29a','#c8483a','spots'],'Cutthroat Trout':['#6a7240','#e6e0c0','#d8403a','slash'],Steelhead:['#5a7080','#eef2f4','#e08a9a','dots'],'Chinook Salmon':['#4a5a66','#e8eef0','','dots'],'Bull Trout':['#5a6a48','#e8e2c8','#e0b060','pale']};
function paintFish(c,name){
  const g=c.getContext('2d'),w=c.width,h=c.height,[back,belly,acc,pat]=FART[name]||FART['Rainbow Trout'],r=mulberry(name.length*31),cx=w*.47,cy=h*.5,L=w*.36,Hh=h*.2;
  g.fillStyle='#efe6cf';g.fillRect(0,0,w,h);
  g.globalAlpha=.25;g.fillStyle='#1c2a40';g.beginPath();g.ellipse(cx+6,cy+Hh+12,L*.9,Hh*.25,0,0,6.283);g.fill();g.globalAlpha=1;
  g.fillStyle=back;g.beginPath();g.moveTo(cx-L*.9,cy);g.lineTo(cx-L*1.3,cy-Hh*.95);g.quadraticCurveTo(cx-L*1.12,cy,cx-L*1.3,cy+Hh*.95);g.closePath();g.fill();
  g.beginPath();g.moveTo(cx-L*.1,cy-Hh*.9);g.lineTo(cx+L*.1,cy-Hh*1.5);g.lineTo(cx+L*.3,cy-Hh*.85);g.closePath();g.fill();
  const gr=g.createLinearGradient(0,cy-Hh,0,cy+Hh);gr.addColorStop(0,back);gr.addColorStop(.5,back);gr.addColorStop(.62,belly);gr.addColorStop(1,belly);g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy,L,Hh,0,0,6.283);g.fill();
  if(acc&&pat!=='slash'&&pat!=='pale'){g.globalAlpha=.55;g.fillStyle=acc;g.beginPath();g.ellipse(cx,cy+Hh*.08,L*.85,Hh*.16,0,0,6.283);g.fill();g.globalAlpha=1}
  if(pat==='worms'){g.globalAlpha=1;g.fillStyle=acc;g.beginPath();g.ellipse(cx,cy+Hh*.75,L*.7,Hh*.22,0,0,6.283);g.fill()}
  g.fillStyle=pat==='pale'?'#e0d8b0':pat==='worms'?'#a8c088':'#1e1e1a';
  const n=pat==='dots'?42:pat==='spots'?22:pat==='worms'?18:pat==='pale'?24:pat==='slash'?30:0;
  for(let i=0;i<n;i++){const a=r()*6.283,rad=Math.sqrt(r()),x=cx+Math.cos(a)*L*.85*rad,y=cy-Math.abs(Math.sin(a))*Hh*.75*rad;g.beginPath();if(pat==='worms')g.ellipse(x,y,w*.012,h*.006,r()*3,0,6.283);else g.arc(x,y,pat==='spots'?w*.008:w*.005,0,6.283);g.fill();if(pat==='spots'&&i%3===0){g.fillStyle=acc;g.beginPath();g.arc(x+w*.02,y+h*.02,w*.006,0,6.283);g.fill();g.fillStyle='#1e1e1a'}}
  if(pat==='slash'){g.fillStyle=acc;g.beginPath();g.ellipse(cx+L*.72,cy+Hh*.62,L*.12,Hh*.1,.4,0,6.283);g.fill()}
  g.globalAlpha=.4;g.strokeStyle='#1e2a20';g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,L,Hh,0,0,6.283);g.stroke();g.beginPath();g.arc(cx+L*.7,cy,Hh*.55,-1.1,1.1);g.stroke();g.globalAlpha=1;
  g.fillStyle='#fff8e0';g.beginPath();g.arc(cx+L*.8,cy-Hh*.18,w*.016,0,6.283);g.fill();g.fillStyle='#111';g.beginPath();g.arc(cx+L*.81,cy-Hh*.18,w*.009,0,6.283);g.fill();
  g.fillStyle=back;g.globalAlpha=.85;g.beginPath();g.moveTo(cx+L*.45,cy+Hh*.2);g.lineTo(cx+L*.25,cy+Hh*.85);g.lineTo(cx+L*.55,cy+Hh*.5);g.closePath();g.fill();g.globalAlpha=1;
}
function caught(f){
  if(act()===1&&ST().step==='fish')setTimeout(()=>a1('cook'),50);
  const q=fishGrade(f),gr=q>=.85?'S':q>=.7?'A':q>=.5?'B':'C';
  endFish();sfx.catch();S.st.fish++;xp('Fishing',(6+Math.round(f.diff/FISH_EASE*12))*(.8+q*.6));dayLog.fish++;award('fish1');if(S.st.fish>=10)award('fish10');
  const sz=FSZ[f.name],k=clamp(fishSizeK()*(.7+q*.5)+(gr==='S'?.08:0),0,1),len=+(sz[0]+(sz[1]-sz[0])*k).toFixed(1),lb=Math.max(.2,len**3/sz[2]),wt=lb<1?`${Math.round(lb*16)} oz`:`${lb.toFixed(1)} lb`;
  const rel=f.name==='Bull Trout'||f.name==='White Sturgeon',water=f.water==='columbia'?'Columbia River':f.water==='river'?(pl.x>105&&pl.y>100?'Wind River':'Lewis River'):f.water==='deep'?'Takhlakh Lake, deep water':'Takhlakh Lake, from shore',fight=Math.max(1,Math.round(f.fightT||1));
  const prev=(S.fishLog||[]).filter(x=>x.name===f.name).reduce((m,x)=>Math.max(m,x.len),0),pb=len>prev&&prev>0;
  (S.fishLog=S.fishLog||[]).push({name:f.name,len,wt,day:S.day,water,rel});qEvent('fish',{name:f.name,len});if(S.fishLog.length>200)S.fishLog.shift();
  const prize=rel?{item:f.name,note:''}:fishPrize(f.name,k),dbl=!rel&&(fishDouble()||(gr==='S'&&rnd()<.15));if(!rel){give(prize.item);if(dbl)give(f.name);if(f.name==='Chinook Salmon')award('chinook')}
  const big=k>.8?'That\'s a hog. Darlene\'s gonna want a picture.':k<.15?'Little fella. Still counts.':pick(['Nice fish.','Fryin\' size.','Dale\'s gonna say it was bigger when he caught it.']);
  const c=document.createElement('canvas');c.width=320;c.height=160;paintFish(c,f.name);
  openModal(`<h2>${rel?(f.name==='White Sturgeon'?'White sturgeon! Released':'Bull trout! Released'):esc(f.name)+'!'}${pb?' <small class=price>New personal best</small>':''}</h2><img class=polaroid src="${c.toDataURL()}" alt="Painting of your ${esc(f.name)}"><dl class=stats><dt>Length</dt><dd>${len} in</dd><dt>Weight</dt><dd>${wt}</dd><dt>Fight</dt><dd>${fight} sec · grade ${gr}</dd><dt>Bait</dt><dd>${f.bait?esc(f.bait):'Bare hook'}</dd><dt>Caught</dt><dd>Day ${S.day}, ${fmtTime(S.time)}</dd><dt>Where</dt><dd>${esc(water)}</dd><dt>Worth</dt><dd>${rel?'Protected, back in the river':'$'+ITEMS[prize.item].sell+' at the store'}</dd></dl>${!rel&&(prize.note||dbl)?`<p class=sub><b>${esc([prize.note,dbl?'Landed a second one too!':''].filter(Boolean).join(' '))}</b></p>`:''}<p class=sub>${rel?(f.name==='White Sturgeon'?'A dinosaur with fins. Sturgeon go back in the river, so you ease him home.':'Bull trout are protected in the Lewis. You ease him back in and watch him swim off.'):esc(big)}</p><div class=btns><button class="btn hot" data-a=close>Keep fishin'</button></div>`);
}
// how well you fought him: time in the zone, jumps you bowed to, how long you rode the red
function fishGrade(f){const zf=f.fightT?f.zoneT/f.fightT:.5,jp=f.jumps?f.jumpsHit/f.jumps:1;return clamp(.6*clamp((zf-.35)/.5,0,1)+.25*jp+.15*(1-Math.min(1,f.closeT/1.5)),0,1)}
/* ---------- hunting / photos (first person) ---------- */
function enterFP(kind){pov='fp';fpKind=kind;cam.h=Math.atan2(pl.dy,pl.dx);cam.pitch=kind==='aim'?.05:kind==='fish'?-.24:.03;cam.kick=0;fishing=null;document.body.classList.add('fp');hintCache='';
  toast(kind==='fish'?(isTouch?'Stick to look. A to cast. Lower to put the rod down.':'WASD to look. Space to cast. Q to lower the rod.'):kind==='aim'?(isTouch?'Stick to aim. Press and hold the stick to steady. Lower to put it down.':'WASD to aim. Space to fire. Q to lower.'):(isTouch?'Stick to frame it. A to snap. Lower to put it down.':'WASD to frame it. Space to snap. Q to lower.'))}
function exitFP(){if(typeof fxEnd==='function')fxEnd();pov='top';fpKind=null;document.body.classList.remove('fp');hintCache=''}
function fpFire(pow){
  const GN=gunNow();
  if(!activeAmmo()){sfx.miss();const other=Object.keys(GUNS).find(g=>ownsGun(g)&&g!==gunName()&&GUNS[g].ammo().some(n=>inv(n)));return toast(act()===1?'Click. You never did load it. Funny, that.':`Click. Outta ${ammoWord(GN.ammo()[GN.ammo().length-1])}.${other?` You've got ammo for the ${other}. Press G.`:' Darlene sells ammo.'}`)}
  if(T<(HUNT.cd||0))return;
  const ammoK=activeAmmo();give(ammoK,-1);if(GN.bow){HUNT.pw=pow||0;tone(240,.1,'triangle',.09,90);tone(520,.05,'square',.03,0,.02);cam.kick=.02}else{sfx.shot();cam.kick=GN.spread?.08:.05;flash=GN.spread?.12:.08}HUNT.cd=T+GN.cd;
  const cxp=RW/2,cyp=RH/2;let hit=null,sqHit=null;
  hit=scopeTarget(ammoK,GN.spread);
  if(GN.bow&&hit&&rnd()<.6)give(ammoK);   // most arrows that hit can be pulled back out
  if(rivalOn()&&S.rival&&S.rival.down<=0&&S.rival.away<=0){const q=fpScreen(S.rival.x,S.rival.y);if(q){const u=q.s/16;if(Math.abs(cxp-q.x)<9*u&&cyp>q.bot-40*u&&cyp<q.bot-26*u&&!fpBlocked(q.d,0)&&(!hit||q.d<hit.q.d)){S.rival.down=3;S.rival.prog=Math.max(0,S.rival.prog-15);S.money=Math.max(0,S.money-500);addRep('Stevenson',-10);noiz(.4,.3,3000);toast('You blasted SquatchBro\'s drone outta the sky. Sheriff fined you $500. Worth it?');return}}}
  sqHit=squatchUnder();
  if(sqHit&&(!hit||sqHit.d<hit.q.d)&&!fpBlocked(sqHit.d,0)&&act()>=3&&act()<=6){sq=null;exitFP();ending('felony');return}
  if(sqHit&&(!hit||sqHit.d<hit.q.d)&&!fpBlocked(sqHit.d,0)){sq.state='flee';sq.t=3;toast("Bullet whanged off somethin'. Skamania County made killin' a Sasquatch illegal back in 1969, genius. Get a picture.")}
  else if(hit&&!fpBlocked(hit.q.d,0)){const rule=gunRules(hit,GN,hit.q.d);if(rule){const a=hit.a;a.flee=Math.max(a.flee,6);if(isSmall(a.k)&&a.k==='duck')a.fly=1;toast(rule.msg);for(const b of animals)if(!b.dead&&b!==a&&dist(b.x,b.y,pl.x,pl.y)<GN.noise)b.flee=5;return}
    if(isSmall(hit.a.k)){const a=hit.a;a.dead=true;if(a.k==='duck'&&a.alt>.3){a.fall=0;a.vx=a.vx||0;a.vy=a.vy||0}a.ruined=GN.ruins&&GN.ruins.includes(a.k)?1:0;huntGrade(a,'heart');S.st[a.k]=(S.st[a.k]||0)+1;S.st.small=(S.st.small||0)+1;xp('Hunting',{squirrel:4,turkey:14,duck:12}[a.k]);const yd=Math.round(hit.q.d*YD);
      if(a.k==='turkey'){const u=hit.q.s/16,cw=clamp(30*u,RW*.3,RW),ch=cw*.75,shot=photoURL(clamp(hit.q.x-cw/2,0,Math.max(0,RW-cw)),clamp(hit.q.bot-8*u-ch/2,0,Math.max(0,RH-ch)),Math.min(cw,RW),Math.min(ch,RH),'clear');(S.trophies=S.trophies||[]).push({k:'turkey',sex:a.buck?'Tom':'Hen',rack:a.buck?a.pts+'" beard':'',lb:a.lb,yd,day:S.day,time:fmtTime(S.time),zone:lastZone});
        openModal(`<h2>${a.buck?'Tom turkey down!':'Hen turkey down'}</h2><img class=polaroid src="${shot}" alt="Photo of the turkey through your sights"><dl class=stats><dt>Species</dt><dd>Merriam's wild turkey</dd><dt>Sex</dt><dd>${a.buck?'Tom':'Hen'}</dd>${a.buck?`<dt>Beard</dt><dd>${a.pts} inches</dd>`:''}<dt>Weight</dt><dd>about ${a.lb} lb</dd><dt>Shot</dt><dd>${yd} yards</dd><dt>Where</dt><dd>${esc(lastZone)}</dd></dl>${a.ruined?'<p class=sub>The rifle tore it up. Next time try the shotgun.</p>':''}<div class=btns><button class="btn hot" data-a=close>Dinner</button></div>`)}
      else toast(`${a.k==='squirrel'?'Squirrel down.':'Duck down.'} ${a.ruined?'Rifle ruined most of it.':GN.spread?'Clean pattern.':'Clean shot.'} ${yd} yards.`);
      for(const b of animals)if(!b.dead&&b!==a&&dist(b.x,b.y,pl.x,pl.y)<GN.noise)b.flee=5;return}
    if(GN.bow&&hit.part==='heart'&&!hit.a.wound)hit.part='lung';   // an arrow through the vitals: it runs, then drops. Follow the blood.
    if(woundOrMiss(hit))return;huntGrade(hit.a,hit.part);const a=hit.a,u=hit.q.s/16*(a.k==='elk'?1.3:1),cw=clamp(30*u,RW*.3,RW),ch=cw*.75,shot=photoURL(clamp(hit.q.x-cw/2,0,Math.max(0,RW-cw)),clamp(hit.q.bot-8*u-ch/2,0,Math.max(0,RH-ch)),Math.min(cw,RW),Math.min(ch,RH),'clear');a.dead=true;S.st[a.k]=(S.st[a.k]||0)+1;award(a.k);qEvent('kill',{k:a.k,buck:a.buck,pts:a.pts});xp('Hunting',{deer:20,elk:30,bear:45,cougar:60}[a.k]||20);let tagFine=0;if(a.k==='bear'&&lv('Hunting')<3||a.k==='cougar'&&lv('Hunting')<5){tagFine=150;S.money=Math.max(0,S.money-150);addShady(10,'poachin\' without a tag')}trophyCard(a,hit.q.d,shot);toast(a.wound?'You trailed it and finished it. Good on you.':PART_TXT[hit.part]||'Clean shot.');if(tagFine)setTimeout(()=>toast(`No ${a.k} tag (needs Hunting ${a.k==='bear'?3:5}). Game warden wrote you a $150 ticket.`),100)}
  else if(hit)toast('Thwack. Put one right in a tree.');
  else if(!sqHit)toast(pick(['Clean miss. The crosshairs weren\'t on it.','Missed! Went right over its back.','Missed. Put the crosshairs right on the body and squeeze.']));
  for(const a of animals)if(!a.dead&&dist(a.x,a.y,pl.x,pl.y)<GN.noise){a.flee=Math.max(a.flee,5);if(a.k==='duck')a.fly=1}
}
function trophyCard(a,d,shot){
  if(a.k==='bear'||a.k==='cougar'){const yd=Math.round(d*1.37),b=a.k==='bear';(S.trophies=S.trophies||[]).push({k:a.k,sex:'',rack:'',lb:a.lb,yd,day:S.day,time:fmtTime(S.time),zone:lastZone});return openModal(`<h2>${b?'Black bear down!':'Cougar!'}</h2><img class=polaroid src="${shot}" alt="Photo of the ${a.k} through your scope"><dl class=stats><dt>Species</dt><dd>${b?'American black bear':'Cougar (mountain lion)'}</dd><dt>Weight</dt><dd>about ${a.lb} lb</dd><dt>Shot</dt><dd>${yd} yards</dd><dt>Taken</dt><dd>Day ${S.day}, ${fmtTime(S.time)}</dd><dt>Where</dt><dd>${esc(lastZone)}</dd><dt>Yield</dt><dd>${b?'3 packs of meat and a hide':'A pelt'}</dd></dl><p class=sub>${b?'Dale\'s gonna want that hide for the cabin floor.':'Ghost of the woods. Most folks never see one.'}</p><div class=btns><button class="btn hot" data-a=close>Go get it</button></div>`)}
  const elk=a.k==='elk',sex=elk?(a.buck?'Bull':'Cow'):(a.buck?'Buck':'Doe'),rack=a.buck?(a.pts===1?'Spike':`${a.pts}x${a.pts}`):'None',yd=Math.round(d*1.37),meat=elk?4:2;
  const tr={k:a.k,sex,rack,lb:a.lb,yd,day:S.day,time:fmtTime(S.time),zone:lastZone};(S.trophies=S.trophies||[]).push(tr);
  const title=elk?(a.buck?`Bull elk, ${rack}!`:'Cow elk down'):(a.buck?(a.pts===1?'Spike buck down':`${rack} buck!`):'Blacktail doe down');
  const quip=elk?(a.buck?'That\'s a wall-hanger. Darlene\'s gonna want a picture for the store.':'Freezer\'s gonna be full all winter.'):(a.buck?(a.pts>=3?'Dale\'s gonna say he\'s seen bigger. He hasn\'t.':'Respectable. Tasty, too.'):'Good clean shot. That\'s meat on the table.');
  openModal(`<h2>${esc(title)}</h2><img class=polaroid src="${shot}" alt="Photo of the ${esc(a.k)} through your scope"><dl class=stats><dt>Species</dt><dd>${elk?'Roosevelt elk':'Columbia blacktail deer'}</dd><dt>Sex</dt><dd>${sex}</dd><dt>Antlers</dt><dd>${rack}</dd><dt>Weight</dt><dd>about ${a.lb} lb</dd><dt>Shot</dt><dd>${yd} yards</dd><dt>Taken</dt><dd>Day ${S.day}, ${fmtTime(S.time)}</dd><dt>Where</dt><dd>${esc(lastZone)}</dd><dt>Meat</dt><dd>${meat} packs once you field dress it</dd></dl><p class=sub>${esc(quip)}</p><div class=btns><button class="btn hot" data-a=close>Go get it</button></div>`);
}
function photoURL(sx,sy,w,h,qual){const c=document.createElement('canvas');c.width=320;c.height=240;const g=c.getContext('2d');g.imageSmoothingEnabled=true;
  if(qual==='clear')g.drawImage(fp,sx,sy,w,h,0,0,320,240);else{const k=qual==='blurry'?8:18,t=document.createElement('canvas');t.width=Math.ceil(320/k);t.height=Math.ceil(240/k);t.getContext('2d').drawImage(fp,sx,sy,w,h,0,0,t.width,t.height);g.drawImage(t,0,0,320,240)}
  g.fillStyle='rgba(255,236,200,.14)';g.fillRect(0,0,320,240);return c.toDataURL('image/jpeg',.88)}
function fpSnap(){
  sfx.snap();updCam();renderFP();
  const cw=Math.min(RW,RH*4/3),ch=cw*.75,sx0=(RW-cw)/2,sy0=clamp(cam.hz-ch*.55,0,Math.max(0,RH-ch));
  let q=null;if(sq)q=fpScreen(sq.x,sq.y);
  const inFrame=q&&q.x>sx0+cw*.06&&q.x<sx0+cw*.94&&q.bot-20*q.s/16<sy0+ch&&q.bot>sy0;
  if(!inFrame){flash=.35;return toast(dark()>.3?'Flash went off. Nothin\' but bugs and trees.':'Pretty picture. No squatch in it, though.')}
  if(fpBlocked(q.d,q.lat)){flash=.35;sq.state='flee';sq.t=3;return toast(f3Blocked(q.d,q.lat)?'Got a real nice picture of a wall. He took off.':'Got a real nice picture of a tree. He took off.')}
  S.st.photos++;
  const qual=q.d<=camClear()?'clear':q.d<=camBlurry()?'blurry':'blob',shot=photoURL(sx0,sy0,cw,ch,qual);
  flash=.35;sq.state='flee';sq.t=3;
  if(qual==='clear'&&ST()&&act()===3){exitFP();if(storyPhoto(shot))return}
  if(qual==='clear'){S.money+=5000;award('photo');S.ev+=2;openModal(`<h2>You got him!</h2><img class=polaroid src="${shot}" alt="Your clear photo of Sasquatch"><p>Clear as day. Big, hairy and lookin' right at you. The Skamania County Pioneer runs it on the front page. $5,000 reward, and Darlene says your coffee's free for life.</p><p class=sub>Keep playin' as long as you like.</p><div class=btns><button class="btn hot" data-a=close>Yee-haw</button></div>`)}
  else if(qual==='blurry'){give('Blurry Squatch Photo');S.ev+=2;openModal(`<h2>Blurry, but somethin'</h2><img class=polaroid src="${shot}" alt="Blurry photo"><p>Mostly a smear with arms. Darlene'll buy it for the bulletin board. Get closer next time, within about five steps.</p><div class=btns><button class="btn hot" data-a=close>Dang it</button></div>`)}
  else{give('Blobsquatch Photo');S.ev++;openModal(`<h2>A blobsquatch</h2><img class=polaroid src="${shot}" alt="Blob photo"><p>Could be him. Could be a stump wearin' a coat. Way too far off.</p><div class=btns><button class="btn hot" data-a=close>Shoot</button></div>`)}
  if(S.ev>=5)award('evid5');
}

