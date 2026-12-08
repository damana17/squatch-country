// Storybook art: baked sprites (trees, people, the Cougar Store, a few props), cast shadows and the ground finish
/* ---------- how it works ----------
   tools/storybook models things in 3D, lights them from the upper left and inks them into flat sprite sheets
   (art/storybook). Every sprite has a base point that lands on the map point it stands on. Sheets are made for
   108-pixel tiles and scaled once to the screen's tile size. Until a sheet loads, or if it can't, the painted
   version is drawn instead. People are data, not color: the game fills in each outfit (sbPerson). */
const SB={im:{},want:{},data:null,pic:new Map(),ts:0};
const SB_INK='#22182a';
function sbLoad(n,ext='webp'){if(SB.want[n]||!SB_META[n])return;SB.want[n]=1;const i=new Image();i.onload=()=>{SB.im[n]=i;SB.pic.clear();if(n==='people')sbPeopleData(i)};i.src=`art/storybook/${n.toLowerCase()}.${ext}`}
sbLoad('base');sbLoad('shadow');sbLoad('people','png');
function sbFresh(){if(SB.ts!==ts){SB.ts=ts;SB.pic.clear();snowCache.clear()}}
// one sprite, scaled to this screen: {c, ax, ay}
function sbPic(g,n,z=1){sbFresh();const key=g+n+z;let q=SB.pic.get(key);if(q)return q;const i=SB.im[g],m=SB_META[g]&&SB_META[g][n];if(!i||!m)return null;
  const k=ts/108*z,c=document.createElement('canvas');c.width=Math.max(1,Math.round(m[2]*k));c.height=Math.max(1,Math.round(m[3]*k));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,m[0],m[1],m[2],m[3],0,0,c.width,c.height);q={c,ax:m[4]*k,ay:m[5]*k};SB.pic.set(key,q);return q}
const sbMap=()=>pc===ctx&&Math.abs(p-ts/16)<.01;
function sbPut([q,sn],sx,sy){pc.drawImage(sn?q.c:treeImg(q.c),Math.round(sx-q.ax),Math.round(sy-q.ay))}

/* ---------- trees ---------- */
const SB_LEAF=new Set(['larch','maple','vine','alder','cotton','oak','aspen','dogwood']),SB_Z=[.9,1,1.08];
// snowed-over versions live on their own sheet. Returns [sprite, already snowy]
function sbPick(n,g,z=1){if(snowOn()){sbLoad('Snow');const q=sbPic('Snow',n,z);if(q)return[q,1]}if(g!=='base')sbLoad(g);const q=sbPic(g,n,z);return q&&[q,0]}
function sbTree(i,v,z){const id=TKINDS[i].id;return sbPick('t_'+id+v,SB_LEAF.has(id)?(S?season():'Summer'):'base',SB_Z[z])}
const sbTreeShadow=(i,v)=>{const id=TKINDS[i].id;return't_'+id+v+(SB_LEAF.has(id)&&S&&season()==='Winter'?'w':'')};

/* ---------- cast shadows: one layer, so overlapping shadows never go darker ---------- */
const sbC=document.createElement('canvas'),sbG=sbC.getContext('2d'),SB_Q=3;
const sbShC=new Map();let sbShTs=0;
function sbShadowAt(n,sx,sy,z=1,g='shadow'){const m=SB_META[g]&&SB_META[g][n];if(!m||!SB.im[g])return;if(sbShTs!==ts){sbShTs=ts;sbShC.clear()}
  const k=ts/108*z/SB_Q,key=g+'|'+n+'|'+z;let c=sbShC.get(key);
  if(!c){c=document.createElement('canvas');c.width=Math.max(1,Math.round(m[2]*k));c.height=Math.max(1,Math.round(m[3]*k));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(SB.im[g],m[0],m[1],m[2],m[3],0,0,c.width,c.height);sbShC.set(key,c)}
  sbG.drawImage(c,Math.round(sx/SB_Q-m[4]*k),Math.round(sy/SB_Q-m[5]*k))}
const sbSun=()=>clamp(1-dark()*1.5,0,1)*(S&&(S.weather==='rain'||S.weather==='fog'||S.weather==='snow')?.55:1);
function sbShadows(x0,y0,x1,y1,ox,oy){
  if(!SB.im.shadow)return;const a=sbSun();if(a<=.03)return;
  const w=Math.ceil(cv.width/SB_Q),h=Math.ceil(cv.height/SB_Q);if(sbC.width!==w||sbC.height!==h){sbC.width=w;sbC.height=h}
  sbG.globalCompositeOperation='source-over';sbG.clearRect(0,0,w,h);sbG.fillStyle='#000';
  for(let y=Math.max(0,y0-1);y<=Math.min(H-1,y1+6);y++)for(let x=Math.max(0,x0-5);x<=Math.min(W-1,x1+2);x++)if(UND[y*W+x]||map[y*W+x]===TR)sbShadowAt(sbTreeShadow(treeKind(x,y),Math.floor(hash(x*7,y*3)*2)),(x+.5+tjx(x,y))*ts+ox,(y+1)*ts+oy,SB_Z[Math.floor(hash(x,y*11)*3)]);
  if(S){
    for(const o of OBJ)if(o.x>x0-12&&o.x<x1+8&&o.y>y0-3&&o.y<y1+9){const X_=o.x*ts+ox,Y_=o.y*ts+oy;
      if(o.t==='store')sbShadowAt('store',X_,Y_);else if(o.t==='board'||o.t==='pump')sbShadowAt('p_'+o.t,X_,Y_);
      else if(o.t==='tent'||o.t==='fire'||o.t==='sign'||o.t==='view'||o.t==='cave'||o.t==='log')sbShadowAt('p_'+o.t,X_,Y_,1,'propshadow');
      else if(o.t==='campb'){const n=o.cb.left<=0&&campSprite(o.cb);if(n)sbShadowAt(n,X_,Y_,1,'campshadow')}
      else if(o.t==='bldg'&&typeof sbBldShadow==='function'&&sbBldShadow(o.b,X_,Y_)){}
      else if(o.t==='bldg'){// painted ones: a wall's worth of shade off the right-hand side
        const r=X_+o.b.w*ts/2,e=ts*(o.b.kind==='house'?.95:1.25),u=ts*Math.min(3,o.b.h+.2),P=[[r-ts*.2,Y_],[r+ts*.1,Y_],[r+e,Y_-ts*.55],[r+e,Y_-u*.86],[r-ts*.2,Y_-u]];sbG.beginPath();P.forEach(([x,y],i)=>i?sbG.lineTo(x/SB_Q,y/SB_Q):sbG.moveTo(x/SB_Q,y/SB_Q));sbG.fill()}}
    for(const o of PROPS)if(o.x>x0-3&&o.x<x1+2&&o.y>y0-2&&o.y<y1+3){const n='p_'+o.k;sbShadowAt(n,o.x*ts+ox,o.y*ts+oy,1,SB_META.shadow[n]?'shadow':'propshadow')}}
  const snow=snowOn();sbG.globalCompositeOperation='source-in';sbG.fillStyle=snow?'#4a5a9c':'#2a1f5c';sbG.fillRect(0,0,w,h);
  ctx.globalAlpha=(snow?.34:.44)*a;ctx.imageSmoothingEnabled=true;ctx.drawImage(sbC,0,0,w*SB_Q,h*SB_Q);ctx.globalAlpha=1}

/* ---------- people ---------- */
// part ids, in the order the sheet stores them
const SB_PARTS=['skin','skin','nose','cheek','lips','shirt','shirt','apron','bib','vest','pants','boot','band','hair','beard','stache','brow','hair','hair','eye','hat','brim','badge','brass'];
function sbPeopleData(i){try{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);g.getImageData(0,0,1,1);SB.data=g;PSP.clear()}catch(e){SB.data=null}}
const sbHex=c=>c[0]==='#'?rgb(c.length===4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c):(c.match(/\d+/g)||[128,128,128]).slice(0,3).map(Number);
// tone: 0 full shade, 1 half shade, 2 lit, 3 bright
function sbTone(c,t){const q=c.map(v=>v/255),l=q[0]*.3+q[1]*.59+q[2]*.11,L=l+((1-(1-l)*.7)-l)*.7,k=t===0?.5:t===1?.2:0,hi=t===3?.12:0;return q.map((v,i)=>{let o=clamp(L+(v-l)*1.35,0,1)*(1-k*[.4,.4,.16][i]);o+=([1,.95,.78][i]-o)*hi;return clamp(o,0,1)*255})}
function sbLayer(G_,n,ox,oy,col,o,d){const m=SB_META.people[n];if(!m)return;const w=m[2]/2,h=m[3],D=SB.data.getImageData(m[0],m[1],m[2],h).data,I=G_.createImageData(w,h),memo={};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*m[2]+x)*4,a=D[i+w*4];if(!a)continue;const part=SB_PARTS[Math.floor(D[i]/10)]||'skin',t=D[i+1]>>6,pl=o.plaid&&part==='shirt'?Math.floor((D[i+1]&63)/20):0,v=D[i+2]/255;
    let key=part+t+pl,base=col[part];
    if(o.camo&&part==='shirt'){const f=vnoise(x*.16+3,y*.2+9);if(f<.36){key+='c';base=o.camoA}else if(f>.64){key+='k';base=o.camoB}}
    let c=memo[key];if(!c)c=memo[key]=sbTone(pl===1?col.plaid:pl===2?col.plaid2:base,t);
    const j=(y*w+x)*4;I.data[j]=c[0]+(34-c[0])*v;I.data[j+1]=c[1]+(24-c[1])*v;I.data[j+2]=c[2]+(40-c[2])*v;I.data[j+3]=a}
  const t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').putImageData(I,0,0);G_.drawImage(t,Math.round(ox-m[4]),Math.round(oy-m[5]))}
function sbPerson(g,d,step,o){
  if(!SB.data)return false;const has=k=>Object.prototype.hasOwnProperty.call(o,k),mul=(c,k)=>c.map(v=>255*Math.min(1,Math.pow(v/255,1)*Math.pow(k,1/2.2)));
  const skin=o.skin||'#e3b08a',hair=o.hair||'#6b4a2b',beard=has('beard')?o.beard:hair,shirt=o.shirt||'#b4352c',plaid=has('plaid')?o.plaid:'#6e1c18',pants=o.overalls||o.pants||'#3f5c86',cap=o.cap||'#f07a22',hat=o.nocap?'none':o.bun?'none':(o.hat||'cap');
  let seed=7;for(const ch of skin+hair+shirt+(o.pants||'#3f5c86')+cap)seed=(seed*31+ch.charCodeAt(0))%9973;
  const fem=!!(o.lash||o.bun||(o.long&&!beard)),bald=hat==='none'&&!o.long&&!fem&&pIsGray(hair)&&hash(seed*3+153,seed+45)<.35;
  const kit=o.apron?'apron':o.overalls?'overalls':o.vest?'vest':'plain',hr=o.bun?'bun':o.long?'long':bald?'bald':'short',fb=fem?'f':beard?'b':'m';
  const H_=sbHex(hair),B_=sbHex(beard||hair),C=sbHex(cap),P_=sbHex(plaid||shirt),s=sbHex(shirt),col={skin:sbHex(skin),nose:mul(sbHex(skin),.95),cheek:[216,120,90],lips:[160,58,58],shirt:s,plaid:P_,plaid2:mul(P_,.55),apron:sbHex(o.apron||'#f0e8d8'),bib:sbHex(pants),vest:sbHex(o.vest||'#5a4a34'),pants:sbHex(pants),boot:[78,49,32],band:[90,48,24],hair:H_,beard:B_,stache:mul(B_,1.25),brow:H_,eye:[26,18,16],hat:C,brim:mul(C,.75),badge:hat==='beanie'?[240,230,208]:[244,236,216],brass:[216,176,80]};
  // the head's cheeks follow the skin
  col.cheek=col.skin.map((v,i)=>v*.45+col.cheek[i]*.55);
  const q={plaid:plaid&&!o.camo,camo:o.camo,camoA:mul(s,.4),camoB:[70,56,36]};
  const c=document.createElement('canvas');c.width=180;c.height=230;const G_=c.getContext('2d');
  sbLayer(G_,`b${fem?1:0}${kit}_${d}${step}`,90,200,col,q,d);
  const hn=`h${hr}_${hat}_${fb}_${d}`;sbLayer(G_,SB_META.people[hn]?hn:`h${hr==='bald'?'short':hr}_cap_${fb}_${d}`,90,200,col,q,d);
  if(o.logo&&d==='d'){G_.fillStyle='#f0e6c8';G_.beginPath();G_.ellipse(89,118,9,10,0,0,6.283);G_.fill();G_.fillStyle='#2a1a10';G_.beginPath();G_.ellipse(89,121,4.5,5.6,0,0,6.283);G_.fill();for(let k=0;k<5;k++){G_.beginPath();G_.arc(84.5+k*2.3,112.6+Math.abs(k-1.6)*.6,1.5,0,6.283);G_.fill()}}
  if(o.stache&&fb==='m'&&d!=='u'){G_.fillStyle=o.stache;const mx=d==='d'?86:d==='l'?70:110;for(const k of d==='d'?[-5,5]:[0]){G_.beginPath();G_.ellipse(mx+k,86,6,3,k*.04,0,6.283);G_.fill()}}
  const k=ts/108;g.imageSmoothingQuality='high';g.drawImage(c,Math.round(10*p-90*k),Math.round(26*p-200*k),180*k,230*k);return true}

// outdoors a person throws a real shadow; inside and after dark it's a soft spot at the feet
function sbPersonShadow(d,step,sx,sy){const a=S&&!S.scene?sbSun():0,m=SB_META.shadow[`n_${d}${step}`];if(a>.03&&m&&SB.im.shadow){const q=sbPersonShadow.c||(sbPersonShadow.c=new Map()),key=d+step+(snowOn()?'s':'');let c=q.get(key);if(!c){c=document.createElement('canvas');c.width=m[2];c.height=m[3];const g=c.getContext('2d');g.drawImage(SB.im.shadow,m[0],m[1],m[2],m[3],0,0,m[2],m[3]);g.globalCompositeOperation='source-in';g.fillStyle=snowOn()?'#4a5a9c':'#2a1f5c';g.fillRect(0,0,m[2],m[3]);q.set(key,c)}
    const k=ts/108*SB_Q,A=ctx.globalAlpha;ctx.globalAlpha=A*(snowOn()?.34:.44)*a;ctx.drawImage(c,sx-m[4]*k,sy-m[5]*k,m[2]*k,m[3]*k);ctx.globalAlpha=A}
  else{const A=pc.globalAlpha;pc.globalAlpha=A*.28;pc.fillStyle='#14102a';pc.beginPath();pc.ellipse(sx+.4*p,sy-.8*p,4.6*p,1.3*p,0,0,6.2832);pc.fill();pc.globalAlpha=A}}

/* ---------- the Cougar Store and other baked things ---------- */
/* night light: each lit window/lamp rectangle [x,y,w,h] (sprite px from the base point) gets a bright warm pane with mullions, plus a soft halo that spills onto the wall and ground */
function sbLit(gl,sx,sy,al=1){const k=ts/108,f=.94+.06*Math.sin((typeof T!=='undefined'?T:0)*2.3);ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=al;
  for(const[x,y,w,h]of gl){const cx=sx+(x+w/2)*k,cy=sy+(y+h/2)*k,pw=w*k,ph=h*k,lamp=w<26&&h<30;
    const R=lamp?Math.max(pw,ph)*4.2:Math.max(pw,ph)*1.15,hg=ctx.createRadialGradient(cx,cy,Math.min(pw,ph)*.3,cx,cy,R);hg.addColorStop(0,'rgba(255,170,70,'+(lamp?.6:.34)*f+')');hg.addColorStop(.5,'rgba(255,150,60,'+(lamp?.16:.1)+')');hg.addColorStop(1,'rgba(255,130,40,0)');ctx.fillStyle=hg;ctx.fillRect(cx-R,cy-R,R*2,R*2);
    const g2=ctx.createRadialGradient(cx,cy-ph*.1,Math.min(pw,ph)*.1,cx,cy,Math.max(pw,ph)*.75);g2.addColorStop(0,'rgba(255,218,124,'+.97*f+')');g2.addColorStop(1,'rgba(232,124,34,.92)');ctx.globalCompositeOperation='source-over';ctx.fillStyle=g2;ctx.fillRect(sx+x*k,sy+y*k,pw,ph);
    if(!lamp&&pw>9*k){ctx.strokeStyle='rgba(110,50,10,.6)';ctx.lineWidth=Math.max(1,k*1.2);ctx.beginPath();if(w>34){ctx.moveTo(cx,sy+y*k);ctx.lineTo(cx,sy+(y+h)*k)}ctx.moveTo(sx+x*k,cy);ctx.lineTo(sx+(x+w)*k,cy);ctx.stroke()}ctx.globalCompositeOperation='screen'}
  ctx.restore()}
function sbStore(sx,sy){if(!sbMap())return false;const q=sbPick('store','base');if(!q)return false;sbPut(q,sx,sy);
  if(dark()>.3)sbLit([[-75,-146,150,58],[176,-156,113,68],[-253,-157,56,56]],sx,sy);
  return true}
/* ---------- Camp Hollow: the lodge compound, baked by tools/storybook/models3.js ---------- */
const CAMP_NAMES={cabin:'c_lodge',chest:'c_chest',smoke:'c_smoke',shop:'c_shop',garage:'c_garage',garden:'c_garden',guest:'c_guest'};
sbLoad('camp');sbLoad('campsnow');sbLoad('campshadow');
// which baked sprite stands for this camp building. The lodge has a baked version for each mix of cellar (C), hot tub (H) and lookout tower (T).
function campSprite(b){if(!SB_META.camp)return null;if(b.k==='cabin'){const two=cabinHas('bunk'),n='c_lodge'+(two?'2':'')+(cabinHas('cellar')?'C':'')+(cabinHas('hottub')?'H':'')+(two&&cabinHas('tower')?'T':'');return SB_META.camp[n]?n:(two?'c_lodge2':'c_lodge')}return CAMP_NAMES[b.k]||null}
function sbCamp(b,sx,sy){const n=campSprite(b);if(!n||!sbMap())return false;const sn=snowOn(),g=sn?'campsnow':'camp';if(!SB.im[g]){sbLoad(g);return false}const q=sbPic(g,n);if(!q)return false;sbPut([q,sn?1:0],sx,sy);
  const gl=dark()>.3&&SB_META.campglow&&SB_META.campglow[n];if(gl&&gl.length)sbLit(gl,sx,sy);
  return true}
function sbProp(n,sx,sy){if(!sbMap())return false;let q=sbPick('p_'+n,'base');
  // the rest live on their own sheet (tools/storybook/models7.js), lettered and lit in js/storybook-more.js
  if(!q&&typeof sbPropPic==='function')q=sbPropPic('p_'+n);if(!q)return false;sbPut(q,sx,sy);if(typeof sbBldGlow==='function')sbBldGlow('p_'+n,sx,sy);return true}

/* ---------- ground finish ---------- */
// watercolor that pools and thins: soft light and dark laid over the flat ground, joined across chunks
function sbWash(gc,tx0,ty0,tw,th,S_,snow){const n=9,w=tw*n+1,h=th*n+1,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),I=g.createImageData(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X_=tx0+x/n,Y_=ty0+y/n;let s=0,a=.5,t=0,u=X_*.4,v=Y_*.4;for(let k=0;k<4;k++){s+=a*vnoise(u,v);t+=a;u=u*2.03+17;v=v*2.03+9;a*=.5}s=clamp((s/t-.28)/.44,0,1);const j=(y*w+x)*4,A=snow?[[150,160,205],[255,255,255]]:[[40,92,96],[250,226,120]];for(let k=0;k<3;k++)I.data[j+k]=A[0][k]+(A[1][k]-A[0][k])*s;I.data[j+3]=255}
  g.putImageData(I,0,0);gc.save();gc.globalCompositeOperation='soft-light';gc.globalAlpha=snow?.35:.5;gc.imageSmoothingEnabled=true;gc.drawImage(c,0,0,w,h,-.5*S_/n,-.5*S_/n,w*S_/n,h*S_/n);gc.restore()}
// warm paper under the whole map picture
function sbGrade(vw,vh){ctx.save();ctx.globalCompositeOperation='multiply';ctx.fillStyle='rgba(255,246,226,.5)';ctx.fillRect(0,0,vw,vh);ctx.restore()}
