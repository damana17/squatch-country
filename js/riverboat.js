/* ---------- The Columbia Belle: a sternwheeler that works the river once a month ----------
   Day 13 of every month she steams upriver from Portland and ties up at the Stevenson dock that evening.
   She stays through day 16, then heads back downriver on the morning of day 17.
   On board: blackjack, five-card draw with Gamblin' Gus, coffee and pie, and the view. */
const BOAT={dock:[71.2,177.4],moor:78.5,y:179.6,arrive:13,leave:17};
function boatPos(){
  if(!S||act()===1||S.scene)return null;const d=dom(),t=S.time;
  if(d>BOAT.arrive&&d<BOAT.leave)return{x:BOAT.moor,docked:true,dir:1,moving:false};
  if(d===BOAT.arrive){const f=clamp((t-480)/600,0,1);if(f<=0)return null;return{x:-10+(BOAT.moor+10)*f,docked:f>=1,dir:1,moving:f<1}}
  if(d===BOAT.leave){const f=clamp((t-480)/600,0,1);if(f>=1)return null;return{x:BOAT.moor-(BOAT.moor+12)*f,docked:f<=0,dir:-1,moving:f>0}}
  return null}
const boatDocked=()=>{const b=boatPos();return!!(b&&b.docked)};
function boatNote(){const d=dom();return d<BOAT.arrive?` The Columbia Belle docks in Stevenson on day ${BOAT.arrive}.`:d<BOAT.leave?` The Columbia Belle is tied up at the Stevenson dock until day ${BOAT.leave}.`:' The Columbia Belle is back next month.'}
function riverDay(){if(act()===1)return'';const d=dom();
  if(d===BOAT.arrive)return`\nThe Columbia Belle is steamin' upriver. She ties up at the Stevenson dock this evenin', through day ${BOAT.leave-1}. Cards on board.`;
  if(d===BOAT.leave)return'\nThe Columbia Belle pulls out of Stevenson this mornin\'. Back next month.';return''}
OBJ.push(
  {t:'riverboat',get x(){const b=boatPos();return b?b.x:-999},y:BOAT.y,draw:drawBoat},
  {t:'gangway',x:BOAT.dock[0],y:BOAT.dock[1],get lab(){return boatDocked()?'Board the Columbia Belle':null},fn:()=>boatMenu()});

/* --- drawing: three white decks, red trim, twin stacks, a big red wheel at the stern --- */
function drawBoat(o,sx,sy){
  const b=boatPos();if(!b)return;const L=200,night=dark()>.3,wc=night?'#ffd97a':'#9ab8c8';
  bx=sx-L/2*p;by=sy-74*p;fl=b.dir<0;fw=L;
  // wake and reflection
  E('rgba(255,255,255,.25)',L/2,72,L/2+10,4,0,0);if(b.moving)for(let i=0;i<5;i++)E('rgba(255,255,255,.35)',-6-i*9-((T*20)%9),70+(i%2)*2,6,1.4,0,0);
  // hull
  PG('#5a2a22',[[14,60],[L-6,60],[L,52],[L-4,70],[18,70]]);RR('#f2ede0',16,56,L-20,5,.4);LN('#b8322a',1,[[16,58],[L-6,58]]);
  // main deck cabin with windows and rail
  RR('#f4f1e8',22,38,L-40,18,.6);for(let x=28;x<L-24;x+=10)RR(wc,x,42,6,7,.6,0);LN('#b8322a',.8,[[22,38],[L-18,38]]);
  for(let x=20;x<L-14;x+=4)LN('#e8e2d0',.35,[[x,52],[x,56]]);LN('#e8e2d0',.5,[[20,52],[L-14,52]]);
  // second deck
  RR('#f4f1e8',40,24,L-80,14,.6);for(let x=46;x<L-44;x+=9)RR(wc,x,27,5,6,.5,0);LN('#b8322a',.8,[[40,24],[L-40,24]]);
  // pilot house
  RR('#f4f1e8',L-72,10,26,14,.6);RR(wc,L-68,13,18,6,.4,0);PG('#b8322a',[[L-74,10],[L-59,4],[L-44,10]]);
  // twin stacks with crowns, smoke
  for(const x of[L-36,L-28]){RR('#2a2a2a',x,-4,5,42,.4);PG('#2a2a2a',[[x-2,-4],[x+2.5,-9],[x+7,-4]]);for(let i=0;i<3;i++)E(`rgba(${night?'90,90,95':'190,190,195'},${.5-i*.12})`,x+2.5-(i*6+((T*6)%6))*(b.moving?1:.4),-12-i*6-((T*4)%6),3+i*1.6,2.2+i,0,0)}
  // name board
  RR('#1e3a5a',60,56.6,72,3.6,.4);signText(BOAT_NAME,bx+(fl?L-96:96)*p,by+58.4*p,70*p,3.6*p);
  // the stern wheel
  const cx=10,cy=56,R=14,a=T*(b.moving?3:.5)*(b.dir<0?-1:1);RR('#f4f1e8',6,38,10,4,.4);
  E('#8a1e1a',cx,cy,R,R,0,0);E('#5a1a16',cx,cy,R-3,R-3,0,0);for(let i=0;i<10;i++){const q=a+i*Math.PI/5;LN('#c83a2a',1.2,[[cx,cy],[cx+Math.cos(q)*R,cy+Math.sin(q)*R]])}E('#2a2a2a',cx,cy,2,2,0,0);
  E('rgba(255,255,255,.4)',cx,70,R+4,2.4,0,0);
  // gangway to the dock when she's tied up
  if(b.docked&&b.dir>0){fl=false;LN('#8a6a42',2,[[-6,50],[22,52]]);LN('#5a3a22',.5,[[-6,47],[22,49]])}}
const BOAT_NAME='COLUMBIA BELLE';

/* --- on board --- */
function boatMenu(){
  if(!boatDocked())return toast('She\'s not tied up right now.');
  say('The Columbia Belle','Brass rails, red velvet, and the river slidin\' by under the windows. A piano somewhere. Cards in the main salon, pie in the galley.',
    [['Blackjack','bj'],['Five-card draw with Gus','pk'],['Coffee and pie ($6)','pie'],['Watch the river','view'],['Go ashore','close']],
    {bj:()=>bjTable(),pk:()=>pokerTable(),pie:()=>{if(S.money<6)return toast('Six bucks for pie. You don\'t have it.');S.money-=6;S.energy=Math.min(100,S.energy+25);S.time+=20;closeModal();toast('Marionberry pie and coffee strong enough to float a horseshoe. +25 energy.')},
     view:()=>{S.time+=60;xp('Outdoors',8);closeModal();toast(pick(['Barges, a tug, and a sturgeon that rolls like a log. You watch for an hour.','The Bridge of the Gods slides past. Wind surfers out by Hood River.','An osprey takes a fish right off the bow.']))}})}

/* --- cards --- */
const SUITS=['♠','♥','♦','♣'],RANKS=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];
function newDeck(){const d=[];for(let s=0;s<4;s++)for(let r=0;r<13;r++)d.push({r,s});for(let i=d.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
const cardHTML=(c,o={})=>c&&!o.back?`<span class="card${c.s===1||c.s===2?' r':''}${o.sel?' sel':''}"${o.i!==undefined?` data-a=tog data-v=${o.i}`:''}>${RANKS[c.r]}<i>${SUITS[c.s]}</i></span>`:'<span class="card back"></span>';
const STAKES=[10,25,100];
function stakeRow(cur,act_){return`<div class=btns>${STAKES.map(s=>`<button class="btn${s===cur?' hot':''}" data-a=${act_} data-v=${s} ${S.money>=s?'':'disabled'}>$${s}</button>`).join('')}</div>`}

/* Blackjack: dealer stands on 17, blackjack pays 3 to 2, double down on your first two cards */
let BJ=null;
const bjVal=h=>{let v=0,a=0;for(const c of h){const r=c.r;v+=r===12?11:r>=8?10:r+2;if(r===12)a++}while(v>21&&a){v-=10;a--}return v};
function bjTable(msg){
  const b=BJ,bet=(b&&b.bet)||10;
  let h=`<h2>Blackjack</h2><p class=sub>The dealer\'s got a gold tooth and a fresh deck. $${S.money.toLocaleString()} on you.</p>`;
  if(b&&b.p.length){const hide=!b.done;h+=`<p class=sub>Dealer${hide?'':` (${bjVal(b.d)})`}</p><div class=cards>${b.d.map((c,i)=>cardHTML(c,{back:hide&&i===1})).join('')}</div><p class=sub>You (${bjVal(b.p)}) · bet $${b.bet}</p><div class=cards>${b.p.map(c=>cardHTML(c)).join('')}</div>`}
  h+=`<p class=quote>${esc(msg||'Place your bet.')}</p>`;
  if(b&&b.p.length&&!b.done)h+=`<div class=btns><button class="btn hot" data-a=hit>Hit</button><button class=btn data-a=stand>Stand</button>${b.p.length===2&&S.money>=b.bet?'<button class=btn data-a=dbl>Double</button>':''}</div>`;
  else h+='<p class=sub>Bet:</p>'+stakeRow(bet,'deal');
  h+='<div class=btns><button class=btn data-a=back>Leave the table</button></div>';
  openModal(h,{deal:v=>bjDeal(+v),hit:()=>{b.p.push(b.deck.pop());if(bjVal(b.p)>21)bjEnd('Bust.');else bjTable('Hit or stand?')},stand:()=>bjDealer(),dbl:()=>{S.money-=b.bet;b.bet*=2;b.p.push(b.deck.pop());if(bjVal(b.p)>21)bjEnd('Doubled and bust. Ouch.');else bjDealer()},back:()=>{BJ=null;boatMenu()}})}
function bjDeal(bet){if(S.money<bet)return toast('Not enough cash for that bet.');S.money-=bet;const deck=newDeck();BJ={bet,deck,p:[deck.pop(),deck.pop()],d:[deck.pop(),deck.pop()],done:false};S.time+=5;
  const pb=bjVal(BJ.p)===21,db=bjVal(BJ.d)===21;if(pb||db){BJ.done=true;if(pb&&db){S.money+=bet;return bjTable('Both blackjack. Push.')}if(pb){S.money+=Math.round(bet*2.5);xp('Charm',4);sfx.goal();return bjTable(`Blackjack! +$${Math.round(bet*1.5)}.`)}return bjTable('Dealer\'s got blackjack.')}
  bjTable('Hit or stand?')}
function bjDealer(){const b=BJ;while(bjVal(b.d)<17)b.d.push(b.deck.pop());const p=bjVal(b.p),d=bjVal(b.d);
  if(d>21||p>d){S.money+=b.bet*2;xp('Charm',3);sfx.pick();bjEnd(d>21?`Dealer busts. +$${b.bet}.`:`You win. +$${b.bet}.`,1)}else if(p===d){S.money+=b.bet;bjEnd('Push. Your money back.',1)}else bjEnd(`Dealer\'s ${d} beats your ${p}.`,1)}
function bjEnd(m){BJ.done=true;bjTable(m)}

/* Five-card draw against Gamblin' Gus: ante, draw up to 3, then check or raise. Gus may fold to a raise. */
let PK=null;
const HANDS=['High card','a pair','two pair','three of a kind','a straight','a flush','a full house','four of a kind','a straight flush'];
function pkEval(h){const rs=h.map(c=>c.r).sort((a,b)=>b-a),cnt={};for(const r of rs)cnt[r]=(cnt[r]||0)+1;
  const groups=Object.entries(cnt).map(([r,n])=>[n,+r]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]),fl_=h.every(c=>c.s===h[0].s);
  const u=[...new Set(rs)];let st=u.length===5&&(u[0]-u[4]===4),top=u[0];if(!st&&u.length===5&&u[0]===12&&u[1]===3&&u[4]===0){st=true;top=3}
  let cat=st&&fl_?8:groups[0][0]===4?7:groups[0][0]===3&&groups[1][0]===2?6:fl_?5:st?4:groups[0][0]===3?3:groups[0][0]===2&&groups[1][0]===2?2:groups[0][0]===2?1:0;
  return[cat,...(st?[top]:groups.map(g=>g[1]))]}
const pkCmp=(a,b)=>{for(let i=0;i<Math.max(a.length,b.length);i++){const d=(a[i]||0)-(b[i]||0);if(d)return d}return 0};
// which cards Gus throws back
function gusDiscard(h){const e=pkEval(h);if(e[0]>=4)return[];const cnt={};for(const c of h)cnt[c.r]=(cnt[c.r]||0)+1;
  if(e[0]>=1)return h.map((c,i)=>cnt[c.r]>1?-1:i).filter(i=>i>=0).slice(0,3);
  const bs={};for(const c of h)bs[c.s]=(bs[c.s]||0)+1;const fs=Object.keys(bs).find(s=>bs[s]===4);if(fs!==undefined)return h.map((c,i)=>c.s!=+fs?i:-1).filter(i=>i>=0);
  return h.map((c,i)=>[c.r,i]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1])}
function pokerTable(msg){
  const k=PK;let h=`<h2>Five-card draw</h2><p class=sub>Gamblin\' Gus: waxed mustache, pinky ring, smells like cigars and cologne. $${S.money.toLocaleString()} on you.</p>`;
  if(k){const show=k.phase==='done';h+=`<p class=sub>Gus${show?` (${HANDS[pkEval(k.gus)[0]]})`:''} · pot $${k.pot}</p><div class=cards>${k.gus.map(c=>cardHTML(c,{back:!show})).join('')}</div>
    <p class=sub>You (${HANDS[pkEval(k.me)[0]]})${k.phase==='draw'?' · tap up to 3 cards to throw back':''}</p><div class=cards>${k.me.map((c,i)=>cardHTML(c,{sel:k.toss.has(i),i:k.phase==='draw'?i:undefined})).join('')}</div>`}
  h+=`<p class=quote>${esc(msg||'Ante up.')}</p>`;
  if(k&&k.phase==='draw')h+=`<div class=btns><button class="btn hot" data-a=draw>${k.toss.size?`Draw ${k.toss.size}`:'Stand pat'}</button></div>`;
  else if(k&&k.phase==='bet')h+=`<div class=btns><button class="btn hot" data-a=raise ${S.money>=k.stake?'':'disabled'}>Raise $${k.stake}</button><button class=btn data-a=check>Check</button></div>`;
  else h+='<p class=sub>Ante:</p>'+stakeRow((k&&k.stake)||10,'ante');
  h+='<div class=btns><button class=btn data-a=back>Leave the table</button></div>';
  openModal(h,{ante:v=>pkDeal(+v),tog:i=>{i=+i;if(k.toss.has(i))k.toss.delete(i);else if(k.toss.size<3)k.toss.add(i);pokerTable(msg)},draw:()=>pkDraw(),raise:()=>pkRaise(),check:()=>pkShow(false),back:()=>{PK=null;boatMenu()}})}
function pkDeal(stake){if(S.money<stake)return toast('Not enough cash for that ante.');S.money-=stake;const deck=newDeck();
  PK={stake,deck,me:[...Array(5)].map(()=>deck.pop()),gus:[...Array(5)].map(()=>deck.pop()),toss:new Set(),phase:'draw',pot:stake*2};S.time+=5;
  pokerTable('Gus shuffles like a magician. "Your draw, friend."')}
function pkDraw(){const k=PK;for(const i of k.toss)k.me[i]=k.deck.pop();const gd=gusDiscard(k.gus);for(const i of gd)k.gus[i]=k.deck.pop();k.toss=new Set();k.phase='bet';
  let tell=`Gus draws ${gd.length||'none'}.`;
  if(lv('Charm')>=4){const strong=pkEval(k.gus)[0]>=2,right=rnd()<.8;tell+=' '+((strong===right)?'He\'s tappin\' his chips and tryin\' not to smile.':'He keeps glancin\' at the door.')+' (Charm)'}
  pokerTable(tell+' Check, or raise?')}
function pkRaise(){const k=PK;S.money-=k.stake;k.pot+=k.stake;const g=pkEval(k.gus)[0];
  const call=g>=2||(g===1&&rnd()<.75)||(g===0&&rnd()<.25);
  if(!call){S.money+=k.pot;xp('Charm',4);sfx.pick();k.phase='done';k.gusFold=true;return pokerTable(`Gus folds. "Too rich for me." You take $${k.pot}.`)}
  k.pot+=k.stake;pkShow(true)}
function pkShow(){const k=PK;k.phase='done';const a=pkEval(k.me),b=pkEval(k.gus),c=pkCmp(a,b);
  if(c>0){S.money+=k.pot;xp('Charm',5);sfx.goal();S.cardsWon=(S.cardsWon||0)+1;pokerTable(`Your ${HANDS[a[0]]} beats his ${HANDS[b[0]]}. You rake in $${k.pot}.`)}
  else if(c===0){S.money+=Math.round(k.pot/2);pokerTable('Dead even. Split the pot.')}
  else pokerTable(`Gus lays down ${HANDS[b[0]]}. "Better luck next time, friend."`)}

/* --- map marks: things worth a dot on the map and minimap --- */
function mapMarks(){const m=[];if(!S||act()===1)return m;
  if(S.cl&&S.cl.pkg)m.push([195.4,101.6,'#e0402a']);
  if(boatDocked())m.push([BOAT.dock[0],BOAT.dock[1],'#4ab0e8']);
  return m}
// Cletus's contact waits by the Trout Lake board while you're carrying his package
OBJ.push({t:'contact',x:197.6,y:101.9,draw:(o,sx,sy)=>{if(!S||!S.cl||!S.cl.pkg)return;
  bx=sx-22*p;by=sy-20*p;fl=false;fw=44;SHD(22,19,22,2);RR('#3a4a5a',0,6,30,10,2);RR('#2e3a46',20,0,10,8,1.5);RR('#9ab8c8',22,1.6,6,4,.6,0);E('#1a1a1a',7,17,3.4,3.4);E('#1a1a1a',25,17,3.4,3.4);
  drawPerson(sx+16*p,sy+1*p,'l',0,{shirt:'#2a2a2a',plaid:null,pants:'#3a3a3a',cap:'#6a2a2a',beard:'#3a2a1a'});
  if(Math.floor(T*2)%2===0){bx=sx-22*p;by=sy-20*p;RR('#ffd35a',36,-14,4,8,1);RR('#ffd35a',36,-4,4,3,1)}}});
