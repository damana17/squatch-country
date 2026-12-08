// Your home: several rooms to decorate (living room, kitchen, bedroom, plus the bunkhouse, guest cabin and workshop
// once you build them). Put up trophies, hides, workbench furniture, mounted trophy fish, framed photos and catalog
// furniture. Everything adds comfort, and a comfy home makes everything cost a little less energy.

/* ---------- what can go where ---------- */
// slot: wall, floor (rug), furn (furniture on the floor), corner, shelf, ceil. c = comfort points.
const HOME_ITEMS={
  'Buck Head':{slot:'wall',c:3},'Bull Elk Head':{slot:'wall',c:4},'Elk Shed':{slot:'wall',c:2},'Deer Shed':{slot:'wall',c:1},'Cougar Pelt':{slot:'wall',c:3},'Deer Hide':{slot:'wall',c:1},
  'Bear Hide':{slot:'floor',c:4},'Elk Hide':{slot:'floor',c:3},'Bear Rug':{slot:'floor',c:6},'Braided Rug':{slot:'floor',c:3},
  'Christmas Tree':{slot:'corner',c:5},'Walking Stick':{slot:'corner',c:1},'Potted Fern':{slot:'corner',c:2},
  'Fly Agaric':{slot:'shelf',c:1},'Huckleberry Pie':{slot:'shelf',c:2},'Trail Cam Photo':{slot:'shelf',c:2},'Carved Bird':{slot:'shelf',c:2},'Hurricane Lamp':{slot:'shelf',c:3},
  'Cedar Bench':{slot:'furn',c:4},'Rocking Chair':{slot:'furn',c:6},'Chainsaw Bear':{slot:'furn',c:6},'Log Furniture Set':{slot:'furn',c:10},'Bigfoot Carving':{slot:'furn',c:10},'Bookshelf':{slot:'furn',c:5},'Elk-Hide Couch':{slot:'furn',c:8},'Dining Table':{slot:'furn',c:6},
  'Canoe Paddle':{slot:'wall',c:2},'Cast-Iron Skillets':{slot:'wall',c:2},'Antique Rifle':{slot:'wall',c:3},'Old County Map':{slot:'wall',c:2},'Bigfoot Crossing Sign':{slot:'wall',c:2},
  'Antler Chandelier':{slot:'ceil',c:8}
};
for(const n of Object.keys(ITEMS))if(/^(Trophy|Record) /.test(n))HOME_ITEMS[n]={slot:'wall',c:n.startsWith('Record')?8:4,fish:n.replace(/^(Trophy|Record) /,'')};
// Mail-order furniture, delivered to Darlene's
const CATALOG=[['Braided Rug',45],['Potted Fern',25],['Hurricane Lamp',30],['Cast-Iron Skillets',40],['Old County Map',60],['Bigfoot Crossing Sign',35],['Antique Rifle',150],['Bookshelf',120],['Dining Table',180],['Elk-Hide Couch',350]];
for(const[n,pr]of CATALOG)ITEMS[n]=Object.assign(ITEMS[n]||{},{sell:Math.round(pr*.5)});
const SLOT_TXT={wall:'On the wall',floor:'Rug',furn:'Furniture',corner:'In the corner',shelf:'On the shelf',ceil:'Hangin\' from the ceiling'};

/* ---------- rooms ---------- */
const ROOMS={
  living:{name:'Living room',wall:[[34,40],[84,40],[34,96],[84,96]],furn:[[48,170],[106,172],[160,170]],corner:[214,150],shelf:[266,46],rug:[150,182]},
  kitchen:{name:'Kitchen',wall:[[40,40],[96,40],[230,40],[280,40]],furn:[[150,172],[70,174],[230,174]],corner:[20,150],shelf:[64,96],rug:[160,186]},
  bedroom:{name:'Bedroom',wall:[[40,40],[90,40],[230,36],[280,36]],furn:[[50,172],[120,174],[180,174]],corner:[22,150],shelf:[250,104],rug:[130,186]},
  bunk:{name:'Bunkhouse',need:'bunk',wall:[[150,40],[200,40],[250,40],[290,40]],furn:[[160,172],[230,174],[290,174]],corner:[300,150],shelf:[200,96],rug:[200,186]},
  guest:{name:'Guest cabin',need:'guest',wall:[[40,40],[90,40],[230,36],[280,36]],furn:[[50,172],[120,174],[180,174]],corner:[22,150],shelf:[250,104],rug:[130,186]},
  shop:{name:'Workshop',need:'shop',wall:[[40,44],[90,44],[140,44],[190,44]],furn:[[60,174],[150,174],[250,174]],corner:[300,150],shelf:[250,40],rug:[150,188]}
};
// Free placement: every placed item can be dragged anywhere sensible (walls up high, furniture on the floor) and flipped.
// R.pos['wall:2']=[x,y,flip] overrides the default spot. More slots than before so a lodge can really fill up.
const SLOTN={wall:8,furn:6};
const HOME_ARR={on:false,sel:null,drag:null,hits:[]};
const WALL_X=[[40,118],[110,118],[24,100],[300,100]],FURN_X=[[200,190],[250,192],[100,196]];
function defPos(L,key,i){if(key==='wall')return L.wall[i]||WALL_X[i-4]||[60+i*20,110];if(key==='furn')return L.furn[i]||FURN_X[i-3]||[60+i*30,192];return L[key==='floor'?'rug':key]||[160,100]}
function posOf(R,L,key,i){const q=R.pos&&R.pos[key+':'+i];if(q)return[q[0],q[1],q[2]|0];const d=defPos(L,key,i);return[d[0],d[1],0]}
const HOME_BOX={wall:[-22,-26,22,26],shelf:[-15,-15,15,12],floor:[-64,-20,64,20],furn:[-46,-72,46,6],corner:[-26,-96,26,10],ceil:[-34,-4,34,40]};
function clampPos(key,x,y){x=Math.max(14,Math.min(306,x));if(key==='wall'||key==='shelf')y=Math.max(24,Math.min(132,y));else if(key==='ceil')y=6;else if(key==='floor')y=Math.max(150,Math.min(200,y));else y=Math.max(142,Math.min(206,y));return[Math.round(x),Math.round(y)]}
const roomOpen=id=>!ROOMS[id].need||cabinHas(ROOMS[id].need);
function homeState(){
  if(!S.home){S.home={rooms:{}};const D=S.decor;if(D){S.home.rooms.living={wall:D.wall.slice(),floor:D.floor,furn:[null,null,null],corner:D.corner,shelf:D.shelf,ceil:null}}}
  for(const id of Object.keys(ROOMS)){const R=S.home.rooms[id]=S.home.rooms[id]||{wall:[],floor:null,furn:[],corner:null,shelf:null,ceil:null};while(R.wall.length<SLOTN.wall)R.wall.push(null);while(R.furn.length<SLOTN.furn)R.furn.push(null);R.pos=R.pos||{}}
  S.frames=S.frames||[];return S.home}
function placedIn(R){return[...R.wall.map((k,i)=>k&&['wall',i,k]),...R.furn.map((k,i)=>k&&['furn',i,k]),R.floor&&['floor',0,R.floor],R.corner&&['corner',0,R.corner],R.shelf&&['shelf',0,R.shelf],R.ceil&&['ceil',0,R.ceil]].filter(Boolean)}
function itemComfort(k){if(String(k).startsWith('frame:')){const f=S.frames[+k.slice(6)];return f?Math.round(2+f.p.q*.6):2}return(HOME_ITEMS[k]||{c:1}).c}
function comfort(){const H=homeState();let c=0;for(const id of Object.keys(ROOMS))if(roomOpen(id))for(const[, ,k]of placedIn(H.rooms[id]))c+=itemComfort(k);return c}
const COMFORT=[[0,'Bare walls'],[8,'Gettin\' cozy'],[20,'Homey'],[40,'A proper lodge'],[70,'Magazine-ready']];
const comfortName=c=>COMFORT.filter(x=>c>=x[0]).pop()[1];
// Used by useEnergy: a comfy home means you start the day rested
function homeEnergy(){if(!S||!S.base||!S.base.cabin)return 1;const c=comfort();return c>=70?.9:c>=40?.94:c>=20?.97:1}
const itemName=k=>{if(!String(k).startsWith('frame:'))return k;const f=S.frames[+k.slice(6)];return f?`Framed photo: ${LANDMARKS[f.p.id].name} (${phGrade(f.p.q)})`:'Framed photo'};

/* ---------- the menu ---------- */
function homeMenu(room){
  const H=homeState();room=room&&roomOpen(room)?room:'living';const R=H.rooms[room],L=ROOMS[room],c=comfort();
  const tabs=Object.keys(ROOMS).filter(roomOpen).map(id=>`<button class="btn${id===room?' on':''}" data-a=room data-v=${id}>${ROOMS[id].name}</button>`).join('');
  let h=`<h2>Your home</h2><div class=chips>${tabs}</div><canvas id=cabv width=320 height=210 style="width:100%;border-radius:6px;border:3px solid #2e1c0d"></canvas><p class=sub>Comfort ${c}: <b>${comfortName(c)}</b>.${c>=20?` Mornin\'s come easy: everything costs ${c>=70?10:c>=40?6:3}% less energy.`:' Reach 20 comfort and everything costs a little less energy.'}</p>`;
  const own=Object.keys(HOME_ITEMS).filter(k=>inv(k)).map(k=>[k,HOME_ITEMS[k].slot]);S.frames.forEach((f,i)=>{if(!f.hung)own.push(['frame:'+i,'wall'])});
  h+=`<h3>Put up in the ${esc(L.name.toLowerCase())}</h3>`+(own.length?own.map(([k,s])=>`<div class=row><div><b>${esc(itemName(k))}</b><small>${SLOT_TXT[s]} · +${itemComfort(k)} comfort${String(k).startsWith('frame:')?'':` · have ${inv(k)}`}</small></div><div class=r><button class=btn data-a=put data-v="${esc(k)}">Place</button></div></div>`).join(''):'<p class=sub>Nothin\' to put up. Hunt for heads and hides, build furniture at the Workbench, mount a trophy fish, frame a photo from your album, or order from the catalog.</p>');
  const pl_=placedIn(R);if(pl_.length)h+='<h3>Take down</h3>'+pl_.map(([s_,i,k])=>`<div class=row><div><b>${esc(itemName(k))}</b><small>${SLOT_TXT[s_]}</small></div><div class=r><button class=btn data-a=take data-v="${s_}:${i}">Take down</button></div></div>`).join('');
  const sel=HOME_ARR.sel&&HOME_ARR.sel.split(':'),selK=sel&&(sel[0]==='wall'||sel[0]==='furn'?R[sel[0]][+sel[1]]:R[sel[0]]);
  h=h.replace('</canvas>',`</canvas><div class=btns><button class="btn${HOME_ARR.on?' on':''}" data-a=arr>${HOME_ARR.on?'Done arranging':'Arrange (drag things around)'}</button>${HOME_ARR.on&&selK?'<button class=btn data-a=flip>Flip</button><button class=btn data-a=reset>Reset spot</button><button class=btn data-a=dn>Take down</button>':''}</div>${HOME_ARR.on?`<p class=sub>${selK?'<b>'+esc(itemName(selK))+'</b> selected. Drag it, or use the buttons.':'Drag anything in the picture to move it. Walls hold wall things, floors hold furniture.'}</p>`:''}`);
  h+='<div class=btns><button class=btn data-a=cat>Order from the catalog</button><button class="btn hot" data-a=close>Done</button></div>';
  const keyOf=v=>{const[a,b]=v.split(':');return a==='wall'||a==='furn'?[R[a],+b]:[R,a]};
  openModal(h,{arr:()=>{HOME_ARR.on=!HOME_ARR.on;HOME_ARR.sel=null;homeMenu(room)},
    flip:()=>{const q=HOME_ARR.sel,P=posOf(R,L,q.split(':')[0],+q.split(':')[1]||0);R.pos[q]=[P[0],P[1],P[2]?0:1];homeMenu(room)},
    reset:()=>{delete R.pos[HOME_ARR.sel];homeMenu(room)},
    dn:()=>{const q=HOME_ARR.sel,[c_,k_]=keyOf(q);takeBack(c_[k_]);c_[k_]=null;delete R.pos[q];HOME_ARR.sel=null;homeMenu(room)},
    room:id=>{HOME_ARR.sel=null;homeMenu(id)},cat:()=>catalogMenu(room),
    put:k=>{const s=String(k).startsWith('frame:')?'wall':HOME_ITEMS[k].slot;let pi=0;
      if(s==='wall'||s==='furn'){const arr=R[s],i=arr.indexOf(null);if(i<0)return toast(s==='wall'?'The walls are full in here. Take somethin\' down or try another room.':'No more floor space in here. Try another room.');arr[i]=k;pi=i}
      else{const key=s==='floor'?'floor':s;if(R[key])takeBack(R[key]);R[key]=k}
      delete R.pos[(s==='wall'||s==='furn'?s+':'+pi:s+':0')];
      if(String(k).startsWith('frame:'))S.frames[+k.slice(6)].hung=1;else give(k,-1);sfx.pick();homeMenu(room)},
    take:v=>{const[s_,i]=v.split(':');delete R.pos[s_==='wall'||s_==='furn'?v:s_+':0'];if(HOME_ARR.sel===(s_==='wall'||s_==='furn'?v:s_+':0'))HOME_ARR.sel=null;if(s_==='wall'||s_==='furn'){takeBack(R[s_][+i]);R[s_][+i]=null}else{takeBack(R[s_]);R[s_]=null}homeMenu(room)}});
  const cv=$('#cabv');paintRoom(cv,room);cv.style.touchAction='none';
  const xy=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{if(!HOME_ARR.on)return;const[x,y]=xy(e);let best=null,bd=1e9;for(const h of HOME_ARR.hits)if(x>=h.x+h.b[0]&&x<=h.x+h.b[2]&&y>=h.y+h.b[1]&&y<=h.y+h.b[3]){const d=Math.hypot(x-h.x,y-(h.y+(h.b[1]+h.b[3])/2));if(d<bd){bd=d;best=h}}
    if(!best){if(HOME_ARR.sel){HOME_ARR.sel=null;homeMenu(room)}return}
    const changed=HOME_ARR.sel!==best.id;HOME_ARR.sel=best.id;HOME_ARR.drag={h:best,dx:best.x-x,dy:best.y-y,moved:0};cv.setPointerCapture(e.pointerId);paintRoom(cv,room);HOME_ARR.drag.changed=changed};
  cv.onpointermove=e=>{const d=HOME_ARR.drag;if(!d)return;const[x,y]=xy(e),[nx,ny]=clampPos(d.h.key,x+d.dx,y+d.dy),P=posOf(R,L,d.h.key,+d.h.id.split(':')[1]);if(nx===P[0]&&ny===P[1])return;d.moved=1;R.pos[d.h.id]=[nx,ny,P[2]];paintRoom(cv,room)};
  cv.onpointerup=cv.onpointercancel=()=>{const d=HOME_ARR.drag;HOME_ARR.drag=null;if(d)homeMenu(room)};
}
function takeBack(k){if(!k)return;if(String(k).startsWith('frame:')){const f=S.frames[+k.slice(6)];if(f)f.hung=0}else give(k,1)}
function catalogMenu(room){
  let h=`<h2>Mail-order catalog</h2><p class=sub>Darlene takes your order and it shows up on the next truck. You have $${S.money}.</p>`+CATALOG.map(([n,pr])=>`<div class=row><div><b>${esc(n)}</b><small>${SLOT_TXT[HOME_ITEMS[n].slot]} · +${HOME_ITEMS[n].c} comfort · have ${inv(n)}</small></div><div class=r><span class=price>$${pr}</span><button class=btn data-a=buy data-v="${esc(n)}" ${S.money<pr?'disabled':''}>Buy</button></div></div>`).join('');
  h+='<div class=btns><button class=btn data-a=back>Back to the house</button><button class="btn hot" data-a=close>Done</button></div>';
  openModal(h,{buy:n=>{const pr=CATALOG.find(x=>x[0]===n)[1];if(S.money<pr)return;S.money-=pr;give(n);sfx.pick();catalogMenu(room)},back:()=>homeMenu(room)});
}
// Frame a photo from the album (called from the album's photo view)
function framePhoto(i){const P=phState(),p=P.album[i];if(!p)return;if(S.money<15)return toast('Framin\' costs $15.');S.money-=15;P.album.splice(i,1);homeState();S.frames.push({p,hung:0});sfx.pick();toast('Framed. Hang it in the house from the cabin\'s Decorate menu.')}

/* ---------- painting the rooms ---------- */
const frameImgs=new Map();
function frameImg(i,redraw){const f=S.frames[i];if(!f)return null;let im=frameImgs.get(f);if(!im){im=new Image();im.onload=redraw;im.src=phURL(f.p);frameImgs.set(f,im)}return im.complete?im:null}
function logWall(g,W_,H_,a,b){g.fillStyle='#6b4a30';g.fillRect(0,0,W_,H_);for(let y=0;y<H_*.72;y+=13){g.fillStyle=y%26?a:b;g.fillRect(0,y,W_,12);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y+11,W_,2)}}
function plankFloor(g,W_,H_,col){g.fillStyle=col;g.fillRect(0,H_*.72,W_,H_*.28);for(let x=0;x<W_;x+=22){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x,H_*.72,2,H_*.28)}}
function win(g,x,y,w,h){const night=dark()>.3,se=season();g.fillStyle='#3a2412';g.fillRect(x-4,y-4,w+8,h+8);g.fillStyle=night?'#1a2240':se==='Winter'?'#dce6f0':'#a8cad8';g.fillRect(x,y,w,h);if(!night){g.fillStyle=se==='Winter'?'#f4f6fa':'#3f6a3a';g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.33,y+h*.4);g.lineTo(x+w*.6,y+h*.8);g.lineTo(x+w,y+h*.5);g.lineTo(x+w,y+h);g.fill()}g.fillStyle='#3a2412';g.fillRect(x+w/2-1.5,y,3,h);g.fillRect(x,y+h/2-1.5,w,3)}
function bed(g,x,y,quilt){g.fillStyle='#4a2e1a';g.fillRect(x,y-34,10,54);g.fillStyle='#5a3a22';g.fillRect(x,y,120,10);g.fillStyle='#efe6d2';g.fillRect(x+10,y-12,26,12);g.fillStyle=quilt;g.fillRect(x+34,y-14,86,16);for(let i=0;i<4;i++){g.fillStyle=i%2?'rgba(255,255,255,.25)':'rgba(0,0,0,.12)';g.fillRect(x+40+i*20,y-14,10,16)}}
function paintRoom(c,room){const g=c.getContext('2d'),W_=c.width,H_=c.height,R=S.home.rooms[room],L=ROOMS[room],op=p,opc=pc;
  if(room==='living'){logWall(g,W_,H_,'#7a5434','#6e4b2e');plankFloor(g,W_,H_,'#8a6a42');win(g,130,30,60,40);
    g.fillStyle='#7a7470';g.fillRect(232,60,70,92);for(let i=0;i<14;i++){g.fillStyle=i%2?'#8a847e':'#6a6460';g.fillRect(232+(i%3)*23,60+Math.floor(i/3)*18,22,17)}g.fillStyle='#1a1210';g.fillRect(246,108,42,44);const fk=Math.sin(T*9)*3;g.fillStyle='#f08a2a';g.beginPath();g.moveTo(252,152);g.lineTo(262,124+fk);g.lineTo(270,134);g.lineTo(278,120-fk);g.lineTo(284,152);g.fill();g.fillStyle='#ffcf5a';g.beginPath();g.moveTo(260,152);g.lineTo(268,134);g.lineTo(276,152);g.fill();g.fillStyle='#5a3a22';g.fillRect(226,54,82,8)}
  else if(room==='kitchen'){logWall(g,W_,H_,'#86603c','#7a5636');g.fillStyle='#d8d0c0';g.fillRect(0,H_*.72,W_,H_*.28);for(let x=0;x<W_;x+=20)for(let y=H_*.72;y<H_;y+=20){if(((x+y)/20)%2<1){g.fillStyle='#a8382e';g.fillRect(x,y,20,20)}}win(g,140,26,50,38);
    g.fillStyle='#6a4a2a';g.fillRect(10,112,100,40);g.fillStyle='#d8c8a0';g.fillRect(6,106,108,8);g.fillStyle='#5a3a22';for(let i=0;i<3;i++)g.fillRect(16+i*32,118,26,28);g.fillStyle='#2a2a2a';g.fillRect(250,96,62,56);g.fillStyle='#3a3a3a';g.fillRect(246,90,70,8);g.fillRect(268,40,8,52);g.fillStyle=cabinHas('stove')?'#f08a2a':'#4a2a1a';g.fillRect(262,120,18,12)}
  else if(room==='bedroom'||room==='guest'){logWall(g,W_,H_,room==='guest'?'#9a7448':'#7a5434',room==='guest'?'#8c6a42':'#6e4b2e');plankFloor(g,W_,H_,'#8a6a42');win(g,140,30,50,40);bed(g,190,150,room==='guest'?'#3a6a9a':'#a83a3a');g.fillStyle='#5a3a22';g.fillRect(232,112,34,40)}
  else if(room==='bunk'){logWall(g,W_,H_,'#7a5434','#6e4b2e');plankFloor(g,W_,H_,'#86663e');for(const yy of[80,142]){g.fillStyle='#5a3a22';g.fillRect(8,yy,110,8);g.fillStyle='#4a6a3a';g.fillRect(14,yy-10,100,10)}g.fillStyle='#4a2e1a';g.fillRect(8,40,6,112);g.fillRect(112,40,6,112);win(g,40,24,40,24)}
  else if(room==='shop'){logWall(g,W_,H_,'#8a6a42','#7e6038');plankFloor(g,W_,H_,'#7a5a36');g.fillStyle='#c8a060';g.fillRect(10,20,220,66);g.fillStyle='rgba(0,0,0,.25)';for(let x=18;x<230;x+=12)for(let y=26;y<84;y+=12)g.fillRect(x,y,2,2);g.fillStyle='#6a4a2a';g.fillRect(20,128,200,12);g.fillRect(26,140,8,24);g.fillRect(206,140,8,24);g.fillStyle='#9a9a9a';g.fillRect(60,118,30,10)}
  pc=g;
  const hits=[],at=(key,i,k,fn)=>{const[x,y,fl]=posOf(R,L,key,i);g.save();if(fl){g.translate(x,0);g.scale(-1,1);fn(g,0,y)}else fn(g,x,y);g.restore();hits.push({id:key+':'+i,k,x,y,b:HOME_BOX[key],key})};
  if(R.ceil)at('ceil',0,R.ceil,(g,x,y)=>drawHomeItem(g,R.ceil,x,y,room));
  R.wall.map((k,i)=>[k,i]).filter(a=>a[0]).sort((a,b)=>posOf(R,L,'wall',a[1])[1]-posOf(R,L,'wall',b[1])[1]).forEach(([k,i])=>at('wall',i,k,(g,x,y)=>drawHomeItem(g,k,x,y,room)));
  if(R.shelf)at('shelf',0,R.shelf,(g,x,y)=>drawHomeItem(g,R.shelf,x,y,room));
  if(R.floor)at('floor',0,R.floor,(g,x,y)=>drawRug(g,R.floor,x,y));
  const st=[];R.furn.forEach((k,i)=>{if(k)st.push(['furn',i,k])});if(R.corner)st.push(['corner',0,R.corner]);
  st.sort((a,b)=>posOf(R,L,a[0],a[1])[1]-posOf(R,L,b[0],b[1])[1]).forEach(([key,i,k])=>at(key,i,k,(g,x,y)=>drawHomeItem(g,k,x,y,room)));
  if(HOME_ARR.on&&c.id==='cabv'){HOME_ARR.hits=hits;g.lineWidth=1;for(const h of hits){const sel=h.id===HOME_ARR.sel;g.setLineDash(sel?[]:[3,3]);g.strokeStyle=sel?'#ffe27a':'rgba(255,240,200,.5)';g.lineWidth=sel?2:1;g.strokeRect(h.x+h.b[0],h.y+h.b[1],h.b[2]-h.b[0],h.b[3]-h.b[1])}g.setLineDash([])}
  pc=opc;p=op;
  const n=placedIn(R).length;g.font="12px 'Tiny5','Pixelify Sans',sans-serif";g.textAlign='left';g.lineWidth=3;g.strokeStyle='#2e1c0d';g.strokeText(n?`${L.name}: ${n} thing${n>1?'s':''} up`:`${L.name}: bare`,8,H_-6);g.fillStyle='#f3dc8f';g.fillText(n?`${L.name}: ${n} thing${n>1?'s':''} up`:`${L.name}: bare`,8,H_-6)}
// A bearskin seen from above, laid flat on the floor: head and snout at one end, four splayed legs with claws.
// The finished Bear Rug gets a scalloped red felt border; a raw Bear Hide is just the skin.
function drawBearRug(g,x,y,felt){
  const fur='#2a2018',hi='#3e3026',dk='#14100c',SY=.5;
  // the skin, flattened for the floor: a broad body, four thick legs with round paws splayed to the corners, a stub tail
  const legs=[[22,-1,40,-46],[22,1,40,46],[-24,-1,-44,-44],[-24,1,-44,44]];
  // body, tail and neck as filled shapes; legs as thick rounded limbs ending in round paws
  const skin=(grow,col)=>{g.fillStyle=col;g.strokeStyle=col;g.beginPath();g.ellipse(0,0,44+grow,30+grow,0,0,6.283);g.moveTo(-40,0);g.arc(-46,0,7+grow,0,6.283);g.moveTo(56+grow,0);g.ellipse(44,0,12+grow,13+grow,0,0,6.283);g.fill();
    g.lineCap='round';g.lineWidth=20+grow*2;for(const[lx,s,px,py]of legs){g.beginPath();g.moveTo(lx,s*16);g.lineTo(px,py);g.stroke();g.beginPath();g.arc(px,py,11+grow,0,6.283);g.fill()}};
  g.save();g.translate(x-8,y);g.scale(1,SY);
  g.save();g.translate(4,8);skin(felt?6:0,'rgba(0,0,0,.28)');g.restore();
  if(felt){skin(7,'#b8402e');skin(4,'#8a2a24')}
  skin(0,fur);
  // fur: lighter saddle down the back, tufts, dark claw-side paws
  g.fillStyle=hi;g.beginPath();g.ellipse(-2,0,32,16,0,0,6.283);g.fill();
  g.strokeStyle=dk;g.lineWidth=1.6;for(let i=0;i<40;i++){const a=i*2.4,r=8+(i*7)%30,px=Math.cos(a)*r*1.2,py=Math.sin(a)*r*.8;g.beginPath();g.moveTo(px,py);g.lineTo(px+4,py+3);g.stroke()}
  g.strokeStyle='#e8e0d0';g.lineWidth=2;g.lineCap='round';
  for(const[,s,px,py]of legs){const out=Math.sign(px);for(let c=-1;c<=1;c++){g.beginPath();g.moveTo(px+c*5,py+s*7);g.lineTo(px+c*5+out*2,py+s*14);g.stroke()}}
  g.restore();
  // the head, mounted with a snarl: broad and round, ears, glass eyes, tan muzzle, open mouth with fangs
  const hx=x+44,hy=y;
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(hx+4,hy+5,19,13,0,0,6.283);g.fill();
  g.fillStyle=fur;g.beginPath();g.arc(hx-6,hy-11,6,0,6.283);g.arc(hx-6,hy+11,6,0,6.283);g.fill();
  g.fillStyle='#5a4636';g.beginPath();g.arc(hx-6,hy-11,3,0,6.283);g.arc(hx-6,hy+11,3,0,6.283);g.fill();
  g.fillStyle=fur;g.beginPath();g.ellipse(hx,hy,17,14,0,0,6.283);g.fill();
  g.fillStyle=hi;g.beginPath();g.ellipse(hx-3,hy,9,8,0,0,6.283);g.fill();
  g.fillStyle='#9a7650';g.beginPath();g.ellipse(hx+15,hy,10,8,0,0,6.283);g.fill();
  g.fillStyle='#111';g.beginPath();g.ellipse(hx+23,hy,3.6,4.2,0,0,6.283);g.fill();
  g.fillStyle='#6a1a18';g.beginPath();g.ellipse(hx+17,hy+6,6,2.8,0,0,6.283);g.fill();
  g.fillStyle='#f4ecd8';g.beginPath();g.moveTo(hx+13,hy+4.5);g.lineTo(hx+14.5,hy+8.5);g.lineTo(hx+16,hy+4.5);g.moveTo(hx+18,hy+4.5);g.lineTo(hx+19.5,hy+8.5);g.lineTo(hx+21,hy+4.5);g.fill();
  g.fillStyle='#e8d8a0';g.beginPath();g.arc(hx+6,hy-5,2.4,0,6.283);g.arc(hx+6,hy+5,2.4,0,6.283);g.fill();
  g.fillStyle='#111';g.beginPath();g.arc(hx+6.6,hy-5,1.2,0,6.283);g.arc(hx+6.6,hy+5,1.2,0,6.283);g.fill();
}
function drawRug(g,k,x,y){
  if(k==='Braided Rug'){for(let i=0;i<5;i++){g.fillStyle=['#a83a3a','#d8b060','#3a6a9a','#6a8a3a','#a83a3a'][i];g.beginPath();g.ellipse(x,y,60-i*11,16-i*3,0,0,6.3);g.fill()}return}
  if(k==='Bear Hide'||k==='Bear Rug')return drawBearRug(g,x,y,k==='Bear Rug');
  const col='#a87c4c';g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x,y,62,16,0,0,6.3);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(x-58,y-4);g.quadraticCurveTo(x-50,y-16,x-30,y-12);g.lineTo(x-20,y-22);g.lineTo(x+20,y-22);g.lineTo(x+30,y-12);g.quadraticCurveTo(x+50,y-16,x+58,y-4);g.quadraticCurveTo(x+50,y+8,x+30,y+4);g.lineTo(x+20,y+14);g.lineTo(x-20,y+14);g.lineTo(x-30,y+4);g.quadraticCurveTo(x-50,y+8,x-58,y-4);g.fill();
  if(k==='Bear Hide'||k==='Bear Rug'){g.beginPath();g.ellipse(x+64,y-4,10,8,0,0,6.3);g.fill();g.fillStyle='#a07850';g.beginPath();g.ellipse(x+72,y-4,4,3,0,0,6.3);g.fill();if(k==='Bear Rug'){g.strokeStyle='#8a2a24';g.lineWidth=3;g.beginPath();g.ellipse(x,y-4,60,17,0,0,6.3);g.stroke()}}}
function drawHomeItem(g,k,x,y,room){
  if(String(k).startsWith('frame:')){const i=+k.slice(6),im=frameImg(i,()=>{if(!$('#modal').hidden&&$('#cabv'))paintRoom($('#cabv'),room)});g.fillStyle='#3a2412';g.fillRect(x-17,y-13,34,27);g.fillStyle='#e8dcc0';g.fillRect(x-14,y-10,28,21);if(im)g.drawImage(im,x-12,y-8,24,17);return}
  const H_=HOME_ITEMS[k]||{};
  if(H_.fish){const[back,belly,acc]=FART[H_.fish]||FART['Rainbow Trout'],rec=k.startsWith('Record');g.fillStyle=rec?'#d8b060':'#5a3a22';g.beginPath();g.ellipse(x,y,22,11,0,0,6.3);g.fill();g.fillStyle=back;g.beginPath();g.ellipse(x-2,y,13,5,0,0,6.3);g.fill();g.fillStyle=belly;g.beginPath();g.ellipse(x-2,y+2,11,2.4,0,0,6.3);g.fill();if(acc){g.fillStyle=acc;g.fillRect(x-12,y,20,1.5)}g.fillStyle=back;g.beginPath();g.moveTo(x+10,y);g.lineTo(x+18,y-6);g.lineTo(x+18,y+6);g.fill();g.fillStyle='#111';g.fillRect(x-12,y-2,2,2);return}
  switch(k){
    case'Cedar Bench':g.fillStyle='#a8683a';g.fillRect(x-28,y-14,56,7);g.fillStyle='#7a4a28';g.fillRect(x-24,y-7,6,12);g.fillRect(x+18,y-7,6,12);break;
    case'Rocking Chair':g.strokeStyle='#5a3a22';g.lineWidth=4;g.beginPath();g.moveTo(x-14,y-46);g.lineTo(x-10,y-14);g.lineTo(x+14,y-14);g.stroke();g.beginPath();g.moveTo(x-10,y-14);g.lineTo(x-10,y);g.moveTo(x+12,y-14);g.lineTo(x+12,y);g.stroke();g.beginPath();g.moveTo(x-20,y);g.quadraticCurveTo(x,y+8,x+20,y);g.stroke();g.fillStyle='#a83a3a';g.fillRect(x-10,y-20,22,6);break;
    case'Chainsaw Bear':g.fillStyle='#7a4a28';g.beginPath();g.ellipse(x,y-18,12,18,0,0,6.3);g.fill();g.beginPath();g.arc(x,y-42,9,0,6.3);g.fill();g.beginPath();g.arc(x-7,y-50,3.5,0,6.3);g.arc(x+7,y-50,3.5,0,6.3);g.fill();g.fillStyle='#a8683a';g.beginPath();g.ellipse(x,y-38,4,3,0,0,6.3);g.fill();g.fillStyle='#3a2412';g.fillRect(x-4,y-45,2,2);g.fillRect(x+2,y-45,2,2);g.fillStyle='#5a3a22';g.fillRect(x-14,y,28,5);break;
    case'Bigfoot Carving':g.fillStyle='#4a3020';g.fillRect(x-11,y-60,22,46);g.beginPath();g.arc(x,y-66,10,0,6.3);g.fill();g.fillRect(x-17,y-56,6,32);g.fillRect(x+11,y-56,6,32);g.fillRect(x-10,y-14,8,14);g.fillRect(x+2,y-14,8,14);g.fillStyle='#ffb040';g.fillRect(x-4,y-68,2,2);g.fillRect(x+2,y-68,2,2);g.fillStyle='#5a3a22';g.fillRect(x-16,y,32,5);break;
    case'Log Furniture Set':g.fillStyle='#8a5a32';g.fillRect(x-40,y-30,10,30);g.fillRect(x-40,y-14,50,10);g.fillRect(x,y-30,10,30);g.fillStyle='#a83a3a';g.fillRect(x-30,y-22,30,8);g.fillStyle='#8a5a32';g.fillRect(x+16,y-12,26,6);g.fillRect(x+18,y-6,4,8);g.fillRect(x+36,y-6,4,8);break;
    case'Bookshelf':g.fillStyle='#5a3a22';g.fillRect(x-20,y-56,40,58);for(let r=0;r<3;r++){g.fillStyle='#3a2412';g.fillRect(x-17,y-52+r*18,34,15);for(let b=0;b<6;b++){g.fillStyle=['#a83a3a','#3a6a9a','#d8b060','#4a7a3a'][(b+r)%4];g.fillRect(x-16+b*5.5,y-50+r*18+(b%2),4.5,13-(b%2))}}break;
    case'Elk-Hide Couch':g.fillStyle='#8a6038';g.fillRect(x-36,y-30,72,18);g.fillStyle='#a87c4c';g.fillRect(x-40,y-16,80,14);g.fillRect(x-44,y-26,10,24);g.fillRect(x+34,y-26,10,24);g.fillStyle='#4a2e1a';g.fillRect(x-38,y-2,6,6);g.fillRect(x+32,y-2,6,6);break;
    case'Dining Table':g.fillStyle='#7a4a28';g.fillRect(x-30,y-22,60,6);g.fillRect(x-26,y-16,5,18);g.fillRect(x+21,y-16,5,18);g.fillStyle='#5a3a22';for(const s of[-44,40]){g.fillRect(x+s,y-30,4,30);g.fillRect(x+s,y-12,8,4)}g.fillStyle='#efe6d2';g.beginPath();g.ellipse(x,y-24,8,2,0,0,6.3);g.fill();break;
    case'Canoe Paddle':g.strokeStyle='#a8683a';g.lineWidth=3;g.beginPath();g.moveTo(x-16,y+14);g.lineTo(x+8,y-8);g.stroke();g.fillStyle='#c88a4a';g.beginPath();g.ellipse(x+12,y-12,6,10,-.8,0,6.3);g.fill();break;
    case'Cast-Iron Skillets':for(const[dx,r]of[[-8,9],[10,6]]){g.fillStyle='#2a2a2a';g.beginPath();g.arc(x+dx,y+4,r,0,6.3);g.fill();g.fillRect(x+dx-1.5,y-12,3,10)}break;
    case'Antique Rifle':g.fillStyle='#5a3a22';g.fillRect(x-24,y,48,4);g.fillStyle='#3a3a3a';g.fillRect(x-6,y-1,32,2.5);g.fillStyle='#4a2e1a';g.fillRect(x-24,y,14,7);g.fillStyle='#8a6a42';g.fillRect(x-18,y-6,3,8);g.fillRect(x+14,y-6,3,8);break;
    case'Old County Map':g.fillStyle='#e8d8b0';g.fillRect(x-18,y-13,36,26);g.strokeStyle='#4a7aa8';g.lineWidth=1.5;g.beginPath();g.moveTo(x-16,y+4);g.quadraticCurveTo(x,y-6,x+16,y+8);g.stroke();g.fillStyle='#4a6a3a';for(let i=0;i<5;i++)g.fillRect(x-12+i*6,y-8+(i%2)*5,3,3);g.strokeStyle='#8a6a3a';g.strokeRect(x-18,y-13,36,26);break;
    case'Bigfoot Crossing Sign':g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle='#e8c030';g.fillRect(-12,-12,24,24);g.strokeStyle='#222';g.lineWidth=1.5;g.strokeRect(-10,-10,20,20);g.restore();g.fillStyle='#222';g.fillRect(x-3,y-8,6,10);g.beginPath();g.arc(x,y-10,3,0,6.3);g.fill();g.fillRect(x-4,y+2,3,6);g.fillRect(x+1,y+2,3,6);break;
    case'Antler Chandelier':g.strokeStyle='#e4d6b2';g.lineWidth=2.5;g.lineCap='round';g.beginPath();g.moveTo(x,0);g.lineTo(x,y+8);g.stroke();g.beginPath();g.ellipse(x,y+20,30,7,0,0,6.3);g.stroke();for(let i=0;i<6;i++){const a=i/6*6.283,ax=x+Math.cos(a)*30,ay=y+20+Math.sin(a)*7;g.beginPath();g.moveTo(ax,ay);g.lineTo(ax+(Math.cos(a)>0?6:-6),ay-10);g.stroke();g.fillStyle='#ffd060';g.beginPath();g.arc(ax,ay-4,2,0,6.3);g.fill()}break;
    case'Walking Stick':g.strokeStyle='#8a5a32';g.lineWidth=3;g.beginPath();g.moveTo(x-6,y+8);g.lineTo(x+4,y-44);g.stroke();g.fillStyle='#a8683a';g.beginPath();g.arc(x+4,y-46,3,0,6.3);g.fill();break;
    case'Potted Fern':g.fillStyle='#a8583a';g.fillRect(x-9,y-12,18,14);g.strokeStyle='#3f7a3a';g.lineWidth=2;for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.35;g.beginPath();g.moveTo(x,y-12);g.quadraticCurveTo(x+Math.cos(a)*12,y-12+Math.sin(a)*20,x+Math.cos(a)*22,y-12+Math.sin(a)*14);g.stroke()}break;
    case'Hurricane Lamp':g.fillStyle='rgba(255,220,120,.35)';g.beginPath();g.arc(x,y,14,0,6.3);g.fill();g.fillStyle='#8a6a3a';g.fillRect(x-6,y+6,12,4);g.fillStyle='rgba(230,240,240,.8)';g.beginPath();g.ellipse(x,y,5,8,0,0,6.3);g.fill();g.fillStyle='#ffb040';g.beginPath();g.ellipse(x,y+1,1.6,3,0,0,6.3);g.fill();break;
    case'Carved Bird':g.fillStyle='#a8683a';g.beginPath();g.ellipse(x,y+4,7,4,0,0,6.3);g.fill();g.beginPath();g.arc(x+6,y,3,0,6.3);g.fill();g.fillStyle='#d8a040';g.beginPath();g.moveTo(x+9,y);g.lineTo(x+13,y+1);g.lineTo(x+9,y+2);g.fill();g.fillStyle='#5a3a22';g.fillRect(x-8,y+8,16,2);break;
    case'Christmas Tree':{g.fillStyle='#5a3a22';g.fillRect(x-4,y,8,10);for(let i=0;i<4;i++){g.fillStyle=['#1e4a2a','#24552f','#2b5f36','#326a3c'][i];g.beginPath();g.moveTo(x,y-90+i*16);g.lineTo(x-14-i*7,y-50+i*16);g.lineTo(x+14+i*7,y-50+i*16);g.fill()}const L=['#ff4040','#ffd040','#40a0ff','#ff80e0'];for(let i=0;i<16;i++){g.fillStyle=L[(i+Math.floor(T*2))%4];g.beginPath();g.arc(x+Math.sin(i*2.3)*(8+i*1.6),y-78+i*4.6,2,0,6.3);g.fill()}g.fillStyle='#ffe060';g.beginPath();g.arc(x,y-92,4,0,6.3);g.fill();break}
    default:drawDecor(g,k,x,y);
  }
}
