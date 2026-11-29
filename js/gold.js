// Gold on the Wind River: pan the gravel bars for flakes and the odd nugget, prospect the banks with a pick to find a
// pay streak, stake a claim on it, and run a sluice box there for gold every morning. New Prospecting skill.
SKILLS.push('Prospecting');
PERK.Prospecting='Pan cleaner, find pay streaks, and run a sluice';
SKILL_PERKS.Prospecting=[[2,'Steadier swirl: the sweet spot in the pan is wider'],[3,'More color in every pan'],[4,'Your pick reads a pay streak from farther off'],[5,'Nuggets turn up more often'],[6,'Sluice box catches more'],[7,'Even more color in every pan'],[8,'Steadier swirl again'],[9,'Nuggets turn up a lot more often'],[10,'Mother lode: rare chance at a big nugget worth $400']];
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
// Hold to swirl. Keep the swirl in the green band to wash the gravel out. Too hard and you slop gold over the rim.
function panGold(){
  if(!useEnergy(4))return;S.time+=25;
  const l=PRO(),claim=nearClaim(),rich=(claim?3:1)*(1+(l>=3?.35:0)+(l>=7?.35:0));
  let gold=Math.round(rr(2,6)*rich),gravel=1,v=.2,held=false,band=.5,bandW=.2+(l>=2?.04:0)+(l>=8?.04:0),t=0,run=true,lost=0;
  const nug=rnd()<(.05+(l>=5?.06:0)+(l>=9?.08:0))*(claim?2:1),big=l>=10&&rnd()<.03;
  openModal(`<h2>${claim?'Pannin\' your claim':'Pannin\' for gold'}</h2><p class=sub>Hold the button (or Space) to swirl. Keep the needle in the green band and the gravel washes out. Swirl too hard and you slop gold over the rim.</p><canvas id=panc width=300 height=230 style="width:100%;max-width:330px;display:block;margin:0 auto;border-radius:6px;touch-action:none"></canvas><div class=btns style="justify-content:center"><button class="btn hot" id=panB style="min-width:150px">Swirl</button></div>`,{_lock:1,quit:()=>{run=false;cleanup();closeModal();toast('You dump the pan back in the river.')}});
  const c=$('#panc'),g=c.getContext('2d'),B=$('#panB');
  const down=e=>{if(e)e.preventDefault();held=true},up=()=>{held=false};
  B.addEventListener('pointerdown',down);for(const ev of['pointerup','pointerleave','pointercancel'])B.addEventListener(ev,up);
  const kd=e=>{if(e.code==='Space'){e.preventDefault();held=e.type==='keydown'}};addEventListener('keydown',kd);addEventListener('keyup',kd);
  const cleanup=()=>{removeEventListener('keydown',kd);removeEventListener('keyup',kd)};
  const r=mulberry(gold*7+3),specks=[...Array(40)].map(()=>({a:r()*6.28,d:Math.sqrt(r()),s:.6+r()*1.2}));
  let last=performance.now();
  const tick=now=>{if(!run)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
    v+=(held?1.1:-.9)*dt;v=clamp(v,0,1);band=.5+Math.sin(t*.9)*.18+Math.sin(t*2.3)*.06;
    const inB=Math.abs(v-band)<bandW/2;if(inB)gravel-=dt*.12;else if(v>band+bandW/2){lost+=dt;if(lost>.6&&gold>0){gold--;lost=0;tone(500,.05,'triangle',.03)}}
    // draw: water, the pan, gravel and gold
    g.fillStyle='#2f6a6a';g.fillRect(0,0,300,230);g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<8;i++)g.fillRect((i*47+t*40)%300,20+i*25,60,2);
    const cx=150+Math.sin(t*6)*v*10,cy=120;g.fillStyle='#3a3a3a';g.beginPath();g.ellipse(cx,cy,110,60,0,0,6.283);g.fill();g.fillStyle='#5a5a5a';g.beginPath();g.ellipse(cx,cy,98,52,0,0,6.283);g.fill();
    g.fillStyle='rgba(60,110,110,.6)';g.beginPath();g.ellipse(cx,cy,92,48,0,0,6.283);g.fill();
    const gr=Math.max(0,gravel);if(gr>0){g.fillStyle='#6e5e48';g.beginPath();g.ellipse(cx+gr*20-20,cy+8,60*gr+8,30*gr+5,0,0,6.283);g.fill();for(let i=0;i<30*gr;i++){g.fillStyle=['#8a7a60','#4a4038','#a89878'][i%3];g.beginPath();g.arc(cx-50*gr+((i*37)%100)*gr,cy-10+((i*23)%30)*gr,2.4,0,6.283);g.fill()}}
    g.fillStyle='#2a2420';g.beginPath();g.ellipse(cx-30,cy+18,26,10,0,0,6.283);g.fill();
    specks.slice(0,Math.min(40,gold*4)).forEach(s=>{if(gr>.35)return;g.fillStyle='#f0c840';g.beginPath();g.arc(cx-30+Math.cos(s.a)*s.d*22,cy+18+Math.sin(s.a)*s.d*7,s.s,0,6.283);g.fill()});
    if(nug&&gr<.15){g.fillStyle='#e8b830';g.beginPath();g.ellipse(cx-26,cy+16,big?7:4,big?5:3,.4,0,6.283);g.fill()}
    // swirl meter
    g.fillStyle='rgba(0,0,0,.45)';g.fillRect(270,20,18,190);g.fillStyle='rgba(120,220,120,.7)';g.fillRect(270,20+(1-(band+bandW/2))*190,18,bandW*190);g.fillStyle='#f3dc8f';g.fillRect(266,20+(1-v)*190-2,26,4);
    g.fillStyle='#f3dc8f';g.font="13px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='left';g.fillText(`Gravel ${Math.round(Math.max(0,gravel)*100)}%`,10,20);
    if(gravel<=0){run=false;cleanup();finish();return}
    if(t>30){run=false;cleanup();closeModal();return toast('Your arms give out. You dump the pan and shake out your hands.')}
    requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
  const finish=()=>{const items=[];if(gold>0){give('Gold Flake',gold);items.push(`${gold} gold flake${gold>1?'s':''}`)}if(big){give('Big Nugget');items.push('a BIG nugget')}else if(nug){give('Gold Nugget');items.push('a nugget')}
    xp('Prospecting',8+gold*2+(nug?15:0)+(big?40:0));if(claim&&S.gold.claim){S.gold.claim.left--;if(S.gold.claim.left<=0){S.gold.claim=null;if(S.gold.sluice){S.gold.sluice=null;give('Sluice Box')}}}
    closeModal();say(items.length?'Color!':'Skunked',items.length?`Down in the black sand at the bottom of the pan: ${items.join(' and ')}.${big?' It\'s the size of your thumbnail. Your hands are shakin\'.':''}`:'Nothin\' but black sand. Swirled it too hard, or there just wasn\'t any. Try again.',[['Pan again','again'],['Done','close']],{again:()=>{closeModal();panGold()}})};
}
