/* ---------- Bringing them to you: calls, decoy, bait pile, cover scent, ground blind ----------
   The Hunting Kit tool opens your gear. Calls are a little rhythm game: blow the notes in time and in length.
   A good call pulls animals in from far off; a sour one spooks them; calling too often makes them call-shy.
   Fall is the rut: grunts, rattling and bugles work twice as well. Lured animals walk in and stop broadside. */
Object.assign(ITEMS,{
  'Grunt Call':{buy:[25,1],kit:1,desc:'Buck grunt. Pulls in deer, bucks especially. Best in the fall rut.'},
  'Rattling Antlers':{buy:[30,1],kit:1,desc:'Rattle up a fight. Bucks come lookin\' for it in the fall.'},
  'Elk Bugle':{buy:[40,1],kit:1,desc:'Bugle like a bull. Bull elk answer, especially in the fall.'},
  'Predator Call':{buy:[35,1],kit:1,desc:'Rabbit in distress. Cougars and bears come to dinner. Careful.'},
  'Cover Scent':{buy:[8,3],kit:1,desc:'Spray it on: animals barely smell you for an hour and a half.'},
  'Deer Decoy':{buy:[60,1],kit:1,desc:'Set it out and bucks walk right up to it, broadside.'},
  'Bait Apples':{buy:[6,1],kit:1,desc:'A sack of apples. Pour a pile; deer and elk work it at dawn and dusk for three days.'},
  'Ground Blind':{buy:[80,1],kit:1,desc:'Pop-up camo blind. Sit inside: they barely see or smell you.'}
});
const CALLS={
  'Grunt Call':{kinds:['deer'],bucks:.75,rut:2,R:16,notes:[[0,.22],[.45,.22],[.9,.3]],sound:[110,'sawtooth']},
  'Rattling Antlers':{kinds:['deer'],bucks:1,rut:2,off:.45,R:20,notes:[[0,.08],[.18,.08],[.36,.08],[.54,.08],[1.1,.08],[1.28,.08],[1.46,.12]],sound:[900,'square']},
  'Elk Bugle':{kinds:['elk'],bucks:.85,rut:2,off:.5,R:24,notes:[[0,1.3],[1.6,.14],[1.85,.14],[2.1,.14]],sound:[700,'sine']},
  'Predator Call':{kinds:['cougar','bear'],R:22,notes:[[0,.3],[.5,.14],[.75,.4],[1.35,.18]],sound:[1200,'triangle']}
};
const KIT=Object.keys(ITEMS).filter(k=>ITEMS[k].kit);
TOOL_DEFS['Hunting Kit']={own:()=>KIT.some(k=>inv(k)>0||(S.hunt&&S.hunt[k])),desc:'Game calls, decoy, bait pile, cover scent and the ground blind.'};
const _xta=extraToolAction;
extraToolAction=function(n){if(n==='Hunting Kit'&&mode==='foot')return{label:'Hunting kit',fn:kitMenu};return _xta(n)};
const huntS=()=>(S.hunt=S.hunt||{});
const inBlind=()=>{const b=huntS().blind;return!!(b&&mode==='foot'&&dist(pl.x,pl.y,b.x,b.y)<1.1)};
const covered=()=>(huntS().cover||0)>S.day*1440+S.time;

function placeSpot(ahead){for(const d of[ahead,ahead*.6,0]){const x=pl.x+pl.dx*d,y=pl.y+pl.dy*d,t=at(Math.floor(x),Math.floor(y));if(footOK(t)&&t!==BD&&!WATER(t))return{x:Math.floor(x)+.5,y:Math.floor(y)+.6}}return{x:pl.x,y:pl.y}}
function kitMenu(){
  const H=huntS(),rows=[];
  for(const c of Object.keys(CALLS))if(inv(c))rows.push(`<div class=row><div><b>${esc(c)}</b><small>${esc(ITEMS[c].desc)}</small></div><div class=r><button class="btn hot" data-a=call data-v="${esc(c)}">Call</button></div></div>`);
  if(inv('Cover Scent'))rows.push(`<div class=row><div><b>Cover scent</b><small>${covered()?'Still on you.':'x'+inv('Cover Scent')+'. '+ITEMS['Cover Scent'].desc}</small></div><div class=r><button class=btn data-a=scent ${covered()?'disabled':''}>Spray</button></div></div>`);
  if(inv('Deer Decoy')&&!H.decoy)rows.push(`<div class=row><div><b>Deer decoy</b><small>${esc(ITEMS['Deer Decoy'].desc)}</small></div><div class=r><button class=btn data-a=decoy>Set it here</button></div></div>`);
  if(inv('Bait Apples'))rows.push(`<div class=row><div><b>Bait apples</b><small>${H.pile?'You\'ve already got a pile out. ':''}${esc(ITEMS['Bait Apples'].desc)}</small></div><div class=r><button class=btn data-a=pile>Pour it here</button></div></div>`);
  if(inv('Ground Blind')&&!H.blind)rows.push(`<div class=row><div><b>Ground blind</b><small>${esc(ITEMS['Ground Blind'].desc)}</small></div><div class=r><button class=btn data-a=blind>Pop it up</button></div></div>`);
  openModal(`<h2>Hunting kit</h2><p class=sub>Wind: ${HUNT.ws>.7?'strong':HUNT.ws>.4?'steady':'light'}. ${season()==='Fall'?'It\'s the rut. Bucks and bulls are lookin\' for a fight.':'Not the rut. Calls work, but not like fall.'}</p>${rows.join('')||'<p class=sub>Nothin\' in the kit. Gorge Hardware and the Carson Store sell calls and gear.</p>'}<div class=btns><button class="btn hot" data-a=close>Done</button></div>`,
    {call:c=>callGame(c),scent:()=>{give('Cover Scent',-1);H.cover=S.day*1440+S.time+90;for(let i=0;i<14;i++)parts.push({x:pl.x+rr(-.6,.6),y:pl.y-.4+rr(-.5,.3),vx:rr(-.4,.4),vy:rr(-.8,-.2),life:rr(.8,1.6),c:'#9ac88a',s:rr(.6,1.1)});closeModal();toast('Pssst. You smell like a pine tree with a cold. Scent\'s covered for a while.')},
     decoy:()=>{give('Deer Decoy',-1);H.decoy=placeSpot(1.5);puff(H.decoy.x,H.decoy.y,'#c8a878',8);closeModal();toast('Decoy\'s up. Back off and find a spot with the wind right.')},
     pile:()=>{give('Bait Apples',-1);H.pile={...placeSpot(1.3),day:S.day};puff(H.pile.x,H.pile.y,'#c8302a',8);closeModal();toast('Apples poured. Deer and elk will work it at dawn and dusk for three days.')},
     blind:()=>{give('Ground Blind',-1);H.blind=placeSpot(0);pl.x=H.blind.x;pl.y=H.blind.y-.2;puff(H.blind.x,H.blind.y,'#4a5a32',10);closeModal();toast('Blind\'s up. Stand inside it and they\'ll barely know you\'re there.')}})}

/* --- the calling minigame: notes scroll in; press when one reaches the line, let go when it ends --- */
function callGame(name){
  const C=CALLS[name],L=lv('Hunting'),tol=.13+.012*L,lead=1.4,W_=300,H_=120,hitX=50,pxs=120;
  const notes=C.notes.map(([t,d])=>({t:t+lead,d,s:null,e:null}));const end=notes[notes.length-1].t+notes[notes.length-1].d+.6;
  let t=0,run=true,held=false,last=performance.now(),osc=null;
  openModal(`<h2>${esc(name)}</h2><p class=sub>Press and hold as each note hits the line, let go when it ends. Smooth and true brings 'em in. Sour notes spook 'em.</p><canvas id=callc width=${W_} height=${H_} style="width:100%;max-width:340px;display:block;margin:0 auto;border-radius:6px;touch-action:none"></canvas><div class=btns style="justify-content:center"><button class="btn hot" id=callB style="min-width:160px">Blow</button></div>`,{_lock:1,quit:()=>{run=false;stopTone();cleanup();closeModal()}});
  const c=$('#callc'),g=c.getContext('2d'),B=$('#callB');
  const startTone=()=>{try{const ac=au();if(!ac)return;osc=ac.createOscillator();const gn=ac.createGain();osc.type=C.sound[1];osc.frequency.value=C.sound[0];gn.gain.value=.03;osc.connect(gn).connect(ac.destination);osc.start()}catch(e){osc=null}};
  const stopTone=()=>{try{if(osc)osc.stop()}catch(e){}osc=null};
  const press=()=>{if(held||!run)return;held=true;startTone();const n=notes.find(n=>n.s===null&&Math.abs(t-n.t)<.45);if(n)n.s=t;else notes.push({t,d:0,s:t,e:null,stray:1})};
  const release=()=>{if(!held)return;held=false;stopTone();const n=notes.filter(n=>n.s!==null&&n.e===null).pop();if(n)n.e=t};
  B.addEventListener('pointerdown',e=>{e.preventDefault();press()});for(const ev of['pointerup','pointerleave','pointercancel'])B.addEventListener(ev,release);
  const kd=e=>{if(e.code!=='Space')return;e.preventDefault();if(e.type==='keydown'&&!e.repeat)press();if(e.type==='keyup')release()};addEventListener('keydown',kd);addEventListener('keyup',kd);
  const cleanup=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',kd)};
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    g.fillStyle='#2a2018';g.fillRect(0,0,W_,H_);g.fillStyle='rgba(243,220,143,.15)';g.fillRect(0,H_/2-14,W_,28);
    for(const n of notes){if(n.stray)continue;const x=hitX+(n.t-t)*pxs,w=Math.max(6,n.d*pxs);g.fillStyle=n.s===null?'#c8a060':n.e===null?'#e8d080':'#8bc34a';g.fillRect(x,H_/2-10,w,20)}
    g.fillStyle='#f3dc8f';g.fillRect(hitX-1,10,3,H_-20);if(held){g.fillStyle='rgba(243,220,143,.5)';g.beginPath();g.arc(hitX,H_/2,16,0,6.283);g.fill()}
    if(t>end){run=false;stopTone();cleanup();finish();return}requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
  const finish=()=>{
    let q=0;const real=notes.filter(n=>!n.stray);for(const n of real){if(n.s===null)continue;const ds=Math.abs(n.s-n.t),de=Math.abs((n.e??n.s)-(n.t+n.d));q+=clamp(1-(ds+de)/(tol*2.4),0,1)}
    q=q/real.length-notes.filter(n=>n.stray).length*.12;q=clamp(q,0,1);closeModal();doCall(name,q)}}
function doCall(name,q){
  const C=CALLS[name],H=huntS(),now=T;S.time+=5;xp('Hunting',3);
  const word=q>=.85?'Perfect':q>=.65?'Good':q>=.4?'Rough':'Sour';
  // calling too often makes them call-shy
  if(H.lastCall&&now-H.lastCall<25){H.lastCall=now;for(const a of animals)if(!a.dead&&dist(a.x,a.y,pl.x,pl.y)<C.R)a.alert=Math.min(1.2,(a.alert||0)+.5);return toast(`${word} call, but you\'re overdoin\' it. Give it a while between calls.`)}
  H.lastCall=now;HUNT.wave={x:pl.x,y:pl.y,t:0,R:(C.R+12*q)};
  if(q<.35){for(const a of animals)if(!a.dead&&dist(a.x,a.y,pl.x,pl.y)<C.R)a.alert=Math.min(1.2,(a.alert||0)+.7);return toast('That came out sour. Anything listenin\' knows somethin\'s off.')}
  const rut=season()==='Fall'?(C.rut||1):(C.off||1),R=(C.R+12*q)*Math.min(1.4,rut*.8+.2);let n=0;
  for(const a of animals){if(a.dead||a.flee>0||a.wound||!C.kinds.includes(a.k))continue;if(C.bucks&&!a.buck&&rnd()<C.bucks)continue;const d=dist(a.x,a.y,pl.x,pl.y);if(d>R)continue;if(rnd()<q*rut*.9){lureTo(a,pl.x,pl.y,4.5+rnd()*2.5,q>.8);n++}}
  // nothing in earshot? sometimes one comes in from farther off
  if(!n&&rnd()<q*.4*Math.min(1.4,rut)){const k=pick(C.kinds);if(k!=='cougar'||lv('Hunting')>=5){const a=spawnNear(pl.x,pl.y,R*.8,R,k,C.bucks?rnd()<C.bucks:null);if(a){lureTo(a,pl.x,pl.y,5+rnd()*2,q>.8);n++}}}
  toast(`${word} call.${n?` ${name==='Elk Bugle'?'A bull bugles back!':name==='Predator Call'?'Somethin\'s comin\'. Somethin\' with teeth.':'Somethin\'s comin\' in.'} Hold still.`:' Nothin\' answers. Give it time, or try somewhere else.'}`)}
function lureTo(a,x,y,stop,fast){a.lure={x,y,stop,t:45,fast};a.alert=Math.max(0,(a.alert||0)-.3)}
// a new animal just out of sight
function spawnNear(x0,y0,r0,r1,k,buck){for(let i=0;i<30;i++){const an=rnd()*6.283,r=rr(r0,r1),x=x0+Math.cos(an)*r,y=y0+Math.sin(an)*r,t=at(Math.floor(x),Math.floor(y));
    if((t===F||t===G)&&!S.scene){const st=trophyStats(k);if(buck!==null&&buck!==undefined&&st.buck!==buck){st.buck=buck;if(!buck)st.pts=0;else if(!st.pts)st.pts=k==='elk'?5:2}
      const a={...st,k,x:Math.floor(x)+.5,y:Math.floor(y)+.5,vx:0,vy:0,fx:1,t:2,flee:0,anim:0,sp:0,dead:false};animals.push(a);return a}}return null}
// called from updAnimals: lured animals walk in and stop broadside to you
function huntLure(a,dt){const L=a.lure;if(!L)return false;L.t-=dt;if(L.t<=0){a.lure=null;return false}
  const d=dist(a.x,a.y,L.x,L.y);if(d>L.stop&&!L.arrived){a.vx=(L.x-a.x)/d;a.vy=(L.y-a.y)/d;a._ls=L.fast?2.1:1.4;return true}
  if(!L.arrived){L.arrived=1;a.hold=rr(6,10);const px=pl.x-a.x,py=pl.y-a.y,pd=Math.hypot(px,py)||1;a.hx=-py/pd;a.hy=px/pd;a.vx=a.hx;a.vy=a.hy;a.fx=a.vx}
  a._ls=0;return true}
// decoys and bait piles keep pulling animals in on their own
let lureT=0;
function huntLureTick(dt){
  if(!S||act()===1||!started||paused)return;lureT-=dt;if(lureT>0)return;lureT=2;const H=huntS();
  if(H.pile&&S.day-H.pile.day>=3){H.pile=null;toast('Your bait pile\'s been cleaned out.')}
  if(H.decoy)for(const a of animals){if(a.dead||a.flee>0||a.lure||a.wound||a.k!=='deer')continue;if(dist(a.x,a.y,H.decoy.x,H.decoy.y)<22&&(a.buck||rnd()<.3))lureTo(a,H.decoy.x+.9,H.decoy.y,.6,false)}
  if(H.pile){const h=S.time/60,feed=(h>=5&&h<=8.5)||(h>=17.5&&h<=21);
    for(const a of animals){if(a.dead||a.flee>0||a.lure||a.wound||(a.k!=='deer'&&a.k!=='elk'&&a.k!=='bear'))continue;if(dist(a.x,a.y,H.pile.x,H.pile.y)<18&&(feed||rnd()<.15))lureTo(a,H.pile.x+rr(-.6,.6),H.pile.y+rr(-.4,.4),.5,false)}
    if(feed&&dist(pl.x,pl.y,H.pile.x,H.pile.y)<45&&animals.filter(a=>!a.dead&&dist(a.x,a.y,H.pile.x,H.pile.y)<14).length<2&&rnd()<.2){const k=rnd()<.7?'deer':rnd()<.75||lv('Hunting')<3?'elk':'bear';const a=spawnNear(H.pile.x,H.pile.y,14,18,k,null);if(a)lureTo(a,H.pile.x,H.pile.y,.5,false)}}}

/* --- the gear out in the woods --- */
OBJ.push({t:'callwave',get x(){return HUNT.wave?HUNT.wave.x:-999},get y(){return HUNT.wave?HUNT.wave.y+2:-999},draw:(o,sx,sy)=>{const w=HUNT.wave;if(!w)return;const u=16*p,cy=sy-2*u;
  for(let k=0;k<3;k++){const f=((w.t*1.2)+k/3)%1,r=f*Math.min(w.R,14)*u;pc.strokeStyle=`rgba(243,220,143,${(1-f)*.7})`;pc.lineWidth=Math.max(1,u*.08);pc.beginPath();pc.ellipse(sx,cy,r,r*.55,0,0,6.283);pc.stroke()}
  pc.fillStyle=`rgba(243,220,143,${Math.max(0,1-w.t/2)})`;pc.font=`${Math.round(u*.7)}px serif`;pc.textAlign='center';pc.fillText('♪',sx+u*.6,cy-u*(1+w.t*.6));pc.fillText('♫',sx-u*.5,cy-u*(1.3+w.t*.5))}});
OBJ.push(
  {t:'decoy',get x(){const d=S&&S.hunt&&S.hunt.decoy;return d?d.x:-999},get y(){const d=S&&S.hunt&&S.hunt.decoy;return d?d.y:-999},lab:'Pick up the decoy',fn:()=>{S.hunt.decoy=null;give('Deer Decoy');toast('Decoy back in your pack.')},
    draw:(o,sx,sy)=>{bx=sx-10*p;by=sy-14*p;fl=false;fw=20;SHD(10,13.6,7,1.2);LN('#5a4a2a',.6,[[1,14],[1,2]]);RR('#ff7a1a',1,2,4,2,.3,0);RR('#8a6a42',3,5,13,5,2);RR('#8a6a42',14,1,3,6,1);E('#7a5a36',17,2,2.4,1.6);for(const x of[4,6,13,15])LN('#5a3a22',.8,[[x,9.6],[x,13.6]]);LN('#5a3a22',.5,[[17,0],[19,-3],[20,-1]]);LN('#5a3a22',.5,[[16,0],[15,-3],[13,-2]])}},
  {t:'applepile',get x(){const d=S&&S.hunt&&S.hunt.pile;return d?d.x:-999},get y(){const d=S&&S.hunt&&S.hunt.pile;return d?d.y:-999},
    draw:(o,sx,sy)=>{bx=sx-12*p;by=sy-10*p;fl=false;fw=24;SHD(12,9.6,11,1.4);RR('#b8955a',1,0,8,9,2);LN('#8a6a3a',.5,[[2,2],[8,2]]);for(let i=0;i<16;i++){const x=7+(i*5.3)%15,y=4+(i*3.7)%5.4;E('rgba(0,0,0,.25)',x+.4,y+.6,1.5,.6,0,0);E(i%4?'#c8302a':'#e8c040',x,y,1.5,1.3,0,0);E('rgba(255,255,255,.5)',x-.5,y-.4,.4,.3,0,0)}}},
  {t:'blind',get x(){const d=S&&S.hunt&&S.hunt.blind;return d?d.x:-999},get y(){const d=S&&S.hunt&&S.hunt.blind;return d?d.y+.45:-999},get lab(){return inBlind()&&(toolIs('Rifle')||toolIs('Hunting Kit'))?null:'Take down the blind'},fn:()=>{S.hunt.blind=null;give('Ground Blind');toast('Blind folded up and back in your pack.')},
    draw:(o,sx,sy)=>{const ga=pc.globalAlpha;if(inBlind())pc.globalAlpha=ga*.5;bx=sx-17*p;by=sy-34*p;fl=false;fw=34;SHD(17,33.6,17,2);
      PG('#4a5a32',[[0,33],[3,6],[17,0],[31,6],[34,33]]);PG('#3e4c2a',[[17,0],[31,6],[34,33],[20,33]],0);
      for(let k=0;k<18;k++)E(['#2e3a22','#6a6a3a','#5a4a2a'][k%3],4+(k*7.3)%26,8+(k*5.1)%22,3.2,2,(k%5)*.5,0);
      RR('#141410',8,13,18,4,.6,0);LN('#2a2a1a',.8,[[3,6],[17,0],[31,6]]);for(const x of[3,31])LN('#5a4a2a',.6,[[x,33],[x-1,35]]);pc.globalAlpha=ga}});
// tool bar icon: a wooden grunt call on a lanyard
const _tIcon=toolIcon;
toolIcon=function(name){if(name!=='Hunting Kit')return _tIcon(name);const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),P=(col,x,y,w=1,h=1)=>{g.fillStyle=col;g.fillRect(x*2,y*2,w*2,h*2)};
  for(let k=0;k<8;k++)P('#2a2a2a',2+k,2+(k%2),1,1);P('#8a5a2e',4,6,9,4);P('#6a4422',4,6,9,1);P('#c8a060',12,6,2,4);P('#3a2a1a',2,7,2,2);P('#e8c040',6,10,1,4);P('#4a6a3a',9,11,4,3);return c};
