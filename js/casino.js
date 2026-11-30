/* ---------- Card tables on the Columbia Belle ----------
   Texas Hold'em: you and three locals, limit betting ($2/$4 or $10/$20), blinds and a moving dealer button,
   four betting rounds, side pots, showdown. Buy in for chips, cash out when you get up.
   Blackjack: a six-deck shoe, two other players at the table, the dealer stands on all 17s,
   blackjack pays 3 to 2, double on any two cards, split a pair once. */
const TBL_W=360,TBL_H=300;
function tableCanvas(){return`<canvas id=tbl width=${TBL_W*2} height=${TBL_H*2} style="width:100%;max-width:400px;display:block;margin:0 auto;border-radius:10px"></canvas>`}
function tctx(){const c=$('#tbl');if(!c)return null;const g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);return g}
function feltTable(g,shape){g.fillStyle='#2a1c12';g.fillRect(0,0,TBL_W,TBL_H);
  g.fillStyle='#5a3a22';g.beginPath();if(shape==='oval')g.ellipse(180,140,168,112,0,0,6.283);else{g.moveTo(10,30);g.lineTo(350,30);g.quadraticCurveTo(350,290,180,292);g.quadraticCurveTo(10,290,10,30)}g.fill();
  const gr=g.createRadialGradient(180,140,20,180,140,190);gr.addColorStop(0,'#2f8a52');gr.addColorStop(1,'#1d5e36');g.fillStyle=gr;g.beginPath();if(shape==='oval')g.ellipse(180,140,156,100,0,0,6.283);else{g.moveTo(20,38);g.lineTo(340,38);g.quadraticCurveTo(340,280,180,282);g.quadraticCurveTo(20,280,20,38)}g.fill();
  g.strokeStyle='rgba(243,220,143,.25)';g.lineWidth=1.5;g.beginPath();if(shape==='oval')g.ellipse(180,140,130,80,0,0,6.283);else g.arc(180,40,170,.35,Math.PI-.35);g.stroke()}
function drawCardC(g,x,y,c,up,s=1){const w=26*s,h=37*s;g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+2,y+2,w,h);
  if(!up){g.fillStyle='#8a1e1e';g.fillRect(x,y,w,h);g.strokeStyle='#f4ecd8';g.lineWidth=1.5;g.strokeRect(x+2.5,y+2.5,w-5,h-5);g.strokeStyle='rgba(244,236,216,.35)';for(let i=-h;i<w;i+=5){g.beginPath();g.moveTo(x+Math.max(0,i),y+Math.max(0,-i));g.lineTo(x+Math.min(w,i+h),y+Math.min(h,h-(i+h-w>0?i+h-w:0)));g.stroke()}return}
  g.fillStyle='#fbf6e8';g.fillRect(x,y,w,h);g.strokeStyle='#c8bc9c';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1);
  g.fillStyle=c.s===1||c.s===2?'#c0282a':'#1a1a1a';g.font=`bold ${Math.round(11*s)}px Georgia,serif`;g.textAlign='left';g.textBaseline='top';g.fillText(RANKS[c.r],x+3*s,y+3*s);
  g.font=`${Math.round(15*s)}px Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(SUITS[c.s],x+w/2,y+h*.6)}
function drawChips(g,x,y,amt){if(amt<=0)return;const cols=[[100,'#1a1a1a'],[25,'#2a8a4a'],[5,'#c8302a'],[1,'#f4f0e4']];let left=amt,n=0;
  for(const[v,c]of cols){while(left>=v&&n<8){g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y-n*2.6+1.5,7,3.2,0,0,6.283);g.fill();g.fillStyle=c;g.beginPath();g.ellipse(x,y-n*2.6,7,3.2,0,0,6.283);g.fill();g.strokeStyle='rgba(255,255,255,.6)';g.setLineDash([2,2]);g.beginPath();g.ellipse(x,y-n*2.6,5,2.2,0,0,6.283);g.stroke();g.setLineDash([]);left-=v;n++}}
  g.fillStyle='#f3dc8f';g.font="10px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='center';g.textBaseline='alphabetic';g.fillText('$'+amt,x,y+12)}
function plate(g,x,y,name,sub,hot){g.fillStyle=hot?'rgba(243,220,143,.9)':'rgba(20,12,6,.8)';const w=70;g.fillRect(x-w/2,y-12,w,24);g.fillStyle=hot?'#2a1c12':'#f3dc8f';g.font="10px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='center';g.textBaseline='alphabetic';g.fillText(name,x,y-1);g.fillStyle=hot?'#2a1c12':'#d8c8a0';g.fillText(sub,x,y+9)}

/* ===================== TEXAS HOLD'EM ===================== */
const HOLDEM_NPCS=[
  {name:'Gamblin\' Gus',loose:.06,aggro:.6,bluff:.14,tell:'Gus twirls his mustache'},
  {name:'Mae',loose:-.06,aggro:.3,bluff:.03,tell:'Mae sits up a little straighter'},
  {name:'Earl',loose:.14,aggro:.15,bluff:.02,tell:'Earl\'s hands are shakin\''},
  {name:'Darla',loose:.02,aggro:.45,bluff:.08,tell:'Darla stops chewin\' her gum'},
  {name:'Tex',loose:.1,aggro:.7,bluff:.2,tell:'Tex taps the table twice'},
  {name:'Old Pete',loose:-.1,aggro:.2,bluff:.01,tell:'Pete takes his glasses off'}];
const HOLDEM_STAKES=[{sb:1,bb:2,buy:100,name:'$2/$4 limit'},{sb:5,bb:10,buy:500,name:'$10/$20 limit'}];
let HE=null;
const SEATPOS=[[180,268],[42,140],[180,18],[318,140]],CARDPOS=[[165,208],[26,90],[165,38],[298,90]],BETPOS=[[118,226],[112,182],[238,70],[250,182]];
function best7(cs){let best=null;const n=cs.length;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const h=cs.filter((_,i)=>i!==a&&i!==b);if(h.length!==5)continue;const e=pkEval(h);if(!best||pkCmp(e,best)>0)best=e}return best||pkEval(cs.slice(0,5))}
function holdemLobby(){
  openModal(`<h2>Texas Hold'em</h2><p class=sub>Four-handed limit hold'em in the main salon. Buy in for chips; cash out when you get up. You have $${S.money.toLocaleString()}.</p>${HOLDEM_STAKES.map((s,i)=>`<div class=row><div><b>${s.name}</b><small>Blinds $${s.sb}/$${s.bb}. Buy-in $${s.buy}.</small></div><div class=r><button class="btn hot" data-a=sit data-v=${i} ${S.money>=s.buy?'':'disabled'}>Sit down</button></div></div>`).join('')}<div class=btns><button class=btn data-a=back>Back</button></div>`,
    {sit:i=>holdemSit(HOLDEM_STAKES[+i]),back:()=>boatMenu()})}
function holdemSit(st){S.money-=st.buy;const pool=HOLDEM_NPCS.slice().sort(()=>rnd()-.5);
  HE={st,seats:[{name:pName(),you:1,stack:st.buy},...pool.slice(0,3).map(n=>({...n,stack:Math.round(st.buy*rr(.7,1.6))}))],pool:pool.slice(3),btn:Math.floor(rnd()*4),hand:0,log:'',busy:false,start:st.buy,board:[],phase:'between'};
  holdemDeal()}
function holdemDeal(){const H=HE;if(!H)return;
  // busted locals get up; a fresh face sits down
  H.seats.forEach((s,i)=>{if(!s.you&&s.stack<H.st.bb*2){const n=H.pool.shift()||HOLDEM_NPCS[Math.floor(rnd()*HOLDEM_NPCS.length)];H.pool.push({...s,stack:undefined});H.seats[i]={...n,stack:Math.round(H.st.buy*rr(.8,1.5))};H.log=`${s.name} busts out. ${n.name} sits down.`}});
  if(H.seats[0].stack<H.st.bb){H.log='You\'re out of chips. Buy back in or get up.';H.phase='broke';return holdemUI()}
  H.deck=newDeck();H.board=[];H.street=0;H.hand++;H.btn=(H.btn+1)%4;H.phase='bet';H.reveal=false;H.winners=null;
  for(const s of H.seats){s.cards=[H.deck.pop(),H.deck.pop()];s.bet=0;s.put=0;s.folded=false;s.allin=false;s.acted=false;s.last=''}
  const post=(i,a)=>{const s=H.seats[i],x=Math.min(a,s.stack);s.stack-=x;s.bet+=x;s.put+=x;if(!s.stack)s.allin=true;s.last=a===H.st.sb?'small blind':'big blind'};
  post((H.btn+1)%4,H.st.sb);post((H.btn+2)%4,H.st.bb);H.cur=H.st.bb;H.raises=1;H.toAct=(H.btn+3)%4;
  if(lv('Charm')>=4)H.tellSeat=null;S.time+=4;holdemNext()}
const heBetSize=()=>HE.street<2?HE.st.bb:HE.st.bb*2;
const heActive=()=>HE.seats.filter(s=>!s.folded);
const hePot=()=>HE.seats.reduce((a,s)=>a+s.put,0);
function holdemNext(){const H=HE;if(!H||H.phase!=='bet')return;
  if(heActive().length===1)return holdemAward();
  const canAct=H.seats.filter(s=>!s.folded&&!s.allin);
  const done=canAct.length===0||canAct.every(s=>s.acted&&s.bet===H.cur);
  if(done)return holdemStreet();
  let i=H.toAct;for(let k=0;k<4;k++){const s=H.seats[i];if(!s.folded&&!s.allin&&!(s.acted&&s.bet===H.cur))break;i=(i+1)%4}H.toAct=i;
  holdemUI();
  if(H.seats[i].you)return;H.busy=true;setTimeout(()=>{if(HE!==H)return;H.busy=false;holdemAI(i)},rr(550,950))}
function holdemStreet(){const H=HE;for(const s of H.seats){s.bet=0;s.acted=false;s.last=s.folded?'fold':s.allin?'all in':''}H.cur=0;H.raises=0;H.street++;
  if(H.street===1)H.board.push(H.deck.pop(),H.deck.pop(),H.deck.pop());else if(H.street<=3)H.board.push(H.deck.pop());
  if(H.street>3)return holdemShowdown();
  // everyone left is all in (or just one can still bet): run it out
  if(H.seats.filter(s=>!s.folded&&!s.allin).length<=1){holdemUI();return setTimeout(()=>{if(HE===H)holdemStreet()},700)}
  H.toAct=(H.btn+1)%4;sfx.click();holdemNext()}
function heAct(i,kind){const H=HE,s=H.seats[i],toCall=H.cur-s.bet,size=heBetSize();
  if(kind==='fold'){s.folded=true;s.last='folds'}
  else if(kind==='call'){const x=Math.min(toCall,s.stack);s.stack-=x;s.bet+=x;s.put+=x;if(!s.stack)s.allin=true;s.last=toCall?(s.allin?'all in':`calls $${x}`):'checks'}
  else{const target=H.cur+size,x=Math.min(target-s.bet,s.stack);s.stack-=x;s.bet+=x;s.put+=x;if(!s.stack)s.allin=true;if(s.bet>H.cur){H.cur=s.bet;H.raises++;for(const o of H.seats)if(o!==s)o.acted=false}s.last=s.allin?'all in':toCall?`raises to $${s.bet}`:`bets $${s.bet}`}
  s.acted=true;tone(kind==='fold'?220:520,.04,'triangle',.03);H.toAct=(i+1)%4;holdemNext()}
// the locals think: Monte Carlo equity against the hands still in, pot odds, and personality
function heEquity(s,sims=110){const H=HE,opp=heActive().length-1,known=[...s.cards,...H.board],deck=newDeck().filter(c=>!known.some(k=>k.r===c.r&&k.s===c.s));let w=0;
  for(let n=0;n<sims;n++){const d=deck.slice();for(let i=d.length-1;i>d.length-1-(opp*2+5-H.board.length)&&i>0;i--){const j=Math.floor(rnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
    let k=d.length;const take=()=>d[--k],board=[...H.board];while(board.length<5)board.push(take());const me=best7([...s.cards,...board]);let best=1,ties=0;
    for(let o=0;o<opp;o++){const e=best7([take(),take(),...board]),c=pkCmp(me,e);if(c<0){best=0;break}if(c===0)ties++}if(best)w+=ties?1/(ties+1):1}
  return w/sims}
function holdemAI(i){const H=HE,s=H.seats[i];if(!H||s.folded||s.allin)return holdemNext();
  const eq=heEquity(s),toCall=H.cur-s.bet,pot=hePot(),odds=toCall/(pot+toCall||1),opp=heActive().length-1,fair=1/(opp+1);
  s.eq=eq;const raiseAt=fair+.2-s.aggro*.12,canRaise=H.raises<4;
  if(canRaise&&eq>raiseAt&&rnd()<.45+s.aggro*.5)return heAct(i,'raise');
  if(toCall===0){if(canRaise&&(eq>raiseAt-.08&&rnd()<s.aggro||rnd()<s.bluff))return heAct(i,'raise');return heAct(i,'call')}
  if(eq+s.loose>=odds||(s.loose>.1&&rnd()<.3&&eq>.2))return heAct(i,'call');
  if(canRaise&&rnd()<s.bluff*.5)return heAct(i,'raise');
  return heAct(i,'fold')}
function holdemAward(){const H=HE,w=heActive()[0],pot=hePot();w.stack+=pot;H.log=`${w.you?'You take':w.name+' takes'} the pot, $${pot}. ${w.you?'Nobody wanted to see your cards.':'Everybody else folded.'}`;if(w.you){xp('Charm',2);sfx.pick()}
  for(const s of H.seats)s.put=0;H.phase='between';H.winners=[H.seats.indexOf(w)];holdemUI()}
function holdemShowdown(){const H=HE;H.phase='between';H.reveal=true;const live=H.seats.map((s,i)=>({s,i,e:s.folded?null:best7([...s.cards,...H.board])}));
  const puts=H.seats.map(s=>s.put),msgs=[],win=new Set();
  while(puts.some(p=>p>0)){const m=Math.min(...puts.filter(p=>p>0));let layer=0;puts.forEach((p,k)=>{const x=Math.min(p,m);layer+=x;puts[k]-=x});
    const elig=live.filter(l=>l.e&&H.seats[l.i].put>=m);if(!elig.length)break;let top=[elig[0]];for(const l of elig.slice(1)){const c=pkCmp(l.e,top[0].e);if(c>0)top=[l];else if(c===0)top.push(l)}
    const share=Math.floor(layer/top.length);top.forEach(l=>{l.s.stack+=share;win.add(l.i)});layer-=share*top.length;if(layer)top[0].s.stack+=layer;
    for(const s of H.seats)s.put=Math.max(0,s.put-m)}
  for(const s of H.seats)s.put=0;H.winners=[...win];
  const names=H.winners.map(i=>H.seats[i].you?'You':H.seats[i].name),e=live[H.winners[0]].e;
  H.log=`${names.join(' and ')} win${names.length===1&&names[0]!=='You'?'s':''} with ${HANDS[e[0]]}.`;if(H.winners.includes(0)){xp('Charm',4);sfx.goal()}holdemUI()}
function holdemLeave(){const H=HE;if(!H)return;const chips=H.seats[0].stack+(H.phase==='bet'&&!H.seats[0].folded?0:0);S.money+=chips;const net=chips-H.start;
  HE=null;closeModal();say('Cashin\' out',`You color up $${chips} in chips.${net>0?` Up $${net}. Gus tips his hat.`:net<0?` Down $${-net}. The river giveth.`:' Broke even.'}`)}
function holdemRebuy(){const H=HE;if(S.money<H.st.buy)return toast('Not enough cash to buy back in.');S.money-=H.st.buy;H.seats[0].stack+=H.st.buy;H.start+=H.st.buy;H.phase='between';H.log='Fresh stack of chips.';holdemUI()}
function holdemUI(){const H=HE;if(!H)return;const you=H.seats[0],myTurn=H.phase==='bet'&&H.toAct===0&&!you.folded&&!you.allin,toCall=H.cur-you.bet,size=heBetSize();
  const tell=lv('Charm')>=4&&H.phase==='bet'?H.seats.find(s=>!s.you&&!s.folded&&s.eq>.55&&rnd()<.6):null;
  const btns=myTurn?`<button class=btn data-a=fold>Fold</button><button class="btn hot" data-a=call>${toCall?`Call $${Math.min(toCall,you.stack)}`:'Check'}</button>${H.raises<4&&you.stack>toCall?`<button class=btn data-a=raise>${H.cur?'Raise':'Bet'} $${Math.min(you.stack,toCall+size)}</button>`:''}`
    :H.phase==='between'?`<button class="btn hot" data-a=next>Deal next hand</button>`:H.phase==='broke'?`<button class="btn hot" data-a=rebuy ${S.money>=H.st.buy?'':'disabled'}>Buy back in ($${H.st.buy})</button>`:'<button class=btn disabled>Waitin\' on the table...</button>';
  const msg=H.log||(myTurn?'Your action.':'');
  if(!$('#tbl')){openModal(`<h2>Texas Hold'em <small class=price>${H.st.name}</small></h2>${tableCanvas()}<p class=quote id=heMsg></p><div class=btns id=heBtns></div><div class=btns><button class=btn data-a=leave>Cash out and get up</button></div>`,{_lock:1,quit:()=>holdemLeave(),leave:()=>holdemLeave(),fold:()=>{H.log='';heAct(0,'fold')},call:()=>{H.log='';heAct(0,'call')},raise:()=>{H.log='';heAct(0,'raise')},next:()=>{H.log='';holdemDeal()},rebuy:()=>holdemRebuy()})}
  $('#heMsg').textContent=(tell?tell.tell+'. ':'')+msg;$('#heBtns').innerHTML=btns;holdemDraw()}
function holdemDraw(){const H=HE,g=tctx();if(!g)return;feltTable(g,'oval');
  // board and pot
  for(let i=0;i<5;i++){const x=180-70+i*28,y=112;if(H.board[i])drawCardC(g,x,y,H.board[i],true);else{g.strokeStyle='rgba(243,220,143,.2)';g.strokeRect(x,y,26,37)}}
  g.fillStyle='#f3dc8f';g.font="12px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='center';g.fillText(`Pot $${hePot()+(H.phase==='between'?0:0)}`,180,104);
  H.seats.forEach((s,i)=>{const[x,y]=SEATPOS[i],toC=[(180-x)*.36,(140-y)*.42];
    const hot=H.phase==='bet'&&H.toAct===i,win=H.winners&&H.winners.includes(i);
    // cards toward the middle
    const[cx,cy]=CARDPOS[i];
    if(!s.folded&&s.cards){const show=s.you||(H.reveal&&!s.folded);s.cards.forEach((c,k)=>drawCardC(g,cx+k*16,cy,c,show,i===0?1:.85))}
    if(s.bet>0)drawChips(g,BETPOS[i][0],BETPOS[i][1],s.bet);
    plate(g,x,y,(i===H.btn?'(D) ':'')+(s.you?'You':s.name),`$${s.stack}${s.last?' · '+s.last:''}`,hot||win);
    if(s.folded){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(x-35,y-12,70,24)}})}

/* ===================== BLACKJACK ===================== */
let BJT=null;
const BJ_SEATS=[{name:'Lou',x:70,y:228},{name:'You',x:180,y:250,you:1},{name:'Darlene',x:290,y:228}];
const bjv=h=>{let v=0,a=0;for(const c of h){v+=c.r===12?11:c.r>=8?10:c.r+2;if(c.r===12)a++}while(v>21&&a){v-=10;a--}return{v,soft:a>0}};
function bjShoe(){const d=[];for(let k=0;k<6;k++)d.push(...newDeck());for(let i=d.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
function blackjackTable(){BJT={shoe:bjShoe(),bet:Math.min(25,S.money),phase:'bet',seats:BJ_SEATS.map(s=>({...s,hands:[]})),dealer:[],turn:0,hi:0,log:'Place your bet.'};bjtUI()}
function bjtDraw(){const B=BJT,g=tctx();if(!g)return;feltTable(g,'arc');
  g.fillStyle='rgba(243,220,143,.7)';g.font="10px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='center';g.fillText('BLACKJACK PAYS 3 TO 2',180,112);g.fillText('Dealer must stand on all 17s',180,124);
  // shoe and dealer
  g.fillStyle='#3a2a1a';g.fillRect(300,44,40,26);g.fillStyle='#8a1e1e';g.fillRect(304,48,30,18);
  const hide=B.phase==='turns'||B.phase==='deal';B.dealer.forEach((c,k)=>drawCardC(g,150+k*18,52,c,!(hide&&k===1)));
  if(B.dealer.length&&!hide){g.fillStyle='#f3dc8f';g.fillText(bjv(B.dealer).v,150+B.dealer.length*18+18,74)}
  plate(g,180,28,'Dealer',B.phase==='bet'?'Place your bets':hide?'':`${bjv(B.dealer).v}`,false);
  B.seats.forEach((s,si)=>{s.hands.forEach((h,hi)=>{const ox=s.x-20+hi*44-(s.hands.length>1?22:0);h.cards.forEach((c,k)=>drawCardC(g,ox+k*12,s.y-90-k*4,c,true,.9));
      drawChips(g,ox+14,s.y-36,h.bet);if(h.cards.length){g.fillStyle=h.res==='win'||h.res==='bj'?'#8bc34a':h.res==='lose'||h.res==='bust'?'#e05030':'#f3dc8f';g.font="10px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='center';g.fillText(h.res?{win:'WIN',bj:'BLACKJACK',lose:'LOSE',bust:'BUST',push:'PUSH'}[h.res]:bjv(h.cards).v,ox+14,s.y-96-h.cards.length*4)}
      if(B.phase==='turns'&&B.turn===si&&B.hi===hi){g.strokeStyle='#f3dc8f';g.lineWidth=2;g.strokeRect(ox-4,s.y-96-h.cards.length*4,40,h.cards.length*4+46)}});
    plate(g,s.x,s.y,s.name,s.you?`$${S.money}`:'',B.phase==='turns'&&B.turn===si)})}
function bjtUI(){const B=BJT;if(!B)return;const s=B.seats[1],h=s.hands[B.hi],my=B.phase==='turns'&&B.turn===1&&h;
  let btns='';if(B.phase==='bet')btns=`${[5,25,100].map(v=>`<button class=btn data-a=chip data-v=${v} ${S.money>=B.bet+v?'':'disabled'}>+$${v}</button>`).join('')}<button class=btn data-a=clr>Clear</button><button class="btn hot" data-a=deal ${B.bet>=5&&S.money>=B.bet?'':'disabled'}>Deal ($${B.bet})</button>`;
  else if(my){const two=h.cards.length===2,cv=r=>r===12?12:r>=8?8:r,pair=two&&cv(h.cards[0].r)===cv(h.cards[1].r)&&s.hands.length===1;btns=`<button class="btn hot" data-a=hit>Hit</button><button class=btn data-a=stand>Stand</button>${two&&S.money>=h.bet?'<button class=btn data-a=dbl>Double</button>':''}${pair&&S.money>=h.bet?'<button class=btn data-a=split>Split</button>':''}`}
  else if(B.phase==='done')btns='<button class="btn hot" data-a=again>Next hand</button>';else btns='<button class=btn disabled>Dealer\'s workin\'...</button>';
  if(!$('#tbl')){openModal(`<h2>Blackjack</h2>${tableCanvas()}<p class=quote id=bjMsg></p><div class=btns id=bjBtns></div><div class=btns><button class=btn data-a=leave>Get up from the table</button></div>`,{_lock:1,quit:()=>bjtLeave(),leave:()=>bjtLeave(),
    chip:v=>{B.bet+=+v;bjtUI()},clr:()=>{B.bet=0;bjtUI()},deal:()=>bjtDeal(),hit:()=>bjtHit(),stand:()=>bjtStand(),dbl:()=>bjtDouble(),split:()=>bjtSplit(),again:()=>{B.phase='bet';B.log='Place your bet.';B.dealer=[];for(const s of B.seats)s.hands=[];if(B.bet>S.money)B.bet=Math.min(25,S.money);bjtUI()}})}
  $('#bjMsg').textContent=B.log;$('#bjBtns').innerHTML=btns;bjtDraw()}
function bjtLeave(){if(BJT&&BJT.phase!=='bet'&&BJT.phase!=='done')return toast('Finish the hand first.');BJT=null;boatMenu()}
const bjCard=()=>{if(BJT.shoe.length<78)BJT.shoe=bjShoe();return BJT.shoe.pop()};
function bjtDeal(){const B=BJT;if(S.money<B.bet||B.bet<5)return;S.money-=B.bet;B.phase='deal';S.time+=3;
  for(const s of B.seats)s.hands=[{cards:[],bet:s.you?B.bet:pick([10,25,25,50]),res:null}];B.dealer=[];
  const order=[];for(let r=0;r<2;r++){for(const s of B.seats)order.push(()=>s.hands[0].cards.push(bjCard()));order.push(()=>B.dealer.push(bjCard()))}
  let k=0;const step=()=>{if(BJT!==B)return;order[k++]();tone(700,.03,'triangle',.02);bjtUI();if(k<order.length)setTimeout(step,220);else bjtAfterDeal()};B.log='Cards are out...';step()}
function bjtAfterDeal(){const B=BJT;const up=B.dealer[0].r;
  if((up===12||up>=8)&&bjv(B.dealer).v===21){B.log='Dealer peeks... blackjack.';return bjtSettle()}
  for(const s of B.seats){const h=s.hands[0];if(bjv(h.cards).v===21){h.res='bj';h.done=1}}
  B.phase='turns';B.turn=0;B.hi=0;bjtNextTurn()}
function bjtNextTurn(){const B=BJT;while(B.turn<3){const s=B.seats[B.turn];while(B.hi<s.hands.length&&s.hands[B.hi].done)B.hi++;if(B.hi<s.hands.length)break;B.turn++;B.hi=0}
  if(B.turn>=3)return bjtDealer();const s=B.seats[B.turn];
  if(s.you){B.log=`Dealer shows ${RANKS[B.dealer[0].r]}. Your ${bjv(s.hands[B.hi].cards).v}.`;return bjtUI()}
  bjtUI();setTimeout(()=>{if(BJT!==B)return;const h=s.hands[B.hi],{v,soft}=bjv(h.cards),d=B.dealer[0].r>=8?(B.dealer[0].r===12?11:10):B.dealer[0].r+2;
    const hit=soft?(v<=17||(v===18&&d>=9)):(v<=11||(v<=16&&d>=7)||(v===12&&d<=3));
    if(h.cards.length===2&&!soft&&(v===10||v===11)&&d<=9){h.bet*=2;h.cards.push(bjCard());h.done=1;B.log=`${s.name} doubles down.`}
    else if(hit){h.cards.push(bjCard());B.log=`${s.name} hits.`;if(bjv(h.cards).v>21){h.res='bust';h.done=1;B.log=`${s.name} busts.`}}
    else{h.done=1;B.log=`${s.name} stands on ${v}.`}
    bjtNextTurn()},700)}
function bjtHit(){const B=BJT,h=B.seats[1].hands[B.hi];h.cards.push(bjCard());const v=bjv(h.cards).v;if(v>21){h.res='bust';h.done=1;B.log='Bust.'}else if(v===21)h.done=1;bjtNextTurn()}
function bjtStand(){const B=BJT;B.seats[1].hands[B.hi].done=1;bjtNextTurn()}
function bjtDouble(){const B=BJT,h=B.seats[1].hands[B.hi];if(S.money<h.bet)return;S.money-=h.bet;h.bet*=2;h.cards.push(bjCard());if(bjv(h.cards).v>21)h.res='bust';h.done=1;B.log='Doubled down.';bjtNextTurn()}
function bjtSplit(){const B=BJT,s=B.seats[1],h=s.hands[0];if(S.money<h.bet)return;S.money-=h.bet;const c2=h.cards.pop();s.hands.push({cards:[c2,bjCard()],bet:h.bet,res:null,split:1});h.cards.push(bjCard());h.split=1;B.log='Split. Play your first hand.';bjtUI()}
function bjtDealer(){const B=BJT;B.phase='dealer';B.log='Dealer turns over the hole card.';bjtUI();
  const live=B.seats.some(s=>s.hands.some(h=>!h.res));const step=()=>{if(BJT!==B)return;if(live&&bjv(B.dealer).v<17){B.dealer.push(bjCard());tone(700,.03,'triangle',.02);bjtUI();setTimeout(step,600)}else bjtSettle()};setTimeout(step,700)}
function bjtSettle(){const B=BJT;B.phase='done';const d=bjv(B.dealer).v,dbj=d===21&&B.dealer.length===2;let net=0;
  for(const s of B.seats)for(const h of s.hands){const v=bjv(h.cards).v,bj=v===21&&h.cards.length===2&&!h.split;let pay=0;
    if(h.res==='bust'){pay=0}else if(bj&&!dbj){h.res='bj';pay=h.bet*2.5}else if(dbj&&!bj){h.res='lose'}else if(dbj&&bj){h.res='push';pay=h.bet}
    else if(d>21||v>d){h.res='win';pay=h.bet*2}else if(v===d){h.res='push';pay=h.bet}else h.res='lose';
    if(s.you){S.money+=Math.round(pay);net+=Math.round(pay)-h.bet}}
  B.log=net>0?`You win $${net}.`:net<0?`You lose $${-net}.`:'Push.';if(net>0){xp('Charm',2);sfx.pick()}bjtUI()}
