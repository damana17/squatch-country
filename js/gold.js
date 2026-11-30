// Gold on the Wind River: pan the gravel bars for flakes and the odd nugget, prospect the banks with a pick to find a
// pay streak, stake a claim on it, and run a sluice box there for gold every morning. New Prospecting skill.
SKILLS.push('Prospecting');
PERK.Prospecting='Pan cleaner, find pay streaks, and run a sluice';
SKILL_PERKS.Prospecting=[[2,'Steadier swirl: the sweet spot in the pan is wider; easier shake rhythm'],[3,'More color in every pan'],[4,'Your pick reads a pay streak from farther off'],[5,'Nuggets turn up more often'],[6,'Sluice box catches more; gold flakes sparkle in the black sand'],[7,'Even more color in every pan'],[8,'Steadier swirl again'],[9,'Nuggets turn up a lot more often'],[10,'Mother lode: rare chance at a big nugget worth $400']];
Object.assign(ITEMS,{
  'Gold Pan':{buy:[15,1],sell:5,desc:'Steel pan for washin\' gold out of river gravel. Wind River\'s got color.'},
  'Prospecting Pick':{buy:[35,1],sell:12,desc:'Rock hammer and a hand lens. Find a pay streak along the Wind River.'},
  'Sluice Box':{buy:[150,1],sell:60,desc:'Set it on your claim and the river does the work. Gold every mornin\'.'},
  'Gold Flake':{sell:9},'Gold Nugget':{sell:75},'Big Nugget':{sell:400}
});
const PRO=()=>lv('Prospecting');

/* ---------- where the gold is ---------- */
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/L;t=clamp(t,0,1);return Math.hypot(px-ax-dx*t,py-ay-dy*t)}
function windDist(x,y){let d=1e9;for(let i=0;i<WIND_RIVER.length-1;i++){const[a,b]=WIND_RIVER[i],[c,e]=WIND_RIVER[i+1];d=Math.min(d,segDist(x,y,a,b,c,e))}return d}
// Facing Wind River water within a couple of steps
function windWaterAhead(){for(const d of[.8,1.4,2]){const x=pl.x+pl.dx*d,y=pl.y+pl.dy*d,t=tAt(x,y);if(t===RV&&windDist(x,y)<3)return{x,y}}return null}
function goldState(){S.gold=S.gold||{};const G=S.gold;
  // two hidden pay streaks on the banks; new ones once the old are found and played out
  if(!G.streaks||!G.streaks.length){G.streaks=[];for(let i=0;i<2;i++){const t=randTile((t,x,y)=>footOK(t)&&t!==RD&&t!==BR&&windDist(x+.5,y+.5)<2.6&&windDist(x+.5,y+.5)>1);if(t)G.streaks.push({x:t.x+.5,y:t.y+.5})}}
  return G}
const nearClaim=()=>{const G=goldState();return G.claim&&dist(pl.x,pl.y,G.claim.x,G.claim.y)<2.2};

/* ---------- actions by the river ---------- */
function goldCands(cand){
  if(act()===1||mode!=='foot'||!S)return;
  if(S.gold&&S.gold.claim&&S.gold.sluice)S.gold.claim.dir=S.gold.claim.dir??sluiceDir(S.gold.claim);
  if(inv('Gold Pan')&&windWaterAhead())cand(1.45,nearClaim()?'Pan your claim':'Pan for gold',panGold);
  if(inv('Prospecting Pick')&&(toolIs('Hands')||toolIs('Prospecting Pick'))&&windDist(pl.x,pl.y)<4&&!windWaterAhead())cand(1.62,'Prospect the bank',prospect);
  const G=S.gold;if(G&&G.claim){const d=dist(pl.x,pl.y,G.claim.x,G.claim.y);if(d<1.6){if(!G.sluice&&inv('Sluice Box'))cand(d,'Set your sluice box on the claim',()=>{give('Sluice Box',-1);G.sluice={day:S.day,total:0};sfx.goal();toast('Sluice box set in the riffle. Check it in the mornin\'.')});else if(G.sluice)cand(d,'Check the sluice box',sluiceInfo)}}
}
function prospect(){
  if(!useEnergy(3))return;const G=goldState();S.time+=20;xp('Prospecting',4);
  let best=null,bd=1e9;for(const s of G.streaks){const d=dist(pl.x,pl.y,s.x,s.y);if(d<bd){bd=d;best=s}}
  const reach=1.6+(PRO()>=4?.8:0);
  if(best&&bd<reach){G.claim={x:best.x,y:best.y,left:12+PRO()*2};G.streaks.splice(G.streaks.indexOf(best),1);xp('Prospecting',30);sfx.goal();
    return say('Pay streak!','You crack a chunk of black sand and quartz off the bank and put the lens on it. Gold. Fine as flour, but it\'s all through this gravel.\nYou drive a stake and scratch your name on it. This is your claim now. Pan here, or set a sluice box.')}
  const hint=!best?'Nothin\' but plain old river rock.':bd<6?`Good color in the gravel. You\'re close. Try ${dirTo(best.x,best.y)}.`:bd<14?`A speck or two of black sand. Somethin\'s ${dirTo(best.x,best.y)} of here.`:'No color here. Try somewhere else along the river.';
  toast(hint);
}
function sluiceInfo(){const G=S.gold;say('Your sluice box',`Water chuckles through the riffles. It\'s caught ${G.sluice.total} flakes so far.${G.claim.left<=3?'\nThe claim\'s about played out.':''}`)}
// Morning: the sluice box catches gold on your claim until it plays out
function goldDay(){
  if(act()===1||!S.gold||!S.gold.sluice||!S.gold.claim)return'';const G=S.gold;
  if(season()==='Winter'&&rnd()<.5)return'\nYour sluice box is froze up. Nothin\' today.';
  const n=Math.max(1,Math.round(rr(2,5)*(1+(PRO()>=6?.5:0))));stash('Gold Flake',n);G.sluice.total+=n;G.claim.left--;xp('Prospecting',8);
  if(G.claim.left<=0){G.claim=null;G.sluice=null;give('Sluice Box');return`\nYour sluice caught ${n} gold flakes, and then the claim played out. You pulled the sluice. Prospect for a new pay streak.`}
  return`\nYour sluice box caught ${n} gold flakes.`}

/* ---------- the panning minigame ---------- */
// Three stages, like the real thing:
//  1. Shake: tap in rhythm as the ring closes on the pan. Good shaking settles the gold to the bottom.
//  2. Swirl: hold to swirl, keep the needle in the green band to wash gravel out. Too hard slops gold over the rim
//     (well-settled gold stays put better).
//  3. Pick: tap the gold flakes out of the black sand before your fingers go numb. Skip the brassy fool's gold.
function panGold(){
  if(!useEnergy(4))return;S.time+=25;
  const l=PRO(),claim=nearClaim(),rich=(claim?3:1)*(1+(l>=3?.35:0)+(l>=7?.35:0));
  let gold=Math.round(rr(2,6)*rich);
  const nug=rnd()<(.05+(l>=5?.06:0)+(l>=9?.08:0))*(claim?2:1),big=l>=10&&rnd()<.03;
  let stage=0,run=true,t=0,held=false,lostGold=0;
  // shake
  const BEATS=8,PER=.75,win=.1+.012*l;let beat=0,bt=0,beatScore=[],tapped=false,settle=0,shakeMsg='';
  // swirl
  let gravel=1,v=.2,band=.5,bandW=.2+(l>=2?.04:0)+(l>=8?.04:0),lost=0,st=0;
  // pick
  let flakes=[],pickT=0,pickMax=6+.5*l,picked=0,fools=0,gotNug=false,pickMsg='';
  openModal(`<h2>${claim?'Pannin\' your claim':'Pannin\' for gold'}</h2><p class=sub id=panHelp></p><canvas id=panc width=300 height=230 style="width:100%;max-width:330px;display:block;margin:0 auto;border-radius:6px;touch-action:none"></canvas><div class=btns style="justify-content:center"><button class="btn hot" id=panB style="min-width:150px">Shake</button></div>`,{_lock:1,quit:()=>{run=false;cleanup();closeModal();toast('You dump the pan back in the river.')}});
  const c=$('#panc'),g=c.getContext('2d'),B=$('#panB'),help=$('#panHelp');
  const setHelp=()=>{help.textContent=stage===0?'Shake! Tap the button (or Space) right as the ring closes on the pan. Good rhythm settles the gold.':stage===1?'Swirl! Hold to swirl. Keep the needle in the green band. Too hard and you slop gold over the rim.':'Pick it out! Tap the gold flakes before your fingers go numb. Skip the brassy fool\'s gold.';B.textContent=stage===0?'Shake':stage===1?'Swirl':'Tap the flakes';B.disabled=stage===2};setHelp();
  const shakeTap=()=>{if(stage!==0||tapped)return;tapped=true;const err=Math.abs(bt-PER);const s=err<win*.5?1:err<win?.6:0;beatScore.push(s);shakeMsg=s===1?'Perfect':s?'Good':'Off';tone(s?520+s*200:200,.05,'triangle',.04)};
  const down=e=>{if(e)e.preventDefault();if(stage===0)shakeTap();held=true},up=()=>{held=false};
  B.addEventListener('pointerdown',down);for(const ev of['pointerup','pointerleave','pointercancel'])B.addEventListener(ev,up);
  const kd=e=>{if(e.code!=='Space')return;e.preventDefault();if(e.type==='keydown'&&!e.repeat&&stage===0)shakeTap();held=e.type==='keydown'};addEventListener('keydown',kd);addEventListener('keyup',kd);
  const cleanup=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',kd)};
  c.addEventListener('pointerdown',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*300/r.width,y=(e.clientY-r.top)*230/r.height;
    if(stage===0){shakeTap();return}if(stage!==2)return;
    let best=null,bd=1e9;for(const f of flakes){if(f.got)continue;const d=Math.hypot(f.x-x,f.y-y);if(d<f.r+8&&d<bd){bd=d;best=f}}
    if(!best)return;best.got=true;if(best.fool){fools++;picked=Math.max(0,picked-1);pickMsg='Fool\'s gold!';tone(180,.08,'square',.03)}else if(best.nug){gotNug=true;pickMsg='The nugget!';sfx.goal()}else{picked++;pickMsg='';tone(760,.04,'triangle',.04)}
    if(flakes.every(f=>f.got||f.fool)){stage=3}});
  const startPick=()=>{stage=2;setHelp();const n=Math.min(24,gold),r=mulberry(gold*13+7),fr=4.5+.35*l;
    for(let i=0;i<n;i++){const a=r()*6.28,d=Math.sqrt(r())*.9;flakes.push({x:150+Math.cos(a)*d*95,y:120+Math.sin(a)*d*48,r:fr,tw:r()*6})}
    for(let i=0;i<Math.max(0,4-Math.floor(l/3));i++){const a=r()*6.28,d=Math.sqrt(r())*.9;flakes.push({x:150+Math.cos(a)*d*95,y:120+Math.sin(a)*d*48,r:fr+1,fool:true,tw:r()*6})}
    if(nug){const a=r()*6.28;flakes.push({x:150+Math.cos(a)*50,y:120+Math.sin(a)*24,r:big?10:7,nug:true,tw:0})}};
  let last=performance.now();
  const pan=(cx,cy)=>{g.fillStyle='#3a3a3a';g.beginPath();g.ellipse(cx,cy,110,60,0,0,6.283);g.fill();g.fillStyle='#5a5a5a';g.beginPath();g.ellipse(cx,cy,98,52,0,0,6.283);g.fill()};
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;panGold.dbg={stage,gravel,gold,st,v,band,settle,picked,bt};
    g.fillStyle='#2f6a6a';g.fillRect(0,0,300,230);g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++)g.fillRect((i*47+t*40)%300,20+i*25,60,2);
    g.font="13px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='left';
    if(stage===0){bt+=dt;if(bt>=PER+win){if(!tapped){beatScore.push(0);shakeMsg='Missed'}beat++;bt=0;tapped=false;if(beat>=BEATS){settle=beatScore.reduce((a,b)=>a+b,0)/BEATS;stage=1;setHelp()}}
      const jig=tapped?Math.sin(t*40)*3:0;pan(150+jig,120);g.fillStyle='#6e5e48';g.beginPath();g.ellipse(150+jig,128,68,34,0,0,6.283);g.fill();
      const R=22+Math.max(0,(PER-bt))/PER*70;g.strokeStyle='rgba(243,220,143,.9)';g.lineWidth=3;g.beginPath();g.ellipse(150,120,R*1.6,R*.85,0,0,6.283);g.stroke();
      g.strokeStyle='rgba(120,220,120,.8)';g.lineWidth=2;g.beginPath();g.ellipse(150,120,22*1.6,22*.85,0,0,6.283);g.stroke();
      g.fillStyle='#f3dc8f';g.fillText(`Beat ${Math.min(beat+1,BEATS)}/${BEATS}  ${shakeMsg}`,10,20)}
    else if(stage===1){st+=dt;v+=(held?1.1:-.9)*dt;v=clamp(v,0,1);band=.5+Math.sin(st*.9)*.18+Math.sin(st*2.3)*.06;
      const inB=Math.abs(v-band)<bandW/2;if(inB)gravel-=dt*.12;else if(v>band+bandW/2){lost+=dt;if(lost>.6*(.6+settle)&&gold>0){gold--;lostGold++;lost=0;tone(500,.05,'triangle',.03)}}
      const cx=150+Math.sin(t*6)*v*10,cy=120;pan(cx,cy);g.fillStyle='rgba(60,110,110,.6)';g.beginPath();g.ellipse(cx,cy,92,48,0,0,6.283);g.fill();
      const gr=Math.max(0,gravel);if(gr>0){g.fillStyle='#6e5e48';g.beginPath();g.ellipse(cx+gr*20-20,cy+8,60*gr+8,30*gr+5,0,0,6.283);g.fill();for(let i=0;i<30*gr;i++){g.fillStyle=['#8a7a60','#4a4038','#a89878'][i%3];g.beginPath();g.arc(cx-50*gr+((i*37)%100)*gr,cy-10+((i*23)%30)*gr,2.4,0,6.283);g.fill()}}
      g.fillStyle='rgba(0,0,0,.45)';g.fillRect(270,20,18,190);g.fillStyle='rgba(120,220,120,.7)';g.fillRect(270,20+(1-(band+bandW/2))*190,18,bandW*190);g.fillStyle='#f3dc8f';g.fillRect(266,20+(1-v)*190-2,26,4);
      g.fillStyle='#f3dc8f';g.fillText(`Gravel ${Math.round(gr*100)}%  Settled ${Math.round(settle*100)}%`,10,20);
      if(gravel<=0)startPick();if(st>30){run=false;cleanup();closeModal();return toast('Your arms give out. You dump the pan and shake out your hands.')}}
    else{pickT+=dt;pan(150,120);g.fillStyle='#1e1a18';g.beginPath();g.ellipse(150,120,96,50,0,0,6.283);g.fill();
      for(let i=0;i<60;i++){g.fillStyle=i%2?'#2a2420':'#3a322c';g.fillRect(150+Math.cos(i*2.4)*(i%9)*10,120+Math.sin(i*1.7)*(i%7)*6,2,2)}
      for(const f of flakes){if(f.got)continue;g.fillStyle=f.fool?'#b89a48':f.nug?'#e8b830':'#f0c840';g.beginPath();if(f.fool){g.fillRect(f.x-f.r*.8,f.y-f.r*.8,f.r*1.6,f.r*1.6)}else{g.ellipse(f.x,f.y,f.r,f.r*.75,.5,0,6.283);g.fill()}
        if(l>=6&&!f.fool&&Math.sin(t*4+f.tw)>.7){g.fillStyle='#fff8d0';g.fillRect(f.x-.5,f.y-f.r-3,1,4);g.fillRect(f.x-2,f.y-f.r-1.5,4,1)}}
      const left=Math.max(0,pickMax-pickT);g.fillStyle='#f3dc8f';g.fillText(`Picked ${picked}${pickMsg?'  '+pickMsg:''}`,10,20);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(10,210,280,8);g.fillStyle=left<2?'#e05030':'#8bc34a';g.fillRect(10,210,280*left/pickMax,8);
      if(left<=0)stage=3}
    if(stage===3){run=false;cleanup();finish();return}
    requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
  const finish=()=>{const items=[],rest=flakes.filter(f=>!f.got&&!f.fool&&!f.nug).length,vial=Math.floor(rest*.3),n=picked+vial;
    if(n>0){give('Gold Flake',n);items.push(`${n} gold flake${n>1?'s':''}`)}if(gotNug&&big){give('Big Nugget');items.push('a BIG nugget')}else if(gotNug){give('Gold Nugget');items.push('a nugget')}
    xp('Prospecting',8+n*2+(gotNug?15:0)+(gotNug&&big?40:0)+Math.round(settle*10));if(claim&&S.gold.claim){S.gold.claim.left--;if(S.gold.claim.left<=0){S.gold.claim=null;if(S.gold.sluice){S.gold.sluice=null;give('Sluice Box')}}}
    const grade=`Shake ${Math.round(settle*100)}% · slopped ${lostGold} · picked ${picked}${rest?` (${rest} left in the sand, ${vial} washed into your vial)`:''}${fools?` · ${fools} fool\'s gold`:''}${nug&&!gotNug?' · you missed a nugget!':''}`;
    closeModal();say(items.length?'Color!':'Skunked',(items.length?`Down in the black sand: ${items.join(' and ')}.${gotNug&&big?' It\'s the size of your thumbnail. Your hands are shakin\'.':''}`:'Nothin\' but black sand this time.')+'\n'+grade,[['Pan again','again'],['Done','close']],{again:()=>{closeModal();panGold()}})};
}

/* ---------- your claim and sluice box, out on the bank ---------- */
function sluiceDir(c){let best=null,bd=9;for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const x=Math.floor(c.x)+dx,y=Math.floor(c.y)+dy;if(WATER(at(x,y))){const d=Math.hypot(dx,dy);if(d<bd){bd=d;best=[dx,dy]}}}return best?Math.atan2(best[1],best[0]):0}
OBJ.push({t:'claim',get x(){return S&&S.gold&&S.gold.claim?S.gold.claim.x:-999},get y(){return S&&S.gold&&S.gold.claim?S.gold.claim.y+.2:-999},draw:(o,sx,sy)=>{
  const G=S.gold;if(!G||!G.claim||act()===1)return;
  if(G.sluice){const a=G.claim.dir??(G.claim.dir=sluiceDir(G.claim)),u=16*p,len=2.4*u,ca=Math.cos(a),sa=Math.sin(a)*.6;
    pc.save();pc.translate(sx,sy-2*p);pc.rotate(Math.atan2(sa,ca));const L=Math.hypot(ca,sa)*len;
    pc.fillStyle='rgba(0,0,0,.25)';pc.fillRect(-2*p,4*p,L+4*p,4*p);
    pc.fillStyle='#7a5434';pc.fillRect(0,-6*p,L,12*p);pc.fillStyle='#5a3c22';pc.fillRect(0,-6*p,L,2*p);pc.fillRect(0,4*p,L,2*p);
    pc.fillStyle='rgba(120,180,200,.75)';pc.fillRect(2*p,-4*p,L-4*p,8*p);
    pc.fillStyle='#3a2a1a';for(let k=6*p;k<L-4*p;k+=6*p)pc.fillRect(k,-4*p,1.6*p,8*p);
    pc.fillStyle='rgba(255,255,255,.6)';for(let k=0;k<4;k++){const f=((T*1.5+k/4)%1);pc.fillRect(2*p+f*(L-6*p),-2*p+(k%2)*3*p,3*p,1*p)}
    if(Math.floor(T*2)%3===0){pc.fillStyle='#f0c840';pc.fillRect(L*.4,-1*p,1.4*p,1.4*p)}
    pc.restore()}
  bx=sx-6*p;by=sy-20*p;fl=false;fw=12;RR('#8a6a42',5,4,2,16,.3);RR('#f0c840',7,4,7,5,.4);RR('#e8402a',7,4,7,1.6,0,0)}});
