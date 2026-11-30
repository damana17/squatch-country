/* ---------- Tending the garden, by hand ----------
   Water each planted bed into the green band (don't drown it), pull weeds as they pop up,
   and flick slugs off before they get to the plants. Each bed gets a score; good tending
   heals it more, grows it faster and makes for bigger, better harvests.
   Gardening level: a wider green band, a steadier pour, fewer weeds and slugs, more time. */
function tendGame(){
  const G=gardenState();if(G.lastTend===S.day)return;
  const planted=G.beds.map((b,i)=>b?i:-1).filter(i=>i>=0);if(!planted.length)return toast('Nothin\' planted to tend.');
  if(!useEnergy(Math.max(3,7-Math.floor(GAR()/3))))return;
  const L=GAR(),n=G.beds.length,cols=n/2,W_=320,H_=230,bw=(W_-20)/cols-8,bh=86,lo=.58-.01*L,hi=.84+.01*L,rate=.5-.015*L,time=16+1.2*L;
  const since=S.day-(G.lastTend||-99),dry=since>=careDays()?.05:.2;
  const beds=G.beds.map((b,i)=>({i,on:!!b,x:10+(i%cols)*(bw+8)+4,y:20+Math.floor(i/cols)*(bh+18),m:b?dry+rnd()*.15:0,weeds:[],bites:0,crop:b&&cropOf(b)}));
  let slugs=[],t=0,run=true,pour=null,wT=1.2,sT=3,msg='';
  openModal(`<h2>Tend the garden</h2><p class=sub>Hold on a bed to water it into the green band. Tap weeds (green tufts) to pull 'em, and flick slugs off before they reach the plants.</p><canvas id=gtc width=${W_} height=${H_} style="width:100%;max-width:360px;display:block;margin:0 auto;border-radius:6px;touch-action:none"></canvas><p class=sub id=gtm></p><div class=btns><button class="btn hot" data-a=done>Done tending</button></div>`,{_lock:1,done:()=>end(),quit:()=>{run=false;closeModal();toast('You leave the garden half done. Didn\'t count.')}});
  const c=$('#gtc'),g=c.getContext('2d'),at_=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*W_/r.width,(e.clientY-r.top)*H_/r.height]};
  const bedAt=(x,y)=>beds.find(b=>b.on&&x>=b.x&&x<=b.x+bw&&y>=b.y&&y<=b.y+bh);
  c.addEventListener('pointerdown',e=>{e.preventDefault();c.setPointerCapture(e.pointerId);const[x,y]=at_(e);
    const s=slugs.find(s=>!s.gone&&Math.hypot(s.x-x,s.y-y)<13);if(s){s.gone=1;tone(300,.05,'triangle',.03);return}
    for(const b of beds){const w=b.weeds.find(w=>Math.hypot(w.x-x,w.y-y)<11);if(w){b.weeds.splice(b.weeds.indexOf(w),1);tone(640,.04,'triangle',.03);return}}
    const b=bedAt(x,y);if(b)pour=b});
  for(const ev of['pointerup','pointercancel'])c.addEventListener(ev,()=>{pour=null});
  let last=performance.now();
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    if(pour){pour.m+=rate*dt;if(pour.m>1.15)pour.m=1.15}
    // weeds sprout on planted beds; slugs crawl in from the edges toward a bed
    wT-=dt;if(wT<=0){wT=rr(.9,1.8)*(1+L*.08);const b=pick(beds.filter(b=>b.on));if(b.weeds.length<4)b.weeds.push({x:b.x+8+rnd()*(bw-16),y:b.y+14+rnd()*(bh-22),age:0})}
    sT-=dt;if(sT<=0){sT=rr(2.5,4.5)*(1+L*.1);const b=pick(beds.filter(b=>b.on)),fromL=rnd()<.5;slugs.push({x:fromL?-6:W_+6,y:b.y+bh/2+rr(-20,20),b,sp:rr(14,22)})}
    for(const s of slugs){if(s.gone||s.ate)continue;const tx=s.b.x+bw/2,ty=s.b.y+bh/2,d=Math.hypot(tx-s.x,ty-s.y);if(d<bw/3){s.ate=1;s.b.bites++;tone(150,.08,'sawtooth',.02);continue}s.x+=(tx-s.x)/d*s.sp*dt;s.y+=(ty-s.y)/d*s.sp*dt}
    for(const b of beds)for(const w of b.weeds)w.age+=dt;
    // draw
    g.fillStyle='#4a6a34';g.fillRect(0,0,W_,H_);
    for(const b of beds){g.fillStyle=b.on?'#5a3e26':'#4a3a2a';g.fillRect(b.x,b.y,bw,bh);if(!b.on){g.fillStyle='rgba(255,255,255,.25)';g.font="11px 'Tiny5',sans-serif";g.textAlign='center';g.fillText('empty',b.x+bw/2,b.y+bh/2);continue}
      const wet=Math.min(1,b.m);g.fillStyle=`rgba(40,28,18,${wet*.55})`;g.fillRect(b.x,b.y,bw,bh);if(b.m>1){g.fillStyle='rgba(90,140,190,.5)';g.fillRect(b.x,b.y+bh*.6,bw,bh*.4)}
      const leaf=b.crop[8][0],fruit=b.crop[8][1];for(let k=0;k<4;k++){const px=b.x+bw*(.2+(k%2)*.6),py=b.y+bh*(.3+Math.floor(k/2)*.4);g.fillStyle=leaf;g.beginPath();g.ellipse(px,py,7,5,0,0,6.283);g.fill();g.fillStyle=fruit;g.beginPath();g.arc(px+3,py+2,2.2,0,6.283);g.fill()}
      for(const w of b.weeds){g.strokeStyle='#8ad84a';g.lineWidth=2;for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(w.x,w.y+4);g.lineTo(w.x+k*4,w.y-4-Math.min(4,w.age*2));g.stroke()}}
      // moisture gauge with the green band
      const gx=b.x+bw-7,gy=b.y+4,gh=bh-8;g.fillStyle='rgba(0,0,0,.5)';g.fillRect(gx,gy,5,gh);g.fillStyle='rgba(120,220,120,.75)';g.fillRect(gx,gy+gh*(1-hi),5,gh*(hi-lo));g.fillStyle=b.m>hi?'#5aa0e8':'#8ac8f0';g.fillRect(gx,gy+gh*(1-Math.min(1,b.m)),5,3);
      if(pour===b){g.fillStyle='rgba(150,200,240,.8)';for(let k=0;k<5;k++)g.fillRect(b.x+bw/2-8+k*4,b.y+10+((t*120+k*17)%(bh-20)),2,6)}
      if(b.bites){g.fillStyle='#e8c040';g.font="10px 'Tiny5',sans-serif";g.textAlign='left';g.fillText('bit x'+b.bites,b.x+3,b.y+bh-4)}}
    for(const s of slugs){if(s.gone||s.ate)continue;g.fillStyle='#8a6a3a';g.beginPath();g.ellipse(s.x,s.y,7,3.5,0,0,6.283);g.fill();g.fillStyle='#5a4a2a';g.fillRect(s.x+4,s.y-4,1,3)}
    const left=Math.max(0,time-t);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(10,6,W_-20,6);g.fillStyle=left<4?'#e05030':'#8bc34a';g.fillRect(10,6,(W_-20)*left/time,6);
    const ready=beds.every(b=>!b.on||(b.m>=lo&&b.m<=hi&&!b.weeds.length));$('#gtm').textContent=ready?'Everything\'s lookin\' good. Tap Done.':msg;
    if(left<=0)return end();requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
  const end=()=>{if(!run)return;run=false;
    const sc=beds.filter(b=>b.on).map(b=>{const m=b.m,w=m<lo?(m/lo)*.7:m<=hi?1:Math.max(0,1-(m-hi)*3);return{b,s:clamp(w-.15*b.weeds.length-.1*b.bites,0,1)}});
    const q=sc.reduce((a,x)=>a+x.s,0)/sc.length,grade=q>=.85?'Green thumb':q>=.65?'Good work':q>=.4?'Passable':'Rough day';
    G.lastTend=S.day;G.boost=q;S.time+=30;
    for(const{b,s}of sc){const bed=G.beds[b.i];bed.health=Math.min(100,bed.health+10+20*s);bed.tn=(bed.tn||0)+1;bed.q=((bed.q??.6)*(bed.tn-1)+s)/bed.tn}
    xp('Gardening',(8+sc.length*2)*(.6+.8*q));sfx.pick();closeModal();
    toast(`${grade}: ${Math.round(q*100)}% tended.${sc.some(x=>x.b.m>hi)?' Some beds got drowned.':''}${sc.some(x=>x.b.weeds.length)?' Missed a few weeds.':''}`);gardenMenu()}}
