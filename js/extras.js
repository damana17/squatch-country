// Extra items and glue code
/* ---------- extra items, glue ---------- */
Object.assign(ITEMS,{Morel:{sell:18,raw:'Fried Mushrooms'},'Oyster Mushroom':{sell:6,raw:'Fried Mushrooms'},Chanterelle:{sell:12,raw:'Fried Mushrooms'},'King Bolete':{sell:20,raw:'Fried Mushrooms'},Matsutake:{sell:45,raw:'Fried Mushrooms'},'Fly Agaric':{sell:6},'Fried Mushrooms':{en:30},'Christmas Tree':{sell:45},'Deer Shed':{sell:15},'Elk Shed':{sell:40},'Buck Head':{sell:60},'Bull Elk Head':{sell:150},'Bear Meat':{sell:45,raw:'Bear Steak'},'Bear Steak':{en:55},'Bear Hide':{sell:120},'Cougar Pelt':{sell:200},'Deer Hide':{sell:12},'Elk Hide':{sell:25},'Smoked Fish':{sell:35,en:25},'Smoked Salmon':{sell:110,en:35},'Venison Jerky':{sell:80,en:30},'Elk Jerky':{sell:130,en:35},'Bear Jerky':{sell:100,en:30},'Trail Cam':{buy:[80,1],desc:'Strap it to a tree. Max 3 out. Mornin\' report shows what walked by.'},'Trail Cam Photo':{sell:70},'Mystery Package':{}});
GEAR.push({id:'ice',name:'Ice Chest',cost:40,desc:'Keeps raw fish and meat from spoilin\' overnight. Without it, about a third goes bad.'});
OBJ.push({t:'trailer',x:134.5,y:125.2,lab:'Knock on Cletus\'s trailer',fn:()=>cletusMenu()},{t:'lab',x:131.5,y:111.4,lab:'Check out the trailer up the creek',fn:()=>labMenu()},{t:'kennel',x:186.5,y:97.8,lab:'Look at the hound pups ($20)',fn:()=>{if(ST()&&act()<2)return;adoptPup()}});
function drawObjX(o,sx,sy){
  if(o.t==='firering'){bx=sx-6*p;by=sy-6*p;fl=false;fw=12;SHD(6,5.6,6,1.4);for(let i=0;i<9;i++){const a=i/9*6.283;E(i%2?'#7a7a80':'#5e5e66',6+Math.cos(a)*4.6,4+Math.sin(a)*2.2,1.5,1.1)}E('#2a2420',6,4,3,1.3,0,0);LN('#4a3020',.9,[[3.6,4.4],[8.4,3.6]]);LN('#3a2418',.9,[[4,3.4],[8,4.6]]);return true}
  if(o.t==='trailer'||o.t==='lab'){bx=sx-14*p;by=sy-13*p;fl=false;fw=28;SHD(14,12.6,14,1.6);const bc=o.t==='lab'?'#8a8a80':'#d8d0b8';RR(bc,0,2,28,10,2);RR(sh(bc,-.2),0,9,28,3,1);RR(o.t==='lab'?'#1a1a1a':'#7ab0c8',4,4,6,3,.5,0);RR(o.t==='lab'?'#1a1a1a':'#7ab0c8',18,4,6,3,.5,0);RR('#5a4a3a',12,4,4,8,.5);E('#2a2a2a',6,12.4,1.6,1.6);E('#2a2a2a',22,12.4,1.6,1.6);if(o.t==='lab'){LN('#5a5a5a',.8,[[27,10],[31,12]]);if(Math.sin(T*2)>0)E('rgba(220,230,200,.5)',25,-1+Math.sin(T)*1,2,1.4,0,0)}else{RR('#c8402a',-3,6,3,5,.5);E('#e8e8e0',-1.5,5.5,1.2,.6,0,0)}return true}
  if(o.t==='kennel'){if(ST()&&act()<2)return true;bx=sx-8*p;by=sy-11*p;fl=false;fw=16;SHD(8,10.6,8,1.2);PG('#8a5a33',[[0,4],[8,0],[16,4],[16,10.6],[0,10.6]]);RR('#3a2412',5,5,6,5.6,2.4,0);if(!S.dog){E('#5a6a78',8,9,2,1.4);E('#5a6a78',9.6,7.6,1.2,1);E('#8a5a3a',10.4,8,.5,.4,0,0)}return true}
  return false;
}
function spoilDay(){if(act()===1||S.up.ice||cabinHas('cellar'))return'';let lost=0;for(const k of Object.keys(S.inv)){if(!(ITEMS[k]&&(ITEMS[k].fish||/^(Venison|Elk Meat|Bear Meat)$/.test(k))))continue;const n=Math.floor(S.inv[k]*.3);if(n>0){give(k,-n);lost+=n}}return lost?`\nNo ice chest: ${lost} raw fish and meat went bad overnight.`:''}
function barShift(){if(S.time>20*60)return toast('Too late for a shift. Come back before 8 PM.');closeModal();const l=lv('Hospitality'),pay=30+6*l,tips=Math.round(rr(5,25)*(1+l*.15));S.time+=180;S.energy=Math.max(0,S.energy-20);S.money+=pay+tips;addRep(TOWN_OF[S.scene],5);xp('Hospitality',18);say('Shift\'s over',`Three hours slingin\' drinks. $${pay} wage, $${tips} in tips. ${pick(['Somebody tipped you in Canadian quarters.','Earl tried to pay in jerky.','Nobody threw up. Big win.','Two loggers fought over a coaster. You broke it up.'])}`)}
function armWrestle(){if(S.money<10)return toast('Ten bucks to play.');closeModal();const you=lv('Outdoors')+lv('Woodcraft')+rnd()*8-(buzz>=3?3:0),them=rr(4,12);S.money-=10;if(you>them){S.money+=25;addRep(TOWN_OF[S.scene],4);xp('Charm',8);say('Arm wrestlin\'',`You slam ${pick(['Dusty','a guy named Moose','a lady from the mill'])}'s arm to the bar. The whole place hollers. +$25.`)}else say('Arm wrestlin\'','Your arm hits the bar like a dropped trout. -$10 and a sore elbow.')}

let miniTop=60,miniHit=null;cv.addEventListener('pointerdown',e=>{if(!started||paused||!miniHit)return;const r=cv.getBoundingClientRect();if(Math.hypot(e.clientX-r.left-miniHit.x,e.clientY-r.top-miniHit.y)<miniHit.r){e.preventDefault();sfx.click();openMenu('map')}});function downed(){let b=null,bd=80;for(const a of animals)if(a.dead){const d=dist(pl.x,pl.y,a.x,a.y);if(d<bd){bd=d;b=a}}return b}
function drawMini(vw,vh){
  if(!mmCanvas)buildMM();const fp_=pov==='fp',rot=fp_?-cam.h-Math.PI/2:0,ccx=fp_?cam.x:pl.x,ccy=fp_?cam.y:pl.y;
  const R=Math.min(vw,vh)*.13,cx=vw-R-12*dpr,cy=R+(miniTop+10)*dpr,k=R/16;miniHit={x:cx/dpr,y:cy/dpr,r:R/dpr+6};
  ctx.save();ctx.globalAlpha=.92;ctx.beginPath();ctx.arc(cx,cy,R,0,6.283);ctx.clip();ctx.fillStyle='#1d452a';ctx.fillRect(cx-R,cy-R,R*2,R*2);ctx.imageSmoothingEnabled=false;ctx.translate(cx,cy);ctx.rotate(rot);ctx.drawImage(mmCanvas,-ccx*k,-ccy*k,W*k,H*k);
  const dot=(x,y,c,r)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc((x-ccx)*k,(y-ccy)*k,r*dpr,0,6.283);ctx.fill()};
  if(!S.scene){if(mode!=='truck'&&act()!==1){ctx.fillStyle='#fff';ctx.fillRect((S.truck.x-ccx)*k-3*dpr,(S.truck.y-ccy)*k-3*dpr,6*dpr,6*dpr)}
  for(const a of animals)if(a.dead)dot(a.x,a.y,'#ff3030',4);
  if(questsOn()){for(const n of npcs){const st=npcState(n);if(st==='avail'||st==='ready')dot(n.x,n.y,st==='ready'?'#8bc34a':'#ffd35a',3.4)}for(const m of qMarks)dot(m.x,m.y,'#ff9a20',2.6);for(const q of Object.values(S.rq||{})){if(q.s!=='active')continue;if(q.type==='visit'&&!q.ok)dot(q.visit.x,q.visit.y,'#ff9a20',3);if(q.type==='find'&&!q.find.t){ctx.strokeStyle='#ff9a20';ctx.lineWidth=2*dpr;ctx.beginPath();ctx.arc((q.find.cx-ccx)*k,(q.find.cy-ccy)*k,7*k,0,6.3);ctx.stroke()}if(q.type==='deliver'){const t=npcs.find(m=>m.id===q.deliver.to);if(t)dot(t.x,t.y,'#8bc34a',3)}}if(biscuit&&!qs('biscuit').found)dot(biscuit.x,biscuit.y,'#ff9a20',2.6)}
  for(const c_ of S.cams||[]){ctx.fillStyle='#2e1c0d';ctx.fillRect((c_.x-ccx)*k-4*dpr,(c_.y-ccy)*k-3.5*dpr,8*dpr,7*dpr);ctx.fillStyle='#ffb020';ctx.fillRect((c_.x-ccx)*k-3*dpr,(c_.y-ccy)*k-2.5*dpr,6*dpr,5*dpr)}
  if(S.rumor)dot(S.rumor.x,S.rumor.y,'#ffd35a',3)}
  ctx.restore();ctx.imageSmoothingEnabled=true;
  ctx.strokeStyle='#2e1c0d';ctx.lineWidth=3*dpr;ctx.beginPath();ctx.arc(cx,cy,R,0,6.283);ctx.stroke();
  const ph=fp_?-Math.PI/2:Math.atan2(pl.dy,pl.dx);ctx.save();ctx.translate(cx,cy);ctx.rotate(ph+Math.PI/2);ctx.fillStyle='#ff7a1a';ctx.beginPath();ctx.moveTo(0,-7*dpr);ctx.lineTo(5*dpr,5*dpr);ctx.lineTo(-5*dpr,5*dpr);ctx.closePath();ctx.fill();ctx.restore();
  const na=rot-Math.PI/2;ctx.fillStyle='#f3dc8f';ctx.strokeStyle='#2e1c0d';ctx.lineWidth=3*dpr;ctx.font=`${Math.round(12*dpr)}px 'Alfa Slab One',serif`;ctx.textAlign='center';ctx.textBaseline='middle';const nx=cx+Math.cos(na)*R*.8,ny=cy+Math.sin(na)*R*.8;ctx.strokeText('N',nx,ny);ctx.fillText('N',nx,ny);
  const a=S.scene?null:downed();if(!a)return;
  const d=dist(pl.x,pl.y,a.x,a.y),yd=Math.round(d*1.37),wa=Math.atan2(a.y-pl.y,a.x-pl.x);
  // arrow on the ring of the minimap
  const ra=wa+rot,rx=cx+Math.cos(ra)*(R+2*dpr),ry=cy+Math.sin(ra)*(R+2*dpr);arrow(rx,ry,ra,9*dpr,'#ff3030');
  // big pointer near the player / screen
  if(fp_){const rel=Math.atan2(Math.sin(wa-cam.h),Math.cos(wa-cam.h)),x=vw/2+clamp(rel/.6,-1,1)*vw*.38,y=vh*.14;arrow(x,y,Math.abs(rel)<.25?Math.PI/2:rel<0?Math.PI:0,14*dpr,'#ff3030');label(x,y+24*dpr,`Your ${a.k}: ${yd} yd`)}
  else{const sx=a.x*ts+view.ox,sy=a.y*ts+view.oy,m=40*dpr;if(sx>m&&sx<vw-m&&sy>m*2&&sy<vh-m*3){arrow(sx,sy-16*p-Math.abs(Math.sin(T*4))*6*dpr,Math.PI/2,12*dpr,'#ff3030')}else{const px=pl.x*ts+view.ox,py=pl.y*ts+view.oy-10*p;const ex=px+Math.cos(wa)*70*dpr,ey=py+Math.sin(wa)*70*dpr;arrow(ex,ey,wa,14*dpr,'#ff3030');label(ex,ey+22*dpr,`${a.k} ${yd} yd`)}}
}
function arrow(x,y,a,s,c){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=c;ctx.strokeStyle='#2e1c0d';ctx.lineWidth=2.5*dpr;ctx.beginPath();ctx.moveTo(s,0);ctx.lineTo(-s*.7,-s*.75);ctx.lineTo(-s*.35,0);ctx.lineTo(-s*.7,s*.75);ctx.closePath();ctx.stroke();ctx.fill();ctx.restore()}
function label(x,y,t){ctx.font=`${Math.round(13*dpr)}px 'Pixelify Sans',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3*dpr;ctx.strokeStyle='#1a0f06';ctx.strokeText(t,x,y);ctx.fillStyle='#f3dc8f';ctx.fillText(t,x,y)}
let PROPS=[];
const PROPSET=[['stump','logpile','bear','stump','logpile','sawblade'],['lamp','bench','planter','lamp','planter','anchor'],['barrel','wheel','spring','barrel','trough','spring'],['fence','hay','berrystand','fence','hay','flowers'],['bench','anchor','barrel','planter','bench','lamp'],['barrel','anchor','stump','barrel','logpile','trough'],['fence','flowers','hay','berrystand','fence','barrel']];
function buildProps(){PROPS=[];const near=(x,y,set)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(set.includes(at(x+dx,y+dy)))return true}return false};
  TOWNS.forEach(([cx,cy],ti)=>{const c=[];for(let y=cy-11;y<=cy+11;y++)for(let x=cx-13;x<=cx+13;x++){const t=at(x,y);if(t!==G&&t!==F)continue;if(dist(x,y,cx,cy)>12)continue;if(near(x,y,[BD,RD,BR,LK,DP,RV,CR]))continue;if(OBJ.some(o=>dist(o.x,o.y,x+.5,y+.5)<2))continue;c.push([x,y,hash(x*3+ti,y*7)])}
    c.sort((a,b)=>a[2]-b[2]);const out=[];for(const q of c){if(out.length>=9)break;if(out.some(o=>dist(o[0],o[1],q[0],q[1])<2.5))continue;out.push(q)}
    out.forEach((q,i)=>PROPS.push({x:q[0]+.5,y:q[1]+.7,k:PROPSET[ti][i%6]}))});}
function drawProp(o,sx,sy){fl=false;const k=o.k;
  if(k==='stump'){bx=sx-4*p;by=sy-5*p;fw=8;SHD(4,4.6,4,1);RR('#6b4423',1,1,6,4,1);E('#c9a060',4,1.2,3,1.1);E('#9a7040',4,1.2,1.6,.6,0,0)}
  else if(k==='logpile'){bx=sx-8*p;by=sy-8*p;fw=16;SHD(8,7.6,8,1.2);for(const[x,y]of[[3,6],[7,6],[11,6],[5,3],[9,3],[7,0.2]]){E('#7a5434',x,y+1,2.2,2.2);E('#c8a878',x,y+1,1.4,1.4,0,0);E('#9a7a52',x,y+1,.5,.5,0,0)}}
  else if(k==='bear'){bx=sx-5*p;by=sy-16*p;fw=10;SHD(5,15.6,5,1);RR('#8a5a33',1,13,8,3,.6);E('#4a3020',5,9,3.2,4.2);E('#4a3020',5,4,2.6,2.4);E('#4a3020',3.2,2,.9,.9);E('#4a3020',6.8,2,.9,.9);E('#7a5434',5,5,1.2,.8,0,0);LN('#2a1a10',.3,[[3,8],[4,12]],.6)}
  else if(k==='sawblade'){bx=sx-5*p;by=sy-12*p;fw=10;SHD(5,11.6,4,1);LN('#5a3a22',1,[[5,6],[5,12]]);E('#b8bcc0',5,5,4.4,4.4);E('#8a8e92',5,5,1.2,1.2,0,0);for(let i=0;i<10;i++){const a=i/10*6.283;E('#8a8e92',5+Math.cos(a)*4.4,5+Math.sin(a)*4.4,.5,.5,0,0)}}
  else if(k==='lamp'){bx=sx-3*p;by=sy-22*p;fw=6;SHD(3,21.6,2.4,.8);LN('#2a2a2a',.8,[[3,4],[3,21.6]]);RR('#2a2a2a',1,1,4,4,.8);E(dark()>.3?'#ffe08a':'#e8e0c0',3,3,1.3,1.3,0,0)}
  else if(k==='bench'){bx=sx-6*p;by=sy-6*p;fw=12;SHD(6,5.6,6,1);RR('#7a5a3a',0,0,12,2,.4);RR('#8a6a42',0,3,12,1.6,.4);LN('#2a2a2a',.6,[[1,3],[1,5.6]]);LN('#2a2a2a',.6,[[11,3],[11,5.6]])}
  else if(k==='planter'){bx=sx-4*p;by=sy-7*p;fw=8;SHD(4,6.6,4,1);RR('#8a4a34',0,3,8,3.6,.4);for(let i=0;i<4;i++)E(['#d8603e','#e8c030','#d86a9a','#f0f0f0'][i],1.4+i*1.7,2.4,1.1,1.1,0,0);E('#4f7e3c',4,3,3.6,1,0,0)}
  else if(k==='anchor'){bx=sx-5*p;by=sy-10*p;fw=10;SHD(5,9.6,4,1);LN('#3a4a5a',1,[[5,1],[5,9]]);LN('#3a4a5a',.8,[[2,3],[8,3]]);LN('#3a4a5a',1,[[1,7],[5,9.4],[9,7]]);E('#3a4a5a',5,.6,1,1)}
  else if(k==='barrel'){bx=sx-3*p;by=sy-7*p;fw=6;SHD(3,6.6,3,1);RR('#7a5434',0,0,6,6.6,1.6);LN('#3a3a3a',.4,[[0,1.6],[6,1.6]]);LN('#3a3a3a',.4,[[0,5],[6,5]])}
  else if(k==='wheel'){bx=sx-5*p;by=sy-11*p;fw=10;SHD(5,10.6,4,1);E('#5a3c22',5,5.4,4.6,4.6);E('#9a7a52',5,5.4,3.6,3.6,0,0);for(let i=0;i<6;i++){const a=i/6*3.1416;LN('#5a3c22',.5,[[5-Math.cos(a)*3.6,5.4-Math.sin(a)*3.6],[5+Math.cos(a)*3.6,5.4+Math.sin(a)*3.6]])}E('#5a3c22',5,5.4,1,1,0,0)}
  else if(k==='spring'){bx=sx-8*p;by=sy-5*p;fw=16;E('#8a8478',8,2.6,8,3);E('#5ab0c0',8,2.6,6.4,2.2,0,0);E('#9ad8e0',6,2,2,.6,0,0);const a=pc.globalAlpha;for(let i=0;i<3;i++){pc.globalAlpha=a*(.25+.15*Math.sin(T*2+i));E('#ffffff',4+i*4,-2-((T*3+i*1.7)%4),2,1.4,0,0)}pc.globalAlpha=a}
  else if(k==='trough'){bx=sx-6*p;by=sy-5*p;fw=12;SHD(6,4.6,6,1);RR('#6a4a2a',0,0,12,4.6,.6);RR('#5a9ab0',1,.6,10,1.6,.3,0)}
  else if(k==='fence'){bx=sx-10*p;by=sy-8*p;fw=20;for(const x of[1,10,19])LN('#6a4a2a',.9,[[x,1],[x,8]]);LN('#8a6a42',.7,[[0,3],[20,2.4]]);LN('#8a6a42',.7,[[0,6],[20,5.4]])}
  else if(k==='hay'){bx=sx-6*p;by=sy-7*p;fw=12;SHD(6,6.6,6,1.2);RR('#d8b860',0,1,12,5.6,1.4);for(let i=1;i<4;i++)LN('#b8983a',.3,[[i*3,1],[i*3,6.6]],.7);LN('#8a6a2a',.4,[[0,3.6],[12,3.6]])}
  else if(k==='berrystand'){bx=sx-7*p;by=sy-12*p;fw=14;SHD(7,11.6,7,1);RR('#8a6a42',0,6,14,5.6,.6);PG('#5b4a9c',[[-1,3],[7,-1],[15,3]]);LN('#5a3a22',.6,[[1,3],[1,6]]);LN('#5a3a22',.6,[[13,3],[13,6]]);for(let i=0;i<4;i++)E('#3a2f6b',3+i*2.6,6,1.1,.8)}
  else if(k==='flowers'){bx=sx-5*p;by=sy-3*p;fw=10;for(let i=0;i<7;i++)E(['#8f7ccf','#d8603e','#f0f0f0','#e8c030'][i%4],1+hash(o.x*9,i)*8,hash(i,o.y*9)*3,.8,.8,0,0)}
  fl=false}
