// Bakes only the Camp Hollow buildings into their own sheets (camp, campsnow, campshadow). See README.md
const GRP={};
const tight=B=>{let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(B.lit[(y*W+x)*4+3]>.02){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return[x0-5,y0-5,x1+5,y1+5]};
const crop=(B,c)=>{const[x0,y0,x1,y1]=tight(B);const w=x1-x0+1,h=y1-y0+1,o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(c,-x0,-y0);const[ax,ay]=proj([0,0,0]);return{c:o,a:[ax-x0,ay-y0]}};
const SHK=3,shadow=B=>{let x0=W,x1=0,y0=H,y1=0;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(B.sh[y*W+x]>.04){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}x0-=6;y0-=6;const w=Math.ceil((x1+6-x0)/SHK),h=Math.ceil((y1+6-y0)/SHK),o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d'),I=g.createImageData(w,h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0,n=0;for(let b=0;b<SHK;b++)for(let a=0;a<SHK;a++){const X=x0+x*SHK+a,Y=y0+y*SHK+b;if(X<0||Y<0||X>=W||Y>=H)continue;v+=clamp((B.sh[Y*W+X]-.03)*1.25);n++}I.data[(y*w+x)*4+3]=255*(n?v/n:0)}g.putImageData(I,0,0);const[ax,ay]=proj([0,0,0]);return{c:o,a:[(ax-x0)/SHK,(ay-y0)/SHK]}};
const put=(g,n,s)=>{(GRP[g]=GRP[g]||[]).push([n,s])};
async function pack(name,list,ext,q){list.sort((a,b)=>b[1].c.height-a[1].c.height);const MW=2048;let x=2,y=2,rh=0;const meta={};for(const[n,s]of list){const w=s.c.width,h=s.c.height;if(x+w+2>MW){x=2;y+=rh+3;rh=0}meta[n]=[x,y,w,h,+s.a[0].toFixed(2),+s.a[1].toFixed(2)];x+=w+3;rh=Math.max(rh,h)}
 const c=document.createElement('canvas');c.width=MW;c.height=y+rh+2;const g=c.getContext('2d');for(const[n,s]of list)g.drawImage(s.c,meta[n][0],meta[n][1]);await new Promise(k=>c.toBlob(b=>fetch(`/${name}.${ext}`,{method:'POST',body:b}).then(k),'image/'+ext,q));await log(`${name} ${MW}x${c.height} ${list.length}`);return meta}
(async()=>{const t0=performance.now(),only=new URLSearchParams(location.search).get('o'),GLOW={};
 for(const k of CAMP_KINDS){const n='c_'+k;if(only&&!n.match(only))continue;
  CAM.cx=/C.*H/.test(k)?1.6:0;   // cellar and hot tub both stick out east: slide the frame so the tub isn't cut off
  const B=bakeRender(()=>{CW.length=0;mCamp(k)},'ink',n);const[ax,ay]=proj([0,0,0]);
  GLOW[n]=CW.map(([x,y,w,h])=>{const a=proj([x-w/2,y,CWZ]),b=proj([x+w/2,y+h,CWZ]);return[Math.round(Math.min(a[0],b[0])-ax),Math.round(Math.min(a[1],b[1])-ay),Math.round(Math.abs(b[0]-a[0])),Math.round(Math.abs(b[1]-a[1]))]});
  const c=inkVar(B,'obj','story');signText(c,n,'paint');put('camp',n,crop(B,c));
  SNOW=1;const c2=inkVar(B,'obj','story');SNOW=0;signText(c2,n,'paint');put('campsnow',n,crop(B,c2));
  put('campshadow',n,shadow(B));CAM.cx=0;await log(n)}
 const META={};for(const g in GRP)META[g]=await pack(g,GRP[g],g==='campshadow'?'webp':'webp',g==='campshadow'?.8:.9);
 await fetch('/meta.json',{method:'POST',body:JSON.stringify(META)});await fetch('/glow.json',{method:'POST',body:JSON.stringify(GLOW)});await log('done '+Math.round((performance.now()-t0)/1000)+'s')})();
