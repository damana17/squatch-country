// Richer art for everything you can put up inside your cabin, plus a few more rustic things to order.
// Loaded after home.js: it takes over drawHomeItem / drawDecor for the items it knows and leaves the rest alone.
// Wall pieces are centered on (x,y); floor pieces stand on y.

/* ---------- small drawing helpers ---------- */
const HA={
  lg(g,x0,y0,x1,y1,stops){const l=g.createLinearGradient(x0,y0,x1,y1);stops.forEach(([t,c])=>l.addColorStop(t,c));return l},
  rect(g,x,y,w,h,c,line){g.fillStyle=c;g.fillRect(x,y,w,h);if(line){g.strokeStyle=line;g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1)}},
  el(g,x,y,rx,ry,c,rot=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,rot,0,6.2832);g.fill()},
  ln(g,pts,c,w,cap='round'){g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()},
  curve(g,a,b,c,col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo(b[0],b[1],c[0],c[1]);g.stroke()},
  shadow(g,x,y,rx,ry=rx*.28,a=.28){g.fillStyle=`rgba(0,0,0,${a})`;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.2832);g.fill()},
  grain(g,x,y,w,h,c='rgba(0,0,0,.16)',n=4){g.strokeStyle=c;g.lineWidth=.8;for(let i=0;i<n;i++){const yy=y+(i+.7)*h/(n+.4);g.beginPath();g.moveTo(x+1,yy);g.quadraticCurveTo(x+w/2,yy+(i%2?1.2:-1.2),x+w-1,yy);g.stroke()}},
  // a mounting plaque of dark wood with a lighter bevel
  plaque(g,x,y,rx,ry){HA.el(g,x,y,rx+1,ry+1,'#2a180c');HA.el(g,x,y,rx,ry,HA.lg(g,x-rx,y-ry,x+rx,y+ry,[[0,'#7a5232'],[1,'#4a2e1a']]));HA.el(g,x-1,y-1,rx-3,ry-3,'rgba(255,220,160,.12)')},
  antler(g,x,y,dir,s,tines,col='#e8dcc0',tip='#b8a47a'){ // main beam sweeps out and back; tines rise off it
    const bx=[x,x+dir*5*s,x+dir*9*s,x+dir*11*s,x+dir*10*s],by=[y,y-7*s,y-14*s,y-22*s,y-30*s];
    HA.ln(g,bx.map((v,i)=>[v,by[i]]),'#3a2c1a',3.2*s+1.4);HA.ln(g,bx.map((v,i)=>[v,by[i]]),col,3.2*s);
    for(let i=0;i<tines;i++){const k=1+i*(3/Math.max(1,tines)),px=bx[Math.min(4,Math.floor(k))],py=by[Math.min(4,Math.floor(k))],o=(i%2?-1:1)*dir*.35;HA.ln(g,[[px,py],[px+o*5*s+dir*2*s,py-8*s]],'#3a2c1a',2.4*s+1.2);HA.ln(g,[[px,py],[px+o*5*s+dir*2*s,py-8*s]],col,2.4*s);HA.el(g,px+o*5*s+dir*2*s,py-8.4*s,1*s,1.2*s,tip)}
    HA.ln(g,[[bx[3],by[3]],[bx[4],by[4]]],tip,1.4*s)},
  hairs(g,x,y,rx,ry,n,c,len=3){g.strokeStyle=c;g.lineWidth=.8;g.beginPath();for(let i=0;i<n;i++){const a=i*2.399,r=Math.sqrt((i+.5)/n),px=x+Math.cos(a)*rx*r,py=y+Math.sin(a)*ry*r;g.moveTo(px,py);g.lineTo(px+Math.cos(a+1)*len*.5,py+len)}g.stroke()}
};

/* ---------- wall: trophies, hides, tools ---------- */
// a tapered limb along a polyline: shaded underside, body, then a thin highlight
function haTaper(g,pts,w0,w1,col,hi,lo){const n=pts.length-1,side=(o)=>{const L=[],R=[];for(let i=0;i<=n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,nx=-dy/d,ny=dx/d,w=(w0+(w1-w0)*i/n)/2;L.push([pts[i][0]+nx*w+o[0],pts[i][1]+ny*w+o[1]]);R.push([pts[i][0]-nx*w+o[0],pts[i][1]-ny*w+o[1]])}return L.concat(R.reverse())};
  const poly=(P,c)=>{g.fillStyle=c;g.beginPath();P.forEach(([x,y],k)=>k?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()};
  poly(side([.6,.9]),lo);poly(side([0,0]),col);g.strokeStyle=hi;g.lineWidth=Math.max(.5,w0*.18);g.lineCap='round';g.beginPath();pts.forEach(([x,y],k)=>{const q=[x-w0*.18,y-w0*.12];k?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.stroke()}
function haRack(g,x,y,dir,s,tines,bone){ // one side of an antler rack: a heavy beam sweeping up and back with tapered tines
  const P=[[x,y],[x+dir*6*s,y-5*s],[x+dir*11*s,y-13*s],[x+dir*13*s,y-23*s],[x+dir*11*s,y-33*s]];
  haTaper(g,P,4.6*s,1.4*s,bone[0],bone[1],bone[2]);
  // burr at the base
  g.fillStyle=bone[2];g.beginPath();g.ellipse(x,y,3.4*s,2.4*s,dir*.3,0,6.2832);g.fill();g.strokeStyle=bone[1];g.lineWidth=.7;for(let k=0;k<3;k++){g.beginPath();g.arc(x,y,1.2*s+k*.8*s,.2,2.6);g.stroke()}
  for(let k=0;k<tines;k++){const t=.5+k*(3.2/Math.max(1,tines)),i0=Math.min(3,Math.floor(t)),f=t-i0,bx=P[i0][0]+(P[i0+1][0]-P[i0][0])*f,by=P[i0][1]+(P[i0+1][1]-P[i0][1])*f,o=dir*(k%2?.5:1.1),len=(7+(k===0?3:0)+(k%3))*s;haTaper(g,[[bx,by],[bx+o*3*s+dir*s,by-len*.5],[bx+o*5*s+dir*1.5*s,by-len]],2.5*s,.6*s,bone[0],bone[1],bone[2])}
}
function haHead(g,x,y,elk){
  const fur=elk?['#8a6240','#5a3e26','#2e2016','#a47a52']:['#b98a58','#8a6038','#4a3220','#d2a574'],bone=elk?['#e8dab4','#fff6d8','#8a7650']:['#efe4c8','#fffaea','#9a8a64'];
  // plaque: shadowed, bevelled oak with grain
  g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(x+2,y+9,18,19,0,0,6.2832);g.fill();
  g.fillStyle=HA.lg(g,x-16,y-10,x+16,y+26,[[0,'#8a5c36'],[.5,'#5e3a1e'],[1,'#33200f']]);g.beginPath();g.ellipse(x,y+6,17,18,0,0,6.2832);g.fill();g.strokeStyle='rgba(255,220,170,.35)';g.lineWidth=1;g.beginPath();g.ellipse(x-.5,y+5.5,16,17,0,3.5,5.4);g.stroke();g.strokeStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,y+6,16.4,17.4,0,.4,2.2);g.stroke();
  // antlers sit behind the skull
  haRack(g,x-4,y-2,-1,elk?.9:.72,elk?5:3,bone);haRack(g,x+4,y-2,1,elk?.9:.72,elk?5:3,bone);
  // neck and cape: lit from upper left, layered fur strokes falling away from the face
  g.save();g.beginPath();g.moveTo(x-12,y+17);g.quadraticCurveTo(x-13,y+1,x-6,y-3);g.lineTo(x+6,y-3);g.quadraticCurveTo(x+13,y+1,x+12,y+17);g.closePath();g.clip();
  g.fillStyle=HA.lg(g,x-12,y,x+12,y,[[0,fur[1]],[.35,fur[0]],[.7,fur[1]],[1,fur[2]]]);g.fillRect(x-14,y-4,28,24);
  g.lineCap='round';for(let i=0;i<70;i++){const a=i*2.399,r=(i%7)/7,px=x+Math.cos(a)*9*(.3+r),py=y+4+Math.abs(Math.sin(a*1.3))*12*(.2+r),dx=(px-x)*.15;g.strokeStyle=i%3?`rgba(20,10,4,.38)`:`rgba(255,226,180,.22)`;g.lineWidth=.9;g.beginPath();g.moveTo(px,py);g.lineTo(px+dx,py+3.4);g.stroke()}
  if(elk){g.fillStyle='rgba(20,12,6,.55)';g.beginPath();g.ellipse(x,y+15,12,5,0,0,6.2832);g.fill();for(let i=0;i<14;i++){g.strokeStyle='rgba(20,12,6,.7)';g.lineWidth=1;g.beginPath();g.moveTo(x-9+i*1.4,y+10);g.lineTo(x-9+i*1.4+(i%2?1:-1),y+18);g.stroke()}}
  g.restore();
  // ears: back, then inner with shading
  for(const s of[-1,1]){g.save();g.translate(x+s*8.6,y-1.2);g.rotate(s*.95);g.fillStyle=HA.lg(g,-3,-6,3,6,[[0,fur[0]],[1,fur[2]]]);g.beginPath();g.ellipse(0,0,3.8,6.6,0,0,6.2832);g.fill();g.fillStyle='#caa088';g.beginPath();g.ellipse(.2,.4,2,4.6,0,0,6.2832);g.fill();g.fillStyle='rgba(60,20,10,.45)';g.beginPath();g.ellipse(-.4,-.6,1.2,3.4,0,0,6.2832);g.fill();g.restore()}
  // the skull: a lit dome with a brow ridge and a long bridge
  g.fillStyle=HA.lg(g,x-7,y-5,x+7,y+14,[[0,fur[3]],[.45,fur[0]],[1,fur[1]]]);g.beginPath();g.moveTo(x-6.2,y-4.4);g.quadraticCurveTo(x-6.8,y+6,x-4,y+14.4);g.lineTo(x+4,y+14.4);g.quadraticCurveTo(x+6.8,y+6,x+6.2,y-4.4);g.quadraticCurveTo(x,y-8.2,x-6.2,y-4.4);g.fill();
  g.fillStyle='rgba(255,236,200,.28)';g.beginPath();g.ellipse(x-1.2,y+3,1.9,8,.05,0,6.2832);g.fill();                    // bridge highlight
  g.fillStyle='rgba(25,12,4,.34)';g.beginPath();g.ellipse(x-3.6,y+.4,2.8,1.4,.2,0,6.2832);g.ellipse(x+3.6,y+.4,2.8,1.4,-.2,0,6.2832);g.fill(); // sockets
  g.strokeStyle='rgba(30,16,6,.5)';g.lineWidth=1;g.beginPath();g.moveTo(x-6,y-1.4);g.quadraticCurveTo(x-3.6,y-3,x-1.2,y-1.6);g.moveTo(x+6,y-1.4);g.quadraticCurveTo(x+3.6,y-3,x+1.2,y-1.6);g.stroke();             // brow
  g.fillStyle=HA.lg(g,x-5,y+9,x+5,y+15.4,[[0,fur[3]],[1,elk?'#b99a76':'#e8d8b8']]);g.beginPath();g.ellipse(x,y+12.4,4.8,3.6,0,0,6.2832);g.fill();                  // muzzle
  g.fillStyle='#120c08';g.beginPath();g.ellipse(x,y+14.4,2.9,1.9,0,0,6.2832);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(x-.9,y+13.8,.9,.5,0,0,6.2832);g.fill();g.fillStyle='#2a1a10';g.beginPath();g.ellipse(x-1.7,y+11.4,.8,.5,0,0,6.2832);g.ellipse(x+1.7,y+11.4,.8,.5,0,0,6.2832);g.fill();
  g.strokeStyle='rgba(30,16,8,.55)';g.lineWidth=.8;g.beginPath();g.moveTo(x-3.2,y+15.4);g.quadraticCurveTo(x,y+16.6,x+3.2,y+15.4);g.stroke();
  // glass eyes with a catchlight and a dark rim
  for(const s of[-1,1]){const ex=x+s*3.9,ey=y+1.8;g.fillStyle='#1a0e06';g.beginPath();g.ellipse(ex,ey,2.3,1.9,0,0,6.2832);g.fill();g.fillStyle=HA.lg(g,ex,ey-1.6,ex,ey+1.6,[[0,'#d29a40'],[1,'#7a4a14']]);g.beginPath();g.ellipse(ex,ey,1.55,1.3,0,0,6.2832);g.fill();g.fillStyle='#0a0604';g.beginPath();g.ellipse(ex,ey,.7,1,0,0,6.2832);g.fill();g.fillStyle='#fff6d8';g.beginPath();g.arc(ex-.7,ey-.7,.5,0,6.2832);g.fill()}
}
function haShed(g,x,y,elk){
  const n=elk?5:3,s=elk?1:.78,bone=elk?['#e8dab4','#fff6d8','#8a7650']:['#efe4c8','#fffaea','#9a8a64'];
  // oak shield: shadow, bevelled face, grain
  g.fillStyle='rgba(0,0,0,.34)';g.fillRect(x-12,y+11,26,5);
  g.fillStyle=HA.lg(g,x-13,y+7,x+13,y+15,[[0,'#8a5c36'],[.5,'#5e3a1e'],[1,'#33200f']]);g.fillRect(x-13,y+7,26,7);
  g.fillStyle='rgba(255,220,170,.35)';g.fillRect(x-13,y+7,26,1);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-13,y+13,26,1);HA.grain(g,x-13,y+8,26,5);
  // the beam: a tapered, shaded sweep with ridged burr and tines pointing up
  const P=[[x-10,y+8],[x-4,y+3],[x+3,y-5],[x+9,y-15]];
  haTaper(g,P,5.4*s,1.6*s,bone[0],bone[1],bone[2]);
  for(let k=0;k<n;k++){const t=.55+k*(2.2/n),i0=Math.min(2,Math.floor(t)),f=t-i0,bx=P[i0][0]+(P[i0+1][0]-P[i0][0])*f,by=P[i0][1]+(P[i0+1][1]-P[i0][1])*f,h=((elk?11:8)-(k%2)*2.4)*(1-k*.06);haTaper(g,[[bx,by],[bx+.8,by-h*.5],[bx+1.8+(k%2)*1.2,by-h]],2.8*s,.6*s,bone[0],bone[1],bone[2])}
  g.fillStyle=bone[2];g.beginPath();g.ellipse(x-10,y+8,4*s,3*s,.3,0,6.2832);g.fill();g.fillStyle='#b89a68';g.beginPath();g.ellipse(x-10.4,y+7.6,3*s,2.2*s,.3,0,6.2832);g.fill();g.strokeStyle=bone[2];g.lineWidth=.7;for(let k=0;k<3;k++){g.beginPath();g.arc(x-10,y+8,1+k*.8,.3,2.8);g.stroke()}
  // leather lashing and brass tacks
  g.strokeStyle='#4a2c16';g.lineWidth=1.6;for(const[bx,by]of[[x-5,y+4],[x+1,y-1]]){g.beginPath();g.moveTo(bx-2,by-3);g.lineTo(bx+2,by+4);g.stroke()}
  g.fillStyle='#d8b068';for(const tx of[x-10,x+10]){g.beginPath();g.arc(tx,y+10.5,.9,0,6.2832);g.fill()}
}
function haPelt(g,x,y,cougar){
  const c=cougar?['#e0b678','#bb8c54','#8c6234','#5a3c1c','#f6e0b4']:['#b88650','#8e6236','#654122','#3e2610','#d8b684'];
  const path=(grow)=>{g.beginPath();g.moveTo(-6-grow,-14-grow);g.lineTo(6+grow,-14-grow);g.quadraticCurveTo(13,-12,15+grow,-8);g.quadraticCurveTo(10,-3,11,0);g.quadraticCurveTo(10,4,16+grow,8);g.quadraticCurveTo(13,12,10+grow,16+grow);g.quadraticCurveTo(6,12,3,11);g.quadraticCurveTo(0,15,-3,11);g.quadraticCurveTo(-6,12,-10-grow,16+grow);g.quadraticCurveTo(-13,12,-16-grow,8);g.quadraticCurveTo(-10,4,-11,0);g.quadraticCurveTo(-10,-3,-15-grow,-8);g.quadraticCurveTo(-13,-12,-6-grow,-14-grow);g.closePath()};
  if(cougar){g.strokeStyle='#4a3014';g.lineWidth=4.4;g.lineCap='round';g.beginPath();g.moveTo(x+7,y+13);g.bezierCurveTo(x+17,y+18,x+19,y+26,x+10,y+30);g.stroke();g.strokeStyle=c[1];g.lineWidth=3.4;g.stroke();g.strokeStyle='rgba(255,230,190,.35)';g.lineWidth=1;g.stroke();g.fillStyle='#241810';g.beginPath();g.ellipse(x+10,y+30,2.4,2.1,0,0,6.2832);g.fill()}
  haPile(g,path,x,y,c,{sy:1,n:130,rx:14,ry:15});
  // belly/chest patch, and flank markings
  g.fillStyle=HA.lg(g,x,y-4,x,y+12,[[0,'rgba(250,236,206,.8)'],[1,'rgba(250,236,206,.1)']]);g.beginPath();g.ellipse(x,y+2,5.2,9.6,0,0,6.2832);g.fill();
  g.strokeStyle='rgba(30,16,6,.38)';g.lineWidth=.9;g.lineCap='round';for(let k=0;k<22;k++){const a=k*2.4,px=x+Math.cos(a)*(5+k%5)*.9,py=y+Math.sin(a*1.7)*10;g.beginPath();g.moveTo(px,py);g.lineTo(px+(px<x?-1:1)*.8,py+3);g.stroke()}
  if(cougar){
    for(const sd of[-1,1]){g.fillStyle=HA.lg(g,x+sd*5,y-18,x+sd*5,y-12,[[0,'#6a4a2c'],[1,'#2a1a10']]);g.beginPath();g.ellipse(x+sd*5.4,y-14.6,2.8,3,0,0,6.2832);g.fill();g.fillStyle='#caa088';g.beginPath();g.ellipse(x+sd*5.4,y-14.2,1.2,1.6,0,0,6.2832);g.fill()}
    g.fillStyle=HA.lg(g,x-6,y-15,x+6,y-4,[[0,c[4]],[.5,c[0]],[1,c[1]]]);g.beginPath();g.ellipse(x,y-10.4,6.4,5.4,0,0,6.2832);g.fill();
    g.fillStyle='rgba(255,246,222,.85)';g.beginPath();g.ellipse(x,y-7.2,3.2,2.2,0,0,6.2832);g.fill();g.fillStyle='#b4685c';g.beginPath();g.moveTo(x-1.4,y-8.6);g.lineTo(x+1.4,y-8.6);g.lineTo(x,y-7.2);g.fill();g.strokeStyle='#3a2414';g.lineWidth=.7;g.beginPath();g.moveTo(x,y-7.2);g.lineTo(x,y-6);g.moveTo(x-2,y-5.4);g.quadraticCurveTo(x,y-4.6,x+2,y-5.4);g.stroke();
    for(const sd of[-1,1]){const ex=x+sd*2.8,ey=y-11.4;g.fillStyle='#1a1008';g.beginPath();g.ellipse(ex,ey,1.7,1.3,0,0,6.2832);g.fill();g.fillStyle='#e8c050';g.beginPath();g.ellipse(ex,ey,1.2,.9,0,0,6.2832);g.fill();g.fillStyle='#0a0604';g.fillRect(ex-.3,ey-.8,.6,1.6);g.fillStyle='#fff6d8';g.fillRect(ex-.7,ey-.8,.5,.5)}
    g.strokeStyle='rgba(40,24,10,.5)';g.lineWidth=.8;g.beginPath();g.moveTo(x-2.2,y-8.4);g.lineTo(x-3.8,y-12.6);g.moveTo(x+2.2,y-8.4);g.lineTo(x+3.8,y-12.6);g.stroke();
  }else{
    // deer: pale tail patch, dark hoof tips, tacked corners
    g.fillStyle='#f6efdd';g.beginPath();g.ellipse(x,y+11,2.2,3.6,0,0,6.2832);g.fill();g.strokeStyle='rgba(60,36,14,.4)';g.lineWidth=.6;for(let k=-1;k<=1;k++){g.beginPath();g.moveTo(x+k*.9,y+8.6);g.lineTo(x+k*1.3,y+13.4);g.stroke()}
    g.fillStyle='#1c120a';for(const[hx,hy]of[[-12.4,13],[12.4,13],[-13.6,7],[13.6,7]]){g.beginPath();g.ellipse(x+hx,y+hy,1.5,1,0,0,6.2832);g.fill()}
    g.fillStyle='#1c120a';g.beginPath();g.ellipse(x,y-13,4.2,1.6,0,0,6.2832);g.fill();
  }
  g.fillStyle='#d8b068';for(const[tx,ty]of[[-5,-12.6],[5,-12.6]]){g.beginPath();g.arc(x+tx,y+ty,.9,0,6.2832);g.fill();g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+tx-.4,y+ty+.4,1,.5);g.fillStyle='#d8b068'}
}
function haPaddle(g,x,y){
  g.save();g.translate(x,y);g.rotate(-.8);
  HA.rect(g,-17,-1.6,24,3.2,HA.lg(g,0,-2,0,2,[[0,'#d8a064'],[1,'#8a5a30']]));g.fillStyle='#8a5a30';g.fillRect(-19,-3,3,6);HA.el(g,-19,0,2.6,3.6,'#b88048'); // grip
  g.fillStyle=HA.lg(g,0,-6,0,6,[[0,'#d4964e'],[.5,'#b87a3c'],[1,'#8a5a30']]);g.beginPath();g.moveTo(7,-1.6);g.quadraticCurveTo(10,-6.2,18,-6);g.quadraticCurveTo(25,-5.4,25,0);g.quadraticCurveTo(25,5.4,18,6);g.quadraticCurveTo(10,6.2,7,1.6);g.fill();g.strokeStyle='#3a2412';g.lineWidth=1;g.stroke();
  g.fillStyle='#a8342a';g.fillRect(12,-5.6,2.4,11.2);g.fillStyle='#e8d8b0';g.fillRect(15.4,-5.6,1.2,11.2);HA.grain(g,7,-5,18,10,'rgba(60,30,10,.25)',3);g.restore()
}
function haSkillets(g,x,y){
  HA.rect(g,x-22,y-15,44,3,'#4a2e1a','#2a1a0e');
  [[-14,9,'#1e1e20'],[3,7,'#2a2a2e'],[16,5,'#202024']].forEach(([dx,r,c],i)=>{const px=x+dx;HA.ln(g,[[px,y-13],[px,y-9]],'#2a2a2c',1.4);
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(px+1.5,y+r+2,r,r*.9,0,0,6.2832);g.fill();
    g.fillStyle=HA.lg(g,px-r,y-r,px+r,y+r,[[0,'#4a4a50'],[.5,c],[1,'#0e0e10']]);g.beginPath();g.arc(px,y+r-4,r,0,6.2832);g.fill();g.strokeStyle='#08080a';g.lineWidth=1;g.stroke();
    HA.el(g,px,y+r-4,r-2.4,r-2.4,'#14141a');HA.el(g,px-r*.35,y+r-4-r*.4,r*.28,r*.16,'rgba(255,255,255,.22)');
    g.fillStyle=c;g.fillRect(px-1.4,y-9,2.8,5);g.fillStyle='#08080a';g.beginPath();g.arc(px,y-8,.8,0,6.2832);g.fill()})
}
function haRifle(g,x,y){
  HA.rect(g,x-18,y+5,3,6,'#4a2e1a');HA.rect(g,x+16,y+5,3,6,'#4a2e1a');
  g.fillStyle=HA.lg(g,x-24,y,x-24,y+9,[[0,'#a8683a'],[.5,'#7a4624'],[1,'#4a2a14']]);g.beginPath();g.moveTo(x-26,y+1);g.lineTo(x-10,y+2);g.lineTo(x-8,y+7);g.lineTo(x-14,y+9);g.lineTo(x-24,y+10);g.quadraticCurveTo(x-28,y+5,x-26,y+1);g.fill();g.strokeStyle='#2a1608';g.lineWidth=.9;g.stroke();HA.grain(g,x-24,y+1,14,8,'rgba(30,14,4,.4)',3);
  HA.rect(g,x-10,y+1,16,5,HA.lg(g,0,y+1,0,y+6,[[0,'#d8b050'],[1,'#8a6a20']]),'#4a3410');HA.rect(g,x+6,y+2.5,24,2.6,HA.lg(g,0,y+2,0,y+5,[[0,'#6a7a90'],[.4,'#2e3644'],[1,'#10141a']]));HA.rect(g,x+6,y+6,18,2,'#3a3a44');
  g.fillStyle='#4a2e1a';g.fillRect(x+4,y+6,18,3);HA.ln(g,[[x-6,y+6],[x-5,y+10],[x-1,y+10],[x,y+6]],'#2a2a2e',1);HA.el(g,x+29,y+1.6,.8,.8,'#d8d8d8')
}
function haMap(g,x,y){
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x-17,y-11,36,27);HA.rect(g,x-19,y-14,38,28,'#4a2e1a','#2a180c');
  g.fillStyle=HA.lg(g,x-16,y-11,x+16,y+11,[[0,'#f0e2bc'],[1,'#d8c28a']]);g.fillRect(x-16,y-11,32,22);
  g.strokeStyle='rgba(120,90,40,.28)';g.lineWidth=.7;for(const t of[-5,5]){g.beginPath();g.moveTo(x+t,y-11);g.lineTo(x+t,y+11);g.stroke()}g.beginPath();g.moveTo(x-16,y);g.lineTo(x+16,y);g.stroke();
  HA.curve(g,[x-15,y+8],[x-4,y-9],[x+15,y+5],'#4a86b0',1.6);g.fillStyle='#5a8a46';for(let i=0;i<4;i++){g.beginPath();g.moveTo(x-12+i*7,y-3);g.lineTo(x-9+i*7,y-9);g.lineTo(x-6+i*7,y-3);g.fill()}
  g.strokeStyle='#a83a2a';g.lineWidth=1;g.setLineDash([2,1.5]);g.beginPath();g.moveTo(x-12,y+7);g.lineTo(x-2,y+2);g.lineTo(x+10,y+6);g.stroke();g.setLineDash([]);
  for(const[px,py]of[[x+4,y-4],[x-8,y+3]]){HA.el(g,px,py,1.7,1.7,'#d8302a');HA.el(g,px-.5,py-.5,.5,.5,'#fff')}g.fillStyle='#2a1c0e';g.font='4px sans-serif';g.fillText('N',x+11,y-6)
}
function haSign(g,x,y){
  HA.rect(g,x-1.5,y+3,3,12,'#6a4426');g.save();g.translate(x,y-1);g.rotate(Math.PI/4);g.fillStyle='#1c1c1c';g.fillRect(-13,-13,26,26);g.fillStyle=HA.lg(g,-12,-12,12,12,[[0,'#f6d450'],[1,'#d8a820']]);g.fillRect(-11.5,-11.5,23,23);g.strokeStyle='#161616';g.lineWidth=1.4;g.strokeRect(-9.5,-9.5,19,19);for(const[a,b]of[[-10,-10],[10,-10],[-10,10],[10,10]]){g.fillStyle='#888';g.fillRect(a-.8,b-.8,1.6,1.6)}g.restore();
  // a hairy walker
  g.fillStyle='#181818';g.beginPath();g.ellipse(x,y-4.5,3.2,4.2,0,0,6.2832);g.fill();g.beginPath();g.arc(x,y-9.8,2.5,0,6.2832);g.fill();HA.ln(g,[[x-3,y-6],[x-6,y+1]],'#181818',1.8);HA.ln(g,[[x+3,y-6],[x+5.5,y-1]],'#181818',1.8);HA.ln(g,[[x-1.4,y-1],[x-3,y+6]],'#181818',2.2);HA.ln(g,[[x+1.4,y-1],[x+3.4,y+6]],'#181818',2.2);g.fillStyle='#f6d450';g.fillRect(x-1.4,y-10.4,1,1);g.fillRect(x+.6,y-10.4,1,1)
}
function haChandelier(g,x,y){
  g.strokeStyle='#2a2a2c';g.lineWidth=1.4;g.beginPath();g.moveTo(x,0);g.lineTo(x,y+7);g.stroke();for(let i=0;i<5;i++){g.beginPath();g.arc(x,i*(y+7)/5+2,1.6,0,6.2832);g.stroke()}
  HA.el(g,x,y+8,4,3,'#3a3a3e');
  for(const s of[-1,1])for(const[k,sz,dy]of[[1,1,0],[2,.8,-1]]){/* antlers up and out */HA.antler(g,x+s*k*10-s*4,y+20+dy,s,.55*sz,2,'#e8dcc0','#c8b88a')}
  g.strokeStyle='#2a2a2c';g.lineWidth=2.4;g.beginPath();g.ellipse(x,y+20,31,7,0,0,6.2832);g.stroke();g.strokeStyle='#6a6a70';g.lineWidth=.8;g.beginPath();g.ellipse(x,y+19.4,31,7,0,.1,Math.PI-.1);g.stroke();
  const fl=Math.sin((typeof T!=='undefined'?T:0)*7)*.5;for(let i=0;i<6;i++){const a=i/6*6.2832+.5,cx=x+Math.cos(a)*31,cy=y+20+Math.sin(a)*7;HA.rect(g,cx-1.5,cy-8,3,7,'#f4ecd8','#c8b88a');g.fillStyle='rgba(255,210,100,.28)';g.beginPath();g.arc(cx,cy-11,5,0,6.2832);g.fill();g.fillStyle='#ffb040';g.beginPath();g.ellipse(cx,cy-10.6,1.5,2.6+fl*.3,0,0,6.2832);g.fill();g.fillStyle='#fff2b0';g.beginPath();g.ellipse(cx,cy-10,.7,1.4,0,0,6.2832);g.fill()}
}
function haFish(g,x,y,k){
  const H_=HOME_ITEMS[k]||{},[back,belly,acc,mark]=FART[H_.fish]||FART['Rainbow Trout'],rec=k.startsWith('Record');
  HA.rect(g,x-25,y-13,50,26,rec?'#c89a3a':'#5a3a22','#2a180c');HA.rect(g,x-23,y-11,46,22,rec?'#e8c868':'#7a5232');HA.grain(g,x-23,y-11,46,22,'rgba(0,0,0,.18)',5);
  const body=(rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-17,y);g.quadraticCurveTo(x-10,y-ry,x+6,y-ry*.9);g.quadraticCurveTo(x+14,y-ry*.4,x+16,y);g.quadraticCurveTo(x+14,y+ry*.4,x+6,y+ry*.9);g.quadraticCurveTo(x-10,y+ry,x-17,y);g.fill()};
  g.fillStyle='rgba(0,0,0,.2)';body(0,7,'rgba(0,0,0,.2)');
  // tail and fins
  g.fillStyle=back;g.beginPath();g.moveTo(x+14,y);g.lineTo(x+22,y-7);g.quadraticCurveTo(x+19,y,x+22,y+7);g.fill();g.beginPath();g.moveTo(x-4,y-6);g.lineTo(x+2,y-10);g.lineTo(x+7,y-6);g.fill();g.beginPath();g.moveTo(x-3,y+6);g.lineTo(x-6,y+10);g.lineTo(x+3,y+6);g.fill();
  body(0,7,back);g.fillStyle=belly;g.beginPath();g.moveTo(x-16,y+1);g.quadraticCurveTo(x-6,y+6.6,x+13,y+.8);g.quadraticCurveTo(x+5,y+3,x-16,y+1);g.fill();
  if(acc){g.fillStyle=acc;g.fillRect(x-12,y-.6,22,1.6)}if(mark){g.fillStyle='rgba(30,20,10,.5)';for(let i=0;i<8;i++)g.fillRect(x-10+i*3.2,y-4+(i%3),1.2,1.2)}
  g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=.7;for(let i=0;i<5;i++){g.beginPath();g.arc(x-6+i*4,y,5,-.8,.8);g.stroke()}
  HA.el(g,x-13,y-1.6,1.9,1.9,'#10100c');HA.el(g,x-13.4,y-2,.6,.6,'#fff');g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.8;g.beginPath();g.arc(x-8.4,y,4.8,-1.2,1.2);g.stroke();HA.ln(g,[[x-17,y+1],[x-12,y+2]],'rgba(0,0,0,.5)',.8);
  if(rec){g.fillStyle='#fff3c0';g.fillRect(x-9,y+11.6,18,1.4)}
}

/* ---------- floor: furniture ---------- */
function haRocker(g,x,y){
  HA.shadow(g,x,y+3,22);const W='#8a5a32',D='#4a2c16',L='#b07844';
  // back slats and posts
  for(const dx of[-12,12])HA.ln(g,[[x+dx,y-52],[x+dx*.9,y-15]],D,5.4),HA.ln(g,[[x+dx,y-52],[x+dx*.9,y-15]],W,3.6);
  for(let i=0;i<4;i++)HA.rect(g,x-11,y-48+i*8,22,5,HA.lg(g,0,y-48+i*8,0,y-43+i*8,[[0,L],[1,W]]),D);
  HA.el(g,x-12,y-53,3.2,3.2,L);HA.el(g,x+12,y-53,3.2,3.2,L);
  // seat with cushion, arms, front legs, curved rockers
  HA.rect(g,x-14,y-16,28,5,W,D);g.fillStyle='#b43a30';g.beginPath();g.moveTo(x-13,y-16);g.quadraticCurveTo(x,y-22,x+13,y-16);g.lineTo(x+12,y-12);g.lineTo(x-12,y-12);g.fill();g.strokeStyle='#7a1e18';g.lineWidth=.8;g.stroke();g.strokeStyle='rgba(255,255,255,.25)';g.setLineDash([2,2]);g.beginPath();g.moveTo(x-10,y-17);g.lineTo(x+10,y-17);g.stroke();g.setLineDash([]);
  for(const dx of[-14,14]){HA.ln(g,[[x+dx,y-34],[x+dx*1.05,y-14]],D,4);HA.ln(g,[[x+dx*1.05,y-34],[x+dx*1.25,y-32]],W,3);HA.ln(g,[[x+dx*.9,y-11],[x+dx*.9,y-2]],D,4)}
  g.strokeStyle=D;g.lineWidth=4.6;g.lineCap='round';g.beginPath();g.moveTo(x-26,y-1);g.quadraticCurveTo(x,y+9,x+26,y-1);g.stroke();g.strokeStyle=L;g.lineWidth=2.4;g.beginPath();g.moveTo(x-26,y-1.6);g.quadraticCurveTo(x,y+8,x+26,y-1.6);g.stroke()
}
function haBench(g,x,y){
  HA.shadow(g,x,y+1,32);
  for(const dx of[-24,24]){g.fillStyle=HA.lg(g,x+dx-3,0,x+dx+3,0,[[0,'#7a4a28'],[1,'#4a2c16']]);g.beginPath();g.moveTo(x+dx-3,y-8);g.lineTo(x+dx+3,y-8);g.lineTo(x+dx+5,y);g.lineTo(x+dx-5,y);g.fill();g.strokeStyle='#2a180c';g.lineWidth=.8;g.stroke()}
  for(let i=0;i<3;i++){HA.rect(g,x-31,y-17+i*3.6,62,3.4,HA.lg(g,0,y-17+i*3.6,0,y-13.6+i*3.6,[[0,'#c88a50'],[1,'#8a5a30']]),'#4a2c16')}HA.grain(g,x-31,y-17,62,11,'rgba(60,30,10,.25)',3);HA.ln(g,[[x-20,y-8],[x-20,y-4]],'#2a2a2c',1.4);HA.ln(g,[[x+20,y-8],[x+20,y-4]],'#2a2a2c',1.4);HA.rect(g,x-24,y-4,48,2.4,'#6a4426')
}
function haLogSet(g,x,y){
  HA.shadow(g,x,y+2,46);
  const log=(cx,w,top,bot)=>{g.fillStyle=HA.lg(g,cx-w/2,0,cx+w/2,0,[[0,'#6a4426'],[.35,'#b07844'],[1,'#5a3820']]);g.fillRect(cx-w/2,top,w,bot-top);g.strokeStyle='#2a180c';g.lineWidth=.9;g.strokeRect(cx-w/2+.5,top+.5,w-1,bot-top-1);g.strokeStyle='rgba(30,14,4,.3)';for(let yy=top+4;yy<bot;yy+=7){g.beginPath();g.moveTo(cx-w/2+1,yy);g.lineTo(cx+w/2-1,yy+1);g.stroke()}};
  // a chair of whole logs: back posts, seat rail, plaid cushion
  log(x-33,8,y-38,y);log(x-10,8,y-38,y);HA.rect(g,x-35,y-31,28,6,'#8a5a32','#2a180c');HA.rect(g,x-35,y-23,28,5,'#7a4a28','#2a180c');
  log(x-24,34,y-16,y-8);for(const dx of[-31,-12])log(x+dx,7,y-9,y);g.fillStyle='#b43a30';g.fillRect(x-38,y-20,32,5);g.fillStyle='#e8d8b8';for(let i=0;i<5;i++)g.fillRect(x-36+i*6,y-20,1,5);g.fillStyle='#1c1c1c';
  // matching table
  HA.rect(g,x+2,y-18,40,5,HA.lg(g,0,y-18,0,y-13,[[0,'#c88a50'],[1,'#8a5a30']]),'#2a180c');HA.grain(g,x+2,y-18,40,5,'rgba(60,30,10,.3)',2);for(const dx of[8,36])log(x+dx,6,y-13,y);HA.rect(g,x+9,y-6,28,3,'#6a4426');HA.el(g,x+22,y-20,4,1.6,'#e8dcc0');HA.rect(g,x+21,y-27,2,7,'#d8302a')
}
function haShelf(g,x,y){
  HA.shadow(g,x,y+1,24);HA.rect(g,x-21,y-60,42,61,'#5a3a22','#2a180c');HA.rect(g,x-18,y-57,36,55,'#2a180c');
  const cols=['#a83a3a','#3a6a9a','#d8b060','#4a7a3a','#7a3a8a','#c8682a','#2a5a5a','#8a2a3a'];
  for(let r=0;r<4;r++){const by=y-57+r*14;HA.rect(g,x-19,by+13,38,2.4,HA.lg(g,0,by+13,0,by+15,[[0,'#8a5a32'],[1,'#4a2c16']]));
    if(r===2){HA.rect(g,x-16,by+5,9,8,'#7a5a3a','#3a2412');HA.el(g,x+4,by+8,4,5,'#e8dcc0');HA.rect(g,x+9,by+2,6,11,'#8a6a42','#3a2412');HA.rect(g,x+10.5,by-1,3,3,'#d8302a');continue}
    let px=x-17;for(let b=0;b<8&&px<x+16;b++){const w=2.4+(b*7+r*3)%3,h=9+(b*5+r)%4;g.fillStyle=cols[(b+r*3)%8];g.fillRect(px,by+13-h,w,h);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(px,by+13-h,.8,h);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(px+w-.7,by+13-h,.7,h);g.fillStyle='#e8d8a8';g.fillRect(px+.6,by+13-h+2,w-1.2,.8);px+=w+.5}}
}
function haCouch(g,x,y){
  HA.shadow(g,x,y+1,48);const H='#9a6a3a',L='#c89a64',D='#5a3a1c';
  HA.rect(g,x-38,y-34,76,22,HA.lg(g,0,y-34,0,y-12,[[0,L],[1,H]]),D);for(let i=0;i<3;i++){const px=x-36+i*25;g.fillStyle='rgba(0,0,0,.14)';g.fillRect(px+23,y-33,1,20);HA.el(g,px+11,y-24,3,2,D)}
  for(const s of[-1,1]){g.fillStyle=HA.lg(g,x+s*38-6,0,x+s*38+6,0,[[0,H],[1,D]]);g.beginPath();g.moveTo(x+s*36,y-26);g.quadraticCurveTo(x+s*46,y-30,x+s*46,y-18);g.lineTo(x+s*46,y-2);g.lineTo(x+s*34,y-2);g.lineTo(x+s*34,y-26);g.fill();g.strokeStyle='#2a180c';g.lineWidth=.9;g.stroke();HA.hairs(g,x+s*40,y-14,5,10,10,'rgba(60,30,10,.35)',3)}
  HA.rect(g,x-34,y-16,68,12,HA.lg(g,0,y-16,0,y-4,[[0,'#d8a870'],[1,'#a06c3c']]),D);g.strokeStyle='rgba(60,30,10,.45)';g.lineWidth=.8;g.beginPath();g.moveTo(x-11,y-16);g.lineTo(x-11,y-4);g.moveTo(x+11,y-16);g.lineTo(x+11,y-4);g.stroke();HA.hairs(g,x,y-10,30,4,34,'rgba(70,40,14,.3)',3);
  // plaid throw over one arm, a pillow
  g.fillStyle='#b43a30';g.beginPath();g.moveTo(x+14,y-17);g.lineTo(x+30,y-17);g.lineTo(x+30,y-5);g.lineTo(x+14,y-5);g.fill();g.strokeStyle='#3a1a14';g.lineWidth=1;for(let i=0;i<4;i++){g.beginPath();g.moveTo(x+14+i*4,y-17);g.lineTo(x+14+i*4,y-5);g.stroke()}g.beginPath();g.moveTo(x+14,y-11);g.lineTo(x+30,y-11);g.stroke();
  g.fillStyle='#3a5a3a';g.beginPath();g.moveTo(x-30,y-17);g.lineTo(x-18,y-18);g.lineTo(x-17,y-8);g.lineTo(x-29,y-7);g.fill();g.strokeStyle='#e8dcc0';g.lineWidth=.8;g.strokeRect(x-28,y-16,9,7);
  for(const dx of[-40,38])HA.rect(g,x+dx,y-2,5,4,'#2a180c')
}
function haTable(g,x,y){
  HA.shadow(g,x,y+1,46);
  for(const s of[-1,1]){HA.rect(g,x+s*40-4,y-24,8,24,HA.lg(g,x+s*40-4,0,x+s*40+4,0,[[0,'#8a5a32'],[1,'#4a2c16']]),'#2a180c');HA.rect(g,x+s*40-6,y-24,12,3,'#9a6a3a','#2a180c')}
  for(const dx of[-26,26]){g.strokeStyle='#4a2c16';g.lineWidth=4.5;g.beginPath();g.moveTo(x+dx-3,y);g.lineTo(x+dx+3,y-18);g.stroke();g.beginPath();g.moveTo(x+dx+3,y);g.lineTo(x+dx-3,y-18);g.stroke()}
  for(let i=0;i<3;i++)HA.rect(g,x-32,y-26+i*3,64,3.2,HA.lg(g,0,y-26+i*3,0,y-22.8+i*3,[[0,'#c8905a'],[1,'#8a5a30']]),'#4a2c16');HA.grain(g,x-32,y-26,64,9,'rgba(60,30,10,.25)',3);HA.rect(g,x-31,y-17,62,3,'#6a4426');
  HA.el(g,x-12,y-28,6,1.8,'#efe6d2');HA.el(g,x-12,y-28.6,3.8,1,'#d8cfb8');HA.el(g,x+14,y-28,5,1.6,'#6a7a8a');HA.rect(g,x+3,y-37,3,9,'#f4ecd8','#c8b88a');g.fillStyle='rgba(255,210,100,.3)';g.beginPath();g.arc(x+4.5,y-40,5,0,6.2832);g.fill();g.fillStyle='#ffb040';g.beginPath();g.ellipse(x+4.5,y-40,1.3,2.4,0,0,6.2832);g.fill()
}
function haChainsawBear(g,x,y){
  HA.shadow(g,x,y+3,18);HA.rect(g,x-15,y-2,30,6,'#6a4426','#2a180c');
  const c='#8a5a32',h='#b07844',d='#4a2c16';
  g.fillStyle=HA.lg(g,x-14,0,x+14,0,[[0,d],[.4,h],[1,d]]);g.beginPath();g.moveTo(x-12,y-1);g.quadraticCurveTo(x-16,y-22,x-8,y-34);g.lineTo(x+8,y-34);g.quadraticCurveTo(x+16,y-22,x+12,y-1);g.fill();g.strokeStyle='#2a180c';g.lineWidth=1;g.stroke();
  // arms holding a fish, head with ears and snout
  g.fillStyle=c;g.beginPath();g.ellipse(x-13,y-20,4,10,.2,0,6.2832);g.fill();g.beginPath();g.ellipse(x+13,y-20,4,10,-.2,0,6.2832);g.fill();g.stroke();
  g.fillStyle='#5a9ab0';g.beginPath();g.ellipse(x,y-14,9,3.4,.15,0,6.2832);g.fill();g.fillStyle='#d8dcdc';g.beginPath();g.ellipse(x,y-12.5,7,1.4,.15,0,6.2832);g.fill();g.fillStyle='#5a9ab0';g.beginPath();g.moveTo(x+8,y-14);g.lineTo(x+13,y-17);g.lineTo(x+12,y-11);g.fill();
  HA.el(g,x,y-40,10,9,c);g.stroke();for(const s of[-1,1]){HA.el(g,x+s*8,y-47,3.8,3.8,c);HA.el(g,x+s*8,y-47,1.8,1.8,'#4a2c16')}HA.el(g,x,y-37,5,4,h);HA.el(g,x,y-39,2,1.4,'#1c1008');HA.ln(g,[[x,y-37.6],[x,y-35]],'#1c1008',.8);HA.ln(g,[[x-2.5,y-35],[x,y-34],[x+2.5,y-35]],'#1c1008',.8);for(const s of[-1,1]){HA.el(g,x+s*4,y-42,1.2,1.2,'#1c1008')}
  g.strokeStyle='rgba(30,14,4,.45)';g.lineWidth=.8;for(let i=0;i<10;i++){const yy=y-30+i*3;g.beginPath();g.moveTo(x-9+(i%3),yy);g.lineTo(x-6+(i%3),yy+2);g.moveTo(x+4+(i%2)*2,yy+1);g.lineTo(x+8,yy+3);g.stroke()}
}
function haBigfoot(g,x,y){
  HA.shadow(g,x,y+3,18);HA.rect(g,x-16,y-2,32,6,'#6a4426','#2a180c');
  const d='#3a2416',m='#5a3a22',l='#7a4e30';
  g.fillStyle=HA.lg(g,x-14,0,x+14,0,[[0,d],[.4,m],[1,d]]);g.beginPath();g.moveTo(x-9,y-1);g.lineTo(x-11,y-24);g.quadraticCurveTo(x-17,y-34,x-12,y-50);g.lineTo(x+12,y-50);g.quadraticCurveTo(x+17,y-34,x+11,y-24);g.lineTo(x+9,y-1);g.fill();g.strokeStyle='#1c1008';g.lineWidth=1;g.stroke();
  g.beginPath();g.moveTo(x-12,y-48);g.quadraticCurveTo(x-18,y-34,x-15,y-22);g.lineTo(x-20,y-12);g.lineTo(x-14,y-12);g.lineTo(x-10,y-26);g.fill();g.stroke();g.beginPath();g.moveTo(x+12,y-48);g.quadraticCurveTo(x+18,y-34,x+15,y-22);g.lineTo(x+20,y-12);g.lineTo(x+14,y-12);g.lineTo(x+10,y-26);g.fill();g.stroke();
  HA.el(g,x,y-60,9,10,m);g.stroke();HA.el(g,x,y-65,7,4,d);HA.el(g,x,y-57,5.4,6,l);for(const s of[-1,1]){HA.el(g,x+s*3.4,y-61.4,1.6,1.1,'#10100c');HA.el(g,x+s*3.4,y-61.6,.5,.5,'#ffb040')}HA.el(g,x,y-57.6,2,1.1,'#10100c');HA.ln(g,[[x-2.4,y-54],[x+2.4,y-54]],'#10100c',1);
  g.strokeStyle='rgba(20,10,4,.55)';g.lineWidth=.9;for(let i=0;i<14;i++){const yy=y-47+i*3.2,xx=x-8+(i*5)%16;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+1.6,yy+3);g.stroke()}
  for(const s of[-1,1]){HA.rect(g,x+s*9-4,y-3,8,4,m,'#1c1008')}
}
function haFern(g,x,y){
  HA.shadow(g,x,y+1,13);g.fillStyle=HA.lg(g,x-10,0,x+10,0,[[0,'#c8683a'],[.5,'#a8502a'],[1,'#7a3a1e']]);g.beginPath();g.moveTo(x-10,y-13);g.lineTo(x+10,y-13);g.lineTo(x+7,y);g.lineTo(x-7,y);g.fill();g.strokeStyle='#4a2210';g.lineWidth=1;g.stroke();HA.rect(g,x-11,y-16,22,4,'#b8582e','#4a2210');HA.el(g,x,y-15,9,1.6,'#2a1a10');
  const greens=['#2e6a30','#3f7a3a','#58963f'];for(let i=0;i<11;i++){const a=-Math.PI/2+(i-5)*.28,len=18+(i%3)*4,ex=x+Math.cos(a)*len,ey=y-15+Math.sin(a)*len*.9;g.strokeStyle=greens[i%3];g.lineWidth=1.6;g.beginPath();g.moveTo(x,y-15);g.quadraticCurveTo(x+Math.cos(a)*len*.5,y-15+Math.sin(a)*len*.9-6,ex,ey+3);g.stroke();for(let k=1;k<7;k++){const t=k/7,px=x+(ex-x)*t+Math.cos(a+1.6)*0,py=y-15+(ey+3-(y-15))*t-Math.sin(t*3.1)*4;g.fillStyle=greens[(i+k)%3];g.beginPath();g.ellipse(px+3,py,3,1,.6,0,6.2832);g.fill();g.beginPath();g.ellipse(px-3,py,3,1,-.6,0,6.2832);g.fill()}}
}
function haLamp(g,x,y){
  const fl=Math.sin((typeof T!=='undefined'?T:0)*6)*.4;g.fillStyle='rgba(255,210,110,.28)';g.beginPath();g.arc(x,y-2,17,0,6.2832);g.fill();g.fillStyle='rgba(255,210,110,.2)';g.beginPath();g.arc(x,y-2,11,0,6.2832);g.fill();
  HA.ln(g,[[x-5,y-8],[x-8,y-14],[x+8,y-14],[x+5,y-8]],'#6a4a20',1);HA.rect(g,x-6,y+5,12,5,HA.lg(g,0,y+5,0,y+10,[[0,'#c89a40'],[1,'#7a5a1c']]),'#3a2808');HA.rect(g,x-5,y-10,10,3,'#8a6a2a');
  g.fillStyle='rgba(230,244,246,.5)';g.beginPath();g.moveTo(x-4,y-8);g.quadraticCurveTo(x-8,y,x-5,y+5);g.lineTo(x+5,y+5);g.quadraticCurveTo(x+8,y,x+4,y-8);g.fill();g.strokeStyle='rgba(255,255,255,.65)';g.lineWidth=.8;g.stroke();HA.rect(g,x-.6,y-2,1.2,7,'#3a2808');
  g.fillStyle='#ffb040';g.beginPath();g.ellipse(x,y-1,2.2,4+fl,0,0,6.2832);g.fill();g.fillStyle='#fff2b0';g.beginPath();g.ellipse(x,y,1,2.4,0,0,6.2832);g.fill();HA.ln(g,[[x-3,y-15],[x,y-19],[x+3,y-15]],'#6a4a20',1.2)
}
function haBird(g,x,y){
  HA.rect(g,x-10,y+8,20,3,HA.lg(g,0,y+8,0,y+11,[[0,'#8a5a32'],[1,'#4a2c16']]),'#2a180c');
  g.fillStyle=HA.lg(g,x-9,y-6,x+9,y+8,[[0,'#3a3a42'],[1,'#1a1a20']]);g.beginPath();g.moveTo(x-10,y+5);g.quadraticCurveTo(x-6,y-3,x+4,y-1);g.quadraticCurveTo(x+8,y-8,x+7,y-10);g.lineTo(x+9,y-10);g.lineTo(x+13,y-7);g.lineTo(x+8,y-6);g.quadraticCurveTo(x+9,y,x+7,y+4);g.quadraticCurveTo(x-1,y+9,x-10,y+5);g.fill();g.strokeStyle='#08080a';g.lineWidth=.8;g.stroke();
  g.fillStyle='#e8e8e4';for(let i=0;i<6;i++)g.fillRect(x-6+i*2.2,y-1+(i%2),1,1);HA.el(g,x+8,y-5.6,1,1,'#c8302a');g.strokeStyle='#e8e8e4';g.lineWidth=.9;g.beginPath();g.moveTo(x+4,y-4);g.lineTo(x+7,y-3);g.stroke();HA.ln(g,[[x-10,y+5],[x-14,y+7]],'#1a1a20',2)
}
function haAgaric(g,x,y){HA.shadow(g,x,y+9,6);HA.rect(g,x-2,y+1,4,9,HA.lg(g,x-2,0,x+2,0,[[0,'#fff8e8'],[1,'#d8cfb8']]));HA.rect(g,x-3,y+2,6,1.4,'#e8dcc0');g.fillStyle=HA.lg(g,x,y-5,x,y+4,[[0,'#e8402a'],[1,'#a82018']]);g.beginPath();g.ellipse(x,y+1,8,5.4,0,Math.PI,0);g.fill();g.fillRect(x-8,y+.5,16,1.4);g.fillStyle='#fff';for(const[dx,dy,r]of[[-3.6,-1.6,1.3],[2,-2.6,1.5],[4.6,-.4,1],[-.6,.2,1]]){g.beginPath();g.arc(x+dx,y+dy,r,0,6.2832);g.fill()}}
function haPie(g,x,y){HA.shadow(g,x,y+9,12);g.fillStyle='#c8904a';g.beginPath();g.moveTo(x-12,y+3);g.lineTo(x-9,y+9);g.lineTo(x+9,y+9);g.lineTo(x+12,y+3);g.fill();g.strokeStyle='#7a4a20';g.lineWidth=.9;g.stroke();g.strokeStyle='#e8c070';g.lineWidth=1;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*4.4,y+3.4);g.lineTo(x+i*3.8,y+8.6);g.stroke()}HA.el(g,x,y+3,12,4.4,'#c8904a');HA.el(g,x,y+2.6,9.4,3,HA.lg(g,x,y,x,y+5,[[0,'#6b5ab0'],[1,'#3a2e7a']]));for(const[dx,dy]of[[-4,2],[0,3.4],[4,2.2],[-1.6,.8]])HA.el(g,x+dx,y+dy,1.2,1,'#8a7ad0');for(let i=0;i<8;i++){HA.el(g,x-11+i*3.1,y+3.4,1.6,1.1,'#d8a458')}g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<3;i++){g.beginPath();g.ellipse(x-3+i*3,y-8-i*2,1.6,3.2,.3,0,6.2832);g.fill()}}
function haPhoto(g,x,y){HA.rect(g,x-9,y-7,18,18,'#faf6ea','#cfc6ae');HA.rect(g,x-7,y-5,14,11,'#3a4a3a');g.fillStyle='#4a5e44';g.fillRect(x-7,y+1,14,5);g.fillStyle='#2a3a2a';for(const px of[-5,-1,4]){g.beginPath();g.moveTo(x+px,y+1);g.lineTo(x+px+2,y-5);g.lineTo(x+px+4,y+1);g.fill()}g.fillStyle='#10100c';g.beginPath();g.ellipse(x+.5,y+1,1.8,3.6,0,0,6.2832);g.fill();g.beginPath();g.arc(x+.5,y-2.8,1.3,0,6.2832);g.fill();g.fillStyle='#e8c030';g.font='3px monospace';g.fillText('05:12',x-6.5,y+5.2);g.strokeStyle='rgba(0,0,0,.12)';g.strokeRect(x-8.5,y-6.5,17,17)}
function haStick(g,x,y){
  g.strokeStyle='#3a2412';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x-6,y+8);g.bezierCurveTo(x-8,y-10,x+8,y-20,x+4,y-44);g.stroke();g.strokeStyle='#9a6a3a';g.lineWidth=3.2;g.stroke();g.strokeStyle='rgba(255,230,180,.3)';g.lineWidth=.9;g.beginPath();g.moveTo(x-7,y+4);g.bezierCurveTo(x-9,y-10,x+6,y-20,x+3,y-42);g.stroke();
  HA.rect(g,x-3,y-34,8,10,'#5a3a22');g.strokeStyle='#8a5a32';g.lineWidth=.8;for(let i=0;i<4;i++){g.beginPath();g.moveTo(x-3,y-34+i*2.6);g.lineTo(x+5,y-32+i*2.6);g.stroke()}
  HA.ln(g,[[x+4,y-44],[x+8,y-47],[x+10,y-44]],'#9a6a3a',3);HA.el(g,x-6,y+8.4,2.6,1.1,'#2a2a2c');g.strokeStyle='#d8302a';g.lineWidth=1.4;g.beginPath();g.moveTo(x+4,y-44);g.lineTo(x+4,y-40);g.stroke();HA.el(g,x+4,y-38.6,1.7,1.7,'#e8c030')
}

/* ---------- new rustic things you can order from the catalog ---------- */
function haSnowshoes(g,x,y){
  for(const s of[-1,1]){g.save();g.translate(x+s*7,y);g.rotate(s*.2);g.strokeStyle='#3a2412';g.lineWidth=3.6;g.beginPath();g.ellipse(0,0,7,15,0,0,6.2832);g.stroke();g.strokeStyle='#c89a60';g.lineWidth=2;g.stroke();g.strokeStyle='rgba(240,230,200,.75)';g.lineWidth=.7;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(-6,i*3);g.lineTo(6,i*3);g.stroke()}for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*2.6,-13);g.lineTo(i*2.6,13);g.stroke()}g.fillStyle='#5a3a22';g.fillRect(-4,-1,8,4);g.fillStyle='#a8342a';g.fillRect(-4,-1,8,1.2);g.strokeStyle='#3a2412';g.lineWidth=2.2;g.beginPath();g.moveTo(0,15);g.lineTo(0,19);g.stroke();g.restore()}
}
function haWheel(g,x,y){
  g.strokeStyle='#2a180c';g.lineWidth=7;g.beginPath();g.arc(x,y,15,0,6.2832);g.stroke();g.strokeStyle=HA.lg(g,x-15,y-15,x+15,y+15,[[0,'#c8905a'],[1,'#7a4a28']]);g.lineWidth=4.8;g.stroke();g.strokeStyle='#4a4a50';g.lineWidth=1;g.beginPath();g.arc(x,y,17.6,0,6.2832);g.stroke();
  for(let i=0;i<12;i++){const a=i/12*6.2832;HA.ln(g,[[x+Math.cos(a)*4,y+Math.sin(a)*4],[x+Math.cos(a)*13,y+Math.sin(a)*13]],'#2a180c',2.8);HA.ln(g,[[x+Math.cos(a)*4,y+Math.sin(a)*4],[x+Math.cos(a)*13,y+Math.sin(a)*13]],'#b8824a',1.6)}
  HA.el(g,x,y,5,5,'#3a3a40');HA.el(g,x,y,3.2,3.2,'#6a6a72');HA.el(g,x-.8,y-.8,1,1,'#fff')
}
function haQuilt(g,x,y){
  HA.rect(g,x-17,y-15,34,30,'#e8dcc0','#4a2c16');const cs=['#a83a3a','#3a6a9a','#e8c060','#5a8a46','#f0e8d0','#8a4a8a'];
  for(let r=0;r<5;r++)for(let c=0;c<5;c++){g.fillStyle=cs[(r*2+c*3+(r&c))%6];g.fillRect(x-15+c*6,y-13+r*5.6,5.4,5);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(x-15+c*6,y-13+r*5.6,5.4,1)}
  g.strokeStyle='rgba(60,30,10,.4)';g.lineWidth=.6;g.setLineDash([1.4,1.4]);g.strokeRect(x-14.5,y-12.5,29,26);g.setLineDash([]);HA.rect(g,x-19,y-17,38,2.4,'#5a3a22');HA.el(g,x-19,y-16,1.6,1.6,'#3a2412');HA.el(g,x+19,y-16,1.6,1.6,'#3a2412')
}
function haStove(g,x,y){
  HA.shadow(g,x,y+1,22);for(const dx of[-12,12])HA.rect(g,x+dx-2,y-6,4,7,'#14141a');HA.rect(g,x-15,y-10,30,4,'#1a1a1e');
  g.fillStyle=HA.lg(g,x-16,0,x+16,0,[[0,'#1a1a1e'],[.35,'#4a4a52'],[1,'#141418']]);g.beginPath();g.ellipse(x,y-28,15,24,0,0,6.2832);g.fill();g.strokeStyle='#08080a';g.lineWidth=1;g.stroke();
  HA.rect(g,x-8,y-36,16,14,'#0e0e10','#3a3a42');const fl=Math.sin((typeof T!=='undefined'?T:0)*8);g.fillStyle='#e8601a';g.beginPath();g.moveTo(x-5,y-23);g.lineTo(x-2,y-31+fl);g.lineTo(x+1,y-26);g.lineTo(x+4,y-32-fl);g.lineTo(x+6,y-23);g.fill();g.fillStyle='#ffc050';g.beginPath();g.moveTo(x-2,y-23);g.lineTo(x,y-28);g.lineTo(x+3,y-23);g.fill();
  HA.rect(g,x-10,y-50,20,5,'#1a1a1e','#3a3a42');HA.rect(g,x-4,y-80,8,30,HA.lg(g,x-4,0,x+4,0,[[0,'#14141a'],[.4,'#4a4a52'],[1,'#14141a']]),'#08080a');HA.rect(g,x-5.5,y-60,11,2.4,'#2a2a30');HA.el(g,x,y-17,2.4,2.4,'#a8342a')
}
function haLampAntler(g,x,y){
  HA.rect(g,x-8,y+6,16,4,HA.lg(g,0,y+6,0,y+10,[[0,'#8a5a32'],[1,'#4a2c16']]),'#2a180c');
  HA.antler(g,x-3,y+6,-1,.5,2,'#efe4c8','#c8b88a');HA.antler(g,x+3,y+6,1,.5,2,'#efe4c8','#c8b88a');
  g.fillStyle='rgba(255,220,140,.3)';g.beginPath();g.arc(x,y-8,14,0,6.2832);g.fill();g.fillStyle=HA.lg(g,x-9,0,x+9,0,[[0,'#d8b878'],[.5,'#fff0c0'],[1,'#c8a868']]);g.beginPath();g.moveTo(x-5,y-2);g.lineTo(x+5,y-2);g.lineTo(x+10,y-13);g.lineTo(x-10,y-13);g.fill();g.strokeStyle='#8a6a3a';g.lineWidth=.9;g.stroke();HA.rect(g,x-1,y-2,2,9,'#6a4a20')
}
function haNet(g,x,y){
  g.strokeStyle='#5a3a22';g.lineWidth=2.6;g.beginPath();g.ellipse(x,y-6,13,10,0,0,6.2832);g.stroke();g.strokeStyle='#a8743e';g.lineWidth=1.4;g.stroke();HA.ln(g,[[x,y+4],[x,y+17]],'#5a3a22',3.2);HA.ln(g,[[x,y+4],[x,y+17]],'#a8743e',1.8);
  g.strokeStyle='rgba(230,220,190,.85)';g.lineWidth=.7;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(x+i*3.4,y-15);g.quadraticCurveTo(x+i*3.8,y-6,x+i*2.4,y+2);g.stroke()}for(let j=0;j<5;j++){g.beginPath();g.moveTo(x-12+Math.abs(j-2)*2.2,y-12+j*3.4);g.quadraticCurveTo(x,y-9+j*3.4,x+12-Math.abs(j-2)*2.2,y-12+j*3.4);g.stroke()}
  HA.el(g,x-4,y-4,2.2,1.2,'#7ab0c8');HA.el(g,x+4,y-7,2,1.1,'#c8702a')
}
function haWool(g,x,y){ // folded plaid wool blanket draped on a rack
  HA.rect(g,x-19,y-14,3,28,'#5a3a22');HA.rect(g,x+16,y-14,3,28,'#5a3a22');HA.rect(g,x-17,y-12,34,3,'#6a4426');
  g.fillStyle='#b43a30';g.beginPath();g.moveTo(x-17,y-11);g.lineTo(x+17,y-11);g.lineTo(x+15,y+13);g.lineTo(x-15,y+13);g.fill();g.fillStyle='rgba(20,10,10,.55)';for(let i=0;i<6;i++)g.fillRect(x-14+i*5.6,y-9,1.8,21);for(let j=0;j<5;j++)g.fillRect(x-16,y-6+j*4.4,32,1.6);g.fillStyle='rgba(240,230,200,.5)';g.fillRect(x-16,y+1,32,.9);g.fillStyle='#e8dcc0';for(let i=0;i<8;i++)g.fillRect(x-14+i*4,y+13,1.2,3)
}

/* ---------- plug it in ---------- */
Object.assign(HOME_ITEMS,{
  'Snowshoes':{slot:'wall',c:3},'Wagon Wheel':{slot:'wall',c:3},'Patchwork Quilt':{slot:'wall',c:4},'Fishing Net':{slot:'wall',c:2},'Antler Lamp':{slot:'shelf',c:4},'Wool Blanket Rack':{slot:'furn',c:4},'Potbelly Stove':{slot:'furn',c:7}
});
for(const[n,pr]of[['Snowshoes',55],['Wagon Wheel',70],['Patchwork Quilt',90],['Fishing Net',45],['Antler Lamp',110],['Wool Blanket Rack',85],['Potbelly Stove',220]]){if(!CATALOG.some(c=>c[0]===n))CATALOG.push([n,pr]);ITEMS[n]=Object.assign(ITEMS[n]||{},{sell:Math.round(pr*.5)})}
const HA_DRAW={
  'Buck Head':(g,x,y)=>haHead(g,x,y,0),'Bull Elk Head':(g,x,y)=>haHead(g,x,y,1),'Elk Shed':(g,x,y)=>haShed(g,x,y,1),'Deer Shed':(g,x,y)=>haShed(g,x,y,0),
  'Cougar Pelt':(g,x,y)=>haPelt(g,x,y,1),'Deer Hide':(g,x,y)=>haPelt(g,x,y,0),'Canoe Paddle':haPaddle,'Cast-Iron Skillets':haSkillets,'Antique Rifle':haRifle,'Old County Map':haMap,'Bigfoot Crossing Sign':haSign,
  'Antler Chandelier':haChandelier,'Rocking Chair':haRocker,'Cedar Bench':haBench,'Log Furniture Set':haLogSet,'Bookshelf':haShelf,'Elk-Hide Couch':haCouch,'Dining Table':haTable,
  'Chainsaw Bear':haChainsawBear,'Bigfoot Carving':haBigfoot,'Potted Fern':haFern,'Hurricane Lamp':haLamp,'Carved Bird':haBird,'Fly Agaric':haAgaric,'Huckleberry Pie':haPie,'Trail Cam Photo':haPhoto,'Walking Stick':haStick,
  'Snowshoes':haSnowshoes,'Wagon Wheel':haWheel,'Patchwork Quilt':haQuilt,'Potbelly Stove':haStove,'Antler Lamp':haLampAntler,'Fishing Net':haNet,'Wool Blanket Rack':haWool
};
const _drawHomeItem0=drawHomeItem;
drawHomeItem=function(g,k,x,y,room){
  if(HOME_ITEMS[k]&&HOME_ITEMS[k].fish&&typeof FART!=='undefined')return haFish(g,x,y,k);
  const f=HA_DRAW[k];if(f)return f(g,x,y);
  return _drawHomeItem0(g,k,x,y,room)};
const _drawDecor0=drawDecor;
drawDecor=function(g,k,x,y){const f=HA_DRAW[k];if(f)return f(g,x,y);return _drawDecor0(g,k,x,y)};

/* ---------- rugs: thick pile, lit from the upper left ---------- */
function haPile(g,path,x,y,col,o={}){ // fill a hide shape with a lit gradient, directional fur strokes, a thick edge and a rim light
  g.save();g.translate(x,y);g.scale(1,o.sy||.5);
  g.save();g.translate(1.5,5);g.fillStyle='rgba(0,0,0,.34)';path(2);g.fill();g.restore();       // cast shadow
  g.save();g.translate(0,2.6);g.fillStyle=col[3];path(0);g.fill();g.restore();                   // pile thickness
  g.fillStyle=HA.lg(g,-40,-30,40,34,[[0,col[0]],[.5,col[1]],[1,col[2]]]);path(0);g.fill();
  g.save();path(0);g.clip();let sd=7;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;g.lineCap='round';
  for(let i=0;i<(o.n||320);i++){const a=rnd()*6.2832,r=Math.sqrt(rnd()),px=Math.cos(a)*r*(o.rx||60),py=Math.sin(a)*r*(o.ry||34),d=Math.atan2(py,px),L=2.4+rnd()*2.6;g.strokeStyle=rnd()>.5?col[4]:col[3];g.globalAlpha=.34;g.lineWidth=.9;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(d+.3)*L,py+Math.sin(d+.3)*L);g.stroke()}
  g.globalAlpha=1;const sh=g.createRadialGradient(-18,-14,2,-18,-14,46);sh.addColorStop(0,'rgba(255,240,220,.2)');sh.addColorStop(1,'rgba(255,240,220,0)');g.fillStyle=sh;g.fillRect(-80,-60,160,120);
  const ao=g.createRadialGradient(8,10,6,8,10,58);ao.addColorStop(.55,'rgba(0,0,0,0)');ao.addColorStop(1,'rgba(0,0,0,.34)');g.fillStyle=ao;g.fillRect(-80,-60,160,120);g.restore();
  if(!o.norim){g.strokeStyle='rgba(255,236,210,.2)';g.lineWidth=1.2;g.save();g.translate(-.6,-.8);path(0);g.stroke();g.restore()}g.restore()}
function drawBearRug(g,x,y,felt){
  const legs=[[22,-1,40,-46],[22,1,40,46],[-24,-1,-44,-44],[-24,1,-44,44]],col=['#4c3d31','#2c2119','#150f0b','#0b0806','#6a5646'];
  const body=(grow)=>{g.beginPath();g.ellipse(0,0,44+grow,30+grow,0,0,6.2832);g.moveTo(-34,0);g.arc(-46,0,8+grow,0,6.2832);for(const[lx,s,px,py]of legs)for(let t=0;t<=1;t+=.2){g.moveTo(lx+(px-lx)*t+11+grow,s*16+(py-s*16)*t);g.arc(lx+(px-lx)*t,s*16+(py-s*16)*t,11+grow*.6-t*0,0,6.2832)}g.moveTo(56+grow,0);g.arc(48,0,9+grow,0,6.2832)};
  g.save();g.translate(x-8,y);
  if(felt){g.save();g.scale(1,.5);g.translate(0,3.2);g.fillStyle='rgba(0,0,0,.35)';body(9);g.fill();g.restore();g.save();g.scale(1,.5);g.fillStyle='#8a2420';body(9);g.fill();g.strokeStyle='#c8453a';g.lineWidth=1.4;g.setLineDash([3,2.4]);g.save();body(6);g.stroke();g.restore();g.setLineDash([]);g.restore()}
  g.restore();
  haPile(g,(grow)=>{body(grow)},x-8,y,col,{n:380,norim:1});
  // claws and pads
  g.save();g.translate(x-8,y);g.scale(1,.5);for(const[,s,px,py]of legs){const out=Math.sign(px);for(let c=-1;c<=1;c++){const cx=px+c*5+out*8,cy=py+s*8;g.strokeStyle='#201a14';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(cx-out*5,cy-s*2);g.quadraticCurveTo(cx,cy+s*6,cx+out*2,cy+s*11);g.stroke();g.strokeStyle='#efe6d0';g.lineWidth=1.9;g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.6;g.beginPath();g.moveTo(cx-out*4,cy-s*2);g.quadraticCurveTo(cx-.6,cy+s*5,cx+out*1.2,cy+s*9);g.stroke()}}g.restore();
  // the mounted head: lit dome, round ears, tan muzzle, glossy nose, open snarl with teeth
  const hx=x+44,hy=y;g.fillStyle='rgba(0,0,0,.34)';g.beginPath();g.ellipse(hx+3,hy+6,20,14,0,0,6.2832);g.fill();
  for(const s of[-1,1]){g.fillStyle=HA.lg(g,hx-9,hy+s*14,hx-3,hy+s*8,[[0,'#3c2e24'],[1,'#120c08']]);g.beginPath();g.arc(hx-6,hy+s*11,6.4,0,6.2832);g.fill();g.fillStyle='#8a6a52';g.beginPath();g.arc(hx-6.4,hy+s*11,3,0,6.2832);g.fill();g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.arc(hx-5.6,hy+s*11.6,2,0,6.2832);g.fill()}
  g.fillStyle=HA.lg(g,hx-14,hy-14,hx+10,hy+14,[[0,'#5a483a'],[.5,'#2c2119'],[1,'#0e0a07']]);g.beginPath();g.ellipse(hx,hy,17.5,14.5,0,0,6.2832);g.fill();
  g.strokeStyle='rgba(255,230,200,.18)';g.lineWidth=.8;for(let i=0;i<26;i++){const a=i*2.4,r=Math.sqrt(i/26)*13;g.beginPath();g.moveTo(hx-3+Math.cos(a)*r,hy+Math.sin(a)*r*.9);g.lineTo(hx-3+Math.cos(a)*r+2.6,hy+Math.sin(a)*r*.9+1.6);g.stroke()}
  g.fillStyle='rgba(0,0,0,.32)';g.beginPath();g.ellipse(hx+5,hy-6,3.6,1.6,.15,0,6.2832);g.ellipse(hx+5,hy+6,3.6,1.6,-.15,0,6.2832);g.fill();
  g.fillStyle=HA.lg(g,hx+6,hy-8,hx+24,hy+8,[[0,'#b08a60'],[1,'#6a4c30']]);g.beginPath();g.ellipse(hx+15,hy,10.4,8.2,0,0,6.2832);g.fill();
  g.fillStyle='#4a0e0c';g.beginPath();g.ellipse(hx+17,hy+6.4,6.4,3,0,0,6.2832);g.fill();g.fillStyle='#c8504a';g.beginPath();g.ellipse(hx+17,hy+7.2,3.6,1.3,0,0,6.2832);g.fill();
  g.fillStyle='#f4ecd8';for(const dx of[12.6,16.4,20.2]){g.beginPath();g.moveTo(hx+dx,hy+4.4);g.lineTo(hx+dx+1.6,hy+4.4);g.lineTo(hx+dx+.8,hy+8.8);g.fill()}g.fillStyle='#d8cfb8';g.beginPath();g.moveTo(hx+13,hy+9.6);g.lineTo(hx+14.4,hy+9.6);g.lineTo(hx+13.7,hy+6.4);g.fill();
  g.fillStyle='#0a0705';g.beginPath();g.ellipse(hx+23.4,hy-.4,3.8,4.4,0,0,6.2832);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(hx+22.2,hy-2,1.3,.9,0,0,6.2832);g.fill();
  for(const s of[-1,1]){g.fillStyle='#120a04';g.beginPath();g.arc(hx+6.6,hy+s*5.2,2.5,0,6.2832);g.fill();g.fillStyle='#e8b858';g.beginPath();g.arc(hx+6.6,hy+s*5.2,1.8,0,6.2832);g.fill();g.fillStyle='#050302';g.beginPath();g.arc(hx+6.8,hy+s*5.2,.9,0,6.2832);g.fill();g.fillStyle='#fff6d8';g.beginPath();g.arc(hx+6.1,hy+s*5.2-.8,.5,0,6.2832);g.fill()}
}
const _drawRug0=drawRug;
drawRug=function(g,k,x,y){
  if(k==='Elk Hide'){
    const path=(grow)=>{g.beginPath();g.moveTo(-58-grow,-4);g.quadraticCurveTo(-52,-18-grow,-32,-14);g.lineTo(-22,-24-grow);g.lineTo(22,-24-grow);g.lineTo(32,-14);g.quadraticCurveTo(52,-18-grow,58+grow,-4);g.quadraticCurveTo(52,10+grow,32,5);g.lineTo(22,16+grow);g.lineTo(-22,16+grow);g.lineTo(-32,5);g.quadraticCurveTo(-52,10+grow,-58-grow,-4);g.closePath()};
    haPile(g,path,x,y,['#c49a68','#a87c4c','#76502c','#4a3018','#e4c898'],{n:300,sy:.9,rx:56,ry:20});
    g.save();g.translate(x,y);g.fillStyle='rgba(240,222,190,.4)';g.beginPath();g.ellipse(0,2,28,7,0,0,6.2832);g.fill();g.fillStyle='#2a1c10';for(const[a,b]of[[-56,-3],[56,-3],[-24,15],[24,15]]){g.beginPath();g.ellipse(a,b,2.4,1.8,0,0,6.2832);g.fill()}g.restore();return}
  if(k==='Braided Rug'){
    g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(x+1,y+5,62,17,0,0,6.2832);g.fill();g.fillStyle='#3a2410';g.beginPath();g.ellipse(x,y+2.4,61,17,0,0,6.2832);g.fill();
    const C=['#a83a3a','#e0b868','#3a6a9a','#6a8a3a','#a83a3a'];for(let i=0;i<5;i++){const rx=60-i*11,ry=16.5-i*3;g.fillStyle=C[i];g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.2832);g.fill();g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=1;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.2832);g.stroke();g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=.8;for(let a=0;a<6.28;a+=.22){g.beginPath();g.moveTo(x+Math.cos(a)*(rx-4.4),y+Math.sin(a)*(ry-1.1));g.lineTo(x+Math.cos(a+.1)*(rx-1.2),y+Math.sin(a+.1)*(ry-.3));g.stroke()}}
    const sh=g.createRadialGradient(x-16,y-5,2,x,y,62);sh.addColorStop(0,'rgba(255,240,220,.18)');sh.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=sh;g.beginPath();g.ellipse(x,y,60,16.5,0,0,6.2832);g.fill();return}
  return _drawRug0(g,k,x,y)};
