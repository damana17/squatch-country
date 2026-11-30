// Trees: species and ages, where each grows, and which ones you can walk through
/* ---------- how it works ----------
   Every tree tile gets a kind from TKINDS.
     solid  the old kind of tree: the tile stays TR and blocks you
     walk   young or slender: you can push through (a bit slower), trucks can't
     soft   ferns and brush: anything goes through
   Walkable ones sit on plain floor; UND (js/core.js) remembers the kind.
   w,h    size on the map in tiles      fw,fh  size in first person in tiles
   wood   firewood compared to a regular tree
   Kinds are picked by habitat in pickTree: elevation (north is high), water,
   the dry east side, the Gorge, the lava and blast zone, and old-growth groves.
*/
const PAL={fir:['#1f4a35','#2f6a4a','#55946a'],firDk:['#183c30','#275a43','#467f5c'],hem:['#2a5638','#3f7a4c','#6ea86c'],cedar:['#2c5230','#466f3a','#7a9c4e'],pine:['#35582c','#54803c','#86aa56'],lodge:['#31532f','#4a7540','#7a9f5a'],noble:['#2f5a5c','#4a7f80','#86b0ac'],sub:['#22483f','#356a5a','#5f9480'],spruce:['#27504e','#3c716c','#6f9f98'],mhem:['#264a3c','#3a6a54','#669478']};
const LEAF={maple:{Spring:['#4f8a2e','#74b03c','#a4d05a'],Summer:['#3f7030','#5a9440','#8abc58'],Fall:['#b8741e','#e0a028','#f4cc50']},vine:{Spring:['#4f8a2e','#74b03c','#a4d05a'],Summer:['#46782e','#68983e','#94bc58'],Fall:['#a82a1e','#d84a28','#f08040']},alder:{Spring:['#4a7e38','#68a04a','#98c46c'],Summer:['#3a6a34','#528846','#80ac62'],Fall:['#6a7a30','#8a9a40','#b4b858']},cotton:{Spring:['#4a8a3c','#70b050','#a8d878'],Summer:['#3f7a38','#5c9a4c','#92c070'],Fall:['#b89020','#e0bc30','#f8e060']},oak:{Spring:['#4a742c','#6a943a','#9ab858'],Summer:['#3e6428','#5a8236','#88a850'],Fall:['#7a5020','#a0702c','#c89848']},aspen:{Spring:['#5a9a3e','#80be54','#b4de80'],Summer:['#4a8438','#6aa64c','#9cca70'],Fall:['#c89418','#f0c030','#ffe468']},dog:{Spring:['#4a8034','#6ca046','#9cc468'],Summer:['#3e6e32','#588c42','#88b060'],Fall:['#8a2a3a','#b84a4a','#e08068']},larch:{Spring:['#5a9a3e','#80be54','#b0dc7c'],Summer:['#4a7e3c','#6a9c4c','#96be6c'],Fall:['#c08a14','#eab828','#ffe060']}};
const TKINDS=[
  // conifers of the wet forest
  {id:'doug_old',name:'old-growth Douglas-fir',solid:1,w:3.3,h:5.6,fw:6,fh:17,wood:2,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.firDk,n:8,pow:.6,bare:f?.5:.34,tw:.1,bark:'#5a4030',gap:.12,ragged:.16,top:.12})},
  {id:'doug',name:'Douglas-fir',solid:1,w:2.1,h:3.5,fw:4,fh:11,wood:1,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.fir,n:7,pow:.82,bare:f?.36:.1,tw:.075,bark:'#5e4434'})},
  {id:'doug_young',name:'young Douglas-fir',w:1.25,h:1.9,fw:2,fh:3.6,wood:.5,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:['#2a5c3e','#428058','#74b07a'],n:5,pow:.9,bare:.06,tw:.06,bark:'#6a4e38'})},
  {id:'hem',name:'western hemlock',solid:1,w:2.1,h:3.7,fw:4,fh:11,wood:1,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.hem,n:9,pow:.72,bare:f?.3:.06,tw:.06,bark:'#4e4038',droop:.5,nod:1,fine:1})},
  {id:'hem_young',name:'hemlock sapling',w:1.1,h:1.6,fw:1.8,fh:2.8,wood:.4,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:['#3a6e42','#56945a','#8cc07e'],n:6,pow:.8,bare:.04,tw:.05,bark:'#5a4a3e',droop:.6,nod:1,fine:1})},
  {id:'cedar_old',name:'ancient western redcedar',solid:1,w:3.2,h:4.9,fw:6.4,fh:15,wood:2,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.cedar,n:7,pow:.55,bare:f?.46:.28,tw:.17,flare:1,bark:'#7a4c36',droop:.7,ragged:.1,candle:1})},
  {id:'cedar',name:'western redcedar',solid:1,w:2.2,h:3.3,fw:4,fh:9.5,wood:1,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.cedar,n:8,pow:.7,bare:f?.26:.05,tw:.1,flare:1,bark:'#8a5a40',droop:.8})},
  {id:'cedar_young',name:'young redcedar',w:1.2,h:1.7,fw:1.9,fh:3,wood:.4,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:['#3e6a36','#5e8c46','#92b464'],n:6,pow:.75,bare:.03,tw:.07,bark:'#8a5a40',droop:.8})},
  {id:'yew',name:'Pacific yew',w:1.4,h:1.5,fw:2.4,fh:2.8,wood:.4,p:(g,w,h,f,r)=>tLeafy(g,w,h,r,{pal:['#203f2c','#31573a','#4f7a50'],n:6,bare:.3,tw:.08,bark:'#7a3c34',wide:1,berries:'#d83a3a'})},
  // high country
  {id:'noble',name:'noble fir',solid:1,w:1.9,h:3.7,fw:3.4,fh:11,wood:1,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.noble,n:8,pow:.78,bare:f?.32:.1,tw:.065,bark:'#6a6660',gap:.3,flat:1})},
  {id:'noble_young',name:'young noble fir',w:1.15,h:1.7,fw:1.8,fh:2.9,wood:.4,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:['#3a686a','#588e8e','#9cc4be'],n:5,pow:.85,bare:.05,tw:.06,bark:'#6a6660',gap:.2,flat:1})},
  {id:'subalp',name:'subalpine fir',solid:1,w:1.25,h:3.3,fw:2.2,fh:8.5,wood:.8,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.sub,n:9,pow:.5,bare:f?.12:.03,tw:.08,bark:'#6a6864'})},
  {id:'subalp_young',name:'subalpine fir cluster',w:1.5,h:1.6,fw:2.4,fh:2.6,wood:.4,p:(g,w,h,f,r)=>{for(const[dx,s]of[[-.24,.78],[.24,.7],[0,1]]){g.save();g.translate(w*(.5+dx),h*(1-s)*.98);g.scale(s*.62,s);g.translate(-w/2,0);tCone(g,w,h,r,{pal:PAL.sub,n:6,pow:.55,bare:.03,tw:.08,bark:'#6a6864',noshade:dx!==0});g.restore()}}},
  {id:'spruce',name:'Engelmann spruce',solid:1,w:1.8,h:3.8,fw:3.2,fh:11,wood:1,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.spruce,n:10,pow:.66,bare:f?.24:.06,tw:.065,bark:'#6e5a4e',droop:.35,fine:1})},
  {id:'mhem',name:'mountain hemlock',solid:1,w:2,h:3,fw:3.4,fh:8.5,wood:1,p:(g,w,h,f,r)=>tCone(g,w,h,r,{pal:PAL.mhem,n:7,pow:.7,bare:f?.24:.08,tw:.08,bark:'#58483e',droop:.6,nod:1,bent:.07})},
  {id:'larch',name:'western larch',solid:1,w:1.9,h:3.6,fw:3.4,fh:11,wood:1,p:(g,w,h,f,r,se)=>tCone(g,w,h,r,{pal:LEAF.larch[se]||['#6a5a48','#7e6c56','#988468'],n:9,pow:.75,bare:f?.36:.14,tw:.065,bark:'#8a5a3a',gap:.34,thin:se==='Winter'})},
  // the dry east side
  {id:'pond',name:'ponderosa pine',solid:1,w:2.5,h:4.4,fw:4.6,fh:13,wood:1.4,p:(g,w,h,f,r)=>tPine(g,w,h,r,{pal:PAL.pine,bark:'#b8703c',plates:1,bare:f?.46:.4,tw:.095,n:8})},
  {id:'pond_young',name:'young ponderosa',w:1.3,h:1.8,fw:2,fh:3.2,wood:.5,p:(g,w,h,f,r)=>tPine(g,w,h,r,{pal:['#3f6630','#628e44','#98bc64'],bark:'#6a4a36',bare:.18,tw:.07,n:5})},
  {id:'lodge',name:'lodgepole pine',w:1.05,h:3.1,fw:1.8,fh:8,wood:.6,p:(g,w,h,f,r)=>tPine(g,w,h,r,{pal:PAL.lodge,bark:'#7a6250',bare:.42,tw:.075,n:6})},
  // broadleaf
  {id:'maple',name:'bigleaf maple',solid:1,w:3.2,h:3.3,fw:6,fh:8.5,wood:1.2,p:(g,w,h,f,r,se)=>tLeafy(g,w,h,r,{pal:LEAF.maple[se],n:11,bare:.3,tw:.1,bark:'#6a5a48',moss:1})},
  {id:'vine',name:'vine maple',w:1.8,h:1.7,fw:3,fh:3,wood:.4,p:(g,w,h,f,r,se)=>tLeafy(g,w,h,r,{pal:LEAF.vine[se],n:8,bare:.34,tw:.035,bark:'#5a6a3a',multi:4,wide:1})},
  {id:'alder',name:'red alder',w:1.6,h:2.9,fw:2.8,fh:6.6,wood:.8,p:(g,w,h,f,r,se)=>tLeafy(g,w,h,r,{pal:LEAF.alder[se],n:8,bare:.4,tw:.05,bark:'#c4c0b4',blotch:'#5a5a54',tall:1})},
  {id:'cotton',name:'black cottonwood',solid:1,w:2.5,h:4.2,fw:4.6,fh:11,wood:1,p:(g,w,h,f,r,se)=>tLeafy(g,w,h,r,{pal:LEAF.cotton[se],n:11,bare:.3,tw:.08,bark:'#8a8274',tall:1})},
  {id:'oak',name:'Oregon white oak',solid:1,w:2.7,h:2.5,fw:5,fh:5.6,wood:1.3,p:(g,w,h,f,r,se)=>tLeafy(g,w,h,r,{pal:LEAF.oak[se],n:9,bare:.34,tw:.09,bark:'#7a7264',wide:1,crook:1})},
  {id:'aspen',name:'quaking aspen',w:1.2,h:2.6,fw:2.2,fh:6,wood:.5,p:(g,w,h,f,r,se)=>tLeafy(g,w,h,r,{pal:LEAF.aspen[se],n:7,bare:.42,tw:.05,bark:'#f0ece0',blotch:'#3a3a34',tall:1})},
  {id:'dogwood',name:'Pacific dogwood',w:1.7,h:1.9,fw:3,fh:3.8,wood:.4,p:(g,w,h,f,r,se)=>tLeafy(g,w,h,r,{pal:LEAF.dog[se],n:8,bare:.32,tw:.05,bark:'#7a6a5c',wide:1,bloom:se==='Spring'?'#fbf8ee':0})},
  // dead wood and the forest floor
  {id:'snag',name:'old snag',solid:1,w:1.1,h:3.3,fw:2.2,fh:9,wood:.8,p:(g,w,h,f,r)=>tSnag(g,w,h,r,{bark:'#a89c8a',dark:'#6e6456'})},
  {id:'burnt',name:'blast-zone snag',solid:1,w:.95,h:2.7,fw:1.9,fh:7,wood:.5,p:(g,w,h,f,r)=>tSnag(g,w,h,r,{bark:'#bcb6ac',dark:'#54504c',few:1})},
  {id:'stump',name:'springboard stump',w:1.15,h:.95,fw:1.8,fh:1.3,wood:.6,p:(g,w,h,f,r)=>tStump(g,w,h,r)},
  {id:'fern',name:'sword fern',soft:1,w:1.1,h:.8,fw:1.5,fh:1,wood:0,p:(g,w,h,f,r,se)=>tFern(g,w,h,r,se)},
  {id:'salal',name:'salal brush',soft:1,w:1.2,h:.8,fw:1.6,fh:1,wood:0,p:(g,w,h,f,r)=>tBrush(g,w,h,r,['#2f5a34','#47804a','#78a86a'])}
];
const TID=Object.fromEntries(TKINDS.map((k,i)=>[k.id,i]));

/* ---------- painters (w,h = canvas size, ground at the bottom) ---------- */
const tShade=(g,w,h,k=.3)=>{g.globalAlpha=.24;g.fillStyle='#18261e';g.beginPath();g.ellipse(w*.53,h*.975,w*k,Math.min(h*.03,w*k*.28),0,0,6.283);g.fill();g.globalAlpha=1};
function tTrunk(g,w,h,o,top){const b=h*.98,tw=w*o.tw,c=w/2;g.fillStyle=o.bark;g.beginPath();if(o.flare){g.moveTo(c-tw*1.25,b);g.quadraticCurveTo(c-tw*.6,b-h*.06,c-tw*.5,b-h*.16)}else g.moveTo(c-tw*.6,b);g.lineTo(c-tw*.22,top);g.lineTo(c+tw*.22,top);if(o.flare){g.lineTo(c+tw*.5,b-h*.16);g.quadraticCurveTo(c+tw*.6,b-h*.06,c+tw*1.25,b)}else g.lineTo(c+tw*.6,b);g.closePath();g.fill();
  g.globalAlpha=.3;g.fillStyle='#1c120a';g.beginPath();g.moveTo(c+tw*.08,b);g.lineTo(c+tw*.05,top);g.lineTo(c+tw*.22,top);g.lineTo(c+tw*.6,b);g.closePath();g.fill();g.globalAlpha=1}
function tCone(g,w,h,r,o){
  if(!o.noshade)tShade(g,w,h,o.bare>.2?.26:.36);const base=h*.98,top=h*.015,c=w/2,cb=base-(base-top)*o.bare-h*.02,n=o.n,[dk_,md,lt]=o.pal;
  tTrunk(g,w,h,o,top+(cb-top)*.3);
  if(o.bare>.2){g.strokeStyle='rgba(30,20,12,.45)';g.lineWidth=Math.max(1,w*.008);for(let i=0;i<7;i++){const y=cb+(base-cb)*r(),x=c+(r()-.5)*w*o.tw*.8;g.beginPath();g.moveTo(x,y);g.lineTo(x,Math.min(base,y+h*.03));g.stroke()}for(let i=0;i<3;i++){const y=cb+(base-cb)*(.1+r()*.35),s=r()<.5?-1:1;g.beginPath();g.moveTo(c,y);g.lineTo(c+s*w*(.08+r()*.07),y+h*.008);g.stroke()}}
  const bend=t=>o.bent?Math.sin((1-t)*1.6)*w*o.bent:0;
  for(let i=n-1;i>=0;i--){
    // bottom layer first, so upper boughs overlap the ones below
    const f=(i+1)/n,ya=top+(cb-top)*(i/n)*.96,yb=top+(cb-top)*Math.min(1.02,(i+1+(o.gap?.15:.55))/n),sc=1+(r()-.5)*(o.ragged||.05)*2,hw=w*.475*Math.pow(f,o.pow)*sc,L=yb-ya,dr=(o.droop||0)*L*.45,cx=c+bend(f);
    const m=o.fine?11:8,pts=[];for(let k=0;k<=m;k++){const t=k/m,e=Math.abs(t-.5)*2;pts.push([cx+hw-2*hw*t,yb+dr*e*e-(k%2?L*(o.flat?.1:.2):0)-(o.flat?e*L*.12:0)+(r()-.5)*L*.08])}
    const path=()=>{g.beginPath();g.moveTo(cx,ya);g.quadraticCurveTo(cx+hw*.3,ya+L*.4,pts[0][0],pts[0][1]);for(const[x,y]of pts)g.lineTo(x,y);g.quadraticCurveTo(cx-hw*.3,ya+L*.4,cx,ya);g.closePath()};
    g.globalAlpha=o.thin?.35:1;g.fillStyle=md;path();g.fill();
    g.save();path();g.clip();g.globalAlpha=o.thin?.2:.62;g.fillStyle=dk_;g.beginPath();g.moveTo(cx+hw*.04,ya);g.lineTo(cx+hw*1.1,yb+L);g.lineTo(cx-hw*.12,yb+L);g.closePath();g.fill();
    g.globalAlpha=.5;g.fillRect(cx-hw,yb-L*.16,hw*2,L*.5);
    g.globalAlpha=o.thin?.2:.8;g.strokeStyle=lt;g.lineWidth=Math.max(1,w*.016);for(let k=0;k<(o.fine?4:3);k++){const t=.2+k*.24;g.beginPath();g.moveTo(cx-hw*.06,ya+L*t*.6);g.quadraticCurveTo(cx-hw*.35,ya+L*(t*.7+.12),cx-hw*(.5+t*.35),ya+L*(t*.75+.3)+dr*.4);g.stroke()}g.restore();g.globalAlpha=1}
  if(o.nod){g.strokeStyle=md;g.lineWidth=Math.max(1,w*.03);g.lineCap='round';const x=c+bend(0);g.beginPath();g.moveTo(x,top+h*.05);g.quadraticCurveTo(x+w*.02,top+h*.004,x+w*.08,top+h*.025);g.stroke()}
  if(o.candle){g.strokeStyle='#b0a692';g.lineWidth=Math.max(1,w*.02);g.beginPath();g.moveTo(c+w*.02,top+h*.06);g.lineTo(c+w*.03,top);g.stroke()}
}
function tPine(g,w,h,r,o){
  tShade(g,w,h,.28);const base=h*.98,top=h*.02,c=w/2,cb=base-(base-top)*o.bare,[dk_,md,lt]=o.pal;tTrunk(g,w,h,o,top+h*.06);
  if(o.plates){g.fillStyle='#e0985a';for(let i=0;i<16;i++){g.globalAlpha=.7;g.fillRect(c-w*o.tw*(.42-r()*.5),cb+(base-cb)*r()*.95,w*.022,h*.018)}g.globalAlpha=1}
  const tuft=(x,y,R)=>{for(let k=0;k<3;k++){g.globalAlpha=1;g.fillStyle=[dk_,md,lt][k];g.beginPath();const s=R*[1,.84,.5][k],ox=-k*R*.12,oy=-k*R*.16;for(let i=0;i<=14;i++){const a=i/14*6.283,rr_=s*(i%2?.78:1);const X_=x+ox+Math.cos(a)*rr_*1.25,Y_=y+oy+Math.sin(a)*rr_*.72;i?g.lineTo(X_,Y_):g.moveTo(X_,Y_)}g.closePath();g.fill()}};
  const list=[];for(let i=0;i<o.n;i++){const t=i/(o.n-1),y=top+h*.07+(cb-top-h*.07)*t,s=i%2?1:-1,sp=w*(.1+.26*Math.sin(Math.min(1,t*1.05+.18)*2.6));list.push([c+s*sp*(.75+r()*.4),y,w*(.12+.1*Math.sin(t*3))]);if(i%2===0)list.push([c-s*sp*.5,y+h*.02,w*.12])}
  g.strokeStyle=o.bark;g.lineWidth=Math.max(1,w*.026);for(const[x,y]of list){g.beginPath();g.moveTo(c,y+h*.04);g.lineTo(x,y);g.stroke()}
  list.sort((a,b)=>b[1]-a[1]);for(const q of list)tuft(...q);tuft(c,top+h*.045,w*.13)}
function tLeafy(g,w,h,r,o){
  tShade(g,w,h,o.wide?.4:.34);const base=h*.98,c=w/2,top=h*.03,cb=base-(base-top)*o.bare,bareW=!o.pal,[dk_,md,lt]=o.pal||[];
  const R=w*(o.tall?.19:.2),blobs=[];for(let i=0;i<o.n;i++){const t=i/(o.n-1||1),a=i*2.4,rad=Math.sqrt((i+.4)/o.n);const x=c+Math.cos(a)*rad*w*(o.wide?.33:o.tall?.25:.3),y=(top+R+cb)/2+Math.sin(a)*rad*(cb-top-R)*.5;blobs.push([x,y,R*(.8+r()*.45)])}
  g.lineCap='round';g.strokeStyle=o.bark;const stems=o.multi||1;
  for(let s=0;s<stems;s++){const x0=c+(stems>1?(s-(stems-1)/2)*w*.05:0),x1=stems>1?c+(s-(stems-1)/2)*w*.2:c+(o.crook?w*.06:0);g.lineWidth=Math.max(1.4,w*o.tw*(stems>1?1.1:1.3));g.beginPath();g.moveTo(x0,base);g.quadraticCurveTo(x0+(o.crook?-w*.07:0),(base+cb)/2,x1,cb-h*.04);g.stroke()}
  g.lineWidth=Math.max(1,w*o.tw*.5);for(const[x,y]of blobs){g.beginPath();g.moveTo(c+(o.crook?w*.06:0),cb);g.quadraticCurveTo((c+x)/2,(cb+y)/2+h*.03,x,y);g.stroke();if(bareW){g.lineWidth=Math.max(1,w*.012);for(let k=0;k<4;k++){const a=-1.57+(r()-.5)*2.2,q=R*(.6+r()*.7);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);g.stroke()}g.lineWidth=Math.max(1,w*o.tw*.5)}}
  if(o.blotch){g.fillStyle=o.blotch;for(let i=0;i<6;i++){g.globalAlpha=.7;g.fillRect(c-w*o.tw*.4+r()*w*o.tw*.4,cb+(base-cb)*r()*.9,w*o.tw*.5,Math.max(1,h*.007))}g.globalAlpha=1}
  if(o.moss){g.fillStyle='#6a8a34';for(let i=0;i<9;i++){g.globalAlpha=.75;g.beginPath();g.ellipse(c-w*o.tw*.35+r()*w*.04,cb+(base-cb)*r()*.85,w*.022,h*.018,0,0,6.283);g.fill()}g.globalAlpha=1}
  if(bareW)return;
  const puff=(x,y,q,col)=>{g.fillStyle=col;g.beginPath();const n=13,rot=r()*6;for(let i=0;i<=n;i++){const a=rot+i/n*6.283,k=q*(i%2?.86:1.04);const X_=x+Math.cos(a)*k,Y_=y+Math.sin(a)*k*.86;i?g.lineTo(X_,Y_):g.moveTo(X_,Y_)}g.closePath();g.fill()};
  blobs.sort((a,b)=>b[1]-a[1]);for(const[x,y,q]of blobs)puff(x+q*.08,y+q*.14,q*1.06,dk_);for(const[x,y,q]of blobs){puff(x,y,q*.92,md);puff(x-q*.22,y-q*.26,q*.5,lt)}
  g.fillStyle=lt;for(let i=0;i<o.n*4;i++){const[x,y,q]=blobs[i%blobs.length];g.globalAlpha=.75;g.beginPath();g.arc(x+(r()-.6)*q*1.3,y+(r()-.6)*q*1.1,Math.max(.7,w*.013),0,6.283);g.fill()}g.globalAlpha=1;
  if(o.bloom){for(let i=0;i<24;i++){const[x,y,q]=blobs[i%blobs.length],X_=x+(r()-.5)*q*1.5,Y_=y+(r()-.5)*q*1.3,s=w*.024;g.fillStyle=o.bloom;for(let k=0;k<4;k++){g.beginPath();g.arc(X_+Math.cos(k*1.57)*s,Y_+Math.sin(k*1.57)*s,s*.8,0,6.283);g.fill()}g.fillStyle='#c8c050';g.beginPath();g.arc(X_,Y_,s*.5,0,6.283);g.fill()}}
  if(o.berries){g.fillStyle=o.berries;for(let i=0;i<9;i++){const[x,y,q]=blobs[i%blobs.length];g.beginPath();g.arc(x+(r()-.5)*q,y+(r()-.5)*q,Math.max(1,w*.016),0,6.283);g.fill()}}}
function tSnag(g,w,h,r,o){
  tShade(g,w,h,.28);const b=h*.98,c=w/2,t=h*.03;g.fillStyle=o.bark;g.beginPath();g.moveTo(c-w*.15,b);g.lineTo(c-w*.07,h*.3);g.lineTo(c-w*.06,t+h*.07);g.lineTo(c-w*.01,t+h*.02);g.lineTo(c+w*.01,t+h*.09);g.lineTo(c+w*.06,t);g.lineTo(c+w*.07,h*.3);g.lineTo(c+w*.17,b);g.closePath();g.fill();
  g.globalAlpha=.4;g.fillStyle=o.dark;g.beginPath();g.moveTo(c+w*.02,b);g.lineTo(c+w*.02,h*.1);g.lineTo(c+w*.06,t);g.lineTo(c+w*.07,h*.3);g.lineTo(c+w*.17,b);g.fill();g.globalAlpha=1;
  g.strokeStyle=o.bark;g.lineCap='round';g.lineWidth=Math.max(1.2,w*.045);for(let i=0;i<(o.few?3:6);i++){const y=h*(.16+i*.11),s=i%2?1:-1,q=w*(.18+r()*.2);g.beginPath();g.moveTo(c,y);g.lineTo(c+s*q,y-h*.03*r());g.lineTo(c+s*q*1.15,y+h*.012);g.stroke()}
  g.strokeStyle=o.dark;g.lineWidth=Math.max(1,w*.02);g.globalAlpha=.6;for(let i=0;i<6;i++){const x=c+(r()-.5)*w*.14,y=h*(.25+r()*.55);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h*.07);g.stroke()}g.globalAlpha=1;if(!o.few){g.fillStyle='#2a2018';g.beginPath();g.ellipse(c-w*.01,h*.42,w*.045,h*.025,0,0,6.283);g.fill()}}
function tStump(g,w,h,r){tShade(g,w,h,.42);const b=h*.96,c=w/2;g.fillStyle='#6a4c36';g.beginPath();g.moveTo(c-w*.42,b);g.quadraticCurveTo(c-w*.3,h*.7,c-w*.28,h*.36);g.lineTo(c+w*.28,h*.36);g.quadraticCurveTo(c+w*.3,h*.7,c+w*.44,b);g.closePath();g.fill();g.globalAlpha=.35;g.fillStyle='#241408';g.beginPath();g.moveTo(c+w*.04,b);g.lineTo(c+w*.06,h*.36);g.lineTo(c+w*.28,h*.36);g.quadraticCurveTo(c+w*.3,h*.7,c+w*.44,b);g.fill();g.globalAlpha=1;g.fillStyle='#b08a5a';g.beginPath();g.ellipse(c,h*.36,w*.28,h*.12,0,0,6.283);g.fill();g.strokeStyle='#8a6238';g.lineWidth=Math.max(.7,w*.012);for(const k of[.2,.13,.06]){g.beginPath();g.ellipse(c,h*.36,w*k,h*k*.44,0,0,6.283);g.stroke()}g.fillStyle='#2a1a10';g.fillRect(c-w*.16,h*.62,w*.13,h*.09);g.fillStyle='#5e8e30';for(let i=0;i<8;i++){g.beginPath();g.ellipse(c-w*.26+r()*w*.5,h*(.34+r()*.1),w*.05,h*.035,0,0,6.283);g.fill()}g.strokeStyle='#4a8a3a';g.lineWidth=Math.max(1,w*.025);g.beginPath();g.moveTo(c+w*.1,h*.34);g.lineTo(c+w*.1,h*.06);g.stroke();g.fillStyle='#4a8a4a';g.beginPath();g.moveTo(c+w*.1,0);g.lineTo(c+w*.2,h*.22);g.lineTo(c,h*.22);g.fill()}
function tFern(g,w,h,r,se){tShade(g,w,h,.36);const b=h*.92,c=w/2,cs=se==='Winter'?['#3f5a34','#587644']:['#35682e','#5c9a42'];g.lineCap='round';for(let i=0;i<9;i++){const a=-Math.PI*(.06+.88*i/8),L=w*(.42+r()*.08),ex=c+Math.cos(a)*L,ey=b+Math.sin(a)*L*.95*(h/w)*1.35;g.strokeStyle=cs[i%2];g.lineWidth=Math.max(1,w*.03);g.beginPath();g.moveTo(c,b);const mx=c+Math.cos(a)*L*.5,my=b+Math.sin(a)*L*.8;g.quadraticCurveTo(mx,my,ex,Math.max(h*.06,ey));g.stroke();g.lineWidth=Math.max(.8,w*.02);for(let k=2;k<7;k++){const t=k/7,x=(1-t)*(1-t)*c+2*t*(1-t)*mx+t*t*ex,y=(1-t)*(1-t)*b+2*t*(1-t)*my+t*t*Math.max(h*.06,ey),q=w*.075*(1-t*.6);g.beginPath();g.moveTo(x-q,y+q*.3);g.lineTo(x,y);g.lineTo(x+q,y+q*.3);g.stroke()}}}
function tBrush(g,w,h,r,[a,b2,c2]){tShade(g,w,h,.4);for(let i=0;i<22;i++){const x=w*(.14+r()*.72),y=h*(.3+r()*.56),q=w*(.07+r()*.05);g.fillStyle=[a,b2,c2][i<9?0:i<17?1:2];g.beginPath();g.ellipse(x,y,q,q*.7,(r()-.5)*1.6,0,6.283);g.fill()}}

/* ---------- pictures, cached by kind, season and look ---------- */
const tImgs=new Map();let tImgTs=0;
function treePic(i,fpv,v){
  if(tImgTs!==ts){tImgTs=ts;for(const k of[...tImgs.keys()])if(k[0]==='m')tImgs.delete(k)}
  const se=S?season():'Summer',kk=TKINDS[i],key=(fpv?'f':'m')+i+se+v;let c=tImgs.get(key);if(c)return c;
  c=document.createElement('canvas');const W_=fpv?kk.fw:kk.w,H_=fpv?kk.fh:kk.h,q=fpv?Math.min(34,460/H_):ts;c.width=Math.max(8,Math.round(W_*q));c.height=Math.max(8,Math.round(H_*q));
  kk.p(c.getContext('2d'),c.width,c.height,fpv?1:0,mulberry(i*131+v*17+5),se);tImgs.set(key,c);return c}

/* ---------- which kind grows where ---------- */
const GROVES=[[104,103,9],[103,124,11],[92,103,8],[149.5,88,9],[147,110,8],[158,108,7],[52,60,7]];
function treeNearWater(x,y,r){for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const t=at(x+dx,y+dy);if(t===RV||t===LK||t===DP||t===CR)return true}return false}
// Returns a kind index. solidOnly: camp trees, the map edge, and trees that grow back solid.
function pickTree(x,y,solidOnly){
  const r=hash(x*13+7,y*29+3),r2=hash(x*31+11,y*17+5),age=fbm(x/8+60,y/8+20),mix=fbm(x/5+140,y/5+80),
    high=clamp((56-y)/34,0,1)+(x>150&&y<86?.35:0),east=x>166,gorge=y>148,wet=treeNearWater(x,y,2),blast=dist(x,y,22,15)<24||dist(x,y,124,86)<17,grove=GROVES.some(([a,b,q])=>dist(x,y,a,b)<q);
  const choose=list=>{const l=list.filter(([id])=>!solidOnly||TKINDS[TID[id]].solid);let s=0;for(const q of l)s+=q[1];let k=r*s;for(const[id,q]of l){k-=q;if(k<=0)return TID[id]}return TID.doug};
  if(blast&&r2<.6)return choose([['burnt',4],['snag',1],['doug_young',3],['alder',3],['noble_young',2],['fern',2],['subalp_young',2],['doug',.5]]);
  if(grove)return choose([['doug_old',2.2],['cedar_old',2],['hem',1.2],['hem_young',2.6],['cedar_young',2],['vine',2],['yew',1.4],['fern',4],['salal',2],['snag',.6],['stump',.5]]);
  if(wet)return choose([['alder',4],['cotton',gorge||east?2.4:1],['cedar',1.6],['maple',gorge?1.6:.8],['vine',2.4],['dogwood',1.4],['fern',2.4],['cedar_young',1.4],['hem',.6]]);
  if(high>.55)return age>.55?choose([['noble',2],['subalp',2.4],['mhem',1.8],['spruce',1.4],['larch',1],['subalp_young',2.4],['noble_young',2],['salal',1],['snag',.4]]):choose([['subalp',1.2],['subalp_young',4],['noble_young',3],['lodge',3],['mhem',.8],['larch',.8],['fern',1]]);
  if(east)return mix>.52?choose([['pond',2.6],['pond_young',3],['lodge',2],['larch',1.2],['doug',.8],['oak',gorge?1.6:.2],['aspen',1.6]]):choose([['aspen',2.6],['lodge',3.4],['pond',1.4],['pond_young',2],['doug_young',1.4],['salal',1],['larch',.8],['dogwood',.6]]);
  if(gorge)return choose([['maple',1.8],['doug',2],['oak',mix>.55?2:.6],['vine',2.4],['dogwood',1.8],['alder',2],['doug_young',1.8],['cedar',.7],['fern',2],['salal',1.4],['stump',.5]]);
  // the big middle: stands of different ages
  if(age<.42)return choose([['doug_young',4.4],['hem_young',2.6],['alder',2],['stump',1.2],['vine',1.6],['salal',1.6],['fern',1.4],['doug',1]]);
  if(age<.6)return choose([['doug',3.4],['hem',2.2],['cedar',1.2],['hem_young',2],['vine',1.6],['fern',2.4],['doug_young',1.4],['maple',.7],['yew',.6],['snag',.3]]);
  return choose([['doug',2],['doug_old',1],['hem',2.2],['cedar',1.6],['cedar_old',.5],['hem_young',2],['cedar_young',1.4],['fern',3.4],['vine',1.6],['yew',.9],['snag',.5],['maple',.5]])}
function treeKind(x,y){const u=UND[y*W+x];return u?u-1:pickTree(x,y,true)}
const treeHere=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&(map[y*W+x]===TR||UND[y*W+x]>0);
function plantSoft(x,y,k){let g=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(at(x+dx,y+dy)===G)g++;set(x,y,g>=4?G:F);UND[y*W+x]=k+1}
// Put a chopped tree back the way it was
function growTree(x,y){const k=inCamp(x,y)?pickTree(x,y,true):pickTree(x,y);if(TKINDS[k].solid){set(x,y,TR);UND[y*W+x]=k+1}else{set(x,y,F);UND[y*W+x]=k+1}}
// Runs at the end of gen(): gives every tree tile its kind and opens up ground that trees had walled off
function placeTrees(){
  UND.fill(0);const edge=(x,y)=>x<3||y<3||x>=W-3||y>=H-3,list=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(map[y*W+x]===TR)list.push([x,y,pickTree(x,y,edge(x,y)||inCamp(x,y))]);
  for(const[x,y,k]of list){if(TKINDS[k].solid)UND[y*W+x]=k+1;else plantSoft(x,y,k)}
  // some ferns and brush on the open forest floor too, off the trails
  for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){const i=y*W+x;if(map[i]!==F||UND[i]||inCamp(x,y)||hash(x*7+51,y*11+9)>.05)continue;UND[i]=(hash(x,y*5+1)<.65?TID.fern:TID.salal)+1}
  // 0-1 search from camp: open ground is free, a tree costs one. Thin out the cheapest way into each closed-off pocket.
  const N=W*H,D=new Int32Array(N).fill(1e9),par=new Int32Array(N).fill(-1),dq=[[],[]];const s0=67*W+60;D[s0]=0;let cur=[s0],next=[];
  for(let d=0;cur.length;d++){while(cur.length){const i=cur.pop();if(D[i]!==d)continue;const x=i%W,y=(i/W)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X_=x+a,Y_=y+b;if(X_<3||Y_<3||X_>=W-3||Y_>=H-3)continue;const j=Y_*W+X_,t=map[j],c=t===TR?(inCamp(X_,Y_)?9:1):FB.has(t)?-1:0;if(c<0||D[j]<=d+c)continue;D[j]=d+c;par[j]=i;(c===0?cur:c===1?next:next).push(j);if(c>1)D[j]=d+1}}cur=next;next=[]}
  const soft=['hem_young','vine','fern','doug_young','cedar_young'];
  for(let i=0;i<N;i++){if(FB.has(map[i])||D[i]<=0||D[i]>=1e9)continue;for(let j=i;j>=0&&D[j]>0;j=par[j])if(map[j]===TR){const x=j%W,y=(j/W)|0;if(!inCamp(x,y))plantSoft(x,y,TID[soft[Math.floor(hash(x*3,y*9)*soft.length)]])}else if(D[j]===0)break}
}

/* ---------- using them ---------- */
// Pushing through young trees slows you a little
function treeSlow(){const u=UND[Math.floor(pl.y)*W+Math.floor(pl.x)];if(!u)return 1;const k=TKINDS[u-1];return k.solid?1:k.soft?.93:.8}
// Trunks a truck can't drive over
function treeBlocksTruck(x,y){const u=x>=0&&y>=0&&x<W&&y<H?UND[y*W+x]:0;return!!u&&!TKINDS[u-1].soft}
const treeWood=(x,y)=>TKINDS[treeKind(x,y)].wood;
function drawMapTree(x,y,ox,oy,px,py){
  const i=treeKind(x,y),k=TKINDS[i],v=Math.floor(hash(x*7,y*3)*2),s=(k.soft?.8:.88)+hash(x,y*11)*.26,w=k.w*ts*s,h=k.h*ts*s,solid=k.solid;
  const near=S&&mode==='foot'&&!k.soft&&Math.abs(x+.5-px)<Math.max(.9,k.w*.42)&&y+1>py&&y+1-py<k.h*.72;
  if(near)ctx.globalAlpha=.42;ctx.drawImage(treeImg(treePic(i,0,v)),(x+.5+tjx(x,y))*ts+ox-w/2,(y+1)*ts+oy-h+ts*.12,w,h);ctx.globalAlpha=1}
