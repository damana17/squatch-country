// Bakes the creatures, vehicles, town buildings and props in models4.js / models5.js into their own sheets. See README.md
// ?o=regex      bake only the matching jobs (sheet:name)
// ?prev=1       don't pack: save one preview picture of the matching jobs (preview.png)
// mark('eye',[x,y,z]) inside a model records where that point lands in the sprite (MARKS in the meta)
let MK={};const mark=(k,p)=>{MK[k]=tp(p)};const MARKS={},SIGNO={};
const Q_=new URLSearchParams(location.search),only=Q_.get('o'),PREV=Q_.get('prev'),GRP={},GLOW={};
const tight=B=>{let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(B.lit[(y*W+x)*4+3]>.02){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return[Math.max(0,x0-5),Math.max(0,y0-5),Math.min(W-1,x1+5),Math.min(H-1,y1+5)]};
const crop=(B,c)=>{const[x0,y0,x1,y1]=tight(B);const w=x1-x0+1,h=y1-y0+1,o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(c,-x0,-y0);const[ax,ay]=proj([0,0,0]);return{c:o,a:[ax-x0,ay-y0]}};
const SHK=3,shadow=B=>{let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(B.sh[y*W+x]>.04){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}if(x1<x0){x0=y0=0;x1=y1=6}x0-=6;y0-=6;const w=Math.ceil((x1+6-x0)/SHK),h=Math.ceil((y1+6-y0)/SHK),o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d'),I=g.createImageData(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0,n=0;for(let b=0;b<SHK;b++)for(let a=0;a<SHK;a++){const X=x0+x*SHK+a,Y=y0+y*SHK+b;if(X<0||Y<0||X>=W||Y>=H)continue;v+=clamp((B.sh[Y*W+X]-.03)*1.25);n++}I.data[(y*w+x)*4+3]=255*(n?v/n:0)}g.putImageData(I,0,0);const[ax,ay]=proj([0,0,0]);return{c:o,a:[(ax-x0)/SHK,(ay-y0)/SHK]}};
const put=(g,n,s)=>{(GRP[g]=GRP[g]||[]).push([n,s])};
async function pack(name,list,ext,q){list.sort((a,b)=>b[1].c.height-a[1].c.height);const MW=2048;let x=2,y=2,rh=0;const meta={};for(const[n,s]of list){const w=s.c.width,h=s.c.height;if(x+w+2>MW){x=2;y+=rh+3;rh=0}meta[n]=[x,y,w,h,+s.a[0].toFixed(2),+s.a[1].toFixed(2)];x+=w+3;rh=Math.max(rh,h)}
 const c=document.createElement('canvas');c.width=MW;c.height=y+rh+2;const g=c.getContext('2d');for(const[n,s]of list)g.drawImage(s.c,meta[n][0],meta[n][1]);await new Promise(k=>c.toBlob(b=>fetch(`/${name}.${ext}`,{method:'POST',body:b}).then(k),'image/'+ext,q));await log(`${name} ${MW}x${c.height} ${list.length}`);return meta}
// window glow rectangles (CW, world metres on the front plane z=CWZ) -> sprite pixels from the base point
const glowOf=()=>{const[ax,ay]=proj([0,0,0]);return CW.map(([x,y,w,h,z])=>{const zz=z===undefined?CWZ:z,a=proj([x-w/2,y,zz]),b=proj([x+w/2,y+h,zz]);return[Math.round(Math.min(a[0],b[0])-ax),Math.round(Math.min(a[1],b[1])-ay),Math.round(Math.abs(b[0]-a[0])),Math.round(Math.abs(b[1]-a[1]))]})};
(async()=>{const t0=performance.now(),prev=[];
 for(const j of MORE_JOBS){const[g,n,kind,build,o={}]=j;if(only&&!(g+':'+n).match(only))continue;
  CW.length=0;CWZ=0;MK={};THIN=o.thin?1:0;self.BAKEQ=o.q||1;CAM.cx=o.cx||0;const B=bakeRender(build,'ink',n);const c=inkVar(B,kind,'story');signText(c,n,'paint');THIN=0;
  if(PREV){if(typeof SIGNS2!=='undefined'&&SIGNS2[n]){const g2=c.getContext('2d');for(const[t,x,y,z,w,h,ink]of SIGNS2[n]){const a=proj([x-w/2,y+h,z]),b=proj([x+w/2,y,z]);let fs=(b[1]-a[1])*.78;g2.font=`${fs}px Rockwell,Georgia`;const mw=g2.measureText(t).width;if(mw>(b[0]-a[0])*.94)fs*=(b[0]-a[0])*.94/mw;g2.font=`${fs}px Rockwell,Georgia`;g2.fillStyle=ink;g2.textAlign='center';g2.textBaseline='middle';g2.fillText(t,(a[0]+b[0])/2,(a[1]+b[1])/2)}}prev.push([n,crop(B,c),shadow(B)]);CAM.cx=0;await log(n);continue}
  put(g,n,crop(B,c));if(CW.length)GLOW[n]=glowOf();if(typeof SIGNS2!=='undefined'&&SIGNS2[n]&&SIGNS2[n].length){const[ax,ay]=proj([0,0,0]);SIGNO[n]=SIGNS2[n].map(([t,x,y,z,w,h,ink,font])=>{const a=proj([x-w/2,y+h,z]),b=proj([x+w/2,y,z]);return[Math.round(a[0]-ax),Math.round(a[1]-ay),Math.round(b[0]-a[0]),Math.round(b[1]-a[1]),t,ink,font]})}if(Object.keys(MK).length){const[ax,ay]=proj([0,0,0]);MARKS[n]={};for(const k in MK){const q=proj(MK[k]);MARKS[n][k]=[Math.round(q[0]-ax),Math.round(q[1]-ay)]}}
  if(o.snow){SNOW=1;const c2=inkVar(B,kind,'story');SNOW=0;signText(c2,n,'paint');put(o.snow,n,crop(B,c2))}
  if(o.shadow!==false)put(o.shadow||'moreshadow',n,shadow(B));CAM.cx=0;await log(n+' '+g)}
 if(PREV){// everything on a grass-colored sheet with its shadow, at game size (108px tiles), labeled
  const k=108/(W/CAM.w*1.44),cols=Math.min(8,prev.length),cw=Math.max(...prev.map(q=>q[1].c.width))*k+20,chh=Math.max(...prev.map(q=>q[1].c.height))*k+40,c=document.createElement('canvas');c.width=Math.ceil(cw*cols);c.height=Math.ceil(chh*Math.ceil(prev.length/cols));const g=c.getContext('2d');g.fillStyle='#8fae5a';g.fillRect(0,0,c.width,c.height);
  prev.forEach(([n,s,sh],i)=>{const X=(i%cols)*cw+cw/2,Y=Math.floor(i/cols)*chh+chh-26;g.globalAlpha=.4;g.drawImage(sh.c,X-sh.a[0]*SHK*k,Y-sh.a[1]*SHK*k,sh.c.width*SHK*k,sh.c.height*SHK*k);g.globalAlpha=1;g.drawImage(s.c,X-s.a[0]*k,Y-s.a[1]*k,s.c.width*k,s.c.height*k);g.fillStyle='#1a1a1a';g.font='13px sans-serif';g.textAlign='center';g.fillText(n,X,Y+18)});
  await new Promise(r=>c.toBlob(b=>fetch('/preview.png',{method:'POST',body:b}).then(r),'image/png'));await log('done preview');return}
 const META={};for(const g in GRP)META[g]=await pack(g,GRP[g],'webp',/shadow/.test(g)?.8:.9);META.moreglow=GLOW;META.marks=MARKS;META.signs=SIGNO;
 await fetch('/meta.json',{method:'POST',body:JSON.stringify(META)});await log('done '+Math.round((performance.now()-t0)/1000)+'s')})();
