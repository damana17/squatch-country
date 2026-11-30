// Hound, bears, cougars, rival, Cletus & the creek
/* ---------- hound ---------- */
const dogP={x:0,y:0,anim:0,tx:null,ty:null,t:0};
function adoptPup(){if(S.dog)return say('Pups',`${S.dog.name} is already plenty of dog.`);if(S.money<20)return toast('Twenty bucks for a pup.');openModal(`<h2>A hound pup</h2><p>A floppy-eared bluetick looks up at you like you hung the moon.</p><label class=lab>Name<input id=dName maxlength=12 value="Blue"></label><div class=btns><button class="btn hot" data-a=ok>Take him home ($20)</button><button class=btn data-a=close>Not yet</button></div>`,{ok:()=>{const n=($('#dName').value||'Blue').trim().slice(0,12)||'Blue';S.money-=20;S.dog={name:n,lvl:1,xp:0};dogP.x=pl.x+1;dogP.y=pl.y;closeModal();sfx.goal();toast(`${n} is yours. Tell ${n} to sniff with bare hands.`)}})}
function dogXp(n){S.dog.xp+=n;const l=Math.min(5,1+Math.floor(S.dog.xp/50));if(l>S.dog.lvl){S.dog.lvl=l;sfx.goal();toast(`${S.dog.name} learned somethin'. Level ${l}.${l===2?' Picks up animal sign trails now.':l===3?' Can smell Squatch sign now.':''}`)}}
function dogActive(){return S&&S.dog&&mode==='foot'&&!S.scene&&!FL&&act()!==1}
function updDog(dt){
  if(!dogActive()){dogP.x=pl.x;dogP.y=pl.y;return}
  let tx=pl.x-pl.dx*1.2,ty=pl.y-pl.dy*1.2+.2;if(dogP.t>0){dogP.t-=dt;tx=dogP.tx;ty=dogP.ty}
  const d=dist(dogP.x,dogP.y,tx,ty);if(dist(dogP.x,dogP.y,pl.x,pl.y)>14){dogP.x=pl.x+.8;dogP.y=pl.y+.4;return}
  if(d>.3){const s=Math.min(d*3,dogP.t>0?7:5.5)*dt;dogP.x+=(tx-dogP.x)/d*s;dogP.y+=(ty-dogP.y)/d*s;dogP.fx=tx-dogP.x;dogP.anim+=s}
  if(sq&&isNight()&&!dogP.growled&&dist(sq.x,sq.y,pl.x,pl.y)<30){dogP.growled=1;toast(`${S.dog.name} goes stiff and growls low toward the ${dirTo(sq.x,sq.y)}.`)}if(!sq)dogP.growled=0;
}
function dirTo(x,y){const dirs=['east','southeast','south','southwest','west','northwest','north','northeast'];return dirs[((Math.round(Math.atan2(y-pl.y,x-pl.x)/(Math.PI/4))%8)+8)%8]}
function sniff(){
  const L=S.dog.lvl,c=[];for(const a of animals)if(!a.dead)c.push([a.x,a.y,a.k]);if(L>=2)for(const ch of chains)for(const m of ch.m)c.push([m[0],m[1],ch.k+' sign']);if(L>=3)for(const e of evid)c.push([e.x,e.y,'Squatch sign']);
  if(!c.length)return toast(`${S.dog.name} sniffs around and sits down. Nothin\' fresh.`);
  c.sort((a,b)=>dist(pl.x,pl.y,a[0],a[1])-dist(pl.x,pl.y,b[0],b[1]));const t=L>=3&&evid.length&&rnd()<.6?[evid[0].x,evid[0].y,'Squatch sign']:c[0];
  const d=dist(pl.x,pl.y,t[0],t[1]);dogP.tx=pl.x+(t[0]-pl.x)/d*Math.min(d,5);dogP.ty=pl.y+(t[1]-pl.y)/d*Math.min(d,5);dogP.t=2.5;
  tone(330,.25,'sawtooth',.06,250);tone(330,.3,'sawtooth',.06,240,.35);toast(`${S.dog.name} bays toward the ${dirTo(t[0],t[1])}, about ${Math.round(d*1.37)} yards. Smells like ${t[2]}.`);dogXp(4);xp('Tracking',2);
}
function drawDog(sx,sy){bx=sx-7*p;by=sy-9*p;fl=(dogP.fx||1)<0;fw=14;const st=Math.sin(dogP.anim*6)*.8,tw=Math.sin(T*12)*1.2;SHD(7,8.6,5,1);LN('#3a2a1e',.7,[[3.6,5],[3.4+st,8.6]]);LN('#3a2a1e',.7,[[9.6,5],[9.8-st,8.6]]);E('#5a6a78',6.6,4.6,4.4,2);E('#2a2a2a',5,3.8,2,1.2,0,0);LN('#5a6a78',.6,[[2.2,4],[.6,2.4+tw*.3]]);E('#5a6a78',11.2,2.6,1.8,1.4);E('#8a5a3a',12.6,3.2,1,.7);E('#2a2a2a',10.4,3.4,.7,1.6);E('#111',11.7,2.2,.25,.25,0,0);fl=false}
/* ---------- bears, cougars, sign chains ---------- */
let chains=[];
const CHAIN_KINDS=[['deer',1],['elk',2],['bear',4],['cougar',6]];
function spawnChains(){chains=[];if(act()===1)return;const tl=lv('Tracking'),kinds=CHAIN_KINDS.filter(k=>tl>=k[1]).map(k=>k[0]);
  for(let i=0;i<trackChains();i++){const k=pick(kinds);let a=animals.find(x=>!x.dead&&x.k===k&&!chains.some(c=>c.a===x));if(!a)continue;trackTrophy(a);const ang=rnd()*6.28,st={x:a.x+Math.cos(ang)*14,y:a.y+Math.sin(ang)*14},m=[];
    for(let j=0;j<4;j++){const x=st.x+(a.x-st.x)*j/4,y=st.y+(a.y-st.y)*j/4;let best=null,bd=9;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const tx=Math.floor(x)+dx,ty=Math.floor(y)+dy;if(footOK(at(tx,ty))){const d=Math.hypot(dx,dy);if(d<bd){bd=d;best=[tx+.5,ty+.6]}}}if(best)m.push(best)}
    if(m.length)chains.push({k,a,m})}}
function updChains(){if(mode!=='foot')return;for(const c of chains)for(let i=c.m.length-1;i>=0;i--){if(dist(pl.x,pl.y,c.m[i][0],c.m[i][1])<.9){c.m.splice(i,1);xp('Tracking',8);sfx.pick();if(!c.m.length){c.a.tame=0;c.a.hold=25;toast(`Fresh ${c.k} sign, real fresh. It\'s close. ${dirTo(c.a.x,c.a.y)}.`);qEvent('chain');xp('Tracking',25);if(S.dog)dogXp(8)}else toast(`${CH_TXT[c.k]} (${4-c.m.length}/4)`)}}chains=chains.filter(c=>c.m.length)}
const CH_TXT={deer:'Deer tracks, headin\' on.',elk:'A rubbed sapling and an elk wallow.',bear:'Claw marks on a fir and a torn-up log.',cougar:'A faint scrape and a round print. Cat.'};
function drawChainMark(k,sx,sy){bx=sx-6*p;by=sy-5*p;fl=false;fw=12;const a=pc.globalAlpha;pc.globalAlpha=a*.85;
  if(k==='deer'){E('#3a2a1a',4,3,.9,1.5,.3,0);E('#3a2a1a',8,2,.9,1.5,.3,0)}else if(k==='elk'){E('#c8a878',6,2,1.4,3,0,0);LN('#5a3a22',.4,[[6,-1],[6,5]])}else if(k==='bear'){for(let i=0;i<3;i++)LN('#e8d8b8',.35,[[3+i*2,0],[4+i*2,5]]);E('#3a2a1a',6,6,2,1.4,0,0)}else{E('#5a4a3a',6,3.4,1.6,1.4,0,0);for(let i=0;i<4;i++)E('#5a4a3a',3.6+i*1.6,.8,.5,.5,0,0)}
  pc.globalAlpha=a}
function drawBear(a,sx,sy){const sc=1.25,op=p;p=op*sc;bx=sx-9*p;by=sy-13*p;fl=a.fx<0;fw=18;const fur='#1f1a17',hi='#3a302a',muz='#a07850',mv=a.sp>.3,ph=a.anim*7,s1=mv?Math.sin(ph)*1:0,s2=-s1;SHD(9,12.6,7.4,1.4);
  if(a.dead){PG(fur,[[2,9.4],[5,7.6],[12,7.8],[15,9],[14.4,11.6],[4,11.8]]);PG(fur,[[14.4,9],[17.4,9.4],[17.6,10.6],[14.8,11]]);E(muz,17.2,10.2,.8,.5,0,0);E(fur,15,8.6,.7,.6);p=op;fl=false;return}
  const lg=(x,s,c)=>{PG(c,[[x-1.2,7.6],[x+1.2,7.6],[x+1+s*.5,12],[x-1+s*.5,12]]);for(let i=0;i<3;i++)LN('#c8c0b0',.15,[[x-.6+i*.6+s*.5,12],[x-.4+i*.6+s*.5,12.5]],.8)};
  lg(4.4,s2,sh(fur,-.1));lg(12.6,s1,sh(fur,-.1));
  PG(fur,[[1.6,6.6],[3,4.4],[6,4],[9,4.4],[11.4,3.2],[13.4,4],[14.6,6.4],[14,9.2],[11,9.6],[6,9.6],[2.6,9.2],[1.4,8]]);
  PG(hi,[[3,4.4],[6,4],[9,4.4],[11.4,3.2],[12.6,3.6],[9,5.2],[5,5.2]],0);for(let i=0;i<7;i++)LN(sh(fur,.12),.15,[[3+i*1.5,5.6+(i%2)*.6],[3.4+i*1.5,6.8+(i%2)*.6]],.6);
  lg(3.4,s1,fur);lg(11.6,s2,fur);
  PG(fur,[[13,4.2],[15.4,3.8],[17.6,5.4],[17.8,6.6],[15.4,7.2],[13.8,7]]);E(muz,17.2,6.1,1.1,.8,0,0);E('#111',18,5.9,.4,.35,0,0);E(fur,14.6,3.6,.75,.75);E('#3a302a',14.6,3.6,.35,.35,0,0);E('#0a0808',16,5.1,.25,.25,0,0);
  p=op;fl=false}
function drawCougar(a,sx,sy){const op=p;bx=sx-9*p;by=sy-10*p;fl=a.fx<0;fw=18;const fur='#b88e5c',dk=sh(fur,-.25),wh='#ece0c8',mv=a.sp>.3,ph=a.anim*8,s1=mv?Math.sin(ph)*1.1:0,s2=-s1;SHD(9,9.6,7.4,1);
  if(a.dead){PG(fur,[[3,7.4],[6,6.2],[12,6.4],[14,7.4],[12,8.8],[4,8.8]]);LN(fur,.7,[[3,8],[0,8.6],[-1.4,7.6]]);E('#2a2018',-1.4,7.6,.5,.4,0,0);E(fur,14.6,7.6,1.4,1.1);p=op;fl=false;return}
  const lg=(x,s,c,f)=>{LN(c,f?.6:.9,[[x,5.8],[x+(f?.2:-.6)+s*.3,7.6]]);LN(c,.55,[[x+(f?.2:-.6)+s*.3,7.6],[x+s*.8,9.4]]);E(sh(c,.1),x+s*.8+.2,9.45,.55,.25,0,0)};
  lg(5,s2,dk,0);lg(12.4,s1,dk,1);
  // tail
  LN(fur,.75,[[3,5.2],[.6,6.4],[-1.2,8.2],[-.6,9.2]]);E('#2a2018',-.6,9.2,.55,.45,0,0);
  PG(fur,[[2.6,5.4],[4,4.2],[8,4.4],[11.2,4],[13.2,4.8],[13.6,6.4],[11.6,7.2],[7.6,7.2],[4,7],[2.6,6.4]]);E(wh,8.2,6.9,3,.4,0,0);LN(sh(fur,-.12),.3,[[4,4.5],[11,4.3]],.6);
  lg(4.2,s1,fur,0);lg(11.6,s2,fur,1);
  E(fur,14.6,3.8,1.6,1.4);E(wh,15.8,4.5,.9,.6,0,0);E('#2a1a14',16.5,4.2,.25,.2,0,0);PG(fur,[[13.6,2.8],[13.9,1.6],[14.6,2.5]]);E('#2a2018',13.9,2,.25,.35,0,0);E('#d8c040',15.2,3.4,.28,.22,0,0);E('#000',15.25,3.4,.1,.15,0,0);LN('#2a2018',.15,[[15.8,4.2],[15.9,5]],.6);
  fl=false}
function drawAnimal(a,sx,sy){if(a.k==='bear')drawBear(a,sx,sy);else if(a.k==='cougar')drawCougar(a,sx,sy);else drawDeer(a,sx,sy)}
const HB={deer:[6,10.5,3.4,1],elk:[6,10.5,3.4,1.3],bear:[8,12,2,1.25],cougar:[8,8,2,1]};
/* ---------- rival ---------- */
function rivalOn(){return S&&!FL&&act()!==1&&act()!==2&&(ST()?act()>=3:S.ev>=3)}
function updRival(dt){
  if(!rivalOn())return;const R=S.rival=S.rival||{x:121,y:90,prog:0,down:0,away:0};
  if(R.away>0)return;
  if(R.tx===undefined||dist(R.x,R.y,R.tx,R.ty)<.8){if(evid.length){const e=evid.reduce((a,b)=>dist(R.x,R.y,a.x,a.y)<dist(R.x,R.y,b.x,b.y)?a:b);if(dist(R.x,R.y,e.x,e.y)<.9){evid.splice(evid.indexOf(e),1);R.prog+=6;if(dist(pl.x,pl.y,R.x,R.y)<50)toast(`SquatchBro\'s drone just buzzed off with footage of the sign near ${zoneAt(R.x,R.y)}.`)}R.tx=e?e.x:R.x;R.ty=e?e.y:R.y;if(!evid.length){R.tx=R.x+rr(-20,20);R.ty=R.y+rr(-20,20)}}else{R.tx=clamp(R.x+rr(-20,20),5,W-5);R.ty=clamp(R.y+rr(-20,20),5,170)}}
  const d=dist(R.x,R.y,R.tx,R.ty)||1,s=(R.down>0?1.2:2.4)*dt;const ok=t=>t!==LK&&t!==DP&&t!==CR&&t!==RV&&t!==BD;const nx=R.x+(R.tx-R.x)/d*s,ny=R.y+(R.ty-R.y)/d*s;if(ok(tAt(nx,ny))){R.x=nx;R.y=ny}else{R.tx=R.x+rr(-10,10);R.ty=R.y+rr(-10,10)}R.fx=R.tx-R.x;R.anim=(R.anim||0)+s;
  if(sq&&dist(sq.x,sq.y,R.x,R.y)<12&&sq.state!=='flee'){sq.state='flee';sq.t=3;if(dist(pl.x,pl.y,R.x,R.y)<40)toast('A drone whines over the ridge. Whatever was out there, it\'s gone now.')}
}
function rivalDay(){if(!rivalOn()||!S.rival)return'';const R=S.rival;if(R.down>0)R.down--;if(R.away>0)R.away--;R.prog+=3;S.crowd=Math.max(0,(S.crowd||0)-1);if(R.prog>=100){R.prog=40;S.crowd=7;return'\nSquatchBro posted "I FOUND BIGFOOT (NOT CLICKBAIT)". Tourists are crawlin\' the woods. It\'ll be quiet out there for a week.'}return''}
function rivalMenu(){const R=S.rival;let h=`<h2>SquatchBro</h2><p class=sub>"Yo! Tanner, SquatchBro on YouTube, 2.1 mil subs. You\'re Dale\'s ${kinWord()}, right? Huge fan of your uncle\'s whole... vibe."</p><p>His race to the big fella: ${Math.min(100,Math.round(R.prog))}%.</p>`;
  const sells=[['Blobsquatch Photo',90],['Blurry Squatch Photo',350],['Trail Cam Photo',70]];
  h+=sells.map(([n,pr])=>`<div class=row><div><b>Sell him a ${esc(n)}</b><small>Pays great. Gets him closer. You have ${inv(n)}.</small></div><div class=r><span class=price>$${pr}</span><button class=btn data-a=sell data-v="${esc(n)}" ${inv(n)?'':'disabled'}>Sell</button></div></div>`).join('');
  h+=`<div class=row><div><b>Send him on a wild goose chase</b><small>Charm 3 needed (you\'re ${lv('Charm')})</small></div><div class=r><button class=btn data-a=goose ${lv('Charm')>=3?'':'disabled'}>Try it</button></div></div><div class=row><div><b>Tell him to beat it</b><small>He\'ll be back</small></div><div class=r><button class=btn data-a=beat>Say it</button></div></div><div class=btns><button class="btn hot" data-a=close>Walk away</button></div>`;
  openModal(h,{sell:n=>{const pr=sells.find(x=>x[0]===n)[1];if(!inv(n))return;give(n,-1);S.money+=pr;R.prog+=12;sfx.pick();rivalMenu()},goose:()=>{R.tx=clamp(R.x+rr(-60,60),5,W-5);R.ty=clamp(R.y+rr(-50,50),5,165);R.prog=Math.max(0,R.prog-10);xp('Charm',10);closeModal();toast('"Ape Cave? No way, bro. Thanks!" He jogs off the wrong way.')},beat:()=>{R.away=2;R.x=200;R.y=160;closeModal();toast('"Rude, bro. I\'m puttin\' you in a video." He leaves. For now.')}});}
function drawRival(sx,sy){drawPerson(sx,sy,facing(S.rival.fx||1,0),Math.floor((S.rival.anim||0)*6)%2,{shirt:'#18b0a8',plaid:null,pants:'#2a2a2a',cap:'#ffffff',beard:null,skin:'#f2cfaa'});}
function drawDrone(sx,sy){const a=T*3;bx=sx+Math.cos(a)*1.6*16*p/16*10-4*p;by=sy-34*p+Math.sin(a*1.3)*2*p;fl=false;fw=8;RR('#2a2a2a',2,2,4,2,.5,0);for(const[x,y]of[[0,1],[8,1],[0,4],[8,4]])E('#888',x,y,1.6,.4,0,0);if(Math.floor(T*3)%2)E('#ff3030',4,3,.4,.4,0,0)}
/* ---------- Cletus & the creek ---------- */
function cletusMenu(){const C=S.cl=S.cl||{heat:0,creek:'poison'};
  if(C.angry)return say('Cletus','You ratted on Rusty. You\'re dead to me. Get off my porch.');
  let h=`<h2>Cletus</h2><p class=sub>"My granddaddy ran shine up this same holler back in \'69. Family business, kinda. Whaddya need?"</p><p>Heat: ${Math.round(C.heat)}/100${C.heat>=50?' (cops are sniffin\' around)':''}</p>`;
  h+=C.pkg?'<p class=sub>You\'re carryin\' his package. Drop it at the Trout Lake board.</p>':`<div class=row><div><b>Run a package to Trout Lake</b><small>Don\'t open it. Don\'t get stopped. +heat</small></div><div class=r><span class=price>$150</span><button class=btn data-a=pkg>Take it</button></div></div>`;
  h+=`<div class=row><div><b>Ask about the creek</b><small>Somethin\'s killin\' fish in the upper Wind River</small></div><div class=r><button class=btn data-a=creek>Ask</button></div></div><div class=btns><button class="btn hot" data-a=close>Later, Cletus</button></div>`;
  openModal(h,{pkg:()=>{C.pkg=1;give('Mystery Package');addShady(5,'you\'re runnin\' Cletus\'s packages');closeModal();toast('He hands you a duct-taped box. It\'s warm. Don\'t think about it.');toast('Drop it at the Help Wanted board in Trout Lake, on foot. It\'s marked red on your map.')},creek:()=>{closeModal();say('Cletus',C.creek==='poison'?'That\'s my cousin Rusty. Set up a lab in a trailer up the creek, north of here. Dumpin\' his mess right in the water. Bigfoot\'s valley, too. Somebody oughta do somethin\'. Not me. He\'s family.':C.creek==='deal'?'You and Rusty, huh. Hope you know what you\'re doin\'.':'Creek\'s clearin\' up. Rusty\'s in county lockup. Grandma\'s real upset.')}});
}
function labMenu(){const C=S.cl=S.cl||{heat:0,creek:'poison'};C.seenLab=1;
  if(C.creek!=='poison')return say('Rusty\'s trailer',C.creek==='deal'?'Rusty waves from the window. Your cut comes every mornin\'. So does the smell.':'Crime-scene tape flappin\' on an empty trailer.');
  say('Rusty\'s trailer','A busted trailer with blacked-out windows. Chemical stink. A pipe runs straight into the creek, and the water below it is milky and dead.\nRusty sticks his head out: "You a cop? No? Then you want in? Hundred a day, easy money."',[['Tip off the sheriff','tip'],['Work with Rusty','deal'],['Back away slow','close']],{tip:()=>{C.creek='clean';C.angry=1;addShady(-20,'you turned in Rusty\'s lab');addRep('Stevenson',20);addRep('Carson',10);closeModal();cutscene([{text:'You call it in from the Carson payphone. By sundown there\'s three cruisers and a hazmat truck up the creek. Rusty\'s in cuffs, cussin\' your name.\nThe sheriff nods at you in town now. Cletus doesn\'t.'}])},deal:()=>{C.creek='deal';S.money+=300;C.heat+=20;addShady(15,'you\'re in business with Rusty');closeModal();cutscene([{text:'Rusty counts out three hundred in twenties. "Hundred a day, every day. Don\'t tell nobody."\nThe creek keeps runnin\' milky.'}])}});
}
function creekBad(){return S.cl?S.cl.creek!=='clean':act()>=2||!ST()}
function cletusDay(){const C=S.cl;if(!C)return'';let m='';C.heat=Math.max(0,C.heat-4);if(C.creek==='deal'){S.money+=100;C.heat+=8;m+='\nRusty\'s cut: +$100.';if(rnd()<.05+C.heat/1000){C.creek='clean';S.money=Math.max(0,S.money-1000);for(const t of TOWNN)addRep(t,-20);C.heat=0;m+='\nThe lab got raided. Rusty talked. You paid a $1,000 fine and every town\'s heard about it.'}}return m}
function heatStop(){const C=S.cl;if(!C||mode!=='truck')return;const z=lastZone;if(z!=='Stevenson'&&z!=='Carson')return;if((C.pkg||C.heat>=50)&&rnd()<.3){const fine=C.pkg?300:150;S.money=Math.max(0,S.money-fine);if(C.pkg){C.pkg=0;give('Mystery Package',-1)}C.heat=Math.max(0,C.heat-20);addRep(z,-8);say('Pulled over','Red and blue lights in the mirror. Sheriff Pruitt leans in the window.\n"Smells funny in here." $'+fine+' fine'+(fine===300?', and he keeps the box.':'.'))}}
