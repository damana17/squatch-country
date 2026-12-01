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

/* ---------- painters (w,h = canvas size, ground at the bottom) ----------
   Flat color with hard edges: a lit left, a body tone, a shadow right. treePic adds the ink outline around the
   whole tree and the ground shadow, so painters only draw what is inside. */
let tMin=1;const tInkW=w=>Math.max(tMin,w*.016);
const tPoly=(g,c,pts)=>{g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
// A clump of leaves: ink, then shadow, body and light, each a clean scalloped shape
function leafPuff(g,x,y,q,n,rot,grow=0){g.beginPath();for(let i=0;i<n;i++){const a=rot+i/n*6.2832,X_=x+Math.cos(a)*q*.84,Y_=y+Math.sin(a)*q*.74,rr=q*(6.4/n)*.46+grow;g.moveTo(X_+rr,Y_);g.arc(X_,Y_,rr,0,6.2832)}g.moveTo(x+q*.86+grow*.5,y);g.ellipse(x,y,q*.86+grow*.5,q*.76+grow*.5,0,0,6.2832);g.fill()}
function leafMass(g,B,[dk_,md,lt],ink,lw,seed){
  const n=9;g.globalAlpha=1;B=[...B].sort((a,b)=>a[1]-b[1]);
  g.fillStyle=ink;B.forEach(([x,y,q],i)=>leafPuff(g,x,y,q,n,seed+i,lw));
  // back to front: each clump carries its own shadow, so clumps read against each other
  B.forEach(([x,y,q],i)=>{g.fillStyle=dk_;leafPuff(g,x,y,q,n,seed+i);g.save();g.beginPath();g.ellipse(x,y,q*1.25,q*1.15,0,0,6.2832);g.clip();g.fillStyle=md;leafPuff(g,x-q*.15,y-q*.19,q*.84,8,seed+i*2);g.fillStyle=lt;leafPuff(g,x-q*.32,y-q*.38,q*.42,6,seed+i*3);g.restore()});
  // a few single leaves catch the light
  B.forEach(([x,y,q],i)=>{for(let k=0;k<3;k++){const a=seed*1.7+i*2.1+k*2.3,u=x+Math.cos(a)*q*.5,v=y+Math.sin(a)*q*.42;g.fillStyle=k?md:lt;if(k&&Math.cos(a)<0)g.fillStyle=lt;g.beginPath();g.ellipse(u,v,q*.1,q*.06,a,0,6.2832);g.fill()}})}
function tTrunk(g,w,h,o,top){const b=h*.98,tw=w*o.tw,c=w/2,bk=o.bark,dk_=sh(bk,-.34),lt=sh(bk,.22);
  const shape=()=>{g.beginPath();if(o.flare){g.moveTo(c-tw*1.25,b);g.quadraticCurveTo(c-tw*.6,b-h*.06,c-tw*.5,b-h*.16)}else{g.moveTo(c-tw*.78,b);g.quadraticCurveTo(c-tw*.5,b-h*.02,c-tw*.5,b-h*.06)}g.lineTo(c-tw*.24,top);g.lineTo(c+tw*.24,top);if(o.flare){g.lineTo(c+tw*.5,b-h*.16);g.quadraticCurveTo(c+tw*.6,b-h*.06,c+tw*1.25,b)}else{g.lineTo(c+tw*.5,b-h*.06);g.quadraticCurveTo(c+tw*.5,b-h*.02,c+tw*.78,b)}g.closePath()};
  g.globalAlpha=1;g.fillStyle=bk;shape();g.fill();g.save();shape();g.clip();tPoly(g,dk_,[[c+tw*.12,b],[c+tw*.06,top],[c+tw*2,top],[c+tw*2,b]]);tPoly(g,lt,[[c-tw*1.3,b],[c-tw*.4,b-h*.1],[c-tw*.3,top],[c-tw*.16,top],[c-tw*.26,b-h*.1],[c-tw*.7,b]]);
  // bark furrows follow the trunk
  g.strokeStyle=sh(bk,-.5);g.lineWidth=tInkW(w)*.8;g.lineCap='round';for(let i=0;i<9;i++){const t=.04+i*.1,k=(i%3-1)*.22,y=b-(b-top)*t;g.beginPath();g.moveTo(c+tw*k,y);g.lineTo(c+tw*k*.92,y-Math.min(h*.045,(b-top)*.09));g.stroke()}
  if(o.flare)for(const k of[-.7,.1,.6]){g.beginPath();g.moveTo(c+tw*k*1.2,b);g.quadraticCurveTo(c+tw*k*.6,b-h*.05,c+tw*k*.42,b-h*.13);g.stroke()}
  g.restore()}
function tCone(g,w,h,r,o){
  const base=h*.98,top=h*.02,c=w/2,cb=base-(base-top)*o.bare-h*.02,n=o.n,[dk_,md,lt]=o.pal,ink=sh(dk_,-.45),lw=tInkW(w);
  tTrunk(g,w,h,o,top+(cb-top)*.3);g.lineJoin='round';g.lineCap='round';
  if(o.bare>.2)for(let i=0;i<4;i++){const y=cb+(base-cb)*(.06+i*.14),s=i%2?1:-1,q=w*(.07+r()*.07);g.strokeStyle=sh(o.bark,-.25);g.lineWidth=Math.max(1,w*.018);g.beginPath();g.moveTo(c+s*w*o.tw*.3,y);g.lineTo(c+s*(w*o.tw*.3+q),y-h*.01);g.stroke()}
  const bend=t=>o.bent?Math.sin((1-t)*1.6)*w*o.bent:0;
  if(o.nod){const x=c+bend(0);for(const[k,cc]of[[w*.045+lw*1.6,ink],[w*.045,md]]){g.strokeStyle=cc;g.lineWidth=Math.max(1,k);g.beginPath();g.moveTo(x,top+h*.07);g.quadraticCurveTo(x+w*.01,top+h*.005,x+w*.09,top+h*.03);g.stroke()}}
  if(o.candle){g.strokeStyle='#c4baa4';g.lineWidth=Math.max(1,w*.022);g.beginPath();g.moveTo(c+w*.02,top+h*.06);g.lineTo(c+w*.03,top);g.stroke()}
  for(let i=n-1;i>=0;i--){
    const f=(i+1)/n,ya=top+(cb-top)*(i/n)*.96,yb=top+(cb-top)*Math.min(1.02,(i+1+(o.gap?.15:.5))/n),sc=1+(r()-.5)*(o.ragged||.05)*2,hw=w*.46*Math.pow(f,o.pow)*sc,L=yb-ya,dr=(o.droop||0)*L*.45,cx=c+bend(f);
    // the bough's lower edge is a row of separate sprays, longest in the middle
    const m=Math.max(3,Math.min(o.fine?9:7,3+Math.round(f*(o.fine?7:5)))),pts=[];
    for(let k=0;k<=m*2;k++){const t=k/(m*2),e=Math.abs(t-.5)*2,tip=k%2===0;pts.push([cx+hw-2*hw*t+(tip?(t-.5)*-hw*.06:0),yb+dr*e*e-(tip?0:L*(o.flat?.16:.27))-(o.flat?e*L*.16:e*L*.08)+(tip?(r()-.5)*L*.09:0)])}
    const path=()=>{g.beginPath();g.moveTo(cx,ya);g.quadraticCurveTo(cx+hw*.28,ya+L*.42,pts[0][0],pts[0][1]);for(let k=1;k<pts.length;k++)g.lineTo(pts[k][0],pts[k][1]);g.quadraticCurveTo(cx-hw*.28,ya+L*.42,cx,ya);g.closePath()};
    if(o.thin){// bare larch in winter: limbs only
      g.strokeStyle=md;g.lineWidth=Math.max(1,w*.02);for(const s of[-1,1])for(let k=0;k<2;k++){g.beginPath();g.moveTo(cx,ya+L*(.2+k*.4));g.quadraticCurveTo(cx+s*hw*.5,ya+L*(.2+k*.4),cx+s*hw*(.95-k*.2),ya+L*(.1+k*.4));g.stroke();for(let z=0;z<3;z++){const u=cx+s*hw*(.35+z*.2);g.beginPath();g.moveTo(u,ya+L*(.18+k*.4));g.lineTo(u+s*w*.02,ya+L*(.34+k*.4));g.stroke()}}continue}
    g.fillStyle=md;path();g.fill();
    g.save();path();g.clip();
    // shadow side: the boundary steps along the sprays
    g.fillStyle=dk_;g.beginPath();g.moveTo(cx+hw*.02,ya);for(let k=0;k<5;k++){const y=ya+L*(.25+k*.2);g.lineTo(cx+hw*(.04+(k%2?.16:0)),y);g.lineTo(cx+hw*(.2-k*.02+(k%2?.1:0)),y+L*.04)}g.lineTo(cx+hw*.1,yb+L);g.lineTo(cx+hw*1.5,yb+L);g.lineTo(cx+hw*1.5,ya);g.closePath();g.fill();
    // a hard shadow cast by the bough above
    if(i){const u=hw*.7;g.fillStyle=dk_;g.beginPath();g.moveTo(cx-u,ya+L*.1);const z=5;for(let k=0;k<=z*2;k++){const t=k/(z*2);g.lineTo(cx-u+2*u*t,ya+L*(k%2?.3:.46))}g.lineTo(cx+u,ya-L);g.lineTo(cx-u,ya-L);g.closePath();g.fill()}
    // lit sprays on the left
    g.fillStyle=lt;const k2=Math.max(2,Math.round(m*.55));for(let k=0;k<k2;k++){const t=(k+.6)/(k2+.3),u=cx-hw*(.16+t*.66),v=yb-L*(.3-t*.02)+dr*t*t*.9-(o.flat?t*L*.12:0),a=hw*.14,b=L*.22;g.beginPath();g.moveTo(u+a*.9,v-b*1.15);g.lineTo(u-a*.5,v-b*.5);g.lineTo(u-a*.95,v+b*.35);g.lineTo(u-a*.1,v-b*.05);g.lineTo(u+a*.1,v+b*.3);g.closePath();g.fill()}
    g.restore();g.strokeStyle=ink;g.lineWidth=lw;path();g.stroke()}
}
function tPine(g,w,h,r,o){
  const base=h*.98,top=h*.03,c=w/2,cb=base-(base-top)*o.bare,[dk_,md,lt]=o.pal,ink=sh(dk_,-.45),lw=tInkW(w);tTrunk(g,w,h,o,top+h*.06);
  if(o.plates){const tw=w*o.tw;for(let i=0;i<11;i++){const y=cb+(base-cb)*(.02+i*.088),s=i%2?1:0;tPoly(g,s?'#d08a4c':'#e8a868',[[c-tw*(.38-s*.36),y],[c-tw*(.08-s*.34),y-h*.004],[c-tw*(.06-s*.34),y+h*.02],[c-tw*(.36-s*.36),y+h*.022]])}}
  // a tuft is a spiky pad of long needles, lit from the upper left
  const spike=(x,y,R,col,k,rot)=>{g.fillStyle=col;g.beginPath();for(let i=0;i<=22;i++){const a=rot+i/22*6.2832,q=R*(i%2?.74:1.04)*k;const X_=x+Math.cos(a)*q*1.3,Y_=y+Math.sin(a)*q*.74;i?g.lineTo(X_,Y_):g.moveTo(X_,Y_)}g.closePath();g.fill()};
  const tuft=(x,y,R)=>{const ro=x*.1;spike(x,y,R+lw*1.2,ink,1,ro);spike(x,y,R,dk_,1,ro);g.save();g.beginPath();g.ellipse(x,y,R*1.3,R*.76,0,0,6.2832);g.clip();spike(x-R*.14,y-R*.16,R,md,.82,ro+.1);spike(x-R*.36,y-R*.3,R,lt,.45,ro+.2);g.restore();g.strokeStyle=ink;g.lineWidth=lw*.8;for(let k=0;k<3;k++){const a=.3+k*.5;g.beginPath();g.moveTo(x+Math.cos(a)*R*.3,y+Math.sin(a)*R*.22);g.lineTo(x+Math.cos(a)*R*.8,y+Math.sin(a)*R*.5);g.stroke()}};
  const list=[];for(let i=0;i<o.n;i++){const t=i/(o.n-1),y=top+h*.08+(cb-top-h*.08)*t,s=i%2?1:-1,sp=w*(.1+.22*Math.sin(Math.min(1,t*1.05+.18)*2.6));list.push([c+s*sp*(.8+r()*.3),y,w*(.12+.085*Math.sin(t*3))]);if(i%2===0)list.push([c-s*sp*.55,y+h*.02,w*.12])}
  g.lineCap='round';for(const[k,cc]of[[w*.03+lw*1.8,sh(o.bark,-.6)],[w*.03,o.bark]]){g.strokeStyle=cc;g.lineWidth=Math.max(1,k);for(const[x,y]of list){g.beginPath();g.moveTo(c,y+h*.045);g.lineTo(x,y);g.stroke()}}
  list.sort((a,b)=>a[1]-b[1]);tuft(c,top+h*.05,w*.13);for(const q of list)tuft(...q)}
function tLeafy(g,w,h,r,o){
  const base=h*.98,c=w/2,top=h*.035,cb=base-(base-top)*o.bare,bareW=!o.pal,lw=tInkW(w),bk=o.bark,ikb=sh(bk,-.62);
  const R=w*(o.tall?.18:.175),blobs=[];for(let i=0;i<o.n;i++){const a=i*2.4,rad=Math.sqrt((i+.4)/o.n);const x=c+Math.cos(a)*rad*w*(o.wide?.31:o.tall?.23:.29),y=(top+R+cb)/2+Math.sin(a)*rad*(cb-top-R)*.5;blobs.push([x,y,R*(.86+r()*.36)])}
  g.lineCap='round';g.lineJoin='round';const stems=o.multi||1,tw=w*o.tw,crx=o.crook?w*.06:0;
  const stemPts=s=>{const x0=c+(stems>1?(s-(stems-1)/2)*w*.06:0),x1=stems>1?c+(s-(stems-1)/2)*w*.2:c+crx;return[x0,x1]};
  const limbs=(extra,col)=>{g.strokeStyle=col;for(const[x,y]of blobs){g.lineWidth=Math.max(1,tw*.45+extra);g.beginPath();g.moveTo(c+crx,cb+h*.01);g.quadraticCurveTo((c+x)/2,(cb+y)/2+h*.03,x,y);g.stroke()}
    if(bareW)blobs.forEach(([x,y],i)=>{g.lineWidth=Math.max(.9,w*.013+extra*.6);for(let k=0;k<4;k++){const a=-1.57+(h3(i,k,7)-.5)*2.4,q=R*(.6+h3(i,k,9)*.7);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);g.stroke()}});
    for(let s=0;s<stems;s++){const[x0,x1]=stemPts(s);
      // trunk tapers: drawn as a filled shape, wider at the roots
      const a=tw*(stems>1?.55:.72)+extra/2,b=tw*(stems>1?.4:.5)+extra/2,mx=x0+(o.crook?-w*.05:0),my=(base+cb)/2,yt=cb-h*.04;g.fillStyle=col;g.beginPath();g.moveTo(x0-a*1.25,base);g.quadraticCurveTo(x0-a*.9,base-h*.03,mx-b,my);g.lineTo(x1-b*.8,yt);g.lineTo(x1+b*.8,yt);g.lineTo(mx+b,my);g.quadraticCurveTo(x0+a*.9,base-h*.03,x0+a*1.25,base);g.closePath();g.fill()}};
  limbs(lw*2,ikb);limbs(0,bk);
  for(let s=0;s<stems;s++){const[x0,x1]=stemPts(s),b=tw*(stems>1?.4:.5),mx=x0+(o.crook?-w*.05:0),my=(base+cb)/2,yt=cb-h*.04;tPoly(g,sh(bk,-.32),[[x0+b*.4,base],[mx+b*.15,my],[x1+b*.1,yt],[x1+b*.8,yt],[mx+b,my],[x0+b*1.7,base]]);
    if(o.blotch)for(let i=0;i<5;i++){const t=.1+i*.17,u=x0+(x1-x0)*t,y=base+(yt-base)*t;g.fillStyle=o.blotch;g.beginPath();g.ellipse(u+(i%2?b*.35:-b*.35),y,b*.5,Math.max(1,h*.005),0,0,6.2832);g.fill()}
    else{g.strokeStyle=sh(bk,-.5);g.lineWidth=lw*.8;for(let i=0;i<3;i++){const t=.16+i*.22,u=x0+(x1-x0)*t,y=base+(yt-base)*t;g.beginPath();g.moveTo(u-b*.3+i*b*.2,y);g.lineTo(u-b*.3+i*b*.2,y-h*.04);g.stroke()}}}
  if(o.moss)for(let i=0;i<5;i++){const y=cb+(base-cb)*(.06+i*.17);g.fillStyle=i%2?'#7f9c3c':'#5f7f2e';g.beginPath();g.ellipse(c-tw*.36,y,tw*.26,h*.02,0,0,6.2832);g.fill()}
  if(bareW)return;
  leafMass(g,blobs,o.pal,sh(o.pal[0],-.5),lw,2+o.n);
  if(o.bloom)blobs.forEach(([x,y,q],i)=>{for(let k=0;k<3;k++){const a=i*1.3+k*2.1,X_=x+Math.cos(a)*q*.55,Y_=y+Math.sin(a)*q*.5-q*.1,s=Math.max(1.1,w*.026);g.fillStyle='#8a8a6a';g.beginPath();g.arc(X_+s*.25,Y_+s*.35,s*1.75,0,6.2832);g.fill();g.fillStyle=o.bloom;for(let z=0;z<4;z++){g.beginPath();g.arc(X_+Math.cos(z*1.57)*s,Y_+Math.sin(z*1.57)*s,s*.82,0,6.2832);g.fill()}g.fillStyle='#b8b040';g.beginPath();g.arc(X_,Y_,s*.5,0,6.2832);g.fill()}});
  if(o.berries)blobs.forEach(([x,y,q],i)=>{for(let k=0;k<2;k++){const u=x+Math.cos(i*2+k*3)*q*.5,v=y+Math.sin(i*2+k*3)*q*.5,s=Math.max(1.2,w*.02);g.fillStyle='#3a1210';g.beginPath();g.arc(u,v,s*1.4,0,6.2832);g.fill();g.fillStyle=o.berries;g.beginPath();g.arc(u,v,s,0,6.2832);g.fill();g.fillStyle='#ffc0b0';g.fillRect(u-s*.5,v-s*.5,s*.5,s*.5)}})}
function tSnag(g,w,h,r,o){
  const b=h*.98,c=w/2,t=h*.03,lw=tInkW(w)*1.6,ik=sh(o.dark,-.5),lt=sh(o.bark,.3);g.lineCap='round';g.lineJoin='round';
  // broken limbs, jagged at the ends
  const arms=[];for(let i=0;i<(o.few?3:5);i++)arms.push([h*(.17+i*.115),i%2?1:-1,w*(.2+r()*.16),h*(.02+r()*.02)]);
  for(const[k,cc]of[[w*.07+lw*1.6,ik],[w*.07,o.bark]]){g.strokeStyle=cc;g.lineWidth=k;for(const[y,s,q,u]of arms){g.beginPath();g.moveTo(c,y+u);g.lineTo(c+s*q,y-u);g.lineTo(c+s*q*1.14,y+u*.2);g.stroke()}}
  const out=[[c-w*.2,b],[c-w*.13,b-h*.05],[c-w*.1,h*.3],[c-w*.09,t+h*.07],[c-w*.04,t+h*.015],[c-w*.015,t+h*.08],[c+w*.02,t+h*.05],[c+w*.065,t-h*.01],[c+w*.1,h*.3],[c+w*.14,b-h*.05],[c+w*.22,b]];
  tPoly(g,o.bark,out);g.save();g.beginPath();out.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();tPoly(g,o.dark,[[c+w*.03,b],[c+w*.02,h*.08],[c+w*.3,0],[c+w*.3,b]]);tPoly(g,lt,[[c-w*.3,b],[c-w*.3,t],[c-w*.06,t],[c-w*.065,h*.4],[c-w*.1,b]]);
  g.strokeStyle=ik;g.lineWidth=lw*.55;for(const[x,y,q]of[[-.02,.2,.12],[.05,.3,.1],[-.05,.52,.14],[.03,.6,.16],[-.02,.78,.12],[.08,.8,.1]]){g.beginPath();g.moveTo(c+w*x,h*y);g.lineTo(c+w*x*1.2,h*(y+q));g.stroke()}g.restore();
  if(!o.few){g.fillStyle=ik;g.beginPath();g.ellipse(c-w*.01,h*.43,w*.055,h*.027,0,0,6.2832);g.fill();g.strokeStyle=lt;g.lineWidth=lw*.5;g.beginPath();g.ellipse(c-w*.01,h*.43,w*.07,h*.034,0,2.4,4.6);g.stroke()}
  else{tPoly(g,'#3a3634',[[c-w*.13,b-h*.04],[c-w*.06,h*.72],[c,h*.8],[c+w*.06,h*.7],[c+w*.14,b-h*.04],[c+w*.2,b],[c-w*.18,b]])}}
function tStump(g,w,h,r){const b=h*.96,c=w/2,lw=tInkW(w),ik='#2a170c';
  const out=()=>{g.beginPath();g.moveTo(c-w*.44,b);g.quadraticCurveTo(c-w*.3,h*.74,c-w*.28,h*.38);g.lineTo(c+w*.28,h*.38);g.quadraticCurveTo(c+w*.3,h*.74,c+w*.45,b);g.quadraticCurveTo(c+w*.2,b-h*.05,c+w*.12,b);g.quadraticCurveTo(c,b-h*.06,c-w*.14,b);g.quadraticCurveTo(c-w*.28,b-h*.06,c-w*.44,b);g.closePath()};
  g.fillStyle='#7a5638';out();g.fill();g.save();out();g.clip();tPoly(g,'#4c3220',[[c+w*.06,b],[c+w*.08,h*.3],[w,h*.3],[w,b]]);tPoly(g,'#986e48',[[0,b],[c-w*.3,h*.3],[c-w*.2,h*.3],[c-w*.3,b]]);g.strokeStyle=ik;g.lineWidth=lw;for(const[k,q]of[[-.2,-.28],[-.08,-.1],[.04,.06],[.15,.2],[.22,.32]]){g.beginPath();g.moveTo(c+w*k,h*.48);g.quadraticCurveTo(c+w*k,h*.75,c+w*q,b-h*.02);g.stroke()}g.restore();
  g.fillStyle='#d8b07a';g.beginPath();g.ellipse(c,h*.37,w*.28,h*.12,0,0,6.2832);g.fill();g.strokeStyle='#a87c48';g.lineWidth=lw;for(const k of[.21,.14,.07]){g.beginPath();g.ellipse(c,h*.37,w*k,h*k*.43,0,0,6.2832);g.stroke()}g.strokeStyle=ik;g.beginPath();g.ellipse(c,h*.37,w*.28,h*.12,0,0,6.2832);g.stroke();g.beginPath();g.moveTo(c,h*.37);g.lineTo(c+w*.2,h*.42);g.stroke();
  // the springboard notch the old loggers stood on
  g.fillStyle=ik;g.fillRect(c-w*.18,h*.6,w*.16,h*.1);g.fillStyle='#c89c66';g.fillRect(c-w*.17,h*.67,w*.14,h*.03);
  for(const[x,y,q]of[[-.24,.4,.07],[-.15,.46,.06],[.2,.44,.07],[-.36,.86,.08]]){g.fillStyle='#4c7428';g.beginPath();g.ellipse(c+w*x,h*y,w*q,h*q*.8,0,0,6.2832);g.fill();g.fillStyle='#82a844';g.beginPath();g.ellipse(c+w*(x-.015),h*(y-.015),w*q*.6,h*q*.45,0,0,6.2832);g.fill()}
  // a seedling growing from the top
  const x=c+w*.12;g.strokeStyle='#5a3a22';g.lineWidth=Math.max(1,w*.03);g.beginPath();g.moveTo(x,h*.36);g.lineTo(x,h*.1);g.stroke();for(const[y,q]of[[.3,.11],[.21,.085],[.12,.055]]){tPoly(g,'#1c3a1c',[[x,h*(y-.17)],[x+w*(q+.015),h*(y+.01)],[x-w*(q+.015),h*(y+.01)]]);tPoly(g,'#4f9048',[[x,h*(y-.14)],[x+w*q,h*y],[x-w*q,h*y]]);tPoly(g,'#86bc6a',[[x,h*(y-.14)],[x-w*q*.2,h*y],[x-w*q,h*y]])}}
function tFern(g,w,h,r,se){const b=h*.93,c=w/2,[dk_,md,lt]=se==='Winter'?['#33492a','#56743e','#7f9a56']:['#26521f','#4a8a36','#8cc454'],ik='#15260f',lw=tInkW(w);g.lineCap='round';g.lineJoin='round';
  // each frond is one curved blade with cut edges; back fronds dark, front fronds light
  const ord=[4,3,5,2,6,1,7,0,8];ord.forEach((i,z)=>{const a=-Math.PI*(.05+.9*i/8),L=w*(.43+r()*.05),ex=c+Math.cos(a)*L,ey=Math.max(h*.07,b+Math.sin(a)*L*.95*(h/w)*1.35)+(i===0||i===8?-h*.04:0),mx=c+Math.cos(a)*L*.5,my=b+Math.sin(a)*L*.8;
    const P=t=>[(1-t)*(1-t)*c+2*t*(1-t)*mx+t*t*ex,(1-t)*(1-t)*b+2*t*(1-t)*my+t*t*ey],L1=[],L2=[],n=8;for(let k=0;k<=n;k++){const t=.12+.88*k/n,[x,y]=P(t),[x2,y2]=P(Math.min(1,t+.02)),[x0,y0]=P(t-.02),dx=x2-x0,dy=y2-y0,l=Math.hypot(dx,dy)||1,q=w*.07*Math.sin(Math.min(1,(1-t)*1.5+.06)*1.57)*(k===n?0:1),nx=-dy/l,ny=dx/l,bk=w*.03;L1.push([x+nx*q,y+ny*q]);L2.push([x-nx*q,y-ny*q]);const[mx2,my2]=P(Math.min(1,t+.05));if(k<n){L1.push([mx2+nx*q*.35,my2+ny*q*.35]);L2.push([mx2-nx*q*.35,my2-ny*q*.35])}}
    const out=[...L1,...L2.reverse()];tPoly(g,z<3?dk_:md,out);g.strokeStyle=ik;g.lineWidth=lw;g.beginPath();out.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke();
    g.strokeStyle=z<3?md:lt;g.lineWidth=lw*1.3;g.beginPath();g.moveTo(...P(.15));for(let k=1;k<6;k++)g.lineTo(...P(.15+k*.15));g.stroke()})}
function tBrush(g,w,h,r,[a,b2,c2]){const lw=tInkW(w),ik='#14240f',B_=[];for(let i=0;i<5;i++)B_.push([w*(.2+i*.15),h*(.6-Math.sin(i/4*3.14)*.18),w*.15]);B_.push([w*.36,h*.66,w*.17],[w*.64,h*.66,w*.17]);g.fillStyle=ik;for(const[x,y,q]of B_){g.beginPath();g.ellipse(x,y,q,q*.85,0,0,6.2832);g.fill()}
  // leathery oval leaves with a midrib, lit ones on top
  for(let i=0;i<24;i++){const q=B_[i%B_.length],t=i/24,an=i*2.4,x=q[0]+Math.cos(an)*q[2]*.72,y=q[1]+Math.sin(an)*q[2]*.6,rot=-1.2+((i*7)%5)*.6,s=w*.062;g.save();g.translate(x,y);g.rotate(rot);g.fillStyle=ik;g.beginPath();g.ellipse(0,0,s*1.25,s*.82,0,0,6.2832);g.fill();g.fillStyle=t<.35?a:y<h*.52?c2:b2;g.beginPath();g.ellipse(0,0,s,s*.58,0,0,6.2832);g.fill();g.strokeStyle=t<.35?b2:a;g.lineWidth=lw*.7;g.beginPath();g.moveTo(-s*.8,0);g.lineTo(s*.8,0);g.stroke();g.restore()}}
// First-person huckleberry bush and boulder, same hand
function fpBush(berries){const c=document.createElement('canvas');c.width=200;c.height=140;const g=c.getContext('2d'),B_=[];for(let k=0;k<5;k++)B_.push([34+k*33,84-Math.sin(k/4*3.14)*34,30]);B_.push([66,96,34],[112,98,36],[144,96,32]);leafMass(g,B_,['#2f5a28','#4a7c38','#74a850'],'#16240f',4,3);if(berries)B_.forEach(([x,y,q],i)=>{for(let k=0;k<3;k++){const u=x+Math.cos(i*2+k*2.1)*q*.55,v=y+Math.sin(i*2+k*2.1)*q*.5;g.fillStyle='#17102c';g.beginPath();g.arc(u,v,6.4,0,6.2832);g.fill();g.fillStyle='#4a3a8c';g.beginPath();g.arc(u,v,4.8,0,6.2832);g.fill();g.fillStyle='#b4a6ee';g.beginPath();g.arc(u-1.6,v-1.8,1.6,0,6.2832);g.fill()}});return c}
function fpBoulder(){const c=document.createElement('canvas');c.width=210;c.height=150;const g=c.getContext('2d'),out=[[8,148],[14,74],[50,30],[96,10],[152,22],[190,70],[204,148]];tPoly(g,'#6a6a72',out);tPoly(g,'#93939b',[[14,74],[50,30],[96,10],[118,48],[70,72],[34,84]]);tPoly(g,'#7d7d85',[[96,10],[152,22],[140,64],[118,48]]);tPoly(g,'#48484f',[[152,22],[190,70],[204,148],[128,148],[140,64]]);g.strokeStyle='#2a2a30';g.lineJoin='round';g.lineWidth=4;g.beginPath();out.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.stroke();g.lineWidth=2.4;for(const P of[[[118,48],[70,72],[34,84]],[[118,48],[140,64],[128,148]],[[70,72],[78,112],[66,148]],[[160,96],[172,120]]]){g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}for(const[x,y,a,b]of[[62,34,18,6],[88,20,16,5],[30,66,10,6]]){g.fillStyle='#5f7f2e';g.beginPath();g.ellipse(x,y+2,a,b,-.5,0,6.2832);g.fill();g.fillStyle='#8cae4a';g.beginPath();g.ellipse(x-1,y,a*.8,b*.6,-.5,0,6.2832);g.fill()}return c}

/* ---------- pictures, cached by kind, season, look and size ---------- */
const tImgs=new Map();let tImgTs=0;
const TSIZE=[.9,1,1.1];
function treePic(i,fpv,v,z=1){
  if(tImgTs!==ts){tImgTs=ts;for(const k of[...tImgs.keys()])if(k[0]==='m')tImgs.delete(k);snowCache.clear()}
  const se=S?season():'Summer',kk=TKINDS[i],key=(fpv?'f':'m')+i+se+v+'_'+z;let c=tImgs.get(key);if(c)return c;
  const W_=fpv?kk.fw:kk.w,H_=fpv?kk.fh:kk.h,q=fpv?Math.min(52,720/H_):ts*TSIZE[z]*(kk.soft?.94:1),w=Math.max(8,Math.round(W_*q)),h=Math.max(8,Math.round(H_*q)),lw=fpv?Math.max(2,q*.05):Math.max(PX,ts*.028),pad=Math.ceil(lw)+1;
  // paint, then stamp the silhouette in ink all around it
  const a=document.createElement('canvas');a.width=w;a.height=h;const g=a.getContext('2d');tMin=fpv?1.5:PX*.8;g.translate(pad,pad);g.scale((w-2*pad)/w,(h-2*pad)/h);kk.p(g,w,h,fpv?1:0,mulberry(i*131+v*17+5),se);
  const b=document.createElement('canvas');b.width=w;b.height=h;const gb=b.getContext('2d');gb.drawImage(a,0,0);gb.globalCompositeOperation='source-in';gb.fillStyle='#1e150f';gb.fillRect(0,0,w,h);
  c=document.createElement('canvas');c.width=w;c.height=h;const gc=c.getContext('2d');
  const sw=w*(kk.soft?.44:kk.w>2.6?.3:.34),shh=Math.min(h*.045,sw*.3);gc.fillStyle='rgba(16,24,28,.34)';gc.beginPath();gc.ellipse(w*.54,h*.985-shh,sw,shh,0,0,6.2832);gc.fill();
  for(let k=0;k<16;k++)gc.drawImage(b,Math.cos(k*.3927)*lw,Math.sin(k*.3927)*lw);gc.drawImage(a,0,0);
  tImgs.set(key,c);return c}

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
  const i=treeKind(x,y),k=TKINDS[i],v=Math.floor(hash(x*7,y*3)*2),z=Math.floor(hash(x,y*11)*3),sq=sbTree(i,v,z),sb=sq&&sq[0],img=sq&&sq[1]?sb.c:treeImg(sb?sb.c:treePic(i,0,v,z)),X_=(x+.5+tjx(x,y))*ts+ox;
  // drawn at its own size on whole pixels, so it stays sharp
  const near=S&&mode==='foot'&&!k.soft&&Math.abs(x+.5-px)<Math.max(.9,k.w*.42)&&y+1>py&&y+1-py<k.h*.72;
  if(near)ctx.globalAlpha=.42;ctx.drawImage(img,pxSnap(X_-(sb?sb.ax:img.width/2)),pxSnap(sb?(y+1)*ts+oy-sb.ay:(y+1.12)*ts+oy-img.height));ctx.globalAlpha=1}
