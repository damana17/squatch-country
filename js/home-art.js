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
function haHead(g,x,y,elk){
  const body=elk?['#6a4a2e','#4a3220']:['#a07446','#7a5430'],belly=elk?'#c8a878':'#e8d8b8',ant=elk?'#e4d3a6':'#ece0c4';
  HA.plaque(g,x,y+6,17,17);
  // antlers behind the head
  HA.antler(g,x-4,y-3,-1,elk?1.05:.8,elk?5:3,ant);HA.antler(g,x+4,y-3,1,elk?1.05:.8,elk?5:3,ant);
  // neck: broad at the plaque, fur darker underneath
  g.fillStyle=HA.lg(g,x-9,y,x+9,y,[[0,body[1]],[.5,body[0]],[1,body[1]]]);g.beginPath();g.moveTo(x-10,y+15);g.quadraticCurveTo(x-11,y+2,x-5,y-3);g.lineTo(x+5,y-3);g.quadraticCurveTo(x+11,y+2,x+10,y+15);g.fill();
  if(elk){g.fillStyle='#2e2016';g.beginPath();g.moveTo(x-9,y+14);g.quadraticCurveTo(x,y+4,x+9,y+14);g.lineTo(x+7,y+17);g.lineTo(x-7,y+17);g.fill()}
  HA.hairs(g,x,y+8,8,8,26,'rgba(30,18,8,.35)',3);
  // ears
  for(const s of[-1,1]){g.fillStyle=body[1];g.beginPath();g.ellipse(x+s*8,y-1,3.6,6,s*.9,0,6.2832);g.fill();g.fillStyle='#c89a78';g.beginPath();g.ellipse(x+s*8,y-.4,1.8,4,s*.9,0,6.2832);g.fill()}
  // head and muzzle
  g.fillStyle=HA.lg(g,x-6,y-4,x+6,y+14,[[0,body[0]],[1,body[1]]]);g.beginPath();g.moveTo(x-5.5,y-4);g.quadraticCurveTo(x-6,y+6,x-3.6,y+14);g.lineTo(x+3.6,y+14);g.quadraticCurveTo(x+6,y+6,x+5.5,y-4);g.quadraticCurveTo(x,y-7,x-5.5,y-4);g.fill();
  HA.el(g,x,y+12.5,4.6,3.4,belly);HA.el(g,x,y+14,2.6,1.7,'#1c1410');HA.el(g,x-3,y+10.6,.8,.5,'#2a1c12');HA.el(g,x+3,y+10.6,.8,.5,'#2a1c12');
  // glass eyes
  for(const s of[-1,1]){HA.el(g,x+s*3.8,y+1.4,1.9,1.6,'#2a1a0e');HA.el(g,x+s*3.8,y+1.4,1.2,1.1,'#a8742a');HA.el(g,x+s*3.4,y+.9,.5,.5,'#fff2c8')}
  g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.8;g.beginPath();g.moveTo(x-2,y-3);g.lineTo(x-1,y+9);g.moveTo(x+2,y-3);g.lineTo(x+1,y+9);g.stroke()
}
function haShed(g,x,y,elk){
  const n=elk?5:3,s=elk?1:.78,col=elk?'#e8dcbc':'#efe4c8';
  g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x-14,y+13,28,2);
  HA.rect(g,x-11,y+9,22,4,'#6a4426','#3a2412');HA.grain(g,x-11,y+9,22,4);
  // the beam sweeps up from the burr, tines rise off the top edge
  const pts=[[x-12,y+8],[x-5,y+3],[x+3,y-4],[x+11,y-14]];
  HA.ln(g,pts,'#3a2c1a',4.6*s+1.2);HA.ln(g,pts,col,4.2*s);HA.ln(g,pts.map(([a,b])=>[a,b+1.4*s]),'rgba(140,110,70,.55)',1.2);
  HA.el(g,x-12,y+8,3.4*s+.6,2.8*s+.6,'#b89a68');HA.el(g,x-12,y+8,2*s,1.6*s,'#8a6c42');
  for(let i=0;i<n;i++){const t=(i+1)/(n+.6),px=x-10+t*21,py=y+6-t*20,h=(elk?10:8)-(i%2)*2;HA.ln(g,[[px,py],[px+1.5,py-h]],'#3a2c1a',2.6*s+1);HA.ln(g,[[px,py],[px+1.5,py-h]],col,2.2*s);HA.el(g,px+1.6,py-h-.4,1*s,1.4*s,'#9a8458')}
}
function haPelt(g,x,y,cougar){
  const c=cougar?['#c49a62','#9a7240','#ead8b4']:['#946a40','#6e4a28','#d8c49c'];
  g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x+1,y+14,13,2.2,0,0,6.2832);g.fill();
  g.fillStyle=HA.lg(g,x,y-14,x,y+15,[[0,c[0]],[1,c[1]]]);g.strokeStyle='#2a1c0e';g.lineWidth=1;
  g.beginPath();g.moveTo(x-6,y-14);g.lineTo(x+6,y-14);g.lineTo(x+14,y-9);g.lineTo(x+10,y-2);g.lineTo(x+15,y+7);g.lineTo(x+9,y+15);g.lineTo(x+3,y+11);g.lineTo(x,y+15);g.lineTo(x-3,y+11);g.lineTo(x-9,y+15);g.lineTo(x-15,y+7);g.lineTo(x-10,y-2);g.lineTo(x-14,y-9);g.closePath();g.fill();g.stroke();
  HA.el(g,x,y+2,5.5,9,c[2]);HA.hairs(g,x,y,9,12,30,'rgba(40,24,8,.32)',3);
  if(cougar){HA.el(g,x,y-12,5,3.4,c[0]);for(const s of[-1,1]){HA.el(g,x+s*4.2,y-15,2.2,2.6,'#2a1c12');HA.el(g,x+s*2.3,y-12.4,.9,.8,'#e8d070')}HA.el(g,x,y-10.2,1.4,.9,'#7a4a40');HA.curve(g,[x+8,y+14],[x+16,y+22],[x+9,y+27],'#c49a62',3.4);HA.el(g,x+8.6,y+27,2,1.6,'#2a1c12')}
  else{g.fillStyle='#f4ecd8';g.beginPath();g.moveTo(x-2,y+7);g.lineTo(x+2,y+7);g.lineTo(x+1,y+13);g.lineTo(x-1,y+13);g.fill();for(const px of[x-12,x+12,x-8,x+8]){HA.el(g,px,y-8,.9,.9,'#2a1c12')}}
  g.fillStyle='#3a2412';for(const px of[x-8,x+8])g.fillRect(px-1,y-16,2,4)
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
