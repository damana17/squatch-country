/* ---------- More ways to hunt ----------
   Legit:   tree stand (see over the brush, scent rides above you), working your dog (flush, fetch, track wounded),
            snares and steel traps, trotlines and fish traps (set them, check them in the morning).
   Redneck: spotlighting at night (animals freeze in the beam, and it's very illegal), shooting out the truck window,
            and roadkill (hit one, or find one on the road, and salvage what you can). */
Object.assign(ITEMS,{
  'Tree Stand':{buy:[90,1],kit:1,desc:'Hang it on a big tree, climb up. You see over the brush and your scent rides above them. Quieter and steadier.'},
  'Snare':{buy:[8,3],kit:1,desc:'Wire snares, three to a pack. Set one in the woods, check it come mornin\'. Squirrels and rabbits.'},
  'Steel Trap':{buy:[22,1],kit:1,desc:'Set it near water. Come mornin\' there might be a coon, a fox or a beaver in it. Pelts sell.'},
  'Trotline':{buy:[28,1],kit:1,desc:'A baited line strung out from the bank. Check it come mornin\' for catfish and whatever else bit.'},
  'Fish Trap':{buy:[20,1],kit:1,desc:'Wire minnow and crawfish trap. Sink it at the bank, haul it in the morning.'},
  'Hunting Spotlight':{buy:[45,1],kit:1,desc:'Big handheld light. L toggles it at night. Animals freeze in the beam. Illegal as sin.'},
  'Rabbit Meat':{sell:14,raw:'Fried Rabbit'},'Fried Rabbit':{en:30},
  'Raccoon Pelt':{sell:38},'Beaver Pelt':{sell:60},'Fox Pelt':{sell:48},
  'Channel Catfish':{sell:22,fish:1},'Crawfish':{sell:4,fish:1}
});
const inStand=()=>{const H=S&&S.hunt;return!!(H&&H.up&&H.stand&&mode==='foot')};
function raiseGun(){if(mode==='truck'&&Math.abs(tv)>1.5)return toast('Stop the truck first, hotshot.');enterFP('aim')}

/* ---------- tree stand ---------- */
function hangStand(){const H=huntS(),t=treeAhead();if(!t)return toast('Face a big tree to hang the stand.');if(TOWNS.some(([a,b])=>dist(t.x,t.y,a,b)<14))return toast('Not in town.');
  give('Tree Stand',-1);H.stand={x:t.x+.5,y:t.y+1.15};H.up=0;closeModal();puff(H.stand.x,H.stand.y,'#8a6a42',8);toast('Stand\'s hung. Walk up to it and climb.')}
function standMenu(){const H=huntS();
  if(H.up){H.up=0;return toast('Climbed down.')}
  say('Tree stand','A steel stand strapped up a big tree.',[['Climb up','up'],['Take it down','down'],['Leave it','close']],{
    up:()=>{closeModal();H.up=1;pl.x=H.stand.x;pl.y=H.stand.y-.1;for(const a of animals)if(!a.dead&&dist(a.x,a.y,pl.x,pl.y)<8)a.alert=Math.min(1.2,(a.alert||0)+.3);toast('Up in the stand. You can see over the brush, and your scent rides above them. Raise your gun to hunt from here. Walk to climb down.')},
    down:()=>{closeModal();H.stand=null;give('Tree Stand');toast('Stand\'s down and in your pack.')}})}
OBJ.push({t:'tstand',get x(){const d=S&&S.hunt&&S.hunt.stand;return d?d.x:-999},get y(){const d=S&&S.hunt&&S.hunt.stand;return d?d.y:-999},get lab(){return inStand()?'Climb down':'Tree stand'},fn:standMenu,
  draw:(o,sx,sy)=>{bx=sx-8*p;by=sy-26*p;fl=false;fw=16;SHD(8,25.6,5,1);const up=inStand();
    LN('#8a8f98',.9,[[5,25],[5,9]]);LN('#8a8f98',.9,[[11,25],[11,9]]);for(let y=22;y>10;y-=3)LN('#8a8f98',.6,[[5,y],[11,y]]);
    RR('#5a4a32',1,6,14,2.4,.5,1);RR('#3e3e44',1,3.4,14,.8,.3,0);LN('#3e3e44',.6,[[1,3.4],[1,6]]);LN('#3e3e44',.6,[[15,3.4],[15,6]]);if(up)RR('#b4352c',6,0,4,6,1,1)}});

/* ---------- traps and lines ---------- */
const TRAPS={Snare:{id:'snare',name:'snare',water:0},'Steel Trap':{id:'steel',name:'steel trap',water:1},Trotline:{id:'trotline',name:'trotline',water:1,line:1},'Fish Trap':{id:'fishtrap',name:'fish trap',water:1,line:1}};
function setTrap(kind){const T_=TRAPS[kind];if(!inv(kind))return;S.traps=S.traps||[];if(S.traps.length>=8)return toast('You\'ve already got eight things set out. Check some first.');
  if(TOWNS.some(([a,b])=>dist(pl.x,pl.y,a,b)<14))return toast('Not in town.');
  let x=pl.x,y=pl.y+.35;const here=at(Math.floor(pl.x),Math.floor(pl.y)),w=nearWater(pl.x,pl.y);
  if(T_.line){if(!w||dist(pl.x,pl.y,w.x,w.y)>3.4)return toast(`Stand within a few steps of the water to set the ${T_.name}.`);x=w.x;y=w.y}
  else if(T_.water){if(!w||dist(pl.x,pl.y,w.x,w.y)>5.5)return toast('A steel trap needs to be near water. That\'s where they come to drink.');if(WATER(here))return}
  else if(here!==F&&here!==G)return toast('Set a snare in the woods or along the edge of a meadow.');
  S.traps.push({k:kind,x,y,day:S.day,got:null});give(kind,-1);closeModal();puff(x,y,'#9a8a6a',6);toast(`${kind} set. Check it tomorrow mornin'.`)}
function trapDay(){const L=S.traps;if(!L||!L.length)return'';let n=0,lost=0;
  for(let i=L.length-1;i>=0;i--){const t=L[i];if(t.got)continue;
    if(rnd()<.07){L.splice(i,1);lost++;continue}
    const sk=.02*(lv(TRAPS[t.k].water?'Fishing':'Tracking')-1);let it=null;
    if(t.k==='Snare'){if(rnd()<(at(Math.floor(t.x),Math.floor(t.y))===F?.6:.4)+sk)it=rnd()<.5?[['Squirrel Meat',1],['Squirrel Tail',1]]:[['Rabbit Meat',1]]}
    else if(t.k==='Steel Trap'){if(rnd()<.5+sk){const r=rnd();it=[[r<.45?'Raccoon Pelt':r<.75?'Fox Pelt':'Beaver Pelt',1]]}}
    else if(t.k==='Trotline'){if(rnd()<.85+sk){const m={};for(let k=0,c=2+Math.floor(rnd()*3);k<c;k++){const r=rnd(),f=r<.5?'Channel Catfish':r<.75?'Smallmouth Bass':'Rainbow Trout';m[f]=(m[f]||0)+1}it=Object.entries(m)}}
    else if(t.k==='Fish Trap'){if(rnd()<.9+sk){it=[['Crawfish',3+Math.floor(rnd()*4)]];if(rnd()<.25)it.push(['Brook Trout',1])}}
    if(it){t.got=it;n++}}
  return(n||lost?`\nYour traps and lines: ${n} ${n===1?'has':'have'} somethin'.${lost?` ${lost} got stolen or sprung by critters.`:''}`:'')}
function trapMenu(i){const t=S.traps&&S.traps[i];if(!t)return;
  if(t.got){const txt=t.got.map(([n,c])=>`${c} ${n}`).join(', ');for(const[n,c]of t.got)give(n,c);t.got=null;t.day=S.day;xp(TRAPS[t.k].water?'Fishing':'Tracking',8);sfx.pick();dayLog.meat++;return toast(`Collected: ${txt}. Reset and baited for tomorrow.`)}
  say(t.k,`Nothin' in it yet. ${t.day===S.day?'You just set it.':'Not today.'}`,[['Take it up','up'],['Leave it','close']],{up:()=>{closeModal();S.traps.splice(i,1);give(t.k);toast(`${t.k} back in your pack.`)}})}
for(let i=0;i<8;i++)OBJ.push({t:'trap',get x(){const t=S&&S.traps&&S.traps[i];return t?t.x:-999},get y(){const t=S&&S.traps&&S.traps[i];return t?t.y:-999},
  get lab(){const t=S&&S.traps&&S.traps[i];return t?(t.got?'Collect the catch':`Check the ${TRAPS[t.k].name}`):null},fn:()=>trapMenu(i),
  draw:(o,sx,sy)=>{const t=S.traps&&S.traps[i];if(!t)return;bx=sx-6*p;by=sy-8*p;fl=false;fw=12;const hot=!!t.got;
    if(t.k==='Snare'){SHD(6,7.6,5,.8);LN('#8a8f98',.5,[[2,7],[2,2],[6,.6],[10,2],[10,7]]);E('rgba(0,0,0,0)',6,3,3,2,0,0);LN('#8a6a42',.7,[[1,7.6],[11,7.6]])}
    else if(t.k==='Steel Trap'){SHD(6,7.6,5,.8);RR('#4a4c52',1,5.4,10,2,.5,1);LN('#6a6c72',.8,[[2,5.4],[6,2.6],[10,5.4]]);E('#8a8d96',6,5.2,1,.6,0,0)}
    else if(t.k==='Trotline'){const bob=Math.sin(T*2+i)*.4;LN('#d8d0b0',.4,[[0,7],[6,6.4+bob],[12,6.8]]);E('#d8402a',6,5.6+bob,1.6,1.5,0,1);E('#f4f0e0',6,5.2+bob,.8,.5,0,0)}
    else{SHD(6,7.6,4,.8);RR('#8a8d96',2,2,8,6,2,1);for(const x of[4,6,8])LN('#5a5d66',.4,[[x,2.6],[x,7.4]]);LN('#5a5d66',.4,[[2.4,5],[9.6,5]])}
    if(hot){const f=.5+.5*Math.sin(T*6);pc.fillStyle=`rgba(243,220,143,${.5+.4*f})`;pc.font=`bold ${Math.round(9*p)}px serif`;pc.textAlign='center';pc.fillText('!',sx,sy-9*p)}}});

/* ---------- the dog: flush, fetch, track ---------- */
let dogCd=0;
function dogMenu(){
  if(!S.dog)return toast('You don\'t have a dog. Darlene knows about a litter.');if(!dogActive())return;
  say(`Work ${S.dog.name}`,`Level ${S.dog.lvl} hound. Flush game out, fetch what you drop, or track somethin' you wounded.`,[['Flush game','dflush'],['Fetch','dfetch'],['Track wounded','dtrack'],['Sniff','dsniff'],['Never mind','close']],{
    dflush:()=>{closeModal();dogFlush()},dfetch:()=>{closeModal();dogFetch()},dtrack:()=>{closeModal();dogTrack()},dsniff:()=>{closeModal();sniff()}})}
function dogFlush(){
  if(T<dogCd)return toast(`${S.dog.name} is still catchin' breath.`);const L=S.dog.lvl,R=11+2*L;
  const list=animals.filter(a=>!a.dead&&isSmall(a.k)&&dist(a.x,a.y,pl.x,pl.y)<R).sort((a,b)=>dist(a.x,a.y,pl.x,pl.y)-dist(b.x,b.y,pl.x,pl.y));
  dogCd=T+10;tone(330,.2,'sawtooth',.06,250);
  if(!list.length)return toast(`${S.dog.name} casts around the brush, nose down. Nothin' stirs.`);
  const t=list[0];dogP.tx=t.x;dogP.ty=t.y;dogP.t=4;dogXp(3);xp('Hunting',2);let m=[];
  for(const a of list)if(dist(a.x,a.y,t.x,t.y)<6){
    if(a.k==='squirrel'){a.treed=1;a.hold=22;a.alert=0;a.vx=a.vy=0;if(!m.includes('s'))m.push('s')}
    else if(a.k==='turkey'){lureTo(a,pl.x+rr(-2,2),pl.y+rr(-2,2),6,true);a.alert=0;if(!m.includes('t'))m.push('t')}
    else{a.fly=1;a.flee=9;a.altT=rr(1.4,2.2);if(!m.includes('d'))m.push('d')}}
  toast(m.map(k=>k==='s'?`${S.dog.name} treed a squirrel. It's froze on a trunk, bayin' below. Easy shot.`:k==='t'?`${S.dog.name} busts the flock. They run your way.`:`${S.dog.name} jumps the ducks. They flush low and slow. Take your shot.`).join(' '))}
function dogFetch(){
  const a=animals.filter(a=>a.dead&&dist(a.x,a.y,pl.x,pl.y)<32).sort((a,b)=>dist(a.x,a.y,pl.x,pl.y)-dist(b.x,b.y,pl.x,pl.y))[0];
  if(!a)return toast(`Nothin' down for ${S.dog.name} to fetch.`);
  if(!isSmall(a.k))return toast(`That ${a.k}'s too big for ${S.dog.name} to drag. Go dress it.`);
  dogP.tx=a.x;dogP.ty=a.y;dogP.t=3;dogXp(2);setTimeout(()=>{if(!animals.includes(a))return;a.floating=0;a.fetched=1;a.x=pl.x+rr(-.5,.5);a.y=pl.y+.5;dogP.tx=pl.x;dogP.ty=pl.y+.4;dogP.t=1;toast(`${S.dog.name} trots back with the ${a.k}, soft-mouthed.`)},1800)}
function dogTrack(){
  if(T<dogCd)return toast(`${S.dog.name} is still catchin' breath.`);
  const a=animals.filter(a=>a.wound&&!a.dead&&dist(a.x,a.y,pl.x,pl.y)<90).sort((a,b)=>dist(a.x,a.y,pl.x,pl.y)-dist(b.x,b.y,pl.x,pl.y))[0];
  dogCd=T+8;if(!a)return toast(`${S.dog.name} sniffs around. No blood to follow.`);
  const d=dist(a.x,a.y,pl.x,pl.y),ux=(a.x-pl.x)/d,uy=(a.y-pl.y)/d,n=Math.min(d,6+2*S.dog.lvl);
  for(let s=1.2;s<n;s+=1){blood.push({x:pl.x+ux*s+rr(-.25,.25),y:pl.y+uy*s+rr(-.25,.25),r:rnd()*6,w:a.wound,t:S.day*1440+S.time})}
  dogP.tx=pl.x+ux*Math.min(d,6);dogP.ty=pl.y+uy*Math.min(d,6);dogP.t=3;tone(330,.3,'sawtooth',.06,240);dogXp(4);xp('Tracking',4);
  toast(`${S.dog.name} gets on the blood and bays toward the ${dirTo(a.x,a.y)}, about ${Math.round(d*YD)} yards. Follow the drops.`)}
// with the gun up: F sends the dog in to flush game without lowering it
function dogFlushAimed(){if(!S||!S.dog)return toast('You don\'t have a dog. Darlene knows about a litter.');if(!dogActive())return;dogFlush()}
addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&started&&!paused&&pov==='fp'&&fpKind==='aim'&&!(e.target&&/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)))return dogFlushAimed();
  if(e.code!=='KeyF'||e.repeat||e.ctrlKey||e.metaKey||!started||paused||!S||S.scene||pov==='fp'||mode!=='foot'||(e.target&&/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)))return;
  if(!(toolIs('Hunting Kit')||toolIs('Rifle')||WEAPON_TOOLS.includes(curTool())))return;dogMenu()});
// treed squirrels and spotlit animals stay put

/* ---------- spotlighting ---------- */
const spotOn=()=>!!(S&&S.hunt&&S.hunt.spot&&inv('Hunting Spotlight')&&dark()>.3);
function toggleSpot(){const H=huntS();if(!inv('Hunting Spotlight'))return;H.spot=!H.spot;sfx.click();toast(H.spot?(dark()>.3?'Spotlight on. Anything in the beam is gonna freeze and stare.':'Spotlight on. Won\'t do much till it\'s dark.'):'Spotlight off.')}
function spotHolds(a){if(!spotOn()||a.dead||a.flee>0||S.scene)return false;const d=dist(a.x,a.y,pl.x,pl.y);if(d>22||d<1)return false;const f=pov==='fp'?cam.h:Math.atan2(pl.dy,pl.dx||.001),an=Math.atan2(a.y-pl.y,a.x-pl.x);let df=Math.abs(an-f);df=Math.min(df,6.283-df);return df<(pov==='fp'?.3:.4)}
addEventListener('keydown',e=>{if(e.code!=='KeyL'||e.repeat||e.ctrlKey||e.metaKey||!started||paused||!S||S.scene||mode==='sit'||!$('#modal').hidden)return;if(inv('Hunting Spotlight'))toggleSpot()});
const _drawAlert2=drawAlert;
drawAlert=function(a,sx,sy){_drawAlert2(a,sx,sy);if(!spotHolds(a))return;bx=sx-8*p;by=sy-12*p;fl=(a.fx||1)<0;fw=16;const ga=pc.globalAlpha;pc.globalAlpha=ga*.9;E('#eaf26a',13.3,3.1,.55,.45,0,0);E('#eaf26a',14.5,3,.5,.4,0,0);pc.globalAlpha=ga*.25;E('#eaf26a',13.9,3.1,2.4,1.4,0,0);pc.globalAlpha=ga};
// crimes after the shot: wardens have ears
const _fpFire2=fpFire;
fpFire=function(pow){const before=typeof ammoCount==='function'?ammoCount():0,lit=spotOn()&&animals.some(spotHolds),truck=mode==='truck';_fpFire2(pow);
  if((ammoCount()<before)&&(lit||truck)){addShady(lit?4:2,lit?'spotlightin\' game':'shootin\' out the truck window');const C=S.cl=S.cl||{heat:0,creek:'poison'};C.heat+=lit?8:4;
    if(rnd()<(lit?.45:.35)){const fine=Math.min(S.money,lit?300:250);setTimeout(()=>{S.money-=fine;toast(`A game warden was sittin' on the road. $${fine} ticket for ${lit?'spotlighting':'shootin\' from a vehicle'}.`)},2200)}}};

/* ---------- roadkill ---------- */
function spawnRoadkill(){
  if(act()===1)return;for(let i=0;i<4;i++){const t=randTile((t,x,y)=>t===RD&&farFromCamp(x,y));if(!t)continue;const r=rnd(),k=r<.5?'deer':r<.78?'squirrel':season()==='Fall'&&r<.9?'turkey':'deer';
    animals.push({...trophyStats(k),k,x:t.x,y:t.y,vx:0,vy:0,fx:rnd()<.5?1:-1,t:9,flee:0,anim:0,sp:0,dead:true,tame:1,roadkill:1,grade:'C',meatAdj:-1})}}
const _dress2=dress;
dress=function(a){
  if(a&&a.floating&&!a.fetched)return toast(S.dog?`Too deep to wade. Send ${S.dog.name} (F) or paddle the canoe out.`:'Too deep to wade. You need a dog or a canoe.');
  if(a&&a.roadkill&&!a.rkChecked){a.rkChecked=1;if(rnd()<.35){animals.splice(animals.indexOf(a),1);return toast(pick(['Ripe. Way too ripe. You leave it for the buzzards.','Flies, and not the good kind. Nope.','Been there since Tuesday. You can tell. Moving on.']))}
    toast('Still good enough. Most of it.')}
  _dress2(a)};
function truckKill(){
  if(mode!=='truck'||S.scene||paused||!started||Math.abs(tv)<4.5)return;
  for(const a of animals){if(a.dead||a.k==='bear'||a.k==='cougar'||a.k==='duck')continue;if(dist(a.x,a.y,pl.x,pl.y)>1.05)continue;
    a.dead=true;a.tame=1;a.roadkill=1;a.grade='C';a.meatAdj=-1;sfx.thud();cam.kick=.08;for(let k=0;k<6;k++)parts.push({x:a.x,y:a.y,vx:rr(-4,4),vy:rr(-5,-1),life:rr(.4,.8),c:pick(['#5a3a22','#7a0c0a']),s:rr(1,2)});
    const cost=a.k==='elk'?150:a.k==='deer'?40:0;if(cost){S.money=Math.max(0,S.money-cost)}
    toast(a.k==='elk'?'WHAM. Elk. The hood folds like paper. $150 body shop. Get out and salvage it, though.':a.k==='deer'?'Thump. Deer. $40 in dents, and dinner if you get out quick.':`Thump. Ran over a ${a.k}.`);break}}
const _huntSmall2=huntSmallTick;
huntSmallTick=function(dt){_huntSmall2(dt);truckKill();const H=S&&S.hunt;if(H&&H.up&&(pl.moving||mode!=='foot'||S.scene)){H.up=0;if(mode==='foot')toast('Climbed down.')}};

/* ---------- the Hunting Kit rows ---------- */
function extraKitRows(rows,H){
  const row=(t,d,btn)=>rows.push(`<div class=row><div><b>${esc(t)}</b><small>${esc(d)}</small></div><div class=r>${btn}</div></div>`);
  if(inv('Tree Stand')&&!H.stand)row('Tree stand',ITEMS['Tree Stand'].desc,'<button class=btn data-a=hangstand>Hang it</button>');
  if(inv('Hunting Spotlight'))row('Spotlight',`${H.spot?'On':'Off'}. L toggles it. ${ITEMS['Hunting Spotlight'].desc}`,`<button class=btn data-a=spot>${H.spot?'Turn off':'Turn on'}</button>`);
  for(const k of Object.keys(TRAPS))if(inv(k))row(k,`${ITEMS[k].desc} (${(S.traps||[]).length}/8 out)`,`<button class=btn data-a=settrap data-v="${esc(k)}">Set it here</button>`);
  if(S.dog)row(`Work ${S.dog.name}`,'Flush game, fetch, track wounded. F does this too.','<button class=btn data-a=dogmenu>Work the dog</button>')}
function extraKitHandlers(H){return{hangstand:()=>hangStand(),spot:()=>{toggleSpot();kitMenu()},settrap:k=>setTrap(k),dogmenu:()=>{closeModal();dogMenu()}}}
