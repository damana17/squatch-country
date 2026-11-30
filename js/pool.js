// Pool at the taverns: one proper table on the floor, and a choice of games on the same ball physics.
//  Quick race: sink more than a local in 6 shots.        Nine-ball: hit the lowest ball first, sink the 9 to win.
//  Bank pool: only balls that hit a rail first count.     Trick shots: three set-ups, sink the marked ball in the marked pocket.

/* ---------- Pool skill ----------
   Your hands get steadier and your eye gets better: less wobble in the stroke, a longer aim line,
   then the ghost ball, the object ball's path, and spin on the cue ball. */
SKILLS.push('Pool');
SKILL_PERKS.Pool=[[2,'Follow and draw: tap the top or bottom of the cue ball to put spin on it'],[3,'Ghost ball: see where the cue ball meets the object ball'],[4,'Steadier stroke'],[5,'See the path the object ball takes'],[6,'English: side spin off the rails'],[7,'See where the cue ball goes after contact'],[8,'Steadier stroke again'],[9,'Full-table aim line'],[10,'Dead steady: no wobble at all, and runs pay double']];
const poolLv=()=>lv('Pool');
/* ---------- the table on the tavern floor ---------- */
// Called for the top-left 'P' tile only; draws one horizontal table over the whole P block
function drawPoolTable(sc,x,y){
  let w=0,h=0;while(sc.rows[y][x+w]==='P')w++;while(sc.rows[y+h]&&sc.rows[y+h][x]==='P')h++;
  const W_=w*16,H_=h*16,tw=W_-1,th=Math.min(H_-4,W_*.56),ty=(H_-th)/2+1;
  SHD(W_/2,ty+th+.6,W_/2,1.6);
  for(const lx of[2.2,W_-3.2])for(const ly of[ty+th-1,ty+3])RR('#3a2414',lx,ly,1.2,3.2,.3,0);
  RR('#5a3420',.5,ty,tw,th,2.2);RR('#6e4228',1.2,ty+.6,tw-1.4,th-1.2,1.8,0);
  RR('#2e7a4a',3,ty+2.6,tw-5,th-5.2,.8,0);RR('rgba(255,255,255,.06)',3,ty+2.6,tw-5,(th-5.2)/2,.8,0);
  for(const[px,py]of[[3.2,ty+2.8],[W_/2,ty+2.4],[W_-3.2,ty+2.8],[3.2,ty+th-2.8],[W_/2,ty+th-2.4],[W_-3.2,ty+th-2.8]])E('#0d0d0d',px,py,1.2,1,0,0);
  for(let i=1;i<4;i++){E('#e8dcb0',W_*i/8,ty+1.3,.22,.22,0,0);E('#e8dcb0',W_*(i+4)/8,ty+1.3,.22,.22,0,0)}
  // racked triangle on the foot spot, cue ball on the head string, a cue stick resting on the rail
  const fx=W_*.7,fy=ty+th/2,col=['#e8c030','#2a5ad8','#d8402a','#7a3aa8','#e8802a','#2a8a4a','#111','#8a2a2a','#e8c030','#2a5ad8'];let n=0;
  for(let r=0;r<4;r++)for(let i=0;i<=r;i++)E(col[n++%col.length],fx+r*1.15,fy+(i-r/2)*1.25,.62,.62,0,0);
  E('#f8f6f0',W_*.28,fy,.62,.62,0,0);LN('#d8b070',.45,[[W_*.1,ty+th-1.6],[W_*.62,ty+th-3.4]]);LN('#2a2a2a',.45,[[W_*.1,ty+th-1.6],[W_*.2,ty+th-2]]);
}

/* ---------- picking a game ---------- */
const POOL_MODES=[
  ['race','Quick race',5,10,'Sink more balls than a local in 6 shots.'],
  ['nine','Nine-ball',10,25,'Always hit the lowest ball first. Sink the 9 legally in 10 shots to win.'],
  ['bank','Bank pool',5,15,'Only balls that bounce off a rail before droppin\' count. Sink 3 in 8 shots.'],
  ['trick','Trick shots',3,0,'Three set-ups. Sink the gold-ringed ball in the marked pocket. $8 a make, $10 bonus for all three.']
];
function poolMenu(){
  let h=`<h2>Pool table</h2><p class=sub>Quarters stacked on the rail. Somebody always thinks they\'re a hustler. You have $${S.money}.${buzz>=2?' You\'re a few in; your aim\'s gonna wobble.':''}</p>`;
  h+=POOL_MODES.map(([id,n,fee,win,d])=>`<div class=row><div><b>${n}</b><small>${esc(d)}${win?` Win $${win}.`:''}</small></div><div class=r><span class=price>$${fee}</span><button class=btn data-a=play data-v=${id} ${S.money<fee?'disabled':''}>Play</button></div></div>`).join('');
  h+='<div class=btns><button class="btn hot" data-a=close>Walk away</button></div>';
  openModal(h,{play:id=>poolRun(id)});
}

/* ---------- the game ---------- */
function poolRun(mode){
  const M=POOL_MODES.find(m=>m[0]===mode);if(S.money<M[2])return toast(`$${M[2]} to play.`);S.money-=M[2];S.time+=20;
  const opp=pick(['Dusty','Old Earl','a trucker named Gus','Lou','Hank\'s nephew','a logger named Swede']),oppScore=2+Math.floor(rnd()*3);
  const Wt=300,Ht=470,rl=18,br=8.5,P=[[rl,rl],[Wt-rl,rl],[rl,Ht/2],[Wt-rl,Ht/2],[rl,Ht-rl],[Wt-rl,Ht-rl]];
  const NUM={1:'#e8c030',2:'#2a5ad8',3:'#d8402a',4:'#7a3aa8',5:'#e8802a',6:'#2a8a4a',7:'#8a2a2a',8:'#111',9:'#e8c030'};
  const ball=(x,y,n,extra)=>Object.assign({x,y,vx:0,vy:0,n,c:n?NUM[n]:'#f8f6f0',cue:!n,stripe:n===9},extra||{});
  let balls=[ball(Wt/2,Ht*.75,0)],shots=mode==='nine'?10:mode==='bank'?8:mode==='trick'?1:6,score=0,msg='',trick=0,tricksMade=0,target=null,firstHit=null,run=true,drag=null,moving=false,last=performance.now();
  const rackRace=()=>{let n=1;for(let r=0;r<4&&n<=7;r++)for(let i=0;i<=r&&n<=7;i++)balls.push(ball(Wt/2+(i-r/2)*br*2.05,Ht*.28-r*br*1.8,n++))};
  const rackNine=()=>{const rows=[1,2,3,2,1];let k=0;const order=[1,2,3,4,9,5,6,7,8];for(let r=0;r<5;r++)for(let i=0;i<rows[r];i++){balls.push(ball(Wt/2+(i-(rows[r]-1)/2)*br*2.05,Ht*.3-r*br*1.8,order[k++]))}};
  const TRICKS=[{cue:[142,211],obj:[[230,90,1,1]],pocket:1,name:'Straight in'},{cue:[90,330],obj:[[200,150,3,1]],pocket:1,name:'The cut'},{cue:[223,289],obj:[[133,169,5,0],[78,98,6,1]],pocket:0,name:'The combo'}];
  const setTrick=()=>{const T_=TRICKS[trick];balls=[ball(T_.cue[0],T_.cue[1],0)];for(const[x,y,n,t]of T_.obj)balls.push(ball(x,y,n,{target:!!t}));target=T_.pocket;shots=1;msg=`${T_.name}: sink the ringed ball in the marked pocket.`};
  if(mode==='nine')rackNine();else if(mode==='trick')setTrick();else rackRace();
  const lowest=()=>Math.min(...balls.filter(b=>!b.out&&!b.cue).map(b=>b.n));
  openModal(`<h2>${M[1]}</h2><p class=sub>${esc(M[4])}${mode==='race'||mode==='bank'?` Beat ${esc(opp)}: ${mode==='bank'?3:oppScore+1}.`:''} Drag back from anywhere to aim, let go to shoot.</p><canvas id=pool width=${Wt} height=${Ht} style="width:100%;max-width:330px;display:block;margin:0 auto;touch-action:none;border-radius:6px"></canvas><p id=pinfo class=sub></p>${poolLv()>=2?`<div style="display:flex;align-items:center;gap:10px;justify-content:center"><canvas id=spinc width=60 height=60 style="width:60px;height:60px;touch-action:none;cursor:pointer"></canvas><small id=spint>Tap the ball for spin</small></div>`:''}<div class=btns><button class=btn data-a=quit>Quit</button></div>`,{_lock:1,quit:()=>{run=false;closeModal();toast('You walked away from the table.')}});
  const spin={x:0,y:0};
  const c=$('#pool'),g=c.getContext('2d'),sc_=$('#spinc');
  const drawSpin=()=>{if(!sc_)return;const q=sc_.getContext('2d');q.clearRect(0,0,60,60);q.fillStyle='#f8f6f0';q.beginPath();q.arc(30,30,26,0,6.3);q.fill();q.strokeStyle='#999';q.lineWidth=1;q.beginPath();q.moveTo(30,6);q.lineTo(30,54);q.moveTo(6,30);q.lineTo(54,30);q.stroke();q.fillStyle='#c0282a';q.beginPath();q.arc(30+spin.x*20,30-spin.y*20,5,0,6.3);q.fill();
    const t=[spin.y>.2?'follow':spin.y<-.2?'draw':'',spin.x>.2?'right English':spin.x<-.2?'left English':''].filter(Boolean).join(', ');$('#spint').textContent=t?`Spin: ${t}`:'Center ball. Tap for spin.'};
  if(sc_){sc_.addEventListener('pointerdown',e=>{const r=sc_.getBoundingClientRect();let x=((e.clientX-r.left)/r.width*60-30)/20,y=-((e.clientY-r.top)/r.height*60-30)/20;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}if(poolLv()<6)x=0;spin.x=Math.abs(x)<.15?0:x;spin.y=Math.abs(y)<.15?0:y;drawSpin()});drawSpin()}
  const info=()=>{const e=$('#pinfo');if(!e)return;e.textContent=mode==='trick'?`Shot ${trick+1} of 3 · Made ${tricksMade}${msg?' · '+msg:''}`:`Shots left: ${shots} · ${mode==='nine'?`Lowest ball: ${balls.some(b=>!b.out&&!b.cue)?lowest():'-'}`:mode==='bank'?`Banks: ${score}`:`Sunk: ${score}`}${msg?' · '+msg:''}`};info();
  const pos=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*Wt/r.width,y:(e.clientY-r.top)*Ht/r.height}};
  c.addEventListener('pointerdown',e=>{if(moving||shots<=0)return;c.setPointerCapture(e.pointerId);drag={s:pos(e),e:pos(e)}});
  c.addEventListener('pointermove',e=>{if(drag)drag.e=pos(e)});
  c.addEventListener('pointerup',()=>{if(!drag)return;const dx=drag.s.x-drag.e.x,dy=drag.s.y-drag.e.y,L=Math.hypot(dx,dy);drag=null;if(L<6)return;const lvl=poolLv(),w=(buzz>=2?(buzz-1)*.05:0)+.03*Math.max(0,1-(lvl-1)/9)*(lvl>=8?.4:lvl>=4?.7:1),a=Math.atan2(dy,dx)+rr(-w,w),pw=Math.min(L,140)/140*22;const cb=balls[0];cb.vx=Math.cos(a)*pw;cb.vy=Math.sin(a)*pw;cb.spin={x:spin.x,y:spin.y,live:1,dx:Math.cos(a),dy:Math.sin(a)};potted=0;for(const b of balls)b.cush=0;firstHit=null;if(mode==='nine')nineLow=lowest();shots--;moving=true;msg='';sfx.click();info()});
  const pocketed=(b,pi)=>{b.out=1;b.vx=b.vy=0;sfx.pick();
    if(b.cue){msg='Scratch!';if(mode==='race')score=Math.max(0,score-1);return}
    potted++;xp('Pool',3);
    if(mode==='race')score++;
    else if(mode==='bank'){if(b.cush){score++;msg='Bank!'}else msg='No bank. Doesn\'t count.'}
    else if(mode==='trick'){if(b.target&&pi===target)b.made=1}
    else if(mode==='nine'&&b.n===9)b.nineDown=1;
    info()};
  const step=dt=>{const k=dt*60;for(const b of balls){if(b.out)continue;b.x+=b.vx*k*.5;b.y+=b.vy*k*.5;const f=Math.pow(.985,k);b.vx*=f;b.vy*=f;if(Math.hypot(b.vx,b.vy)<.05){b.vx=b.vy=0}
      const sp=Math.hypot(b.vx,b.vy),eng=b.cue&&b.spin&&b.spin.x?b.spin.x*sp*.3:0,rail=()=>{if(eng){const t=b.spin.x;b.vx+=-b.vy/Math.max(sp,.01)*eng;b.vy+=b.vx/Math.max(sp,.01)*eng;b.spin.x=t*.5}};if(b.x<rl+br){rail();b.x=rl+br;b.vx=-b.vx*.8;if(sp>.3)b.cush=1}if(b.x>Wt-rl-br){rail();b.x=Wt-rl-br;b.vx=-b.vx*.8;if(sp>.3)b.cush=1}if(b.y<rl+br){rail();b.y=rl+br;b.vy=-b.vy*.8;if(sp>.3)b.cush=1}if(b.y>Ht-rl-br){rail();b.y=Ht-rl-br;b.vy=-b.vy*.8;if(sp>.3)b.cush=1}
      P.forEach(([px,py],pi)=>{if(!b.out&&Math.hypot(b.x-px,b.y-py)<14)pocketed(b,pi)})}
    for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){const a=balls[i],b=balls[j];if(a.out||b.out)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<br*2&&d>0){const cueHit=(a.cue||b.cue)&&firstHit===null;if(cueHit)firstHit=a.cue?b.n:a.n;const nx=dx/d,ny=dy/d,ov=br*2-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const rv=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(rv>0){a.vx-=rv*nx;a.vy-=rv*ny;b.vx+=rv*nx;b.vy+=rv*ny;if(rv>1)tone(900,.03,'triangle',.03);const c_=a.cue?a:b.cue?b:null;if(cueHit&&c_&&c_.spin&&c_.spin.live){c_.spin.live=0;c_.vx+=c_.spin.dx*c_.spin.y*rv*.75;c_.vy+=c_.spin.dy*c_.spin.y*rv*.75}}}}};
  const draw=()=>{g.fillStyle='#4a2e1a';g.fillRect(0,0,Wt,Ht);g.fillStyle='#2e7a4a';g.fillRect(rl,rl,Wt-rl*2,Ht-rl*2);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(rl,rl,Wt-rl*2,(Ht-rl*2)/2);
    P.forEach(([px,py],pi)=>{g.fillStyle='#111';g.beginPath();g.arc(px,py,12,0,6.3);g.fill();if(mode==='trick'&&pi===target){g.strokeStyle='#f3dc8f';g.lineWidth=3;g.beginPath();g.arc(px,py,15,0,6.3);g.stroke()}});
    g.strokeStyle='rgba(255,255,255,.15)';g.lineWidth=1;g.beginPath();g.moveTo(rl,Ht*.75);g.lineTo(Wt-rl,Ht*.75);g.stroke();
    const cb=balls[0];
    if(drag&&!cb.out){const dx=drag.s.x-drag.e.x,dy=drag.s.y-drag.e.y,L=Math.min(Math.hypot(dx,dy),140),a=Math.atan2(dy,dx);poolGuide(g,cb,a,balls,br,Wt,Ht,rl,spin);g.strokeStyle='#d8b070';g.lineWidth=5;g.beginPath();g.moveTo(cb.x-Math.cos(a)*(14+L*.5),cb.y-Math.sin(a)*(14+L*.5));g.lineTo(cb.x-Math.cos(a)*(150+L*.5),cb.y-Math.sin(a)*(150+L*.5));g.stroke();g.fillStyle='rgba(243,220,143,.9)';g.fillRect(10,Ht-8,(Wt-20)*L/140,4)}
    for(const b of balls){if(b.out)continue;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.arc(b.x+1.5,b.y+2,br,0,6.3);g.fill();
      if(b.stripe){g.fillStyle='#f8f6f0';g.beginPath();g.arc(b.x,b.y,br,0,6.3);g.fill();g.save();g.beginPath();g.arc(b.x,b.y,br,0,6.3);g.clip();g.fillStyle=b.c;g.fillRect(b.x-br,b.y-br*.5,br*2,br);g.restore()}
      else{g.fillStyle=b.c;g.beginPath();g.arc(b.x,b.y,br,0,6.3);g.fill()}
      if(b.n){g.fillStyle='#f8f6f0';g.beginPath();g.arc(b.x,b.y,4,0,6.3);g.fill();g.fillStyle='#111';g.font="bold 6px sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(b.n,b.x,b.y+.3)}
      if(b.target){g.strokeStyle='#f3dc8f';g.lineWidth=2;g.beginPath();g.arc(b.x,b.y,br+3,0,6.3);g.stroke()}
      g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(b.x-2.5,b.y-2.5,2.2,0,6.3);g.fill()}};
  const finish=(title,text,pay,good)=>{run=false;if(pay)S.money+=pay;if(good){addRep(TOWN_OF[S.scene],3);xp('Charm',8);xp('Pool',15)}else xp('Pool',4);closeModal();say(title,text)};
  // after the balls stop: apply each game's rules
  const settle=()=>{const cb=balls[0];if(mode!=='trick'){if(potted>0&&!cb.out){streak++;if(streak>=3){const bonus=poolLv()>=10?6:3;S.money+=bonus;msg=(msg?msg+' ':'')+`Run of ${streak}! +$${bonus}`}}else streak=0}
    if(mode==='nine'){const nine=balls.find(b=>b.n===9);const legal=firstHit!==null&&firstHit===nineLow;
      if(!legal||cb.out){if(!legal)msg=firstHit===null?'Foul: hit nothin\'.':`Foul: hit the ${firstHit} first, needed the ${nineLow}.`;if(nine.nineDown){nine.out=0;nine.nineDown=0;nine.x=Wt/2;nine.y=Ht*.3;msg+=' The 9 comes back up.'}}
      else if(nine.nineDown)return finish('Nine-ball!',`You drop the 9 on a legal hit. ${opp} slaps a twenty and a five on the rail. +$25.`,25,1)}
    if(cb.out){cb.out=0;cb.x=Wt/2;cb.y=Ht*.75}
    if(mode==='trick'){const T_=balls.find(b=>b.target),ok=T_&&T_.made&&!msg.startsWith('Scratch');if(ok){tricksMade++;S.money+=8}msg=ok?'Made it! +$8':'Missed.';trick++;
      if(trick>=TRICKS.length){const bonus=tricksMade===3?10:0;return finish('Trick shots',`You made ${tricksMade} of 3.${bonus?' The whole bar cheers. +$10 bonus.':''}`,bonus,tricksMade>=2)}
      setTimeout(()=>{setTrick();info()},700);return}
    if(mode==='nine'&&shots<=0)return finish('Nine-ball','Out of shots and the 9\'s still on the table. You lose your ten.',0,0);
    if((mode==='race'||mode==='bank')&&(shots<=0||balls.slice(1).every(b=>b.out))){const need=mode==='bank'?3:oppScore+1,win=score>=need;
      return finish(M[1],mode==='bank'?`${score} bank${score===1?'':'s'}. ${win?'You win $15!':'Not enough. You lose your five.'}`:`You sank ${score}. ${opp} sank ${oppScore}. ${win?'You win $10!':score===oppScore?'Push. You get your five back.':'You lose your five bucks.'}`,win?M[3]:mode==='race'&&score===oppScore?5:0,win)}
    info()};
  let nineLow=1,potted=0,streak=0;
  const tick=now=>{if(!run)return;const dt=Math.min(.033,(now-last)/1000);last=now;for(let i=0;i<4;i++)step(dt/4);
    if(moving&&balls.every(b=>b.out||(!b.vx&&!b.vy))){moving=false;settle();if(!run)return}
    draw();requestAnimationFrame(tick)};
  nineLow=lowest();requestAnimationFrame(tick);
}

// The aim guide: a short line for a beginner, then the ghost ball, the object ball's path, and the cue's path after contact
function poolGuide(g,cb,a,balls,br,Wt,Ht,rl,spin){
  const lvl=poolLv(),len=lvl>=9?600:60+lvl*24,dx=Math.cos(a),dy=Math.sin(a);
  let hit=null,ht=len;for(const b of balls){if(b.out||b.cue)continue;const ox=b.x-cb.x,oy=b.y-cb.y,t=ox*dx+oy*dy;if(t<=0)continue;const px=ox-t*dx,py=oy-t*dy,d2=px*px+py*py;if(d2>4*br*br)continue;const tt=t-Math.sqrt(4*br*br-d2);if(tt<ht){ht=tt;hit=b}}
  g.setLineDash([4,5]);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.5;g.beginPath();g.moveTo(cb.x,cb.y);g.lineTo(cb.x+dx*ht,cb.y+dy*ht);g.stroke();g.setLineDash([]);
  if(!hit||lvl<3)return;const gx=cb.x+dx*ht,gy=cb.y+dy*ht;g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.2;g.beginPath();g.arc(gx,gy,br,0,6.3);g.stroke();
  const nx=(hit.x-gx)/(2*br),ny=(hit.y-gy)/(2*br);
  if(lvl>=5){g.strokeStyle='rgba(243,220,143,.85)';g.lineWidth=2;g.beginPath();g.moveTo(hit.x,hit.y);g.lineTo(hit.x+nx*(50+lvl*8),hit.y+ny*(50+lvl*8));g.stroke()}
  if(lvl>=7){const dot=dx*nx+dy*ny;let cx=dx-dot*nx,cy=dy-dot*ny;cx+=dx*spin.y*dot*.75;cy+=dy*spin.y*dot*.75;const m=Math.hypot(cx,cy)||1;g.setLineDash([2,4]);g.strokeStyle='rgba(180,220,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(gx,gy);g.lineTo(gx+cx/m*60,gy+cy/m*60);g.stroke();g.setLineDash([])}}
