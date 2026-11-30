// Towns and interiors
/* ---------- towns & interiors ---------- */
const BAR_ROWS=["##############","#OOOOOOOO..J.#","#............#","#KKKKKKKK....#","#ssssssss..PP#","#..........PP#","#.TT...TT....#","#.TT...TT....#","#............#","######EE######"];
const DINER_ROWS=["##############","#GGGGG.......#","#............#","#CCCCCC......#","#ssssss......#","#........TT..#","#.bTb....TT..#","#.bTb........#","#............#","######EE######"];
const GROC_ROWS=["################","#FFFFFFFFFFFFFF#","#..............#","#.PP..CC..SS...#","#.PP..CC..SS...#","#..............#","#.MM..DD..BB...#","#.MM..DD..BB...#","#..............#","#..........RRR.#","#..............#","#######EE#######"];
const SCN={
  grocery:{name:'Gorge Grocery',kind:'grocery',rows:GROC_ROWS,floor:['#dcd6c4','#cdc6b2'],wall:'#6f8a6a',npc:[{x:14.5,y:9.9,d:'l',o:{shirt:'#3a7a4a',plaid:'#2a5a3a',hair:'#2a1a10',bun:1,apron:'#e8e0c8'},name:'Rosa',lines:["Paper or plastic? Kidding, it's all paper out here.","Huckleberry pie's fresh. Well, fresh-ish.","Ribeye's on sale. Throw it on your campfire.","You the one chasin' Bigfoot? My cousin seen him once. Or a bear. Or my uncle."]}]},
  bar_cougar:{name:'Lava Rock Tavern',kind:'bar',rows:BAR_ROWS,floor:['#6b4a30','#5e4028'],wall:'#3a2a20',npc:[{x:4.5,y:2.6,d:'d',o:{shirt:'#2a2a2a',plaid:'#151515',beard:'#3a2a1a',cap:'#1a3a6a'},name:'Hank',bartender:1,lines:["What'll it be?","We got two kinds of beer. Cold and warmer.","Last guy who said he saw Bigfoot paid his tab in quarters."]},{x:3.5,y:4.6,d:'u',o:{shirt:'#4a6a3a',plaid:'#2a4a2a',cap:'#d8d0b0',beard:'#9a9a9a'},name:'Old Earl'}]},
  bar_carson:{name:'Wind River Saloon',kind:'bar',rows:BAR_ROWS,floor:['#76523a','#684830'],wall:'#4a2e22',npc:[{x:5.5,y:2.6,d:'d',o:{shirt:'#8a2a3a',plaid:'#5a1a2a',hair:'#d8b060',bun:1},name:'Lou',bartender:1,lines:["Hot springs are up the road. Beer's right here.","Don't feed the pool table quarters, it eats 'em.","Loggers swear somethin' throws rocks at the cut blocks at night."]},{x:7.5,y:4.6,d:'u',o:{shirt:'#c86a2a',plaid:'#8a4a1a',cap:'#2a2a2a',beard:'#5a3a1a'},name:'Dusty'},{x:10.5,y:8.6,d:'l',o:{shirt:'#2a6a6a',plaid:'#1a4a4a',hair:'#a0a0a0',bun:1},name:'Doc Marla',marla:1}]},
  diner:{name:'Riverside Diner',kind:'diner',rows:DINER_ROWS,floor:['#e6e0d0','#3e3a36'],wall:'#3a6a8a',menu:[['Biscuits & Gravy',9,50],['Bacon Cheeseburger',12,60],['Fish & Chips',13,60],['Salmon Plate',16,70],['Slice of Marionberry Pie',5,25],['Bottomless Coffee',2,15]],npc:[{x:9.5,y:2.6,d:'d',o:{shirt:'#e8a0b0',plaid:'#c88090',hair:'#5a3a2a',bun:1,apron:'#ffffff'},name:'Peg',lines:["Sit anywhere, hon.","Salmon's out of the Columbia this mornin'.","Coffee's bottomless. So's my patience. Mostly."]}]},
  jail:{name:'Skamania County Sheriff',kind:'jail',rows:['##############','#|||||||.....#','#|....c|..DD.#','#|.....|.....#','#||||||||....#','#............#','#.ff......ff.#','#............#','#............#','######EE######'],floor:['#cfc8b8','#c2bba8'],wall:'#8a9a8a',npc:[{x:3.5,y:3.4,d:'d',o:{shirt:'#e07a2a',plaid:'#c0601a',pants:'#e07a2a',beard:'#ececec',hair:'#e0e0e0',nocap:1},name:'Uncle Dale',quiet:1,cell:1},{x:10.5,y:3.6,d:'d',o:{shirt:'#b8a878',plaid:'#9a8a60',cap:'#6a5a3a',beard:'#a07050'},name:'Sheriff Pruitt',quiet:1}]},
  cafe:{name:'Huckleberry Cafe',kind:'diner',rows:DINER_ROWS,floor:['#e8dccc','#7a6aa8'],wall:'#5b4a9c',menu:[['Huckleberry Milkshake',6,30],['Huckleberry Pancakes',10,50],['Elk Burger',14,60],['Slice of Huckleberry Pie',5,25],['Coffee',2,15]],togo:[['Huckleberry Pie',10]],npc:[{x:9.5,y:2.6,d:'d',o:{shirt:'#5b4a9c',plaid:'#3a2a7a',hair:'#c9a060',bun:1,apron:'#ffffff'},name:'June',lines:["Milkshakes are huckleberry. All of 'em.","Mt. Adams is out today. Go look at her.","We picked those berries ourselves, up on the mountain."]}]}
};
const GROC={F:['Cold Drinks',[['Beer',8,6],['Soda',2,1],['Energy Drink',4,1],['Coffee',3,1]]],P:['Produce',[['Apples',3,3],['Bananas',2,3],['Huckleberries',5,6]]],C:['Canned & Dry',[['Canned Chili',3,1],['Instant Ramen',1,1],['Pancake Mix',4,1]]],S:['Snacks',[['Potato Chips',3,1],['Candy Bar',2,1],['Trail Mix',4,1],['Jerky',2,1]]],M:['Meat & Deli',[['Ribeye',14,1],['Hot Dogs',5,1],['Deli Sandwich',7,1]]],D:['Dairy & Eggs',[['Eggs',4,1],['Cheese',4,1]]],B:['Bakery',[['Huckleberry Pie',10,1],['Bread',3,1],['Donuts',8,1]]]};
const SHELFCOL={F:['#d8402a','#2a6ad8','#e8c030','#f0f0f0'],P:['#c8302a','#e8c030','#5a9a3a','#5b4a9c'],C:['#c8402a','#e8802a','#d8c8a0'],S:['#e8c030','#2a6ad8','#d8402a'],M:['#d86a6a','#b83a3a','#e8b0a0'],D:['#f4f0e4','#e8d070','#f8f8f8'],B:['#c8904a','#a8703a','#5b4a9c']};
const sc_=()=>SCN[S.scene];
const sct=(x,y)=>{const r=sc_().rows[Math.floor(y)];return r?(r[Math.floor(x)]||'#'):'#'};
const sWalk=c=>c==='.'||c==='s'||c==='E'||(typeof caveWalk==='function'&&!!S.scene&&sc_().kind==='cave'&&caveWalk(c));
function sceneFree(x,y){const r=.28;return sWalk(sct(x-r,y-r*.5))&&sWalk(sct(x+r,y-r*.5))&&sWalk(sct(x-r,y+r*.5))&&sWalk(sct(x+r,y+r*.5))}
function enterScene(id){exitFP();fishing=null;S.sceneRet={x:pl.x,y:pl.y};S.scene=id;const rows=SCN[id].rows,ex=rows[rows.length-1].indexOf('E');pl.x=ex+1;pl.y=rows.length-1.5;pl.dx=0;pl.dy=-1;hudCache='';lastZone=SCN[id].name;sfx.click();toast(`Welcome to ${SCN[id].name}.`)}
function exitScene(){const r=S.sceneRet||{x:66,y:102};S.scene=null;pl.x=r.x;pl.y=r.y+.4;pl.dx=0;pl.dy=1;hudCache='';lastZone='';updZone()}
function updScene(dt){
  const m=readMove();if(m.m>0){pl.dx=m.x;pl.dy=m.y}
  const ox=pl.x,oy=pl.y,spd=3.6*m.m*(sct(pl.x,pl.y)==='r'?.55:sct(pl.x,pl.y)==='c'?.5:1);
  if(buzz>=3&&m.m>0){const w=Math.min(1,(buzz-2)/3)*.45;m.x+=Math.sin(T*2.3)*w;m.y+=Math.cos(T*1.7)*w}
  if(m.m>0){if(sceneFree(pl.x+m.x*spd*dt,pl.y))pl.x+=m.x*spd*dt;if(sceneFree(pl.x,pl.y+m.y*spd*dt))pl.y+=m.y*spd*dt}
  const mv=dist(ox,oy,pl.x,pl.y);pl.moving=mv>.001;pl.anim+=mv;pl.still=pl.moving?0:pl.still+dt;
  if(sct(pl.x,pl.y)==='E'&&pl.dy>0)exitScene();
}
function sceneAction(){
  const sc=sc_(),tx=Math.floor(pl.x),ty=Math.floor(pl.y);let best=null,bd=1.5;
  const cand=(d,label,fn)=>{if(d<bd){bd=d;best={label,fn}}};
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const c=sct(tx+dx,ty+dy),d=dist(pl.x,pl.y,tx+dx+.5,ty+dy+.5);
    if(sc.kind==='grocery'&&GROC[c])cand(d,`Browse ${GROC[c][0]}`,()=>aisle(c));
    else if(c==='R')cand(d,'Talk to the cashier',()=>chatNPC(sc.npc[0]));
    else if(c==='K')cand(d,`Belly up to the bar`,()=>barMenu());
    else if(c==='C')cand(d,'Order food',()=>dinerMenu());
    else if(c==='P'&&sc.kind==='bar')cand(d,'Shoot pool',poolMenu);
    else if(c==='J')cand(d,'Play the jukebox ($1)',jukebox);
    else if(c==='D')cand(d,'Talk to Sheriff Pruitt',sheriffTalk);
    else if(c==='|'&&sc.kind==='jail')cand(d+.2,act()>=3?'Talk to Uncle Dale':'Talk to Uncle Dale through the bars',cellTalk);
    else if(c==='T'&&sc.kind==='diner')cand(d+.3,'Grab a table and order',()=>dinerMenu());
    else interiorCands(sc,c,d,cand);
  }
  for(const n of sc.npc||[])if(n.act)cand(dist(pl.x,pl.y,n.x,n.y)+.25,n.cat?'Pet the cat':`Talk to ${n.name}`,()=>INTERIOR_ACTS[n.act]());else if(n.marla)cand(dist(pl.x,pl.y,n.x,n.y),'Talk to Doc Marla',marlaMenu);else if(n.quiet){if(!n.cell)cand(dist(pl.x,pl.y,n.x,n.y)+.2,'Talk to Sheriff Pruitt',sheriffTalk)}else if(!n.bartender){const d=dist(pl.x,pl.y,n.x,n.y);if(sc.kind==='diner')cand(d,`Order from ${n.name}`,()=>dinerMenu());else if(n.lines)cand(d,`Talk to ${n.name}`,()=>chatNPC(n));else cand(d,`Talk to ${n.name}`,()=>say(n.name,pick(LORE)))}
  return best;
}
const LORE=["Back in 1924, miners up Ape Canyon swore a bunch of hairy apes chucked rocks at their cabin all night. Been called Ape Canyon ever since.","Skamania County passed a law in 1969 makin' it illegal to kill a Sasquatch. Law's still on the books, more or less.","I heard 'em knockin' on trees up the Wind River one night. Wood knocks. Ain't no woodpecker does that at midnight.","Fella found a footprint by Ape Cave, seventeen inches. Plaster cast's in somebody's garage.","You want to see him, you gotta sit still. Real still. And bring food. He likes sweets."];
function chatNPC(n){const t=TOWN_OF[S.scene];if(act()===2&&t&&rep(t)<25)return say(n.name,pick(['We don\'t get a lot of city folk. We like it that way.','You\'re Dale\'s kin? Figures.','Help out around here and maybe folks\'ll talk to you.']));say(n.name,pick(n.lines||LORE))}
function aisle(c){
  const[cat,list]=GROC[c],pn=$('#panel'),sc=$('#modal').hidden?0:pn.scrollTop;
  let h=`<h2>${esc(cat)}</h2><p><b>You've got $${S.money}</b></p>`;
  for(const[n,price,q]of list){const it=ITEMS[n]||{};const desc=it.en?`+${it.en} energy`:it.raw?`Cook it at camp: ${it.raw}, +${ITEMS[it.raw].en} energy`:n==='Donuts'?'Squatch bait':n==='Beer'?'Six-pack':'';h+=`<div class=row><div><b>${esc(n)}${q>1?' x'+q:''}</b><small>${esc(desc)} · have ${inv(n)}</small></div><div class=r><span class=price>$${price}</span><button class=btn data-a=buy data-v="${esc(n)}" ${S.money<price?'disabled':''}>Grab it</button></div></div>`}
  h+='<div class=btns><button class="btn hot" data-a=close>Keep shoppin\'</button></div>';
  openModal(h,{buy:n=>{const e=list.find(x=>x[0]===n);if(!e||S.money<e[1])return;S.money-=e[1];give(n,e[2]);addRep('Stevenson',.5);sfx.pick();aisle(c)}});pn.scrollTop=sc;
}
function eatOut(n,price,en){if(S.money<price)return toast("Can't cover that one, hon.");S.money-=price;addRep(TOWN_OF[S.scene],2);S.energy=Math.min(100,S.energy+en);S.time+=25;sfx.pick();toast(`${n}. ${pick(['Hits the spot.','Now that\'s good eatin\'.','You might need a nap.','Worth every penny.'])} +${en} energy`)}
function dinerMenu(){const sc=sc_(),w=sc.npc[0];
  let h=`<h2>${esc(sc.name)}</h2><p class="sub quote">${esc(w.name)}: "${esc(keepPick('diner:'+w.name,w.lines))}"</p><p><b>You've got $${S.money}</b> · Energy ${Math.round(S.energy)}</p>`;
  for(const[n,pr,en]of sc.menu)h+=`<div class=row><div><b>${esc(n)}</b><small>+${en} energy, eat it here</small></div><div class=r><span class=price>$${pr}</span><button class=btn data-a=eat data-v="${esc(n)}" ${S.money<pr?'disabled':''}>Order</button></div></div>`;
  for(const[n,pr]of sc.togo||[])h+=`<div class=row><div><b>${esc(n)} to go</b><small>Whole pie for the road, +${ITEMS[n].en} energy</small></div><div class=r><span class=price>$${pr}</span><button class=btn data-a=togo data-v="${esc(n)}" ${S.money<pr?'disabled':''}>Box it</button></div></div>`;
  h+=clueRow(TOWN_OF[S.scene]);
  h+='<div class=btns><button class="btn hot" data-a=close>That\'s all</button></div>';
  openModal(h,{eat:n=>{const e=sc.menu.find(x=>x[0]===n);closeModal();eatOut(...e)},clue:()=>askClue(TOWN_OF[S.scene]),togo:n=>{const e=sc.togo.find(x=>x[0]===n);if(S.money<e[1])return;S.money-=e[1];give(n);sfx.pick();dinerMenu()}});
}
function barMenu(){const sc=sc_(),b=sc.npc.find(n=>n.bartender);
  const opts=[['draft','Draft beer',4,'Drink it here'],['shot','Shot of whiskey',5,'Burns goin\' down'],['six','Six-pack to go',9,'For the campfire'],['round','Buy the bar a round',20,'Loosens lips. Locals talk Squatch.'],['ask','Ask about Bigfoot',0,'Free, and worth every penny']];
  let h=`<h2>${esc(sc.name)}</h2><p class="sub quote">${esc(b.name)}: "${esc(keepPick('bar:'+b.name,b.lines))}"</p><p><b>You've got $${S.money}</b>${buzz>=2?' · You\'re feelin\' it':''}</p>`;
  for(const[k,n,pr,d]of opts)h+=`<div class=row><div><b>${n}</b><small>${d}</small></div><div class=r>${pr?`<span class=price>$${pr}</span>`:''}<button class=btn data-a=${k} ${S.money<pr?'disabled':''}>${pr?'Order':'Ask'}</button></div></div>`;
  h+=`<div class=row><div><b>Work a shift</b><small>3 hours behind the bar. Hospitality ${lv('Hospitality')}</small></div><div class=r><button class=btn data-a=shift>Work</button></div></div><div class=row><div><b>Darts</b><small>$3, nine darts, beat the house to win $8</small></div><div class=r><button class=btn data-a=darts ${S.money<3?'disabled':''}>Play</button></div></div><div class=row><div><b>Arm wrestle</b><small>$10 bet, pays $25</small></div><div class=r><button class=btn data-a=arm ${S.money<10?'disabled':''}>Go</button></div></div>`;
  if(S.scene==='bar_cougar')h+=clueRow('Cougar')+bizRow('tavern');
  h+='<div class=btns><button class="btn hot" data-a=close>Close my tab</button></div>';
  const pay=n=>{if(S.money<n)return false;S.money-=n;return true};
  openModal(h,{draft:()=>{if(!pay(4))return;closeModal();addRep(TOWN_OF[S.scene],1);buzz+=1;S.energy=Math.min(100,S.energy+5);S.time+=15;pl.sip=2.5;noiz(.15,.2,7000);toast(BEERL[Math.min(BEERL.length-1,Math.ceil(buzz)-1)])},
    shot:()=>{if(!pay(5))return;closeModal();buzz+=1.6;S.energy=Math.min(100,S.energy+3);S.time+=5;toast(pick(['Whoo. That\'ll put hair on your chest.','Tastes like a campfire. In a good way.','Earl slaps the bar. "Atta boy!"']))},
    six:()=>{if(!pay(9))return;give('Beer',6);sfx.pick();barMenu()},
    round:()=>{if(!pay(20))return;closeModal();addRep(TOWN_OF[S.scene],6);rumor()},clue:()=>askClue(TOWN_OF[S.scene]),
    ask:()=>{closeModal();say('Old timer at the bar',pick(LORE))},darts:()=>{closeModal();dartsGame()},shift:barShift,biz:()=>bizMenu('tavern'),arm:()=>{closeModal();armGame()}});
}
function zoneAt(x,y){if(y>174)return'the Columbia';for(const[n,zx,zy,r]of ZONES)if(dist(x,y,zx,zy)<r)return n;return'the deep timber'}
function rumor(){
  const o=S.sceneRet||pl;
  if(!evid.length){say('The whole bar\'s talkin\'','Everybody\'s got a story, but nobody\'s seen fresh sign today. Try again tomorrow.');return}
  const e=evid.reduce((a,b)=>dist(o.x,o.y,a.x,a.y)<dist(o.x,o.y,b.x,b.y)?a:b);S.rumor={x:e.x,y:e.y};
  const dirs=['east','southeast','south','southwest','west','northwest','north','northeast'],k=((Math.round(Math.atan2(e.y-o.y,e.x-o.x)/(Math.PI/4))%8)+8)%8;
  say('A logger leans in close',`"Bought me a beer, so I'll tell ya. Saw somethin' big cross the road out near ${zoneAt(e.x,e.y)}, ${dirs[k]} of here. Left tracks like snowshoes."\nIt's marked on your map with a red X.`);
}
function playPool(){if(S.money<5)return toast('Need five bucks to play.');S.time+=20;if(rnd()<.5){S.money+=5;sfx.goal();toast(pick(['Sank the eight ball. +$5','Earl says you got lucky. +$5','Ran the table. +$5']))}else{S.money-=5;sfx.miss();toast(pick(['Scratched on the eight. -$5','Got hustled by a guy named Dusty. -$5','Ball jumped the table. -$5']))}}
function jukebox(){if(S.money<1)return toast('Need a buck.');S.money-=1;const n=[392,440,494,523,494,440,392,330,392,440,392];n.forEach((f,i)=>tone(f,.22,'triangle',.05,0,i*.24));toast(pick(['Somethin\' with a steel guitar.','A song about a truck. And a dog.','Earl starts two-steppin\' by himself.']))}
const TSTYLE=['log','river','west','alpine','west','log','river'];
function bStyle(b){if(b.style)return b.style;let bi=0,bd=1e9;TOWNS.forEach(([x,y],i)=>{const d=dist(b.x+b.w/2,b.y+b.h/2,x,y);if(d<bd){bd=d;bi=i}});return b.style=TSTYLE[bi]}
const STY={log:{wall:'#7a5434',roof:'#3e5a40',trim:'#4a2e1a'},river:{roof:'#3e4a5e',trim:'#f2ede0'},west:{wall:'#9a7a52',roof:'#5a4632',trim:'#5a3c22'},alpine:{wall:'#e4dac6',roof:'#3a3a40',trim:'#5a3a24'}};
function signText(txt,cx,cy,maxW,maxH){let fs=maxH*.72;pc.font=`${fs}px 'Alfa Slab One',serif`;let w=pc.measureText(txt).width;if(w>maxW){fs*=maxW/w;pc.font=`${fs}px 'Alfa Slab One',serif`}pc.fillStyle='#f3dc8f';pc.textAlign='center';pc.textBaseline='middle';pc.fillText(txt,cx,cy+fs*.04)}
function drawBldg(b,sx,sy){
  if(drawBldgArt(b,sx,sy))return; // its own look (js/bldg-art.js)
  const Wd=b.w*16,Ht=b.h*16,night=dark()>.3,st=bStyle(b),T_=STY[st],wc=night?'#ffd97a':'#a8cad8';bx=sx-Wd/2*p;by=sy-(Ht+10)*p;fl=false;fw=Wd;
  const wall=st==='river'?b.wall:(st==='west'&&b.kind!=='house'?sh(T_.wall,(hash(b.x,b.y)-.5)*.2):st==='log'?sh(T_.wall,(hash(b.x,b.y)-.5)*.25):T_.wall),roof=st==='river'?b.roof:T_.roof,trim=T_.trim;
  SHD(Wd/2,Ht+10,Wd/2+3,2.4);
  const win=(x,y,w,h,shut)=>{RR(trim,x-1,y-1,w+2,h+2,.6);RR(wc,x,y,w,h,.4,0);LN(trim,.5,[[x+w/2,y],[x+w/2,y+h]]);if(shut){RR(shut,x-3.4,y-1,2.6,h+2,.3);RR(shut,x+w+.8,y-1,2.6,h+2,.3)}};
  const door=(x,w,h,col)=>{RR(trim,x-1,Ht+10-h-1,w+2,h+1,.6);RR(col,x,Ht+10-h,w,h,.4);E('#d8b070',x+w-2,Ht+10-h/2,.5,.5,0,0)};
  const top=b.kind==='house'?14:8,signY=b.kind==='house'?0:(st==='west'?-8:st==='alpine'?top+14:top+1);
  // walls
  if(st==='log'){RR(wall,0,top,Wd,Ht+10-top,.8);for(let y=top+1.6;y<Ht+10;y+=3.2){LN(sh(wall,-.28),.5,[[0,y+1.4],[Wd,y+1.4]],.8);LN(sh(wall,.18),.35,[[0,y],[Wd,y]],.6)}for(let y=top+1.6;y<Ht+10;y+=3.2){E(sh(wall,.25),-.6,y,1.7,1.5,0,0);E(sh(wall,.25),Wd+.6,y,1.7,1.5,0,0);E(sh(wall,-.1),-.6,y,.6,.6,0,0);E(sh(wall,-.1),Wd+.6,y,.6,.6,0,0)}}
  else if(st==='river'){RR(wall,0,top,Wd,Ht+10-top,.6);for(let y=top+3;y<Ht+6;y+=2.6)LN(sh(wall,-.14),.3,[[0,y],[Wd,y]],.55);RR('#8a4a34',0,Ht+5,Wd,5,.3);for(let x=1;x<Wd;x+=4)LN('#6a3424',.25,[[x,Ht+5],[x,Ht+10]],.5);LN('#6a3424',.25,[[0,Ht+7.5],[Wd,Ht+7.5]],.5);RR(trim,0,top,1.6,Ht+10-top,.2,0);RR(trim,Wd-1.6,top,1.6,Ht+10-top,.2,0)}
  else if(st==='west'){RR(wall,0,top,Wd,Ht+10-top,.4);for(let x=2;x<Wd;x+=3.2)LN(sh(wall,-.2),.35,[[x,top],[x,Ht+10]],.6)}
  else{RR('#8a8478',0,Ht+3,Wd,7,.6);for(let i=0;i<Wd/5;i++)E(sh('#9a9488',(hash(i,b.x)-.5)*.3),2.5+i*5,Ht+5+(i%2)*2.4,2.3,1.5,0,0);RR(wall,0,top+10,Wd,Ht+3-top-10,.4);LN(trim,.6,[[0,top+12.6],[Wd,top+12.6]],.7)}
  // roof
  if(st==='log'){PG(roof,[[-4,top+2],[Wd/2,top-12],[Wd+4,top+2]]);for(let i=1;i<8;i++){const t=i/8;LN(sh(roof,.2),.35,[[-4+t*(Wd/2+4),top+2-t*14+.2],[-4+t*(Wd/2+4)+(Wd/2+4)*(1-t)*.0,top+2]],.5)}LN(sh(roof,-.3),.8,[[-4,top+2],[Wd+4,top+2]]);RR('#3a3a3a',Wd*.74,top-14,2.6,8,.4);if(T)E('rgba(210,210,210,.45)',Wd*.74+1.3,top-17-Math.sin(T*1.5)*1.5,2.2,1.6,0,0)}
  else if(st==='river'){if(b.kind==='house')PG(roof,[[-3,top+1],[Wd/2,top-12],[Wd+3,top+1]]);else{RR(roof,-2,top-4,Wd+4,6,.6);RR(sh(roof,.25),-2,top-4,Wd+4,1.4,.4,0)}}
  else if(st==='west'){if(b.kind==='house')PG(roof,[[-2,top+1],[Wd/2,top-9],[Wd+2,top+1]]);else{RR(sh(wall,-.08),2,-12,Wd-4,22,.3);for(let x=4;x<Wd-2;x+=3.2)LN(sh(wall,-.25),.3,[[x,-12],[x,10]],.5);RR(trim,1,-13,Wd-2,2.4,.3)}}
  else{PG(roof,[[-6,top+12],[Wd/2,top-16],[Wd+6,top+12]]);PG(sh(roof,.12),[[Wd/2,top-16],[Wd+6,top+12],[Wd/2+2,top+12]],0);if(season&&S&&season()==='Winter')PG('#f4f6fa',[[Wd/2-8,top-6],[Wd/2,top-16],[Wd/2+8,top-6]],0)}
  // sign
  if(b.name){const sw=Wd*(st==='west'?.82:.84),sh_=st==='west'?10:9.5,sx0=Wd/2-sw/2;RR(trim,sx0-.8,signY-.8,sw+1.6,sh_+1.6,1);RR(b.sign,sx0,signY,sw,sh_,1);signText(b.name,bx+Wd/2*p,by+(signY+sh_/2)*p,(sw-3)*p,sh_*p)}
  // windows & doors
  if(b.kind==='house'){win(Wd*.14,top+(st==='alpine'?15:5),9,7,st==='alpine'?'#5b4a9c':st==='river'?'#3a5a7a':null);door(Wd*.62,8,Ht-8,st==='log'?'#4a2e1a':'#5c3c22');if(st==='river'){RR(trim,-1,Ht+8,Wd+2,2,.3)}if(st==='west'){LN('#5a3c22',.6,[[-2,Ht+9.6],[Wd+2,Ht+9.6]])}return}
  const wy=st==='alpine'?top+26:top+(st==='west'?6:16),ww=Wd*.22,wh=st==='alpine'?10:13,sh2=st==='alpine'?'#5b4a9c':st==='river'?'#3a5a7a':null;
  win(Wd*.1,wy,ww,wh,sh2);win(Wd*.68,wy,ww,wh,sh2);
  door(Wd/2-6,12,b.kind==='grocery'?20:21,b.kind==='grocery'?'#9cc0d0':st==='log'?'#4a2e1a':'#5c3c22');
  if(st==='river'&&b.kind!=='house'){for(const wx of[Wd*.1,Wd*.68]){for(let i=0;i<4;i++)RR(i%2?'#f4f0e4':b.sign,wx-1+i*(ww+2)/4,wy-5,(ww+2)/4+.1,3.4,0,0);RR('#5a3a22',wx,wy+wh+1,ww,2,.3);for(let i=0;i<4;i++)E(['#d8603e','#e8c030','#d86a9a','#f0f0f0'][i],wx+2+i*(ww-4)/3,wy+wh+.6,1,1,0,0)}}
  if(st==='west'){RR('#6a4a2a',-3,Ht+2,Wd+6,2,.3);for(const x of[-2,Wd*.33,Wd*.66,Wd+1])LN('#4a2e1a',1,[[x,Ht+3],[x,Ht+10]]);RR('#7a5a3a',-3,Ht+8.4,Wd+6,2,.3)}
  if(st==='log'){for(let i=0;i<3;i++)E('#8a6a42',Wd+4+i*1.2,Ht+8-i*.6,1.6,1.6);E('#c8a878',Wd+4,Ht+8,.8,.8,0,0)}
  if(b.kind==='diner'&&st!=='river'&&st!=='alpine'){for(let i=0;i<8;i++)RR(i%2?'#f4f0e4':b.sign,i*Wd/8,wy-5,Wd/8+.2,3,0,0)}
  if(b.kind==='bar'&&night){E('#ff3a5a',Wd*.9,wy+4,2.4,1.2,0,0)}
  if(b.kind==='lodge'){RR('#2a2a2a',Wd*.86,wy-4,5,3,.4,0);E(night?'#ff5a3a':'#7a3a2a',Wd*.86+2.5,wy-2.5,1.4,.8,0,0)}
  if(b.kind==='grocery'){RR('#c43b2a',Wd*.88,Ht-2,7,12,1);RR('#8a8a8a',Wd*.02,Ht+3,10,7,1)}
}
function renderScene(){
  const sc=sc_(),vw=cv.width,vh=cv.height,rows=sc.rows,sw=rows[0].length,shh=rows.length;pc=ctx;
  ctx.fillStyle='#1a1410';ctx.fillRect(0,0,vw,vh);
  let ox=Math.round(vw/2-pl.x*ts),oy=Math.round(vh/2-pl.y*ts);
  ox=sw*ts<vw?Math.round((vw-sw*ts)/2):clamp(ox,vw-sw*ts,0);
  oy=shh*ts<vh*.75?Math.round((vh-shh*ts)/2):clamp(oy,vh-shh*ts-150*dpr,90*dpr);view={ox,oy};
  for(let y=0;y<shh;y++)for(let x=0;x<sw;x++){const c=rows[y][x],X0=x*ts+ox,Y0=y*ts+oy;
    if(c==='#'){if(sc.fin){roomWall(sc,x,y,X0,Y0);continue}ctx.fillStyle=sc.wall;ctx.fillRect(X0,Y0,ts+1,ts+1);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(X0,Y0+ts*.8,ts+1,ts*.2);continue}
    if(sc.fin){roomFloor(sc,c,x,y,X0,Y0);continue}
    ctx.fillStyle=sc.kind==='bar'?sc.floor[y%2]:sc.floor[(x+y)%2];ctx.fillRect(X0,Y0,ts+1,ts+1);
    if(sc.kind==='bar'){ctx.fillStyle='rgba(0,0,0,.15)';ctx.fillRect(X0,Y0+ts*.48,ts+1,Math.max(1,ts*.03))}
    if(c==='E'){ctx.fillStyle='#7a5a3a';ctx.fillRect(X0,Y0+ts*.6,ts+1,ts*.4)}
  }
  if(sc.fin)roomDecor(sc,ox,oy);
  const L=[],seen={};
  for(let y=0;y<shh;y++)for(let x=0;x<sw;x++){const c=rows[y][x];if('#.E'.includes(c))continue;L.push({y:y+1,f:()=>drawFurn(sc,c,x,y,x*ts+ox,y*ts+oy)});if(sc.kind==='grocery'&&GROC[c]&&!seen[c]){seen[c]=1;L.push({y:999,f:()=>{const X0=x*ts+ox,Y0=y*ts+oy-ts*.55,t=GROC[c][0];ctx.font=`${Math.round(ts*.26)}px 'Tiny5','Pixelify Sans',sans-serif`;const w=ctx.measureText(t).width+ts*.3;ctx.fillStyle='#2a5a3a';ctx.fillRect(X0,Y0,w,ts*.42);ctx.fillStyle='#f3dc8f';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(t,X0+ts*.15,Y0+ts*.22)}})}}
  for(const n of sc.npc||[])L.push({y:n.y,f:()=>n.cat?drawCat(n.x*ts+ox,n.y*ts+oy):drawPerson(n.x*ts+ox,n.y*ts+oy,n.d,0,n.o)});
  L.push({y:pl.y,f:()=>drawPlayer(pl.x*ts+ox,pl.y*ts+oy)});
  L.sort((a,b)=>a.y-b.y);for(const it of L)it.f();
  if(sc.kind==='cave')caveDark(sc,ox,oy,vw,vh);
  paperOverlay(vw,vh);
}
function drawFurn(sc,c,x,y,X0,Y0){
  if(sc.kind==='cave')return drawCaveTile(c,x,y,X0,Y0);
  bx=X0;by=Y0;fl=false;fw=16;const r=mulberry(x*31+y*7+c.charCodeAt(0));
  if(sc.furn&&sc.furn[c])return sc.furn[c](x,y,r,sc);
  if(sc.kind==='grocery'&&GROC[c]){const cols=SHELFCOL[c];if(c==='F'){RR('#8a9aa4',0,0,16,15,1);RR('#bfe0ee',1,1,14,12,.6,0)}else RR('#8a6a48',.5,1,15,14,1);for(let row=0;row<3;row++)for(let i=0;i<5;i++)RR(cols[Math.floor(r()*cols.length)],1.6+i*2.7,2.4+row*4,2.2,3,.5,0);return}
  switch(c){
    case'R':RR('#7a5a3a',0,4,16,10,1);if(sc.rows[y][x-1]==='R'&&sc.rows[y][x+1]==='R')RR('#4a4a4a',4,0,8,6,1);break;
    case'O':RR('#3a2418',0,0,16,14,.5);RR('#7a8a90',1,1,14,5,.4,0);for(let i=0;i<5;i++)RR(['#2a6a3a','#8a5a2a','#d8c070','#6a2a2a','#2a4a8a'][Math.floor(r()*5)],1.5+i*3,7,1.6,6,.6,0);break;
    case'K':RR('#5a3a24',0,2,16,12,.6);LN('#8a6040',.8,[[0,3],[16,3]]);break;
    case'C':RR('#c8c0b0',0,2,16,12,.6);LN('#a8a090',.8,[[0,3],[16,3]]);break;
    case's':E('#8a2a20',8,9,4,3);LN('#555',.8,[[8,11],[8,15]]);break;
    case'P':{if(sc.rows[y][x-1]==='P'||sc.rows[y-1][x]==='P')break;drawPoolTable(sc,x,y);break}
    case'T':RR('#8a6038',1,2,14,12,1.5);break;
    case'b':RR('#a8322a',1,1,14,14,3);break;
    case'G':RR('#8a8a8a',0,2,16,12,.6);E('#ff9a2a',8,8,4,1.5,0,0);break;
    case'|':LN('#2a2a2a',1,[[3,0],[3,16]]);LN('#2a2a2a',1,[[8,0],[8,16]]);LN('#2a2a2a',1,[[13,0],[13,16]]);LN('#3a3a3a',1.2,[[0,1],[16,1]]);break;
    case'c':RR('#9a9a8a',1,2,14,12,1);RR('#e8e0d0',2,3,5,4,1);break;
    case'D':RR('#6b4423',0,2,16,12,.8);if(sc.rows[y][x-1]!=='D'){RR('#2a2a2a',3,3,7,5,.5);E('#e8e0c8',12,6,1.6,1.2)}break;
    case'f':RR('#7a8a7a',2,1,12,14,.6);LN('#5a6a5a',.4,[[2,6],[14,6]]);LN('#5a6a5a',.4,[[2,10],[14,10]]);break;
    case'J':RR('#c0602a',2,0,12,15,4);E('#ffd060',8,5,4,3);E('#ff5a8a',8,5,2.2,1.6,0,0);break;
    default:drawFurnX(sc,c,x,y,r);
  }
}

