// Map helpers, keyboard/touch input, hotbar, UI basics
/* ---------- map helpers ---------- */
const tjx=(x,y)=>(hash(x*3+1,y*7+2)-.5)*.5,tjy=(x,y)=>(hash(x*5+3,y*3+1)-.5)*.5;
function truckFree(x,y){if(x<3.6||y<3.6||x>W-3.6||y>H-3.6)return false;const r=.5;for(const[cx,cy]of[[x-r,y-r*.6],[x+r,y-r*.6],[x-r,y+r*.6],[x+r,y+r*.6]]){const t=tAt(cx,cy);if(t!==TR&&!truckOK(t))return false}const tx=Math.floor(x),ty=Math.floor(y);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X2=tx+dx,Y2=ty+dy;const dt_=dist(x,y,X2+.5+tjx(X2,Y2),Y2+.5+tjy(X2,Y2));if(at(X2,Y2)===TR?dt_<.58:dt_<.46&&treeBlocksTruck(X2,Y2))return false}return true}
function truckMove(dx,dy){if(!truckFree(pl.x,pl.y)){const t=tAt(pl.x+dx,pl.y+dy);if(truckOK(t)||t===TR){pl.x+=dx;pl.y+=dy}return[false,false]}let hx=false,hy=false;if(truckFree(pl.x+dx,pl.y))pl.x+=dx;else hx=true;if(truckFree(pl.x,pl.y+dy))pl.y+=dy;else hy=true;return[hx,hy]}
let bumpT=0;function bumpMsg(x,y){if(T<bumpT)return;bumpT=T+3;const t=tAt(x,y);toast(WATER(t)?'Truck don\'t float, bud.':t===RK?'Too rocky for the truck.':t===BD?'That\'s the store, not a drive-thru.':'Bonked a tree. Thread between the trunks.')}
const SURF={[OR]:'orchard',[PZ]:'sidewalk',[RL]:'railroad',[BD]:'building',[TR]:'forest',[RD]:'gravel',[BR]:'bridge',[MD]:'mud',[G]:'meadow',[F]:'forest',[TL]:'trail',[SH]:'shore',[LV]:'lava rock',[CV]:'lava rock',[DK]:'dock',[BU]:'brush'};
function free(x,y,r,ok){return ok(tAt(x-r,y-r*.5))&&ok(tAt(x+r,y-r*.5))&&ok(tAt(x-r,y+r*.5))&&ok(tAt(x+r,y+r*.5))}
function tryMove(e,dx,dy,r,ok){if(!free(e.x,e.y,r,ok)){const nx=e.x+dx,ny=e.y+dy;if(ok(tAt(nx,ny))){e.x=nx;e.y=ny;return[false,false]}}let hx=false,hy=false;if(dx){if(free(e.x+dx,e.y,r,ok))e.x+=dx;else hx=true}if(dy){if(free(e.x,e.y+dy,r,ok))e.y+=dy;else hy=true}return[hx,hy]}
function randTile(pred,tries=800){for(let i=0;i<tries;i++){const x=3+Math.floor(rnd()*(W-6)),y=3+Math.floor(rnd()*(H-6));if(pred(at(x,y),x,y))return{x:x+.5,y:y+.7}}return null}
function farFromCamp(x,y){return dist(x,y,60,67)>15&&TOWNS.every(([a,b])=>dist(x,y,a,b)>16)&&y<172}
function trophyStats(k){return huntTrophy(k,trophyStats0(k))}
function trophyStats0(k){if(typeof SMALLK!=='undefined'&&SMALLK[k])return smallStats(k);const m=rnd()<(k==='elk'?.55:.45);return k==='elk'?{buck:m,pts:m?4+Math.floor(rnd()*4):0,lb:Math.round(m?rr(620,950):rr(460,600))}:{buck:m,pts:m?1+Math.floor(rnd()*4):0,lb:Math.round(m?rr(120,215):rr(85,140))}}
function spawnAnimals(){
  animals=[];blood=[];
  for(let i=0;i<10;i++){const t=randTile((t,x,y)=>(t===F||t===G)&&farFromCamp(x,y));if(t)animals.push({...trophyStats('deer'),k:'deer',x:t.x,y:t.y,vx:0,vy:0,fx:1,t:rnd()*3,flee:0,anim:0,sp:0,dead:false})}
  if(act()!==1){for(let i=0;i<(season()==='Winter'?0:2);i++){const t=randTile((t,x,y)=>t===F&&farFromCamp(x,y));if(t)animals.push({buck:false,pts:0,lb:Math.round(rr(180,450)),k:'bear',x:t.x,y:t.y,vx:0,vy:0,fx:1,t:rnd()*3,flee:0,anim:0,sp:0,dead:false})}{const t=randTile((t,x,y)=>(t===F||t===RK)&&farFromCamp(x,y)&&x>100);if(t)animals.push({buck:false,pts:0,lb:Math.round(rr(90,160)),k:'cougar',x:t.x,y:t.y,vx:0,vy:0,fx:1,t:rnd()*3,flee:0,anim:0,sp:0,dead:false})}}
  for(let i=0;i<(act()!==1&&season()==='Fall'?6:4);i++){const t=randTile((t,x,y)=>t===G&&farFromCamp(x,y))||randTile((t,x,y)=>t===F&&farFromCamp(x,y));if(t)animals.push({...trophyStats('elk'),k:'elk',x:t.x,y:t.y,vx:0,vy:0,fx:1,t:rnd()*3,flee:0,anim:0,sp:0,dead:false})}
  spawnSmallGame();if(typeof spawnRoadkill==='function')spawnRoadkill();
}
function spawnSmallGame(){
  const mk=(k,x,y,fly)=>animals.push({...smallStats(k),k,x,y,vx:0,vy:0,fx:rnd()<.5?1:-1,t:rnd()*3,flee:0,anim:rnd()*6,sp:0,dead:false,...(fly?{fly:1}:{})});
  // squirrels: all over the timber
  for(let i=0;i<30;i++){const t=randTile((t,x,y)=>t===F&&farFromCamp(x,y))||randTile((t,x,y)=>t===G&&farFromCamp(x,y));if(t)mk('squirrel',t.x,t.y)}
  // turkeys: flocks, but only in the fall
  if(act()!==1&&season()==='Fall')for(let f=0;f<5;f++){const c=randTile((t,x,y)=>(t===G||t===F)&&farFromCamp(x,y));if(c)for(let i=0,n=3+Math.floor(rnd()*3);i<n;i++)mk('turkey',c.x+rr(-1.6,1.6),c.y+rr(-1.2,1.2))}
  // ducks: only out on the lakes
  if(act()!==1){const seen=[];for(let f=0;f<14&&seen.length<5;f++){const c=randTile((t,x,y)=>t===LK&&farFromCamp(x,y)&&!seen.some(s=>dist(s.x,s.y,x,y)<18)&&[[-3,0],[3,0],[0,-3],[0,3]].every(([dx,dy])=>at(x+dx,y+dy)===LK||at(x+dx,y+dy)===DP));if(!c)continue;seen.push(c);
    for(let i=0,n=3+Math.floor(rnd()*4);i<n;i++){const x=c.x+rr(-3,3),y=c.y+rr(-3,3);if(at(Math.floor(x),Math.floor(y))===LK||at(Math.floor(x),Math.floor(y))===DP)mk('duck',x,y)}}}
}
function spawnEvidence(){
  evid=[];if(act()===1)return;const n=(S.ev>=3?5:4)+signExtra()+(snowOn()?2:0);
  for(let i=0;i<n;i++){const near=rnd()<.5;const t=randTile((t,x,y)=>(t===F||t===TL||t===MD||t===LV)&&farFromCamp(x,y)&&(!near||dist(x,y,ST()&&ST().f1980?150:124,ST()&&ST().f1980?80:86)<20));if(t)evid.push({x:t.x,y:t.y,k:snowOn()&&rnd()<.7?'print':pick(['print','hair','branch','scat']),ph:rnd()*3})}
}

/* ---------- input ---------- */
const keys={};const inp={jx:0,jy:0,held:false};
const isTouch=('ontouchstart' in window)||matchMedia('(pointer:coarse)').matches;
if(isTouch)document.body.classList.add('touch');
function readMove(){
  let x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),y=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0),m=Math.hypot(x,y),sneak=!!(keys.ShiftLeft||keys.ShiftRight);
  if(m>0){x/=m;y/=m;m=1}else{const jm=Math.hypot(inp.jx,inp.jy);if(jm>.15){x=inp.jx/jm;y=inp.jy/jm;m=Math.min(1,jm);sneak=jm<.6}}
  return{x,y,m,sneak};
}
function readAxes(){let ax=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),ay=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);if(!ax&&!ay){ax=Math.abs(inp.jx)>.12?inp.jx:0;ay=Math.abs(inp.jy)>.12?inp.jy:0}return{ax,ay}}
function toolBtn(){if(!started||paused)return;au();if(pov==='fp'&&fpKind!=='drive')return exitFP();if(mode==='sit'||mode==='canoe')return drinkBeer();if(mode==='truck'){tone(330,.25,'square',.06);tone(262,.25,'square',.06,0,.05);return}selTool((S.tool+1)%bar().length)}
function actionDown(){au();if(inp.held)return;inp.held=true;if(paused||!started)return;const a=getAction();if(a)a.fn()}
function actionUp(){inp.held=false}
addEventListener('keydown',e=>{
  if(e.target&&/^(INPUT|SELECT)$/.test(e.target.tagName)){if(e.code==='Enter')e.target.blur();return}
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code))e.preventDefault();
  if(e.code==='Escape'){if(modalH&&modalH._lock&&!$('#modal').hidden){if(modalH.quit)modalH.quit();return}if(!$('#modal').hidden&&started)closeModal();else if(started&&pov==='fp'&&fpKind!=='drive')exitFP();else if(started)openMenu('pack');return}
  if(!$('#modal').hidden||!started)return;
  keys[e.code]=true;
  if(e.code==='Space'||e.code==='KeyE'||e.code==='Enter'){if(!e.repeat)actionDown();return}
  if(e.code==='KeyQ'||e.code==='Tab'){toolBtn();return}
  if(/^Digit[1-7]$/.test(e.code)&&pov!=='fp'){selTool(+e.code.slice(5)-1);return}
  if(mode==='sit'){if(e.code==='KeyF'){tossStick();return}if(e.code==='KeyL'){addLog();return}if(e.code==='KeyB'){burnStick();return}}
  if(e.code==='KeyM'){openMenu('map');return}
  if(e.code==='KeyJ'){openMenu('journal');return}
  if(e.code==='KeyI'){openMenu('pack');return}
});
['fbStick','fbLog','fbBurn'].forEach((id,i)=>$('#'+id).addEventListener('pointerdown',e=>{e.preventDefault();au();[tossStick,addLog,burnStick][i]()}));
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='Space'||e.code==='KeyE'||e.code==='Enter')actionUp()});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;inp.held=false;inp.jx=inp.jy=0;save()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
{const joy=$('#joy'),knob=$('#knob');let id=null;
  const mv=e=>{const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}inp.jx=dx;inp.jy=dy;knob.style.transform=`translate(${dx*40}px,${dy*40}px)`};
  joy.addEventListener('pointerdown',e=>{au();inp.jt=true;id=e.pointerId;joy.setPointerCapture(id);mv(e)});
  joy.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
  const up=e=>{if(e.pointerId!==id)return;id=null;inp.jt=false;inp.jx=inp.jy=0;knob.style.transform=''};
  joy.addEventListener('pointerup',up);joy.addEventListener('pointercancel',up);
  const bA=$('#bA');bA.addEventListener('pointerdown',e=>{e.preventDefault();bA.setPointerCapture(e.pointerId);bA.classList.add('dn');actionDown()});
  const aU=()=>{bA.classList.remove('dn');actionUp()};bA.addEventListener('pointerup',aU);bA.addEventListener('pointercancel',aU);
  $('#bB').addEventListener('pointerdown',e=>{e.preventDefault();au();toolBtn()});
}
$('#menuBtn').addEventListener('click',()=>{if(started)openMenu('pack')});

/* ---------- hotbar ---------- */
function iconArt(i){
  const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');const P=(col,x,y,w=1,h=1)=>{g.fillStyle=col;g.fillRect(x*2,y*2,w*2,h*2)};
  if(i===0){P('#e0a878',4,6,8,6);P('#c98f62',4,6,8,1);P('#c98f62',6,6,1,4);P('#c98f62',9,6,1,4);P('#e0a878',3,9,2,3);P('#b8322a',5,12,6,3)}
  if(i===1){for(let k=0;k<12;k++)P('#8a5a2e',2+k,13-k);P('#ddd',14,1,1,10);P('#333',4,10,3,3);P('#888',5,11,1,1);P('#e33',13,11,2,2)}
  if(i===2){for(let k=0;k<7;k++)P('#5a3a22',1+k,13-k*.6,2,2);for(let k=0;k<7;k++)P('#3a3a3a',8+k,9-k*.6,1.5,1.5);P('#222',7,10,2,2)}
  if(i===3){P('#222',2,5,12,8);P('#444',3,4,4,2);P('#888',6,7,5,5);P('#3a6fb0',7,8,3,3);P('#fff',12,6,1,1)}
  if(i===4){P('#8a3a1e',3,5,9,7);P('#a64a28',4,6,7,4);P('#eee',11,9,3,2);P('#ddd',13,8,2,1);P('#ddd',13,11,2,1)}
  if(i===5){P('#f2a0c0',2,6,12,7);P('#e07aa0',2,6,12,1);P('#c9893a',4,8,3,3);P('#c9893a',9,8,3,3);P('#4a2a14',5,9,1,1);P('#4a2a14',10,9,1,1)}
  if(i===6){for(let k=0;k<11;k++)P('#8a5a2e',3+k,14-k,1.5,1.5);P('#9aa0a8',9,1,5,4);P('#c9d0d8',13,1,1.5,5);P('#5a5a62',9,4,4,1)}
  return c;
}
// buildHotbar lives in js/toolbar.js
function foodCount(){let n=0;for(const k in S.inv)if(ITEMS[k]&&ITEMS[k].en)n+=S.inv[k];return n}
// updHotbar lives in js/toolbar.js
// selTool lives in js/toolbar.js

/* ---------- UI ---------- */
const toastQ=[];let toastT=0;
function toast(m){if(toastQ[toastQ.length-1]===m)return;toastQ.push(m);if(toastQ.length>4)toastQ.shift()}
let modalH={};
function openModal(html,h={}){const pn=$('#panel');pn.innerHTML=html;modalH=h;const xq=h._lock?h.quit:null;$('#xBtn').hidden=!!(h._lock&&!xq);$('#modal').hidden=false;paused=true;inp.held=false;for(const k in keys)keys[k]=false;inp.jx=inp.jy=0;inp.jt=false;$('#knob').style.transform='';const f=pn.querySelector('.btn.hot')||pn.querySelector('.btn');if(f&&!isTouch)f.focus({preventScroll:true})}
let stickyQ={};
// Pick a line once and keep it while you're in the same menu (so re-drawing after a purchase doesn't change it)
function keepPick(k,arr){if(!(k in stickyQ))stickyQ[k]=pick(arr);return stickyQ[k]}
function closeModal(){$('#modal').hidden=true;paused=false;modalH={};stickyQ={}}
$('#panel').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;sfx.click();const a=b.dataset.a;if(a==='close')return closeModal();if(modalH[a])modalH[a](b.dataset.v)});
function say(title,text,btns=[['OK','close']],h={}){
  if(talkCtx){const c=talkCtx;talkCtx=null;if(btns.length===1&&btns[0][1]==='close'&&title===c.n.name)return talkOpen(c.n,text)} // a plain line becomes a conversation (js/talk.js)
  openModal(`<h2>${esc(title)}</h2>${String(text).split('\n').map(l=>`<p>${esc(l)}</p>`).join('')}<div class=btns>${btns.map((b,i)=>`<button class="btn${i===0?' hot':''}" data-a="${b[1]}">${esc(b[0])}</button>`).join('')}</div>`,h)}
function award(id){if(S.flags[id])return;S.flags[id]=true;const g=GOALS.find(x=>x[0]===id);if(!g)return;if(g[2])S.money+=g[2];sfx.goal();toast(`Journal: ${g[1]}${g[2]?` (+$${g[2]})`:''}`)}
function fmtTime(m){let h=Math.floor(m/60)%24;const mm=String(Math.floor(m%60/10)*10).padStart(2,'0'),ap=h<12?'AM':'PM';h=h%12||12;return`${h}:${mm} ${ap}`}
let hudCache='';
function updHud(){
  const surf=mode==='truck'?(SURF[tAt(pl.x,pl.y)]||''):'';const s=[storyGoal(),FL?Math.round(FL.t):'',S.weather,S.day,fmtTime(S.time),S.money,Math.round(S.energy),mode,Math.round(S.gas),S.ev,lastZone,surf].join('|');if(s===hudCache)return;hudCache=s;
  const narrow=innerWidth<600;$('#hDay').textContent=act()===1?(narrow?'Apr 1 \'69':'Apr 1, 1969'):FL?flashClock():`${narrow?season().slice(0,3):season()} ${dom()} ${dark()>.3&&wx()==='clear'?'☾':WXI[wx()]}`;$('#hGoal').textContent=storyGoal();$('#hGoal').hidden=!ST()&&!FL;$('#hTime').textContent=fmtTime(S.time);$('#hMoney').textContent=S.dev&&S.dev.inf?'$∞':'$'+S.money;$('#hEnT').textContent=mode==='truck'?`Gas ${Math.round(S.gas)}%${narrow?'':' · '+surf}`:`Energy ${Math.round(S.energy)}`;
  $('#hEn').style.width=clamp(S.energy,0,100)+'%';$('#hEn').style.background=S.energy<25?'#e05030':'#8bc34a';
  $('#gasWrap').hidden=mode!=='truck';$('#hGas').style.width=clamp(S.gas,0,100)+'%';
  $('#hEv').textContent='Squatch sign: '+S.ev;$('#hZone').textContent=lastZone;updHotbar();miniTop=$('#rcStack').getBoundingClientRect().bottom;document.documentElement.style.setProperty('--hudB',Math.round(Math.max($('#hudL').getBoundingClientRect().bottom,miniTop))+'px');
}
let hintCache='';
// touch, gun/camera/rod up: the A button itself says what it does, so skip the hint box
function aWord(l){return pov==='fp'&&fpKind==='aim'?(/^Out of|no ammo/.test(l)?'Empty':/^Hold to draw/.test(l)?'Draw':/release/i.test(l)?'Loose':'Fire'):fpKind==='cam'?'Snap':/cast/i.test(l)?'Cast':/reel/i.test(l)?'Reel':/Hold still/.test(l)?'Wait':/hook/i.test(l)?'Hook':l.replace(/[.!]+$/,'')}
function updHint(){const a=(!paused&&started)?getAction():null;const l=a&&a.label?a.label:'';
  if(isTouch){const bA=$('#bA'),fpA=pov==='fp'&&(fpKind==='aim'||fpKind==='cam'||fpKind==='fish')&&!!l,w=fpA?aWord(l):'A';if(bA.textContent!==w){bA.textContent=w;bA.style.fontSize=w.length>5?'15px':w.length>3?'19px':''}
    if(fpA){if(hintCache!==''){hintCache='';$('#hint').classList.remove('on')}return}}
  if(l===hintCache)return;hintCache=l;const h=$('#hint');h.innerHTML=l?`<em>${isTouch?'A':'Space'}</em> ${esc(l)}`:'';h.classList.toggle('on',!!l)}

/* ---------- no accidental zoom on phones ---------- */
// Mashing a button (chopping, reeling) reads as "double-tap to zoom" on phones. Game buttons all
// act on pointerdown, so cancelling the touch's default here costs nothing and stops the zoom.
for(const id of['touch','hotbar'])$('#'+id).addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
addEventListener('dblclick',e=>e.preventDefault());
// Pinch-zoom stays allowed outside the game view, so a zoomed-in page can always be pinched back out.
// If the page is zoomed in, try to snap it back on load, on return to the tab and after any zoom change.
{const vp=document.querySelector('meta[name=viewport]'),base=vp.content;let busy=0;
  const zoomed=()=>window.visualViewport&&visualViewport.scale>1.02;
  const unzoom=()=>{if(busy||!zoomed())return;busy=1;vp.content='width=device-width,initial-scale=1.0001,maximum-scale=1.0001';setTimeout(()=>{vp.content=base;busy=0},80)};
  if(window.visualViewport)visualViewport.addEventListener('resize',()=>setTimeout(unzoom,300));
  for(const ev of['load','pageshow','orientationchange'])addEventListener(ev,()=>setTimeout(unzoom,100));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(unzoom,100)});}
// iPhones ignore the viewport zoom lock. Two thumbs at once (joystick + action button) reads as a pinch,
// and fast taps as a double-tap, so block both while you're playing. On the title screen and in menus
// pinch still works, so a zoomed page can always be pinched back out.
{const playing=()=>started&&$('#modal').hidden;let lastEnd=0;
  document.addEventListener('touchmove',e=>{if(e.touches.length>1&&playing()&&e.cancelable)e.preventDefault()},{passive:false});
  for(const ev of['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,e=>{if(playing())e.preventDefault()},{passive:false});
  document.addEventListener('touchend',e=>{const now=Date.now(),onGame=e.target.closest&&e.target.closest('#c,#touch,#hotbar');if(onGame&&now-lastEnd<400&&playing()&&e.cancelable)e.preventDefault();lastEnd=onGame?now:0},{passive:false});}

// The X in the corner of every popup: closes it, or quits a game/shoot cleanly
$('#xBtn').addEventListener('click',()=>{sfx.click();const h=modalH||{};if(h._lock){if(h.quit)h.quit();return}closeModal()});
