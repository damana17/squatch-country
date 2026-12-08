// Bar games
/* ---------- bar games ---------- */
function poolGame(){
  if(S.money<5)return toast('Five bucks to play.');S.money-=5;S.time+=20;
  const opp=pick(['Dusty','Old Earl','a trucker named Gus','Lou']),oppScore=2+Math.floor(rnd()*3);
  openModal(`<h2>Eight-ball, sort of</h2><p class=sub>Sink more than ${esc(opp)} did (${oppScore}) in 6 shots. Drag back from anywhere to aim, let go to shoot.</p><canvas id=pool width=300 height=470 style="width:100%;max-width:330px;display:block;margin:0 auto;touch-action:none;border-radius:6px"></canvas><p id=pinfo class=sub></p><div class=btns><button class=btn data-a=quit>Quit</button></div>`,{_lock:1,quit:()=>{run=false;closeModal();toast('You walked away from the table.')}});
  const c=$('#pool'),g=c.getContext('2d'),Wt=300,Ht=470,rl=18,br=8.5,P=[[rl,rl],[Wt-rl,rl],[rl,Ht/2],[Wt-rl,Ht/2],[rl,Ht-rl],[Wt-rl,Ht-rl]];
  const cols=['#e8c030','#2a5ad8','#d8402a','#7a3aa8','#e8802a','#2a8a4a','#8a2a2a'];
  const balls=[{x:Wt/2,y:Ht*.75,vx:0,vy:0,c:'#f8f6f0',cue:1}];let n=0;for(let r=0;r<4&&n<7;r++)for(let i=0;i<=r&&n<7;i++){balls.push({x:Wt/2+(i-r/2)*br*2.05,y:Ht*.28-r*br*1.8,vx:0,vy:0,c:cols[n++]})}
  let shots=6,score=0,drag=null,moving=false,run=true,last=performance.now(),msg='';
  const info=()=>{$('#pinfo').textContent=`Shots left: ${shots} · Sunk: ${score}${msg?' · '+msg:''}`};info();
  const pos=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*Wt/r.width,y:(e.clientY-r.top)*Ht/r.height}};
  c.addEventListener('pointerdown',e=>{if(moving||shots<=0)return;c.setPointerCapture(e.pointerId);drag={s:pos(e),e:pos(e)}});
  c.addEventListener('pointermove',e=>{if(drag)drag.e=pos(e)});
  c.addEventListener('pointerup',e=>{if(!drag)return;const dx=drag.s.x-drag.e.x,dy=drag.s.y-drag.e.y,L=Math.hypot(dx,dy);drag=null;if(L<6)return;const w=buzz>=2?(buzz-1)*.05:0,a=Math.atan2(dy,dx)+rr(-w,w),pw=Math.min(L,140)/140*22;const cb=balls[0];cb.vx=Math.cos(a)*pw;cb.vy=Math.sin(a)*pw;shots--;moving=true;msg='';sfx.click();info()});
  const end=()=>{run=false;const win=score>oppScore,tie=score===oppScore;if(win){S.money+=10;addRep(TOWN_OF[S.scene],3);xp('Charm',6)}else if(tie)S.money+=5;closeModal();say('Pool',`You sank ${score}. ${opp} sank ${oppScore}. ${win?'You win $10!':tie?'Push. You get your five back.':'You lose your five bucks.'}`)};
  const step=dt=>{const k=dt*60;for(const b of balls){if(b.out)continue;b.x+=b.vx*k*.5;b.y+=b.vy*k*.5;const f=Math.pow(.985,k);b.vx*=f;b.vy*=f;if(Math.hypot(b.vx,b.vy)<.05){b.vx=b.vy=0}
      if(b.x<rl+br){b.x=rl+br;b.vx=-b.vx*.8}if(b.x>Wt-rl-br){b.x=Wt-rl-br;b.vx=-b.vx*.8}if(b.y<rl+br){b.y=rl+br;b.vy=-b.vy*.8}if(b.y>Ht-rl-br){b.y=Ht-rl-br;b.vy=-b.vy*.8}
      for(const[px,py]of P)if(Math.hypot(b.x-px,b.y-py)<14){b.out=1;b.vx=b.vy=0;sfx.pick();if(b.cue){msg='Scratch!';score=Math.max(0,score-1)}else score++;info()}}
    for(let i=0;i<balls.length;i++)for(let j=i+1;j<balls.length;j++){const a=balls[i],b=balls[j];if(a.out||b.out)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<br*2&&d>0){const nx=dx/d,ny=dy/d,ov=br*2-d;a.x-=nx*ov/2;a.y-=ny*ov/2;b.x+=nx*ov/2;b.y+=ny*ov/2;const rv=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(rv>0){a.vx-=rv*nx;a.vy-=rv*ny;b.vx+=rv*nx;b.vy+=rv*ny;if(rv>1)tone(900,.03,'triangle',.03)}}}};
  const draw=()=>{g.fillStyle='#4a2e1a';g.fillRect(0,0,Wt,Ht);g.fillStyle='#2e7a4a';g.fillRect(rl,rl,Wt-rl*2,Ht-rl*2);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(rl,rl,Wt-rl*2,(Ht-rl*2)/2);
    g.fillStyle='#111';for(const[px,py]of P){g.beginPath();g.arc(px,py,12,0,6.3);g.fill()}
    g.strokeStyle='rgba(255,255,255,.15)';g.beginPath();g.moveTo(rl,Ht*.75);g.lineTo(Wt-rl,Ht*.75);g.stroke();
    const cb=balls[0];
    if(drag&&!cb.out){const dx=drag.s.x-drag.e.x,dy=drag.s.y-drag.e.y,L=Math.min(Math.hypot(dx,dy),140),a=Math.atan2(dy,dx);g.setLineDash([4,5]);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.5;g.beginPath();g.moveTo(cb.x,cb.y);g.lineTo(cb.x+Math.cos(a)*260,cb.y+Math.sin(a)*260);g.stroke();g.setLineDash([]);g.strokeStyle='#d8b070';g.lineWidth=5;g.beginPath();g.moveTo(cb.x-Math.cos(a)*(14+L*.5),cb.y-Math.sin(a)*(14+L*.5));g.lineTo(cb.x-Math.cos(a)*(150+L*.5),cb.y-Math.sin(a)*(150+L*.5));g.stroke();g.fillStyle='rgba(243,220,143,.9)';g.fillRect(10,Ht-8,(Wt-20)*L/140,4)}
    for(const b of balls){if(b.out)continue;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.arc(b.x+1.5,b.y+2,br,0,6.3);g.fill();g.fillStyle=b.c;g.beginPath();g.arc(b.x,b.y,br,0,6.3);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(b.x-2.5,b.y-2.5,2.4,0,6.3);g.fill()}};
  const tick=now=>{if(!run)return;const dt=Math.min(.033,(now-last)/1000);last=now;for(let i=0;i<4;i++)step(dt/4);
    if(moving&&balls.every(b=>b.out||(!b.vx&&!b.vy))){moving=false;const cb=balls[0];if(cb.out){cb.out=0;cb.x=Wt/2;cb.y=Ht*.75}if(shots<=0||balls.slice(1).every(b=>b.out)){draw();setTimeout(end,500);return}}
    draw();requestAnimationFrame(tick)};requestAnimationFrame(tick);
}
function armGame(){
  if(S.money<10)return toast('Ten bucks to play.');S.money-=10;
  const opp=pick([['Dusty',1],['a guy named Moose',1.35],['a lady from the mill',1.15],['Old Earl',.8]]),str=opp[1];
  openModal(`<h2>Arm wrestlin'</h2><p class=sub>Versus ${esc(opp[0])}. Tap PULL as fast as you can. Pin their arm to win $25.</p><canvas id=arm width=300 height=200 style="width:100%;max-width:330px;display:block;margin:0 auto;border-radius:6px"></canvas><div class=btns><button class="btn hot" id=pull style="font-size:22px;padding:16px 40px;touch-action:manipulation">PULL!</button></div>`,{_lock:1});
  const c=$('#arm'),g=c.getContext('2d');let v=0,t=0,run=true,last=performance.now(),go=false,cd=2.2,surge=0;
  const me=.11*(1+.04*(lv('Outdoors')+lv('Woodcraft')+lv('Hunting')-3))*(buzz>=3?.8:1);
  const tap=()=>{if(!go)return;v+=me*(.8+rnd()*.4);tone(140+v*60,.04,'square',.03)};
  $('#pull').addEventListener('pointerdown',e=>{e.preventDefault();tap()});
  const kd=e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)tap()}};addEventListener('keydown',kd);
  const finish=win=>{run=false;removeEventListener('keydown',kd);if(win){S.money+=25;addRep(TOWN_OF[S.scene],4);xp('Charm',8);xp('Outdoors',6)}closeModal();say('Arm wrestlin\'',win?`You slam ${opp[0]}'s arm to the bar. The whole place hollers. +$25.`:'Your arm hits the bar like a dropped trout. -$10 and a sore elbow.')};
  const draw=()=>{g.fillStyle='#5e4028';g.fillRect(0,0,300,200);g.fillStyle='#7a5434';g.fillRect(0,130,300,70);g.fillStyle='#3a2412';g.fillRect(0,128,300,4);
    const ang=-v*1.15,px=150,py=128;
    // forearms from elbows
    const hx=px+Math.sin(ang)*70,hy=py-Math.cos(ang)*70;
    g.lineCap='round';g.strokeStyle='#d8a07a';g.lineWidth=22;g.beginPath();g.moveTo(px-28,py+4);g.lineTo(hx-4,hy+6);g.stroke();
    g.strokeStyle='#b8805a';g.beginPath();g.moveTo(px+28,py+4);g.lineTo(hx+4,hy+6);g.stroke();
    g.strokeStyle='#b4352c';g.lineWidth=26;g.beginPath();g.moveTo(px-28,py+4);g.lineTo(px-60,py+40);g.stroke();g.strokeStyle='#3a5a8a';g.beginPath();g.moveTo(px+28,py+4);g.lineTo(px+60,py+40);g.stroke();
    g.fillStyle='#c8906a';g.beginPath();g.arc(hx,hy,15,0,6.3);g.fill();
    g.fillStyle='#f3dc8f';g.font="14px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='left';g.fillText('YOU',12,22);g.textAlign='right';g.fillText(opp[0].toUpperCase().slice(0,14),288,22);
    g.fillStyle='#2e1c0d';g.fillRect(40,34,220,10);g.fillStyle=v>0?'#8bc34a':'#e05030';const m=150+v*110;g.fillRect(Math.min(150,m),34,Math.abs(m-150),10);g.fillStyle='#f3dc8f';g.fillRect(149,31,2,16);
    if(!go){g.textAlign='center';g.font="28px 'Alfa Slab One',serif";g.fillStyle='#fff3c0';g.fillText(cd>1.4?'Ready...':cd>.6?'Set...':'GO!',150,95)}};
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    if(!go){cd-=dt;if(cd<=0)go=true}else{t+=dt;surge-=dt;if(surge<-rr(1,2.5))surge=rr(.3,.7);v-=dt*(.34+(surge>0?.4:0))*str*(1+t*.03);if(v>=1)return finish(true);if(v<=-1)return finish(false)}
    draw();requestAnimationFrame(tick)};requestAnimationFrame(tick);
}

const DARTN=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
// Darts: flick to throw. Swipe up from the bottom of the board area (finger or mouse).
//  Which way you swipe steers left and right. How hard you swipe sets the height: soft throws drop low, hard ones fly high.
//  A wobbly swipe sprays the dart. Steadier hands (Hunting) tighten the spread, and from Hunting 4 you see where it's headed.
function dartsGame(){
  if(S.money<3)return toast('Three bucks for darts.');S.money-=3;S.time+=15;
  const opp=pick(['Hank','Old Earl','Lou','a trucker named Gus']),target=Math.round(rr(110,190));
  const W_=300,H_=430,C=150,CY=135,Rb=110,S0=1300,lvH=lv('Hunting');
  openModal(`<h2>Darts</h2><p class=sub>Nine darts. Beat ${esc(opp)}'s ${target}. Flick up from the bottom to throw: the direction aims, the speed sets the height (harder flies higher).${buzz>=2?' You\'ve had a few. Your hand\'s shaky.':''}</p><canvas id=dart width=${W_} height=${H_} style="width:100%;max-width:330px;display:block;margin:0 auto;touch-action:none;border-radius:6px;cursor:grab"></canvas><p id=dinfo class=sub></p>`,{_lock:1});
  const c=$('#dart'),g=c.getContext('2d');let darts=[],fly=null,run=true,last=performance.now(),total=0,lastMsg='',t=0;
  const spread=(6+(buzz>=2?buzz*4:0))*Math.max(.35,1-.07*(lvH-1));
  const info=()=>{$('#dinfo').textContent=`Darts left: ${9-darts.length-(fly?1:0)} · Score: ${total}${lastMsg?' · '+lastMsg:''}`};info();
  const scoreAt=(x,y)=>{const dx=x-C,dy=y-CY,r=Math.hypot(dx,dy)/Rb;if(r<.05)return[50,'Bullseye!'];if(r<.12)return[25,'Outer bull'];if(r>1)return[0,'Missed the board'];let a=Math.atan2(dx,-dy)*180/Math.PI;a=(a+360+9)%360;const n=DARTN[Math.floor(a/18)];if(r>.58&&r<.65)return[n*3,'Triple '+n];if(r>.93)return[n*2,'Double '+n];return[n,''+n]};
  const pos=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*W_/r.width,y:(e.clientY-r.top)*H_/r.height,t:performance.now()/1000}};
  // where a flick lands: direction steers x, upward speed sets y
  const landing=(pts)=>{if(pts.length<2)return null;const e=pts[pts.length-1];let k=pts.length-1;while(k>0&&e.t-pts[k-1].t<.12)k--;const s=pts[Math.max(0,k-1)],dt=Math.max(.016,e.t-s.t),vx=(e.x-s.x)/dt,vy=(e.y-s.y)/dt;
    if(vy>-250)return{soft:true};const up=-vy,x=C+(vx/up)*230+(pts[0].x-C)*.25,y=CY+clamp((S0-up)/S0,-1,1.2)*170;
    // wobble: how far the swipe strays from a straight line
    const a=pts[0],L=Math.hypot(e.x-a.x,e.y-a.y)||1;let dev=0;for(const q of pts)dev=Math.max(dev,Math.abs((q.x-a.x)*(e.y-a.y)-(q.y-a.y)*(e.x-a.x))/L);
    return{x,y,up,dev}};
  let pts=null;
  c.addEventListener('pointerdown',e=>{if(!run||fly||darts.length>=9)return;const q=pos(e);if(q.y<H_*.62)return;e.preventDefault();c.setPointerCapture(e.pointerId);pts=[q]});
  c.addEventListener('pointermove',e=>{if(pts){pts.push(pos(e));if(pts.length>40)pts.shift()}});
  const release=()=>{if(!pts)return;const L_=landing(pts),from=pts[pts.length-1];pts=null;if(!L_)return;
    if(L_.soft){lastMsg='Too soft. Flick it up, quick.';info();return}
    const err=spread+L_.dev*.35,x=L_.x+(rnd()+rnd()-1)*err,y=L_.y+(rnd()+rnd()-1)*err;
    fly={x0:from.x,y0:from.y,x,y,f:0,speed:L_.up};tone(420,.04,'triangle',.03)};
  c.addEventListener('pointerup',release);c.addEventListener('pointercancel',()=>{pts=null});
  const land=()=>{const{x,y,speed}=fly;fly=null;const[sc,m]=scoreAt(x,y);darts.push({x,y});total+=sc;const hint=speed<S0*.8?' (a touch soft)':speed>S0*1.25?' (a touch hard)':'';lastMsg=m+hint;tone(sc?600:200,.05,'triangle',.05);info();
    if(darts.length>=9)setTimeout(()=>{run=false;const win=total>target;if(win){S.money+=8;addRep(TOWN_OF[S.scene],3);xp('Charm',5)}xp('Hunting',2);closeModal();say('Darts',`You scored ${total}. ${opp} had ${target}. ${win?'You win $8!':'Pay up. You\'re out three bucks.'}`)},700)};
  const dartAt=(x,y,s,ang)=>{g.save();g.translate(x,y);g.rotate(ang||0);g.scale(s,s);g.strokeStyle='#e8e8e8';g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(7,10);g.stroke();g.fillStyle='#e05030';g.beginPath();g.moveTo(7,10);g.lineTo(12,11);g.lineTo(8,15);g.fill();g.fillStyle='#222';g.beginPath();g.arc(0,0,1.6,0,6.3);g.fill();g.restore()};
  const draw=()=>{g.fillStyle='#3a2a1c';g.fillRect(0,0,W_,H_);for(let y=0;y<H_;y+=24){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,y,W_,2)}
    g.fillStyle='#111';g.beginPath();g.arc(C,CY,Rb+18,0,6.3);g.fill();
    for(let i=0;i<20;i++){const a0=(i*18-9-90)*Math.PI/180,a1=a0+Math.PI/10;const ring=(r0,r1,col)=>{g.fillStyle=col;g.beginPath();g.arc(C,CY,r1,a0,a1);g.arc(C,CY,r0,a1,a0,true);g.closePath();g.fill()};const dk=i%2===0;ring(0,Rb,dk?'#1a1a1a':'#efe6c8');ring(Rb*.58,Rb*.65,dk?'#c8302a':'#2a8a4a');ring(Rb*.93,Rb,dk?'#c8302a':'#2a8a4a');g.fillStyle='#f3dc8f';g.font='bold 12px sans-serif';g.textAlign='center';g.textBaseline='middle';const am=a0+Math.PI/20;g.fillText(DARTN[i],C+Math.cos(am)*(Rb+10),CY+Math.sin(am)*(Rb+10))}
    g.fillStyle='#2a8a4a';g.beginPath();g.arc(C,CY,Rb*.12,0,6.3);g.fill();g.fillStyle='#c8302a';g.beginPath();g.arc(C,CY,Rb*.05,0,6.3);g.fill();
    for(const d of darts)dartAt(d.x,d.y,1);
    // the throwing line and the dart in your hand
    g.strokeStyle='rgba(243,220,143,.35)';g.setLineDash([6,6]);g.beginPath();g.moveTo(10,H_*.62);g.lineTo(W_-10,H_*.62);g.stroke();g.setLineDash([]);
    if(run&&!fly&&darts.length<9){if(!pts){const bob=Math.sin(t*3)*3;dartAt(C,H_-60+bob,2.2,-.6);g.fillStyle='rgba(243,220,143,.6)';g.font="12px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='center';g.fillText('Flick up to throw',C,H_-14)}
      else{const q=pts[pts.length-1];dartAt(q.x,q.y,2.2,-.6);g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=3;g.beginPath();g.moveTo(pts[0].x,pts[0].y);for(const p_ of pts)g.lineTo(p_.x,p_.y);g.stroke();
        if(lvH>=4){const L_=landing(pts);if(L_&&!L_.soft){const r=spread*1.4;g.strokeStyle='rgba(255,240,180,.8)';g.lineWidth=1.5;g.beginPath();g.arc(L_.x,L_.y,r,0,6.3);g.stroke()}}}}
    if(fly){const f=fly.f,x=fly.x0+(fly.x-fly.x0)*f,y=fly.y0+(fly.y-fly.y0)*f-Math.sin(f*Math.PI)*40;dartAt(x,y,2.2-1.2*f,-.6+.6*f)}};
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;if(fly){fly.f+=dt/.32;if(fly.f>=1)land()}draw();requestAnimationFrame(tick)};requestAnimationFrame(tick);
}
function cornholeGame(f){
  if(S.money<5)return toast('Five bucks for cornhole.');S.money-=5;
  const opp=pick(['a retired logger named Phyllis','the Carson fire chief','two kids from Trout Lake','Darlene']),target=4+Math.floor(rnd()*7),wind=rr(-.6,.6);
  openModal(`<h2>Cornhole</h2><p class=sub>8 bags. Board = 1, in the hole = 3. Beat ${esc(opp)}'s ${target}. Drag back and let go to toss. Wind: ${wind>.15?'pushin\' right':wind<-.15?'pushin\' left':'calm'}.</p><canvas id=corn width=300 height=470 style="width:100%;max-width:320px;display:block;margin:0 auto;touch-action:none;border-radius:6px"></canvas><p id=cinfo class=sub></p>`,{_lock:1});
  const c=$('#corn'),g=c.getContext('2d'),Wc=300,Hc=470,B={x:150,y:110,w:70,h:130},H={x:150,y:80,r:11};
  let bags=[],fly=null,drag=null,score=0,run=true,last=performance.now(),msg='';const start={x:150,y:420};
  const info=()=>{$('#cinfo').textContent=`Bags left: ${8-bags.length-(fly?1:0)} · Score: ${score}${msg?' · '+msg:''}`};info();
  const pos=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*Wc/r.width,y:(e.clientY-r.top)*Hc/r.height}};
  c.addEventListener('pointerdown',e=>{if(fly||bags.length>=8)return;c.setPointerCapture(e.pointerId);drag={s:pos(e),e:pos(e)}});
  c.addEventListener('pointermove',e=>{if(drag)drag.e=pos(e)});
  c.addEventListener('pointerup',()=>{if(!drag)return;const dx=drag.s.x-drag.e.x,dy=drag.s.y-drag.e.y,L=Math.min(Math.hypot(dx,dy),160);drag=null;if(L<8)return;const a=Math.atan2(dy,dx),w=buzz>=2?(buzz-1)*.04:0,a2=a+rr(-w,w)+rr(-.02,.02),dist_=L/160*420*rr(.96,1.04);fly={t:0,dur:.9,x0:start.x,y0:start.y,x1:start.x+Math.cos(a2)*dist_+wind*30,y1:start.y+Math.sin(a2)*dist_}});
  const land=b=>{const onB=b.x>B.x-B.w/2&&b.x<B.x+B.w/2&&b.y>B.y-B.h/2&&b.y<B.y+B.h/2;if(Math.hypot(b.x-H.x,b.y-H.y)<H.r+2){b.inHole=1;score+=3;msg='In the hole!';tone(700,.15,'triangle',.06)}else if(onB){b.vy=-1.6;b.slide=.5;score+=1;msg='On the board';tone(300,.08,'square',.05)}else{msg=pick(['In the grass.','Short.','Long.','Hit a lawn chair.'])}info()};
  const draw=()=>{g.fillStyle='#6f9142';g.fillRect(0,0,Wc,Hc);for(let i=0;i<60;i++){g.fillStyle=i%2?'#7c9e4a':'#5e8238';g.fillRect((i*53)%Wc,(i*97)%Hc,3,6)}
    g.fillStyle='rgba(0,0,0,.25)';g.fillRect(B.x-B.w/2+5,B.y-B.h/2+6,B.w,B.h);g.fillStyle='#c89a5a';g.fillRect(B.x-B.w/2,B.y-B.h/2,B.w,B.h);g.strokeStyle='#8a6a3a';g.lineWidth=3;g.strokeRect(B.x-B.w/2,B.y-B.h/2,B.w,B.h);g.fillStyle='#2a3a6a';g.fillRect(B.x-B.w/2+6,B.y-B.h/2+40,B.w-12,8);
    g.fillStyle='#1a1208';g.beginPath();g.arc(H.x,H.y,H.r,0,6.3);g.fill();
    const bag=(x,y,s,col)=>{g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-7*s+2,y-7*s+3,14*s,14*s);g.fillStyle=col;g.fillRect(x-7*s,y-7*s,14*s,14*s);g.strokeStyle=sh(col,-.3);g.lineWidth=1;g.strokeRect(x-7*s,y-7*s,14*s,14*s)};
    for(const b of bags)if(!b.inHole)bag(b.x,b.y,1,'#c8302a');
    if(fly){const u=fly.t/fly.dur,x=fly.x0+(fly.x1-fly.x0)*u,y=fly.y0+(fly.y1-fly.y0)*u,hgt=Math.sin(u*Math.PI)*90;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x,y,7,4,0,0,6.3);g.fill();bag(x,y-hgt,1+hgt/180,'#c8302a')}
    if(drag){const dx=drag.s.x-drag.e.x,dy=drag.s.y-drag.e.y,L=Math.min(Math.hypot(dx,dy),160),a=Math.atan2(dy,dx);g.setLineDash([5,6]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;g.beginPath();g.moveTo(start.x,start.y);g.lineTo(start.x+Math.cos(a)*L/160*420,start.y+Math.sin(a)*L/160*420);g.stroke();g.setLineDash([])}
    if(!fly&&bags.length<8)bag(start.x,start.y,1.1,'#c8302a')};
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    if(fly){fly.t+=dt;if(fly.t>=fly.dur){const b={x:fly.x1,y:fly.y1};fly=null;bags.push(b);land(b);if(bags.length>=8)setTimeout(()=>{run=false;const win=score>target;if(win){S.money+=20;addRep(f.town,6);xp('Charm',8)}closeModal();say('Cornhole',`You scored ${score}. ${opp} had ${target}. ${win?'You win $20 and a koozie!':'No prize this time.'}`)},700)}}
    for(const b of bags)if(b.slide>0){b.slide-=dt;b.y+=b.vy*dt*60;b.vy*=.9;if(!b.inHole&&b.slide>0&&Math.hypot(b.x-H.x,b.y-H.y)<H.r){b.inHole=1;score+=2;msg='Slid in! +3';info()}}
    draw();requestAnimationFrame(tick)};requestAnimationFrame(tick);
}


/* ---------- horseshoes (Home Valley picnic shelter) ---------- */
function horseshoesGame(b){
  if(S.money<5)return toast('Five bucks a game.');S.money-=5;S.time+=25;
  const opp=pick(['a camper named Walt','Old Earl','a kid from the campground','Dusty']),osk=pick([.8,1,1.2]);
  const Wt=300,Ht=470,SX=150,SY=70,TX=150,TY=410,N=5;
  openModal(`<h2>Horseshoes</h2><p class=sub>Five throws each versus ${esc(opp)}. Ringer 3, leaner 2, close 1. Drag back to aim and set power, release to toss.</p><canvas id=hs width=${Wt} height=${Ht} style="width:100%;max-width:330px;display:block;margin:0 auto;touch-action:none;border-radius:6px"></canvas><p id=hinfo class=sub></p><div class=btns><button class=btn data-a=quit>Quit</button></div>`,{_lock:1,quit:()=>{run=false;closeModal();toast('You walked away from the game.')}});
  const c=$('#hs'),g=c.getContext('2d');
  let drag=null,fly=null,run=true,last=performance.now(),left=N,oppLeft=N,me=0,them=0,turn='me',msg='',pits=[],wait=0;
  const info=()=>{$('#hinfo').textContent=`${me} – ${them} (${opp.split(' ').pop()}) · Throws left: ${left}${msg?' · '+msg:''}`};info();
  const pos=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*Wt/r.width,y:(e.clientY-r.top)*Ht/r.height}};
  const skill=1+.06*lv('Outdoors');
  const points=d=>d<10?3:d<22?2:d<42?1:0;
  const launch=(who,tx,ty)=>{fly={who,t:0,sx:TX,sy:TY,tx,ty,spin:rr(0,6)}};
  c.addEventListener('pointerdown',e=>{if(turn!=='me'||fly||left<=0||wait>0)return;c.setPointerCapture(e.pointerId);drag={s:pos(e),e:pos(e)}});
  c.addEventListener('pointermove',e=>{if(drag)drag.e=pos(e)});
  c.addEventListener('pointerup',()=>{if(!drag)return;const dx=drag.s.x-drag.e.x,dy=drag.s.y-drag.e.y,L=Math.hypot(dx,dy);drag=null;if(L<8)return;
    const w=(buzz>=2?.12:.05)/skill,pw=Math.min(L,140)/140,a=Math.atan2(dy,dx)+rr(-w,w),dist=pw*390*(1+rr(-.04,.04)/skill);
    launch('me',TX+Math.cos(a)*dist,TY+Math.sin(a)*dist);left--;sfx.click()});
  const land=()=>{const f=fly,d=Math.hypot(f.tx-SX,f.ty-SY),p=points(d);fly=null;pits.push({x:f.tx,y:f.ty,who:f.who,rot:f.spin,p});
    if(f.who==='me'){me+=p;msg=p===3?'Ringer!':p===2?'Leaner!':p?'Close':'Dirt';if(p===3)sfx.pick();else tone(220,.05,'triangle',.05)}else{them+=p;msg=`${opp.split(' ').pop()}: ${p===3?'ringer':p?p+' pt':'miss'}`}
    info();wait=.8;turn=f.who==='me'?'opp':'me'};
  const end=()=>{run=false;const win=me>them,tie=me===them;if(win){S.money+=12;addRep(b&&b.town||TOWN_OF[S.scene],3);xp('Outdoors',6);xp('Charm',4)}else if(tie)S.money+=5;closeModal();say('Horseshoes',`${me} to ${them}. ${win?`You beat ${opp}! The shelter cheers. +$12.`:tie?'A tie. You get your five back.':`${opp} takes it. Better luck next round.`}`)};
  const draw=()=>{g.fillStyle='#7a6a4a';g.fillRect(0,0,Wt,Ht);g.fillStyle='#8a7a56';g.fillRect(80,30,140,420);g.fillStyle='#b89a66';g.beginPath();g.ellipse(SX,SY,46,34,0,0,6.3);g.fill();
    g.strokeStyle='rgba(60,40,20,.5)';g.lineWidth=2;g.strokeRect(80,30,140,420);g.fillStyle='#5a4028';g.fillRect(80,TY+14,140,4);
    g.fillStyle='#444';g.fillRect(SX-3,SY-3,6,6);
    const shoe=(x,y,rot,col)=>{g.save();g.translate(x,y);g.rotate(rot);g.strokeStyle=col;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(0,0,8,.7,5.6);g.stroke();g.restore()};
    for(const s of pits)shoe(s.x,s.y,s.rot,s.who==='me'?'#c8452a':'#4a6a9a');
    if(drag&&turn==='me'&&!fly){const dx=drag.s.x-drag.e.x,dy=drag.s.y-drag.e.y,L=Math.min(Math.hypot(dx,dy),140),a=Math.atan2(dy,dx);g.setLineDash([4,6]);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(TX,TY);g.lineTo(TX+Math.cos(a)*L/140*390,TY+Math.sin(a)*L/140*390);g.stroke();g.setLineDash([]);g.fillStyle='#2e1c0d';g.fillRect(20,Ht-24,260,8);g.fillStyle=L>120?'#e05030':'#8bc34a';g.fillRect(20,Ht-24,260*L/140,8)}
    if(fly){const k=fly.t,x=fly.sx+(fly.tx-fly.sx)*k,y=fly.sy+(fly.ty-fly.sy)*k,h=Math.sin(k*Math.PI)*60;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(x,y,7,4,0,0,6.3);g.fill();shoe(x,y-h,fly.spin+k*14,fly.who==='me'?'#c8452a':'#4a6a9a')}
    else if(turn==='me'&&left>0)shoe(TX,TY,0,'#c8452a')};
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;
    if(fly){fly.t+=dt/.75;if(fly.t>=1)land()}
    else if(wait>0){wait-=dt;if(wait<=0&&!left&&!(turn==='opp'&&oppLeft>0)){return setTimeout(end,300),draw()}}
    else if(turn==='opp'){if(oppLeft>0){oppLeft--;const e=38/osk;let a=rr(0,6.3),r=Math.abs((rr(-1,1)+rr(-1,1)+rr(-1,1))/3)*e*1.6;launch('opp',SX+Math.cos(a)*r,SY+Math.sin(a)*r)}else turn='me'}
    draw();requestAnimationFrame(tick)};requestAnimationFrame(tick);
}
