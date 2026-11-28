// More photo spots for the Photography skill: viewpoints around the towns and the Wind River
/* ---------- photo spots ----------
   Each spot is a viewpoint on the map, a LANDMARKS entry (js/photography.js)
   and a painter function. Painters get the detail level D (0.1 blurry to 1
   sharp, from photo quality), the conditions c (c.lt light, c.wx weather,
   c.se season) and a seeded random r(), and paint like the real place looks.
   To add a spot: write a painter, add it to SPOTS below, and give it a
   viewpoint position on the map.
*/
const SPOTS={
  gorge:{name:'Columbia Gorge',where:'Stevenson riverfront',at:()=>inTown('stevenson',43,32.7),target:[.5,.42],
    tip:'Let the cliffs fill the top half and the river carry your eye across.',
    blurb:'Basalt cliffs stacked up on the Oregon side, and the Columbia running fast and wide below. The wind comes upriver most afternoons.'},
  beaver:{name:'Wind River at Beaver',where:'Beaver Campground',at:()=>[124.6,119.4],target:[.5,.5],
    tip:'Frame the river between the maples. Fall color is the money shot.',
    blurb:'The Wind River riffles past under bigleaf maples, moss on everything. Campers say it\'s the prettiest bend on the river.'},
  windmtn:{name:'Wind Mountain',where:'Wind River mouth, Home Valley',at:()=>inTown('homevalley',10,20.6),target:[.42,.4],
    tip:'Put Wind Mountain off-center and let the water hold its reflection.',
    blurb:'Wind Mountain rises right out of the Columbia where the Wind River comes in. The old stories say it\'s a sacred place.'},
  drano:{name:'Drano Lake',where:'Drano Lake, Cook',at:()=>inTown('cook',18.5,16.4),target:[.5,.52],
    tip:'Get the bridge across the mouth and the boats on the water.',
    blurb:'Steep hills on three sides and the highway bridge across the mouth. Come spring, the steelhead boats pack in gunwale to gunwale.'},
  hood:{name:'Mt. Hood from Underwood',where:'Underwood bluff',at:()=>inTown('underwood',33,3.6),target:[.62,.4],
    tip:'Orchard rows lead in, Mt. Hood sits up and to the right.',
    blurb:'Across the Columbia, Mt. Hood stands up sharp and white. The orchards on the bluff bloom in spring and hang heavy with fruit in fall.'},
  apecave:{name:'Ape Cave',where:'Ape Cave',at:()=>[123.6,85.6],target:[.5,.56],
    tip:'Center the dark mouth and keep some of the mossy rim in frame.',
    blurb:'A lava tube from an old St. Helens flow, more than two miles long. The mouth breathes cold air, even in August.'}
};

/* ---------- painters ---------- */
function phGorge(g,W,H,D,c,r){
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2];
  phSky(g,W,H,c,D,r,.5);
  if(D>.3)phRidge(g,W,H,.4,.05,phMix('#7a8aa0',hz,.6),31,D);
  // Oregon-side basalt wall, layered flows with a forest cap
  const cliffTop=x=>H*(.24+.06*Math.sin(x/W*3.2+1)+(fbm(x/W*6,4)-.5)*.06),foot=H*.56;
  g.fillStyle=phMix('#4a4a46',hz,.25);g.beginPath();g.moveTo(0,foot);for(let x=0;x<=W;x+=4)g.lineTo(x,cliffTop(x));g.lineTo(W,foot);g.closePath();g.fill();
  g.save();g.clip();
  if(D>.35)for(let i=0;i<7;i++){const y0=H*(.3+i*.04);g.fillStyle=`rgba(${i%2?20:90},${i%2?20:85},${i%2?18:75},.25)`;g.beginPath();g.moveTo(0,y0);for(let x=0;x<=W;x+=6)g.lineTo(x,y0+(fbm(x/50,i)-.5)*H*.02);g.lineTo(W,y0+H*.018);g.lineTo(0,y0+H*.018);g.fill()}
  for(let i=0;i<Math.round(40+D*120);i++){const x=r()*W,y=cliffTop(x)+r()*H*.08;g.fillStyle=phA(se==='Fall'&&r()<.35?pick2(['#c8902a','#b8601a','#d8b040'],r):'#2a4a30',.85);g.beginPath();g.ellipse(x,y,W*.012,H*.012,0,0,7);g.fill()}
  if(winter){g.fillStyle='rgba(240,244,248,.75)';for(let x=0;x<W;x+=3)g.fillRect(x,cliffTop(x)-1,3,H*.012)}
  g.restore();
  if(D>.5&&c.wx!=='snow')for(let i=0;i<(se==='Spring'?4:2);i++){const x=W*(.1+r()*.8),y0=cliffTop(x)+H*.03;g.strokeStyle='rgba(240,248,250,.75)';g.lineWidth=W/400;g.beginPath();g.moveTo(x,y0);g.lineTo(x+(r()-.5)*3,foot-H*.02);g.stroke()}
  // the river: wide, fast, whitecapped
  const rg=g.createLinearGradient(0,foot,0,H*.86);rg.addColorStop(0,phMix('#4a6a7a',hz,.3));rg.addColorStop(1,'#2a4a5a');g.fillStyle=rg;g.fillRect(0,foot,W,H*.3);
  const wind=c.wx==='storm'?1.6:se==='Summer'?1.3:1;
  for(let i=0;i<Math.round((40+D*160)*wind);i++){const y=foot+Math.pow(r(),.8)*H*.3,s=(y-foot)/(H*.3);g.fillStyle=`rgba(240,248,250,${.3+r()*.5})`;g.fillRect(r()*W,y,W*(.004+s*.02),Math.max(.6,s*2))}
  if(se==='Summer'&&c.lt!=='night')for(let i=0;i<Math.round(2+D*6);i++){const x=r()*W,y=foot+H*(.03+r()*.2),s=(.5+(y-foot)/(H*.3))*H*.05;g.fillStyle=pick2(['#e8402a','#f0c030','#2a8ad8','#e85aa0','#40c070'],r);g.beginPath();g.moveTo(x,y);g.lineTo(x+s*.25,y-s);g.lineTo(x+s*.55,y);g.closePath();g.fill();g.fillStyle='#f4f4f0';g.fillRect(x-s*.1,y,s*.7,s*.06)}
  // riverfront railing and dock pilings
  g.fillStyle=winter?'#d8dce0':'#8a8478';g.fillRect(0,H*.86,W,H*.14);
  if(D>.4){g.fillStyle='#3a2a1e';for(let x=W*.02;x<W;x+=W*.09)g.fillRect(x,H*.8,W*.008,H*.08);g.fillRect(0,H*.81,W,H*.01);g.fillStyle='#4a3a2a';for(let i=0;i<4;i++)g.fillRect(W*(.72+i*.05),H*.7,W*.012,H*.12)}
  phWeather(g,W,H,c,D,r);
}
function phBeaver(g,W,H,D,c,r){
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2];
  phSky(g,W,H,c,D,r,.3);
  phForest(g,W,H,.28,.14,.26,phMix('#24402e',hz,.35),D*.8,r,null,winter,.9);
  phForest(g,W,H,.44,.16,.3,phMix('#1a3424',hz,.15),D,r,phMix('#2e5a3a','#e0c080',c.lt==='golden'?.35:.05),winter,.7);
  // the river comes from the back middle and widens toward you
  const bank=(t,s)=>W*(.5+s*(.05+t*.55)+(fbm(t*6,s+3)-.5)*.06);
  g.fillStyle=phMix('#5a8a84',hz,.15);g.beginPath();g.moveTo(bank(0,-1),H*.42);for(let t=0;t<=1.001;t+=.04)g.lineTo(bank(t,1),H*(.42+t*.6));for(let t=1;t>=0;t-=.04)g.lineTo(bank(t,-1),H*(.42+t*.6));g.closePath();g.fill();
  const rg=g.createLinearGradient(0,H*.45,0,H);rg.addColorStop(0,'rgba(20,60,60,0)');rg.addColorStop(1,'rgba(20,60,60,.45)');g.fillStyle=rg;g.fillRect(0,H*.42,W,H*.6);
  for(let i=0;i<Math.round(30+D*170);i++){const t=Math.pow(r(),.7),y=H*(.43+t*.55),half=W*(.06+t*.5),x=W*.5+(r()-.5)*2*half;g.fillStyle=`rgba(235,248,245,${.25+r()*.5})`;g.fillRect(x,y,W*(.005+t*.03),Math.max(.6,t*2.2))}
  for(let i=0;i<(D>.5?7:3);i++){const t=.3+r()*.7,x=W*(.5+(r()-.5)*t),y=H*(.45+t*.5),s=W*.03*t*(1+r());g.fillStyle='#4a4a44';g.beginPath();g.ellipse(x,y,s,s*.5,0,0,7);g.fill();g.fillStyle='rgba(240,250,248,.7)';g.fillRect(x-s,y-s*.1,s*2,Math.max(.8,s*.12))}
  // bigleaf maples on both banks
  const leaf=se==='Fall'?['#d8902a','#c86a20','#e8b840','#b8501a']:se==='Spring'?['#8ab84a','#a0c860','#7aa83a']:winter?null:['#4a7a32','#5a8a3a','#3a6a2a'];
  for(const side of[0,1]){const bx=side?W:0,dir=side?-1:1;
    g.fillStyle=winter?'#e8ecee':se==='Fall'?'#5a4a2a':'#3a5a2a';g.beginPath();g.moveTo(bx,H*.42);g.quadraticCurveTo(bx+dir*W*.3,H*.6,bx+dir*W*.12,H);g.lineTo(bx,H);g.fill();
    for(let k=0;k<(D>.5?3:2);k++){const tx=bx+dir*W*(.05+k*.11),ty=H*(.75-k*.12),th=H*(.55-k*.1);
      g.strokeStyle='#4a3a2a';g.lineWidth=W*.012*(1-k*.25);g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo(tx+dir*W*.03,ty-th*.5,tx+dir*W*.08,ty-th);g.stroke();
      if(D>.5){g.lineWidth=W*.004;for(let b=0;b<5;b++){const by=ty-th*(.4+b*.12);g.beginPath();g.moveTo(tx+dir*W*.03,by);g.lineTo(tx+dir*W*(.08+r()*.1),by-H*.06);g.stroke()}}
      if(leaf)for(let i=0;i<Math.round(25+D*80);i++){const a=r()*7,d=Math.sqrt(r())*W*.13,cx=tx+dir*W*.08,cy=ty-th*.85;g.fillStyle=phA(pick2(leaf,r),.9);g.beginPath();g.ellipse(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.6,W*(.012+r()*.01),H*(.01+r()*.01),r()*3,0,7);g.fill()}
      if(D>.6&&!winter){g.fillStyle='rgba(110,150,60,.7)';g.fillRect(tx-W*.006,ty-th*.6,W*.012,th*.5)}}}
  if(se==='Fall'&&D>.4)for(let i=0;i<Math.round(D*60);i++){g.fillStyle=phA(pick2(leaf,r),.8);g.beginPath();g.ellipse(r()*W,H*(.5+r()*.5),W*.006,H*.004,r()*3,0,7);g.fill()}
  if(c.lt==='dawn'||c.wx==='fog'){const fg=g.createLinearGradient(0,H*.38,0,H*.6);fg.addColorStop(0,'rgba(235,240,240,0)');fg.addColorStop(.5,'rgba(235,240,240,.5)');fg.addColorStop(1,'rgba(235,240,240,0)');g.fillStyle=fg;g.fillRect(0,H*.38,W,H*.22)}
  phWeather(g,W,H,c,D,r);
}
function phWindMtn(g,W,H,D,c,r){
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2];
  phSky(g,W,H,c,D,r,.55);
  if(D>.3)phRidge(g,W,H,.52,.05,phMix('#6a7a90',hz,.55),12,D);
  // Wind Mountain: a steep, rounded, timbered dome right on the river
  const pts=[[.05,.62],[.14,.55],[.22,.42],[.28,.3],[.34,.24],[.4,.22],[.46,.24],[.52,.32],[.58,.44],[.66,.55],[.76,.62]];
  phMountain(g,W,H,pts,phMix('#2e4a34',hz,.15),phMix('#f2f4f6',hz,.05),winter?.3:.05,Math.min(D,.44),r,c,hz,null);
  if(D>.3){g.save();g.beginPath();g.moveTo(pts[0][0]*W,H);pts.forEach(([x,y])=>g.lineTo(x*W,y*H));g.lineTo(pts[pts.length-1][0]*W,H);g.closePath();g.clip();
    for(let i=0;i<Math.round(D*D*1400);i++){const x=W*(.05+r()*.72),y=H*(.2+r()*.42),s=H*(.0025+r()*.004);g.fillStyle=phA(se==='Fall'&&r()<.25?pick2(['#b87a2a','#c8962a'],r):winter&&r()<.2?'#e8ecf0':pick2(['#1a3422','#24402a','#355a3a'],r),.75);g.beginPath();g.moveTo(x,y-s*2);g.lineTo(x-s,y);g.lineTo(x+s,y);g.closePath();g.fill()}g.restore()}
  phRidge(g,W,H,.6,.03,phMix('#3a5040',hz,.4),8,D);
  phReflect(g,W,H,H*.62,D,phMix('#3a5a6a',hz,.2));
  // sandbar at the river mouth, a dock and a drift boat
  g.fillStyle=winter?'#e4e6e8':'#c8b894';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.84);g.quadraticCurveTo(W*.3,H*.8,W*.55,H*.9);g.quadraticCurveTo(W*.7,H*.95,W*.75,H);g.fill();
  if(D>.4){g.fillStyle='#4a3a2a';g.fillRect(W*.78,H*.76,W*.22,H*.02);for(let i=0;i<4;i++)g.fillRect(W*(.79+i*.06),H*.76,W*.01,H*.08)}
  if(D>.5){g.fillStyle='#c84a2a';g.beginPath();g.moveTo(W*.6,H*.71);g.lineTo(W*.7,H*.71);g.lineTo(W*.68,H*.73);g.lineTo(W*.62,H*.73);g.closePath();g.fill();g.fillStyle='#2a2a2a';g.fillRect(W*.645,H*.68,W*.008,H*.03)}
  if(D>.6)for(let i=0;i<D*60;i++){g.fillStyle=pick2(['#a89a7a','#d8ccae','#8a7a5a'],r);g.fillRect(r()*W*.6,H*(.86+r()*.14),W*.004,H*.003)}
  phWeather(g,W,H,c,D,r);
}
function phDrano(g,W,H,D,c,r){
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2];
  phSky(g,W,H,c,D,r,.4);
  // steep timbered hills close in on three sides
  phRidge(g,W,H,.38,.08,phMix('#4a6a5a',hz,.55),41,D);
  const hill=(x0,x1,top,col)=>{g.save();g.fillStyle=col;g.beginPath();g.moveTo(x0*W,H*.6);for(let t=0;t<=1.001;t+=.02){const x=x0+(x1-x0)*t;g.lineTo(x*W,H*(top+.35*Math.pow(Math.abs(t-(x0<.5?0:1)),1.6)+(fbm(x*12,2)-.5)*.04))}g.lineTo(x1*W,H*.6);g.closePath();g.fill();g.clip();
    if(D>.3)for(let i=0;i<Math.round(D*D*900);i++){const x=W*(x0+r()*(x1-x0)),y=H*(top+r()*(.6-top)),s=H*(.0025+r()*.004);g.fillStyle=phA(se==='Fall'&&r()<.4?pick2(['#c8902a','#d86a2a','#e8c040'],r):winter&&r()<.2?'#e8ecf0':pick2(['#16301e','#2a4a32'],r),.7);g.beginPath();g.moveTo(x,y-s*2);g.lineTo(x-s,y);g.lineTo(x+s,y);g.closePath();g.fill()}g.restore()};
  hill(-.05,.45,.22,phMix('#22402c',hz,.2));hill(.55,1.05,.2,phMix('#1e3a28',hz,.2));
  if(winter){g.fillStyle='rgba(240,244,248,.5)';g.fillRect(0,H*.2,W,H*.06)}
  phReflect(g,W,H,H*.6,D,phMix('#2e5a62',hz,.2));
  // Highway 14 bridge across the mouth
  if(D>.25){g.fillStyle=phMix('#c8c4b8',hz,.2);g.fillRect(W*.25,H*.565,W*.5,H*.012);g.fillStyle=phMix('#8a867c',hz,.2);for(let i=0;i<=6;i++)g.fillRect(W*(.25+i*.083),H*.575,W*.006,H*.025)}
  // boats: a few most of the year, an armada in spring
  const nb=se==='Spring'?Math.round(8+D*14):Math.round(1+D*3);
  for(let i=0;i<nb;i++){const t=Math.pow(r(),.8),y=H*(.62+t*.3),x=W*(.08+r()*.84),s=W*(.012+t*.04);g.fillStyle=pick2(['#f0f0ea','#c8c8c0','#2a5a8a','#a83a2a'],r);g.beginPath();g.moveTo(x-s,y);g.lineTo(x+s,y);g.lineTo(x+s*.8,y+s*.25);g.lineTo(x-s*.8,y+s*.25);g.closePath();g.fill();
    if(D>.45){g.fillStyle=pick2(['#c84a2a','#2a2a2a','#e8c030','#3a6a3a'],r);g.fillRect(x-s*.2,y-s*.45,s*.25,s*.45);if(D>.7){g.strokeStyle='rgba(30,30,30,.6)';g.lineWidth=.8;g.beginPath();g.moveTo(x,y-s*.4);g.lineTo(x+s*1.1,y-s*1.2);g.stroke()}}}
  // near shore with a boat ramp
  g.fillStyle=winter?'#e0e4e6':'#7a7462';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.9);g.quadraticCurveTo(W*.5,H*.86,W,H*.92);g.lineTo(W,H);g.fill();
  if(D>.5){g.fillStyle='#9a968a';g.beginPath();g.moveTo(W*.4,H);g.lineTo(W*.46,H*.88);g.lineTo(W*.54,H*.88);g.lineTo(W*.6,H);g.fill()}
  phWeather(g,W,H,c,D,r);
}
function phHood(g,W,H,D,c,r){
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2];
  phSky(g,W,H,c,D,r,.5);
  if(D>.3)phRidge(g,W,H,.5,.05,phMix('#6a7a94',hz,.6),17,D);
  // Mt. Hood: a sharp, snowy pyramid across the river
  const pts=[[.3,.55],[.4,.47],[.48,.39],[.54,.3],[.59,.22],[.62,.17],[.645,.2],[.68,.27],[.73,.35],[.8,.43],[.9,.5],[1.02,.55]];
  phMountain(g,W,H,pts,'#4e4a52',phMix('#f6f8fb',hz,.05),winter?.48:se==='Summer'?.33:.4,D,r,c,hz,'#7a5a4a');
  phRidge(g,W,H,.55,.03,phMix('#3a5a4a',hz,.45),23,D);
  // the Columbia far below
  g.fillStyle=phMix('#4a7a8a',hz,.3);g.fillRect(0,H*.56,W,H*.04);if(D>.5){g.fillStyle='rgba(240,248,250,.35)';for(let i=0;i<D*40;i++)g.fillRect(r()*W,H*(.565+r()*.03),W*.01,.8)}
  // bluff-top orchard rows running toward the mountain
  g.fillStyle=winter?'#e6eaee':se==='Fall'?'#8a8a4a':'#6a9a4a';g.fillRect(0,H*.6,W,H*.4);
  const bloom=se==='Spring',fruit=se==='Fall';
  for(let row=0;row<6;row++){const t=row/5,y=H*(.62+t*t*.36),s=W*(.012+t*.05),n=Math.round(6+(1-t)*10);
    for(let k=0;k<n;k++){const x=W*((k+.5+(row%2)*.5)/n)+(r()-.5)*s*.3;
      g.fillStyle='#4a3a2a';g.fillRect(x-s*.08,y-s*.2,s*.16,s*.5);
      if(winter){if(D>.5){g.strokeStyle='#5a4a3a';g.lineWidth=Math.max(.6,s*.05);for(let b=0;b<5;b++){g.beginPath();g.moveTo(x,y-s*.2);g.lineTo(x+(r()-.5)*s*1.4,y-s*(.6+r()*.6));g.stroke()}}g.fillStyle='rgba(245,247,250,.8)';g.beginPath();g.ellipse(x,y+s*.3,s*.7,s*.15,0,0,7);g.fill();continue}
      g.fillStyle=bloom?phMix('#f4e8ee','#e8a8c0',r()*.5):se==='Fall'?phMix('#c8a040','#8a7a2a',r()):phMix('#3a6a2a','#5a8a3a',r());g.beginPath();g.ellipse(x,y-s*.45,s*.75,s*.5,0,0,7);g.fill();
      if(D>.5&&(fruit||bloom))for(let f=0;f<Math.round(3+D*6);f++){g.fillStyle=fruit?pick2(['#c8302a','#e8c030','#b8401a'],r):'#ffffff';g.beginPath();g.arc(x+(r()-.5)*s*1.2,y-s*(.2+r()*.6),Math.max(.6,s*.07),0,7);g.fill()}}}
  phWeather(g,W,H,c,D,r);
}
function phApeCave(g,W,H,D,c,r){
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2];
  phSky(g,W,H,c,D,r,.2);
  phForest(g,W,H,.2,.15,.3,phMix('#1e3a28',hz,.3),D*.8,r,null,winter,1);
  // collapsed pit: lava rock walls falling to the tube mouth
  g.fillStyle=winter?'#e6eaee':'#4a4642';g.fillRect(0,H*.4,W,H*.6);
  for(let i=0;i<Math.round(20+D*60);i++){const x=r()*W,y=H*(.42+r()*.56),s=W*(.02+r()*.05);g.fillStyle=pick2(['#3a3634','#4e4a46','#2e2a28'],r);g.beginPath();g.moveTo(x-s,y);g.lineTo(x-s*.3,y-s*.6);g.lineTo(x+s*.6,y-s*.4);g.lineTo(x+s,y+s*.2);g.closePath();g.fill();if(!winter&&r()<.6){g.fillStyle=phA(pick2(['#5e8e30','#7aa840','#4a7a2a'],r),.85);g.beginPath();g.ellipse(x-s*.1,y-s*.45,s*.6,s*.18,0,0,7);g.fill()}else if(winter){g.fillStyle='rgba(245,247,250,.9)';g.beginPath();g.ellipse(x,y-s*.45,s*.7,s*.16,0,0,7);g.fill()}}
  // the mouth: a black arch fading into the dark
  const mx=W*.5,my=H*.62,mw=W*.26,mh=H*.22;
  const mg=g.createRadialGradient(mx,my+mh*.3,mw*.1,mx,my,mw*1.1);mg.addColorStop(0,'#000');mg.addColorStop(.6,'#0a0808');mg.addColorStop(1,'#2a2624');
  g.fillStyle=mg;g.beginPath();g.ellipse(mx,my,mw,mh,0,Math.PI,0);g.lineTo(mx+mw,my+mh*.5);g.lineTo(mx-mw,my+mh*.5);g.closePath();g.fill();
  g.strokeStyle=winter?'#f0f2f4':'#5e8e30';g.lineWidth=W*.012;g.beginPath();g.ellipse(mx,my,mw*1.02,mh*1.04,0,Math.PI,0);g.stroke();
  for(const[bxp,byp,bs]of[[-1.05,.35,.5],[1.08,.3,.55],[-.7,.62,.35],[.75,.6,.4],[-1.3,.1,.4],[1.3,.05,.45]]){const x=mx+bxp*mw,y=my+byp*mh,s=mw*bs;g.fillStyle='#3e3a36';g.beginPath();g.moveTo(x-s,y+s*.3);g.lineTo(x-s*.6,y-s*.4);g.lineTo(x+s*.3,y-s*.55);g.lineTo(x+s,y-s*.1);g.lineTo(x+s*.8,y+s*.35);g.closePath();g.fill();g.fillStyle=winter?'rgba(245,247,250,.92)':phA('#5e8e30',.9);g.beginPath();g.ellipse(x-s*.1,y-s*.42,s*.6,s*.16,-.1,0,7);g.fill()}
  if(winter&&D>.4){g.fillStyle='rgba(220,235,245,.9)';for(let i=0;i<Math.round(6+D*14);i++){const x=mx-mw*.9+r()*mw*1.8,len=H*(.02+r()*.06);g.beginPath();g.moveTo(x-W*.004,my-mh*.95+Math.abs(x-mx)/mw*mh*.6);g.lineTo(x+W*.004,my-mh*.95+Math.abs(x-mx)/mw*mh*.6);g.lineTo(x,my-mh*.95+Math.abs(x-mx)/mw*mh*.6+len);g.fill()}}
  // the metal stairs down, and a faint lantern deep inside at high detail
  if(D>.45){g.strokeStyle='#8a8a86';g.lineWidth=W*.004;g.beginPath();g.moveTo(mx-mw*.25,H);g.lineTo(mx-mw*.1,my+mh*.2);g.moveTo(mx+mw*.05,H);g.lineTo(mx+mw*.1,my+mh*.2);g.stroke();for(let i=0;i<8;i++){const t=i/8,y=H-(H-my-mh*.2)*t;g.beginPath();g.moveTo(mx-mw*.25+mw*.15*t,y);g.lineTo(mx+mw*.05+mw*.05*t,y);g.stroke()}}
  if(D>.75&&c.lt!=='day'){const lg=g.createRadialGradient(mx+mw*.2,my+mh*.1,0,mx+mw*.2,my+mh*.1,mw*.25);lg.addColorStop(0,'rgba(255,200,110,.55)');lg.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=lg;g.fillRect(0,0,W,H)}
  phWeather(g,W,H,c,D,r);
}
Object.assign(PH_SCENES,{gorge:phGorge,beaver:phBeaver,windmtn:phWindMtn,drano:phDrano,hood:phHood,apecave:phApeCave});
for(const[id,s]of Object.entries(SPOTS))LANDMARKS[id]={name:s.name,where:s.where,target:s.target,tip:s.tip};

/* ---------- viewpoints on the map ---------- */
function spotView(id){
  const s=SPOTS[id],first=!S.st.views[id];S.st.views[id]=1;
  openModal(`<h2>${esc(s.where)}</h2><canvas class=vista id=vc width=320 height=150></canvas><p>${esc(s.blurb)}</p>${first?'<p class=sub>Journal stamped.</p>':''}<div class=btns>${act()!==1?'<button class=btn data-a=shoot>Take a photo</button>':''}<button class="btn hot" data-a=close>Back to it</button></div>`,{shoot:()=>photoShoot(id)});
  const cv=$('#vc'),big=phScene(id,.5,phCond(),7,1);cv.getContext('2d').drawImage(big,0,(big.height-big.width*150/320)*.45,big.width,big.width*150/320,0,0,320,150);
}
for(const[id,s]of Object.entries(SPOTS)){const[x,y]=s.at();OBJ.push({t:'view',x,y,id,lab:`Look out at ${s.name}`,fn:()=>spotView(id)})}

/* ---------- photo jobs for the new spots ---------- */
PH_QUESTS.splice(PH_QUESTS.length-1,0,
  {id:'gorge1',lv:1,name:'Gorge for the visitor guide',desc:'The Columbia Gorge from Stevenson, quality 2+',pay:40,ok:p=>p.id==='gorge'&&p.q>=2},
  {id:'apecave1',lv:2,name:'Into the dark',desc:'Ape Cave, quality 4+',pay:80,ok:p=>p.id==='apecave'&&p.q>=4},
  {id:'windmtn1',lv:2,name:'Wind Mountain reflection',desc:'Wind Mountain from the Wind River mouth, quality 4+',pay:80,ok:p=>p.id==='windmtn'&&p.q>=4},
  {id:'sails',lv:3,name:'Summer sails',desc:'The Gorge in summer, windsurfers out, quality 5+',pay:120,ok:p=>p.id==='gorge'&&p.se==='Summer'&&p.q>=5},
  {id:'armada',lv:3,name:'The steelhead armada',desc:'Drano Lake in spring, quality 5+',pay:130,ok:p=>p.id==='drano'&&p.se==='Spring'&&p.q>=5},
  {id:'maples',lv:4,name:'Maples on the Wind',desc:'The Wind River at Beaver in fall, quality 6+',pay:160,ok:p=>p.id==='beaver'&&p.se==='Fall'&&p.q>=6},
  {id:'bloom',lv:5,name:'Orchard in bloom',desc:'Mt. Hood from Underwood in spring, quality 6+',pay:180,ok:p=>p.id==='hood'&&p.se==='Spring'&&p.q>=6},
  {id:'hoodGold',lv:7,name:'Hood at golden hour',desc:'Mt. Hood from Underwood at golden hour, quality 8+',pay:280,ok:p=>p.id==='hood'&&p.lt==='golden'&&p.q>=8}
);
