// Photography: skill, landmark photo shoots, painted photos that improve with skill, photo quests, album.
// Scenes are painted from how these places look in real photos:
//  - Mt. Adams from the Takhlakh Lake side: broad glaciated dome mirrored in still water, subalpine fir spires.
//  - Mt. St. Helens from Johnston Ridge: horseshoe crater open to the north, lava dome and Crater Glacier inside,
//    pumice plain below, blast-zone hills with silver downed logs, snags, young firs, lupine and paintbrush.
//  - Lower Lewis Falls: a wide, low curtain over a basalt ledge, mossy old growth, foam and a green pool.
SKILLS.push('Photography');
PERK.Photography='Steadier hands and better photos. Level 5 is clean, 8 is stunning, 10 paints like a watercolor master';
const PH_W=360,PH_H=270,PH_BW=504,PH_BH=378;
const LANDMARKS={
  adams:{name:'Mt. Adams',where:'Mt. Adams Viewpoint',target:[.5,.44],tip:'Put the summit in the top third and let the lake hold the reflection.'},
  helens:{name:'Mt. St. Helens',where:'Mt. St. Helens Viewpoint',target:[.56,.4],tip:'Put the whole mountain in the frame. The wildflowers lead your eye in.'},
  falls:{name:'Lower Lewis Falls',where:'Lower Lewis Falls',target:[.54,.52],tip:'Get the whole curtain, with a little pool up front.'}
};
const PH_GRADE=[[9,'Masterpiece'],[7,'Stunning'],[5,'Sharp'],[3,'Decent'],[0,'Snapshot']];
const phGrade=q=>PH_GRADE.find(x=>q>=x[0])[1];
const phPrice=q=>Math.round(4+q*q*3);
function phState(){S.ph=S.ph||{album:[],done:{},shot:{}};return S.ph}

/* ---------- color helpers ---------- */
function phRGB(h){const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]}
function phMix(a,b,t){t=clamp(t,0,1);const A=phRGB(a),B=phRGB(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function phA(h,a){const c=phRGB(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`}

/* ---------- conditions ---------- */
function phLight(h){h=h%24;if(h<5||h>=21.5)return'night';if(h<6.5)return'dawn';if(h<8)return'golden';if(h<17.5)return'day';if(h<19.75)return'golden';return'dusk'}
function phCond(){return{lt:phLight(S.time/60),wx:wx(),se:season()}}
const PH_LTNAME={night:'at night',dawn:'at dawn',golden:'in golden hour',day:'in daylight',dusk:'at dusk'};

/* ---------- painting pieces ---------- */
const PH_SKY={day:['#4f8fd0','#9cc8ec','#e2eff6'],golden:['#5b7fc0','#e9b47e','#fbe1a6'],dawn:['#3e4f94','#d898a8','#f6d4b0'],dusk:['#1e2350','#8e4a86','#ee8a58'],night:['#03061a','#0c1638','#1a2648']};
const PH_WXSKY={cloudy:['#7d8996','#aab3bd','#cfd4d8'],rain:['#5e6873','#8a939c','#aeb4b9'],storm:['#3a4048','#5c636b','#7c8288'],fog:['#c3cbcf','#d8dee0','#e6eaea'],snow:['#a8b0ba','#c8ced4','#e0e4e8']};
function phSkyCols(c){let s=PH_SKY[c.lt].slice();const o=PH_WXSKY[c.wx];if(o)s=s.map((x,i)=>phMix(x,o[i],c.lt==='night'?.35:.75));return s}
function phSky(g,W,H,c,D,r,hz){
  const s=phSkyCols(c),gr=g.createLinearGradient(0,0,0,H*hz);gr.addColorStop(0,s[0]);gr.addColorStop(.6,s[1]);gr.addColorStop(1,s[2]);g.fillStyle=gr;g.fillRect(0,0,W,H);
  const clearish=c.wx==='clear'||c.wx==='cloudy';
  if(c.lt==='night'){const n=Math.round(30+D*160);for(let i=0;i<n;i++){g.fillStyle=`rgba(255,255,240,${.3+r()*.7})`;const z=r()<.1?1.6:.9;g.fillRect(r()*W,r()*H*hz*.9,z,z)}if(clearish){g.fillStyle='#f4f0dc';g.beginPath();g.arc(W*.8,H*.14,H*.035,0,7);g.fill();if(D>.6){g.fillStyle='rgba(244,240,220,.12)';g.beginPath();g.arc(W*.8,H*.14,H*.09,0,7);g.fill()}}}
  else if(clearish){const sx=c.lt==='golden'||c.lt==='dawn'||c.lt==='dusk'?W*.82:W*.78,sy=c.lt==='day'?H*.12:H*hz*.78;
    if(D>.5){const gl=g.createRadialGradient(sx,sy,0,sx,sy,H*.45);gl.addColorStop(0,'rgba(255,240,200,.55)');gl.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gl;g.fillRect(0,0,W,H)}
    g.fillStyle=c.lt==='day'?'#fffbe8':'#ffe2a0';g.beginPath();g.arc(sx,sy,H*.04,0,7);g.fill()}
  const nc=c.wx==='clear'?Math.round(D*5):c.wx==='cloudy'?8+Math.round(D*10):c.wx==='fog'?0:12;
  for(let i=0;i<nc;i++){const x=r()*W,y=r()*H*hz*.7,w=W*(.08+r()*.18);const cc=c.wx==='storm'?'#4a5058':c.wx==='rain'?'#7a828a':c.lt==='golden'||c.lt==='dusk'?'#f8c8a0':c.lt==='night'?'#1a2238':'#ffffff';
    for(let k=0;k<(D>.6?6:3);k++){g.fillStyle=phA(cc,D>.6?.22:.5);g.beginPath();g.ellipse(x+(r()-.5)*w*.8,y+(r()-.5)*w*.12,w*(.3+r()*.3),w*(.08+r()*.07),0,0,7);g.fill()}}
}
function phRidge(g,W,H,y0,amp,col,seed,D){g.fillStyle=col;g.beginPath();g.moveTo(0,H);const st=D>.6?2:6;for(let x=0;x<=W;x+=st)g.lineTo(x,y0*H-amp*H*(fbm(x/W*5+seed,seed*.7)-.35));g.lineTo(W,H);g.closePath();g.fill()}
function phFir(g,x,y,h,col,D,r,lit,snow){
  const w=h*.28;
  if(D<.45){g.fillStyle=col;g.beginPath();g.moveTo(x,y-h);g.lineTo(x-w,y);g.lineTo(x+w,y);g.closePath();g.fill();if(snow){g.fillStyle='#f2f4f6';g.beginPath();g.moveTo(x,y-h);g.lineTo(x-w*.35,y-h*.6);g.lineTo(x+w*.35,y-h*.6);g.closePath();g.fill()}return}
  g.fillStyle=phMix(col,'#1a0e08',.4);g.fillRect(x-h*.015,y-h*.15,h*.03,h*.15);
  const tiers=Math.round(4+D*7);
  for(let i=0;i<tiers;i++){const t=i/tiers,ty=y-h*.08-t*h*.86,tw=w*(1-t*.92)*(.8+r()*.35),th=h*.86/tiers*1.9;
    g.fillStyle=col;g.beginPath();g.moveTo(x,ty-th);g.quadraticCurveTo(x-tw*.3,ty-th*.25,x-tw,ty+th*.12);g.quadraticCurveTo(x,ty-th*.05,x+tw,ty+th*.12);g.quadraticCurveTo(x+tw*.3,ty-th*.25,x,ty-th);g.fill();
    if(lit&&D>.65){g.fillStyle=lit;g.beginPath();g.moveTo(x,ty-th);g.quadraticCurveTo(x-tw*.3,ty-th*.25,x-tw,ty+th*.12);g.quadraticCurveTo(x-tw*.5,ty,x-tw*.15,ty-th*.2);g.closePath();g.fill()}
    if(snow){g.fillStyle='rgba(242,244,248,.9)';g.beginPath();g.ellipse(x-tw*.2,ty-th*.15,tw*.55,th*.18,0,0,7);g.fill()}}
  g.fillStyle=col;g.beginPath();g.moveTo(x,y-h*1.02);g.lineTo(x-h*.02,y-h*.88);g.lineTo(x+h*.02,y-h*.88);g.fill();
}
function phForest(g,W,H,yb,hmin,hmax,col,D,r,lit,snow,dens){const step=W/(14+D*40)/(dens||1);g.fillStyle=col;g.fillRect(0,yb*H,W,H*(1-yb));for(let x=-10;x<W+10;x+=step*(.5+r())){phFir(g,x,yb*H+r()*H*.015,H*(hmin+r()*(hmax-hmin)),col,D,r,lit,snow)}}
function phMountain(g,W,H,pts,rock,snowCol,snowY,D,r,c,haze,band){
  const path=()=>{g.beginPath();g.moveTo(pts[0][0]*W,H);pts.forEach(([x,y])=>g.lineTo(x*W,y*H));g.lineTo(pts[pts.length-1][0]*W,H);g.closePath()};
  const top=pts.reduce((a,b)=>b[1]<a[1]?b:a);
  g.save();path();g.fillStyle=rock;g.fill();g.clip();
  if(band&&D>.4){for(let i=0;i<5;i++){g.fillStyle=phA(band,.25);g.beginPath();const y=(top[1]+.1+i*.06)*H;g.moveTo(0,y);for(let x=0;x<=W;x+=6)g.lineTo(x,y+(fbm(x/40,i*3)-.5)*H*.05);g.lineTo(W,y+H*.03);g.lineTo(0,y+H*.03);g.fill()}}
  // snow: ragged edge with glacier tongues running down the gullies
  const st=D>.6?2:5,snowPath=()=>{g.beginPath();g.moveTo(0,0);g.lineTo(W,0);for(let x=W;x>=0;x-=st){const n=fbm(x/W*7,7),tongue=Math.pow(Math.max(0,Math.sin(x/W*(14+D*14)+n*9)),3)*(.03+D*.05)*(.5+fbm(x/W*3,2)),rib=Math.pow(Math.max(0,Math.sin(x/W*(23+D*30)+2)),10)*.04;g.lineTo(x,(snowY+(n-.5)*.09+tongue-rib)*H)}g.closePath()};
  snowPath();g.fillStyle=snowCol;g.fill();
  // shaded east face
  g.fillStyle='rgba(40,55,95,.3)';g.beginPath();g.moveTo(top[0]*W,top[1]*H);for(let y=top[1];y<=1;y+=.03)g.lineTo((top[0]+(y-top[1])*.3+(fbm(y*9,3)-.5)*.05)*W,y*H);g.lineTo(W,H);g.lineTo(W,0);g.closePath();g.fill();
  if(D>.45){const n=Math.round(D*D*28);for(let i=0;i<n;i++){const x0=top[0]+(r()-.5)*.42,y0=top[1]+.015+r()*.06,len=.06+r()*.2,dark=r()<.6;g.strokeStyle=dark?phA(rock,.5+D*.3):'rgba(255,255,255,.6)';g.lineWidth=(dark?.8:.5+r())*W/500*(1+r());g.beginPath();g.moveTo(x0*W,y0*H);g.quadraticCurveTo((x0+(r()-.5)*.03)*W,(y0+len*.5)*H,(x0+(x0-top[0])*.45)*W,(y0+len)*H);g.stroke()}}
  if(D>.8){g.strokeStyle='rgba(80,100,150,.3)';g.lineWidth=.6;for(let i=0;i<70;i++){const x=(top[0]+(r()-.5)*.4)*W,y=(top[1]+.05+r()*(snowY-top[1]))*H;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()*6+2)*W/500,y+r()*1.5);g.stroke()}}
  if(c.lt==='golden'||c.lt==='dawn'||c.lt==='dusk'){snowPath();g.fillStyle=c.lt==='dusk'?'rgba(240,130,170,.35)':c.lt==='dawn'?'rgba(255,160,180,.3)':'rgba(255,170,100,.32)';g.fill()}
  const hg=g.createLinearGradient(0,(snowY+.02)*H,0,pts[0][1]*H);hg.addColorStop(0,phA(haze,0));hg.addColorStop(1,phA(haze,.55));g.fillStyle=hg;g.fillRect(0,0,W,H);
  g.restore();
}
function phReflect(g,W,H,yw,D,tint){
  const t=document.createElement('canvas');t.width=W;t.height=H;t.getContext('2d').drawImage(g.canvas,0,0);
  const hR=H-yw;g.fillStyle=tint;g.fillRect(0,yw,W,hR);
  if(D>=.5){g.save();g.globalAlpha=.5+D*.35;g.translate(0,yw*2);g.scale(1,-1);g.drawImage(t,0,yw-hR,W,hR,0,yw-hR,W,hR);g.restore();g.fillStyle=phA(tint,.28);g.fillRect(0,yw,W,hR)}
  const n=Math.round(20+D*80);for(let i=0;i<n;i++){const y=yw+Math.pow(Math.random(),1.5)*hR,x=Math.random()*W,w=W*(.02+Math.random()*.1);g.fillStyle=`rgba(255,255,255,${.06+D*.12})`;g.fillRect(x,y,w,Math.max(.6,(y-yw)/hR*1.6))}
}
function phFlowers(g,W,H,y0,y1,n,cols,r,D){for(let i=0;i<n;i++){const y=y0+(y1-y0)*Math.pow(r(),.7),x=r()*W,s=(1+(y-y0)/(y1-y0)*3)*(W/500);g.fillStyle=pick2(cols,r);if(D>.7){g.fillRect(x,y-s*2.5,s*.7,s*2.5);g.fillStyle=phMix(pick2(cols,r),'#ffffff',.2)}g.beginPath();g.ellipse(x,y-s*2.5,s*.9,s*1.4,0,0,7);g.fill()}}
const pick2=(a,r)=>a[Math.floor(r()*a.length)];
function phWeather(g,W,H,c,D,r){
  if(c.wx==='fog'){for(let i=0;i<4;i++){const y=H*(.35+i*.15),gr=g.createLinearGradient(0,y-H*.12,0,y+H*.12);gr.addColorStop(0,'rgba(230,236,238,0)');gr.addColorStop(.5,'rgba(230,236,238,.55)');gr.addColorStop(1,'rgba(230,236,238,0)');g.fillStyle=gr;g.fillRect(0,y-H*.12,W,H*.24)}}
  if(c.wx==='rain'||c.wx==='storm'){g.strokeStyle='rgba(210,220,230,.35)';g.lineWidth=W/600;const n=Math.round(150+D*250);for(let i=0;i<n;i++){const x=r()*W,y=r()*H;g.beginPath();g.moveTo(x,y);g.lineTo(x-W*.008,y+H*.04);g.stroke()}}
  if(c.wx==='snow'){const n=Math.round(120+D*200);for(let i=0;i<n;i++){g.fillStyle=`rgba(255,255,255,${.5+r()*.5})`;g.beginPath();g.arc(r()*W,r()*H,(.6+r()*1.6)*W/500,0,7);g.fill()}}
  const L={golden:['soft-light','rgba(255,170,80,.45)'],dawn:['soft-light','rgba(255,150,170,.35)'],dusk:['multiply','rgba(150,100,170,.45)'],night:['multiply','rgba(40,52,100,.82)']}[c.lt];
  if(L){g.globalCompositeOperation=L[0];g.fillStyle=L[1];g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
  if(c.lt==='golden'&&D>.7&&(c.wx==='clear'||c.wx==='cloudy'||c.wx==='fog')){g.globalCompositeOperation='screen';for(let i=0;i<7;i++){const a=-.5+i*.17;g.fillStyle='rgba(255,220,160,.07)';g.beginPath();g.moveTo(W*.85,H*.3);g.lineTo(W*.85+Math.cos(Math.PI+a)*W*1.4,H*.3+Math.sin(Math.PI+a+.6)*H*1.2);g.lineTo(W*.85+Math.cos(Math.PI+a+.06)*W*1.4,H*.3+Math.sin(Math.PI+a+.66)*H*1.2);g.closePath();g.fill()}g.globalCompositeOperation='source-over'}
}

/* ---------- the three scenes ---------- */
function phAdams(g,W,H,D,c,r){
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2];
  phSky(g,W,H,c,D,r,.62);
  if(D>.3){phRidge(g,W,H,.6,.06,phMix('#6a7f9a',hz,.55),11,D)}
  const pts=[[0,.66],[.08,.6],[.2,.5],[.3,.39],[.38,.29],[.44,.215],[.49,.19],[.53,.188],[.57,.2],[.62,.235],[.67,.29],[.73,.37],[.8,.45],[.9,.55],[1,.63]];
  phMountain(g,W,H,pts,'#56515d',phMix('#f6f8fb',hz,.06),winter?.55:se==='Summer'?.4:.47,D,r,c,hz,'#8a5a48');
  phRidge(g,W,H,.63,.03,phMix('#3a5a52',hz,.45),4,D);
  const tc=phMix('#173a2a',hz,.12),lit=phMix('#2f5a3a','#e0c080',c.lt==='golden'?.4:.1);
  phForest(g,W,H,.67,.05,.13,tc,D,r,lit,winter,.9);
  phReflect(g,W,H,H*.69,D,phMix('#22485a',hz,.15));
  // near shore and framing trees
  g.fillStyle=winter?'#e8ecf0':se==='Fall'?'#6a5a32':'#4a6a32';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.88);for(let x=0;x<=W;x+=8)g.lineTo(x,H*(.9+fbm(x/60,2)*.05));g.lineTo(W,H);g.fill();
  if(!winter)phFlowers(g,W,H,H*.9,H,Math.round(D*120),se==='Fall'?['#c0402a','#d86a2a','#a8302a']:se==='Summer'?['#7a6ad8','#e8e0f0','#d84a3a','#f0d040']:['#f0f0e0','#e8d050'],r,D);
  if(D>.5){phFir(g,W*.04,H*1.02,H*.95,'#0f2a1c',D,r,'#1e3e28',winter);phFir(g,W*.97,H*1.04,H*.8,'#0f2a1c',D,r,'#1e3e28',winter)}
  phWeather(g,W,H,c,D,r);
}
// The real photo, graded for the current light, weather and season. Returns false until the image has loaded.
function phHelensPhoto(g,W,H,D,c,r){
  const im=typeof PH_HELENS_PHOTO!=='undefined'&&PH_HELENS_PHOTO;if(!im||!im.complete||!im.naturalWidth)return false;
  const s=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s,se=c.se,fx=(m,col)=>{g.globalCompositeOperation=m;g.fillStyle=col;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'};
  g.drawImage(im,(W-w)/2,(H-h)/2,w,h);
  // the photo is alpenglow already, so golden, dawn and dusk keep it as shot and day cools it toward blue
  if(c.lt==='day'){const sg=g.createLinearGradient(0,0,0,H*.5);sg.addColorStop(0,'rgba(90,150,230,.55)');sg.addColorStop(1,'rgba(150,190,235,0)');g.globalCompositeOperation='color';g.fillStyle=sg;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';fx('soft-light','rgba(170,205,255,.35)')}
  if(c.wx!=='clear'&&PH_WXSKY[c.wx]){fx('saturation','rgba(128,128,128,.6)');const sc=PH_WXSKY[c.wx],sg=g.createLinearGradient(0,0,0,H*.45);sg.addColorStop(0,phA(sc[0],.85));sg.addColorStop(.7,phA(sc[2],.7));sg.addColorStop(1,phA(sc[2],0));g.globalCompositeOperation='color';g.fillStyle=sg;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over';fx('multiply',c.wx==='storm'?'rgba(120,128,140,.7)':'rgba(205,210,216,.6)')}
  if(se==='Winter'||se==='Spring'){const sn=g.createLinearGradient(0,H*.38,0,H*.85);sn.addColorStop(0,'rgba(236,241,248,0)');sn.addColorStop(.5,`rgba(236,241,248,${se==='Winter'?.75:.3})`);sn.addColorStop(1,`rgba(246,249,252,${se==='Winter'?.92:.4})`);g.fillStyle=sn;g.fillRect(0,0,W,H)}
  else if(se==='Fall')fx('soft-light','rgba(225,140,40,.5)');
  phWeather(g,W,H,{lt:c.lt==='golden'||c.lt==='dawn'||c.lt==='dusk'?'day':c.lt,wx:c.wx,se},D,r);
  return true;
}
function phHelens(g,W,H,D,c,r){
  if(phHelensPhoto(g,W,H,D,c,r))return;
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2],snow=winter||se==='Spring';
  phSky(g,W,H,c,D,r,.58);
  if(D>.3)phRidge(g,W,H,.57,.05,phMix('#7a8a9a',hz,.6),21,D);
  const ash=phMix('#8f867a',hz,.15);
  // outer cone, flat south rim on the skyline
  const pts=[[0,.64],[.1,.58],[.22,.47],[.31,.37],[.37,.315],[.42,.3],[.5,.298],[.58,.302],[.63,.315],[.69,.36],[.78,.45],[.9,.56],[1,.62]];
  phMountain(g,W,H,pts,'#8a8076',phMix('#f2f3f4',hz,.08),snow?.44:.335,D*.8,r,c,hz,'#a8957e');
  // horseshoe crater: amphitheater open to the north, south rim on the skyline
  const crater=()=>{g.beginPath();g.moveTo(W*.37,H*.318);g.bezierCurveTo(W*.35,H*.42,W*.43,H*.5,W*.455,H*.6);g.lineTo(W*.555,H*.6);g.bezierCurveTo(W*.58,H*.5,W*.66,H*.42,W*.635,H*.318);for(let x=.635;x>=.37;x-=.01)g.lineTo(x*W,H*(.33+(fbm(x*40,5)-.5)*.02));g.closePath()};
  g.save();crater();const cg=g.createLinearGradient(0,H*.32,0,H*.6);cg.addColorStop(0,phMix('#9a8a7c',hz,.1));cg.addColorStop(.5,phMix('#6a5c52',hz,.1));cg.addColorStop(1,phMix('#5a5048',hz,.15));g.fillStyle=cg;g.fill();g.clip();
  if(D>.3){g.strokeStyle='rgba(40,30,25,.35)';g.lineWidth=W/500;for(let i=0;i<Math.round(10+D*50);i++){const x=W*(.38+r()*.25);g.beginPath();g.moveTo(x,H*.33);g.quadraticCurveTo(x+(W*.5-x)*.1,H*.4,x+(W*.505-x)*.35,H*(.42+r()*.06));g.stroke()}g.strokeStyle='rgba(230,220,205,.25)';for(let i=0;i<Math.round(D*25);i++){const x=W*(.38+r()*.25);g.beginPath();g.moveTo(x,H*.335);g.lineTo(x+(W*.5-x)*.25,H*(.39+r()*.04));g.stroke()}}
  // Crater Glacier wraps the dome like a horseshoe
  g.fillStyle=phMix('#e6eaee',hz,.1);g.beginPath();g.moveTo(W*.44,H*.5);g.quadraticCurveTo(W*.43,H*.58,W*.45,H*.6);g.lineTo(W*.47,H*.6);g.quadraticCurveTo(W*.46,H*.54,W*.46,H*.5);g.fill();g.beginPath();g.moveTo(W*.57,H*.5);g.quadraticCurveTo(W*.58,H*.58,W*.56,H*.6);g.lineTo(W*.54,H*.6);g.quadraticCurveTo(W*.55,H*.54,W*.55,H*.5);g.fill();
  // lava dome
  g.fillStyle=phMix('#6e6056',hz,.08);g.beginPath();g.moveTo(W*.44,H*.6);g.bezierCurveTo(W*.45,H*.47,W*.56,H*.46,W*.57,H*.6);g.closePath();g.fill();
  if(D>.6){g.fillStyle='rgba(30,22,18,.35)';g.beginPath();g.moveTo(W*.51,H*.56);g.bezierCurveTo(W*.52,H*.5,W*.55,H*.5,W*.555,H*.56);g.fill();g.fillStyle='rgba(200,180,160,.25)';g.beginPath();g.ellipse(W*.49,H*.5,W*.015,H*.008,0,0,7);g.fill()}
  g.restore();
  // debris fan out the breach
  g.fillStyle=phMix('#a89a88',hz,.15);g.beginPath();g.moveTo(W*.455,H*.6);g.lineTo(W*.555,H*.6);g.lineTo(W*.66,H*.65);g.lineTo(W*.36,H*.65);g.closePath();g.fill();
  if(D>.35&&c.wx!=='storm'){for(let i=0;i<(D>.7?12:5);i++){g.fillStyle=`rgba(240,240,236,${.1+r()*.12})`;g.beginPath();g.ellipse(W*(.505+(r()-.3)*.03+i*.004),H*(.47-i*.016),W*(.012+i*.004),H*(.012+i*.003),0,0,7);g.fill()}}
  // pumice plain
  g.fillStyle=winter?'#e6e8ea':phMix('#c2b59c',hz,.2);g.beginPath();g.moveTo(0,H*.63);g.quadraticCurveTo(W*.5,H*.555,W,H*.62);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  if(D>.4){g.strokeStyle=winter?'rgba(150,160,175,.4)':'rgba(120,105,85,.4)';g.lineWidth=W/600;for(let i=0;i<Math.round(D*30);i++){let x=W*r(),y=H*(.6+r()*.04);g.beginPath();g.moveTo(x,y);for(let k=0;k<5;k++){x+=(r()-.5)*W*.03;y+=H*.012;g.lineTo(x,y)}g.stroke()}}
  // blast-zone hills
  const hill=winter?'#d8dde2':se==='Fall'?'#8a7a4a':'#6e7d4a';
  g.fillStyle=phMix(hill,hz,.15);g.beginPath();g.moveTo(0,H*.7);g.quadraticCurveTo(W*.3,H*.64,W*.55,H*.72);g.quadraticCurveTo(W*.8,H*.68,W,H*.7);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  g.fillStyle=winter?'#eef0f2':hill;g.beginPath();g.moveTo(0,H*.8);g.quadraticCurveTo(W*.45,H*.74,W,H*.82);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  // downed logs, all laid flat pointing away from the mountain
  const nl=Math.round(30+D*170);for(let i=0;i<nl;i++){const y=H*(.7+Math.pow(r(),.8)*.3),x=r()*W,s=(y/H-.62)*2.2,len=W*.05*s*(.6+r()*.6),a=Math.atan2(y-H*.5,x-W*.5)*.25;g.strokeStyle=r()<.7?'#c8c0b4':'#8a8070';g.lineWidth=Math.max(.6,s*W/220);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len*.4);g.stroke()}
  for(let i=0;i<Math.round(6+D*14);i++){const x=r()*W,y=H*(.7+r()*.25),h=H*(.04+r()*.08)*(y/H);g.strokeStyle='#b8b0a4';g.lineWidth=Math.max(.8,h*.08);g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*2,y-h);g.stroke()}
  for(let i=0;i<Math.round(8+D*30);i++){const y=H*(.72+r()*.26);phFir(g,r()*W,y,H*.07*(y/H-.6)*3,'#2a5a32',D*.8,r,'#4a7a42',winter)}
  if(!winter)phFlowers(g,W,H,H*.84,H,Math.round(D*D*200),se==='Fall'?['#c8a040','#b06030']:['#7a5ad0','#8a6ae0','#d83a2a','#e8e0d0'],r,D);
  phWeather(g,W,H,c,D,r);
}
function phFalls(g,W,H,D,c,r){
  const se=c.se,winter=se==='Winter',hz=phSkyCols(c)[2],flow=se==='Spring'?1.12:se==='Summer'?.9:1;
  phSky(g,W,H,c,D,r,.3);
  phForest(g,W,H,.3,.16,.28,phMix('#2d4a3a',hz,.5),D*.7,r,null,winter,.7);
  phForest(g,W,H,.39,.18,.3,phMix('#1d3a28',hz,.22),D,r,phMix('#3a6a3a','#e0c080',c.lt==='golden'?.35:.05),winter,.8);
  // river above the lip, sliding toward the edge
  const lipY=x=>H*(.445-.018*Math.sin(Math.PI*clamp((x/W-.04)/.92,0,1))+(fbm(x/40,9)-.5)*.006);
  const ug=g.createLinearGradient(0,H*.39,0,H*.45);ug.addColorStop(0,phMix('#5a7a70',hz,.3));ug.addColorStop(1,'#7fa8a0');g.fillStyle=ug;g.fillRect(0,H*.39,W,H*.07);
  if(D>.4){g.fillStyle='rgba(235,245,245,.35)';for(let i=0;i<D*60;i++)g.fillRect(r()*W,H*(.395+r()*.045),W*(.02+r()*.05),.8)}
  // basalt ledge ends and the buttresses that split the curtain
  const base=.6,x0=.05-.03*(flow-1),x1=.95+.03*(flow-1);
  g.fillStyle='#2e2c2a';g.fillRect(0,H*.43,W,H*(base-.43+.02));
  const gaps=[];for(let x=x0+.06;x<x1-.04;x+=.1+r()*.12)gaps.push([x,(.006+r()*.014)/flow,.3+r()*.7]);
  const st=D>.6?1:D>.3?2:4;
  for(let px=x0*W;px<x1*W;px+=st){const xn=px/W;const top=lipY(px),bot=H*(base+.012);
    const v=fbm(px/(5+D*6),1.3),edgeF=clamp(Math.min(xn-x0,x1-xn)*25,0,1);
    const gr=g.createLinearGradient(0,top,0,bot);gr.addColorStop(0,D>.5?phMix('#5f9488','#d8ecec',.25+v*.3):'#d8ecee');gr.addColorStop(.1,phMix('#f6fbfb','#cfe0e4',v*.4));gr.addColorStop(.6,phMix('#e8f2f4','#9fb8c2',v*.55));gr.addColorStop(1,'#fafdfd');
    g.globalAlpha=.55+.45*edgeF;g.fillStyle=gr;g.fillRect(px,top,st+.5,bot-top);g.globalAlpha=1}
  if(D>.55){g.lineWidth=W/800;for(let i=0;i<Math.round(D*320);i++){const x=W*(x0+r()*(x1-x0)),y=lipY(x)+H*(.01+r()*.08);g.strokeStyle=r()<.5?'rgba(110,140,155,.35)':'rgba(255,255,255,.6)';g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*1.5,y+H*(.02+r()*.06));g.stroke()}}
  // basalt buttresses splitting the curtain, irregular, with water spilling over the low ones
  for(const[gx,gw,ht]of gaps){const top=lipY(gx*W)-H*.004,bot=top+(H*(base+.01)-top)*(.35+ht*.65),wd=gw*W*1.3;
    g.fillStyle='#363330';g.beginPath();g.moveTo(gx*W-wd*.6,top+H*.004);for(let k=0;k<=6;k++){const t=k/6;g.lineTo(gx*W-wd*(.6+.5*Math.sin(t*3)+(r()-.5)*.4),top+(bot-top)*t)}g.quadraticCurveTo(gx*W,bot+H*.02,gx*W+wd*.7,bot);for(let k=6;k>=0;k--){const t=k/6;g.lineTo(gx*W+wd*(.5+.5*Math.sin(t*3)+(r()-.5)*.4),top+(bot-top)*t)}g.closePath();g.fill();
    if(D>.5){g.fillStyle='rgba(15,12,10,.4)';g.fillRect(gx*W+wd*.15,top+H*.01,wd*.4,(bot-top)*.8);if(!winter){g.fillStyle='rgba(90,130,55,.8)';g.beginPath();g.ellipse(gx*W,top+H*.006,wd*.9,H*.006,0,0,7);g.fill()}}
    if(ht<.6||D>.6){g.strokeStyle='rgba(240,248,248,.7)';g.lineWidth=W/900;for(let k=0;k<(D>.6?8:3);k++){const x=gx*W+(r()-.5)*wd*1.4;g.beginPath();g.moveTo(x,top);g.lineTo(x+(r()-.5)*2,top+(bot-top)*(.3+r()*.7));g.stroke()}}}
  // mossy ledge walls past the curtain ends
  for(const [a,b] of [[0,x0],[x1,1]]){g.fillStyle='#34322e';g.fillRect(a*W,H*.42,(b-a)*W,H*.2);if(!winter){g.fillStyle='rgba(80,120,50,.75)';for(let i=0;i<D*30+4;i++)g.beginPath(),g.ellipse((a+r()*(b-a))*W,H*(.42+r()*.15),W*.015,H*.01,0,0,7),g.fill()}}
  // foam and mist
  for(let i=0;i<Math.round(50+D*120);i++){g.fillStyle=`rgba(250,252,252,${.4+r()*.55})`;g.beginPath();g.ellipse(W*(x0+r()*(x1-x0)),H*(base+.005+r()*.04),W*(.01+r()*.035),H*(.008+r()*.02),0,0,7);g.fill()}
  if(D>.45){const gm=g.createLinearGradient(0,H*(base-.12),0,H*(base+.06));gm.addColorStop(0,'rgba(240,246,248,0)');gm.addColorStop(.65,'rgba(240,246,248,.5)');gm.addColorStop(1,'rgba(240,246,248,0)');g.fillStyle=gm;g.fillRect(0,H*(base-.12),W,H*.18)}
  // pool, with the falls smeared in its surface
  const pg=g.createLinearGradient(0,H*(base+.04),0,H);pg.addColorStop(0,'#6a9a90');pg.addColorStop(.25,'#2e6a5e');pg.addColorStop(1,'#163a34');g.fillStyle=pg;g.fillRect(0,H*(base+.04),W,H);
  if(D>.55){const rg=g.createLinearGradient(0,H*(base+.04),0,H*(base+.16));rg.addColorStop(0,'rgba(225,240,240,.3)');rg.addColorStop(1,'rgba(225,240,240,0)');g.fillStyle=rg;g.fillRect(W*x0,H*(base+.04),W*(x1-x0),H*.12)}
  for(let i=0;i<Math.round(30+D*140);i++){const y=H*(base+.05+Math.pow(r(),1.3)*.4),x=r()*W;g.fillStyle=`rgba(230,245,242,${.1+r()*.25})`;g.beginPath();g.ellipse(x,y,W*(.01+r()*.05),Math.max(.5,(y/H-.6)*3),0,0,7);g.fill()}
  // banks: big firs and bigleaf maple leaf clusters
  const maple=se==='Fall'?['#d8902a','#c86a20','#e8b840','#b8501a']:winter?['#8a8a80','#a0a098']:['#5a8a3a','#4a7a32','#6a9a42','#3a6a2a'];
  for(const side of[0,1]){const bx=side?W:0,dir=side?-1:1;for(let i=0;i<(D>.5?3:2);i++)phFir(g,bx+dir*W*(.02+i*.06),H*(.64+i*.02),H*(.72-i*.12),'#122a1c',D,r,'#24442c',winter);
    for(let k=0;k<Math.round(2+D*4);k++){const cx=bx+dir*W*(.05+r()*.12),cy=H*(.15+r()*.4),cs=W*(.04+r()*.04);for(let i=0;i<Math.round(8+D*30);i++){const a=r()*7,d=Math.sqrt(r())*cs;g.fillStyle=phA(pick2(maple,r),.9);g.beginPath();g.ellipse(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.7,cs*(.12+r()*.1),cs*(.08+r()*.06),r()*3,0,7);g.fill()}}}
  // foreground boulders with moss caps, gravel bar
  for(let i=0;i<(D>.5?6:3);i++){const x=W*(.02+r()*.3),y=H*(.88+r()*.1),s=W*(.05+r()*.06);g.fillStyle='#45443f';g.beginPath();g.ellipse(x,y,s,s*.55,0,0,7);g.fill();g.fillStyle='rgba(20,20,18,.35)';g.beginPath();g.ellipse(x+s*.2,y+s*.15,s*.8,s*.35,0,0,7);g.fill();g.fillStyle=winter?'#eef2f4':'#5e8e30';g.beginPath();g.ellipse(x-s*.1,y-s*.32,s*.75,s*.22,0,0,7);g.fill()}
  g.fillStyle=winter?'#e0e4e6':'#a89a80';g.beginPath();g.moveTo(W*.62,H);g.quadraticCurveTo(W*.8,H*.88,W,H*.86);g.lineTo(W,H);g.fill();
  if(D>.6){for(let i=0;i<D*120;i++){g.fillStyle=pick2(['#8a7a60','#c0b49a','#6a5e4a'],r);g.beginPath();g.ellipse(W*(.66+r()*.34),H*(.9+r()*.1),W*.005,H*.003,0,0,7);g.fill()}}
  if(D>.7){g.strokeStyle='#2a1e14';g.lineWidth=W/120;g.beginPath();g.moveTo(-5,H*.08);g.quadraticCurveTo(W*.18,H*.04,W*.36,H*.12);g.stroke();for(let i=0;i<40;i++){g.fillStyle=phA(pick2(maple,r),.9);g.beginPath();g.ellipse(W*(.03+r()*.32),H*(.05+r()*.1),W*.018,H*.012,r()*3,0,7);g.fill()}g.fillStyle='rgba(110,150,60,.8)';for(let i=0;i<14;i++)g.fillRect(W*(.02+r()*.3),H*(.07+r()*.03),W*.004,H*(.02+r()*.05))}
  phWeather(g,W,H,c,D,r);
}
const PH_SCENES={adams:phAdams,helens:phHelens,falls:phFalls};

/* ---------- finishing by skill ---------- */
function phBlur(src,k){const w=Math.max(1,Math.round(src.width/k)),h=Math.max(1,Math.round(src.height/k)),t=document.createElement('canvas');t.width=w;t.height=h;const tg=t.getContext('2d');tg.imageSmoothingEnabled=true;tg.drawImage(src,0,0,w,h);const o=document.createElement('canvas');o.width=src.width;o.height=src.height;const og=o.getContext('2d');og.imageSmoothingEnabled=true;og.drawImage(t,0,0,src.width,src.height);return o}
function phWatercolor(cv,w){
  const W=cv.width,H=cv.height,g=cv.getContext('2d'),s=g.getImageData(0,0,W,H).data,b=phBlur(cv,2.5).getContext('2d').getImageData(0,0,W,H).data;
  const o=g.createImageData(W,H),d=o.data,paper=[251,247,238],lum=new Float32Array(W*H);
  for(let i=0;i<W*H;i++)lum[i]=(b[i*4]*.3+b[i*4+1]*.59+b[i*4+2]*.11)/255;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const dx=Math.round((vnoise(x/22,y/22)-.5)*3*w),dy=Math.round((vnoise(x/22+50,y/22)-.5)*3*w);
    const sx=clamp(x+dx,1,W-2),sy=clamp(y+dy,1,H-2),j=(sy*W+sx)*4,i=(y*W+x)*4,q=sy*W+sx;
    const gx=lum[q+1]-lum[q-1],gy=lum[q+W]-lum[q-W],edge=clamp(Math.hypot(gx,gy)*3.2,0,.6);
    const L=lum[q],gran=(hash(x*7,y*13)*.5+vnoise(x/2.5,y/2.5)*.5)*clamp(1-L,0,1)*.12,pap=.965+hash(x,y*3)*.035;
    const avg=(b[j]+b[j+1]+b[j+2])/3;
    for(let k=0;k<3;k++){let v=b[j+k]*.65+s[j+k]*.35;
      v=avg+(v-avg)*1.18;                       // pigment saturation
      v=v*.7+Math.round(v/28)*28*.3;           // flat washes
      v+=(255-v)*.1;                            // transparent, lets paper through
      v*=1-edge*.45-gran;                       // pigment pools at edges, granulates in the darks
      d[i+k]=clamp(v*pap,0,255)}
    const m=Math.min(x,y,W-1-x,H-1-y),edgeN=6+vnoise(x/8,y/8)*12+hash(x,y)*3,a=clamp((edgeN-m)/7,0,1);
    for(let k=0;k<3;k++)d[i+k]=d[i+k]*(1-a)+paper[k]*a;
    d[i+3]=255}
  g.putImageData(o,0,0);
}
function phFinish(src,q,seed){
  const r=mulberry(seed+3),o=document.createElement('canvas');o.width=PH_W;o.height=PH_H;const g=o.getContext('2d');
  if(q<5){
    const k=q<2?6:q<3?4.5:q<4?3:2,tilt=(r()-.5)*(5-q)*.05;
    const t=document.createElement('canvas');t.width=Math.round(PH_W/k);t.height=Math.round(PH_H/k);const tg=t.getContext('2d');tg.drawImage(src,0,0,t.width,t.height);
    g.fillStyle='#222';g.fillRect(0,0,PH_W,PH_H);g.save();g.translate(PH_W/2,PH_H/2);g.rotate(tilt);g.scale(1+Math.abs(tilt)*1.2,1+Math.abs(tilt)*1.2);g.imageSmoothingEnabled=q>=3;g.drawImage(t,-PH_W/2,-PH_H/2,PH_W,PH_H);
    if(q<3){g.globalAlpha=.35;g.drawImage(t,-PH_W/2+6,-PH_H/2+2,PH_W,PH_H);g.globalAlpha=1}g.restore();
    g.fillStyle=`rgba(255,250,235,${(5-q)*.07})`;g.fillRect(0,0,PH_W,PH_H);
    if(q<2){const th=g.createRadialGradient(PH_W*.06,PH_H*.95,4,PH_W*.06,PH_H*.95,PH_W*.18);th.addColorStop(0,'rgba(200,120,100,.95)');th.addColorStop(.7,'rgba(160,90,80,.7)');th.addColorStop(1,'rgba(160,90,80,0)');g.fillStyle=th;g.fillRect(0,0,PH_W,PH_H)}
  }else{
    g.drawImage(src,0,0);
    if(q>=7){const cp=document.createElement('canvas');cp.width=PH_W;cp.height=PH_H;cp.getContext('2d').drawImage(o,0,0);g.globalCompositeOperation='overlay';g.globalAlpha=.3;g.drawImage(cp,0,0);const bl=phBlur(o,6);g.globalCompositeOperation='screen';g.globalAlpha=.1;g.drawImage(bl,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
    if(q<7){for(let i=0;i<1400;i++){g.fillStyle=`rgba(${r()<.5?0:255},${r()<.5?0:255},${r()<.5?0:255},.06)`;g.fillRect(r()*PH_W,r()*PH_H,1,1)}}
    if(q>=6&&q<9.3){const v=g.createRadialGradient(PH_W/2,PH_H/2,PH_H*.4,PH_W/2,PH_H/2,PH_W*.65);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=v;g.fillRect(0,0,PH_W,PH_H)}
    if(q>=9.3)phWatercolor(o,clamp((q-9.3)/.7,.5,1));
  }
  return o;
}
function phScene(id,D,c,seed,big){const cv=document.createElement('canvas');cv.width=big?PH_BW:PH_W;cv.height=big?PH_BH:PH_H;PH_SCENES[id](cv.getContext('2d'),cv.width,cv.height,D,c,mulberry(seed));return cv}
// Render a finished photo: crop the wide scene where you framed it, then finish it by quality
function phRender(p){
  const big=phScene(p.id,clamp(p.q/10,.1,1),{lt:p.lt,wx:p.wx,se:p.se},p.seed,1);
  const crop=document.createElement('canvas');crop.width=PH_W;crop.height=PH_H;
  crop.getContext('2d').drawImage(big,clamp(p.cx*PH_BW-PH_W/2,0,PH_BW-PH_W),clamp(p.cy*PH_BH-PH_H/2,0,PH_BH-PH_H),PH_W,PH_H,0,0,PH_W,PH_H);
  return phFinish(crop,p.q,p.seed);
}
const phURLCache=new Map();
function phURL(p){const k=[p.id,p.q,p.lt,p.wx,p.se,p.seed,p.cx,p.cy].join('|');if(!phURLCache.has(k)){if(phURLCache.size>12)phURLCache.delete(phURLCache.keys().next().value);phURLCache.set(k,phRender(p).toDataURL('image/jpeg',.9))}return phURLCache.get(k)}

/* ---------- the shoot ---------- */
function photoShoot(id){
  const P=phState(),L=LANDMARKS[id];
  if(act()===1)return toast('Film\'s for squatches, Dale.');
  if(P.shot[id]===S.day)return say(L.where,'You already got your shot here today. The light\'ll be different tomorrow.');
  if(S.energy<3)return toast("You're plumb wore out. Eat somethin' or hit the hay.");
  const c=phCond(),lvl=lv('Photography'),seed=(Math.random()*1e9)|0,view=phScene(id,.55,c,seed,1);
  const shake=Math.max(2,(10-lvl)*4.5*camShake()),sweep=28+(10-lvl)*3,[tx,ty]=L.target;
  let t=Math.random()*10,run=true,fx=.5,fy=.5;
  const fw=PH_W/PH_BW,fh=PH_H/PH_BH;
  openModal(`<h2>Framin' up ${esc(L.name)}</h2><p class=sub>${esc(L.tip)} Shootin' ${PH_LTNAME[c.lt]}${c.wx!=='clear'?', '+c.wx:''}.</p><canvas id=phView class=vista width=${PH_BW} height=${PH_BH}></canvas><p class=sub>Snap when the white frame lines up with the dotted guide.${lvl<4?' Your hands are shaky. Photography skill steadies them.':''}</p><div class=btns><button class="btn hot" data-a=snap>Snap</button><button class=btn data-a=quit>Never mind</button></div>`,{_lock:1,snap:()=>snap(),quit:()=>{run=false;removeEventListener('keydown',kd);closeModal()}});
  const cv=$('#phView'),g=cv.getContext('2d');
  const kd=e=>{if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE'){e.preventDefault();if(!e.repeat)snap()}};addEventListener('keydown',kd);
  const tick=()=>{if(!run)return;t+=1/60;
    fx=tx+(Math.sin(t*.55)*sweep+Math.sin(t*2.3)*shake*.6+Math.sin(t*5.1+1)*shake*.4)/PH_BW;
    fy=ty+(Math.cos(t*.43)*sweep*.6+Math.cos(t*2.9)*shake*.6+Math.sin(t*4.4)*shake*.4)/PH_BH;
    fx=clamp(fx,fw/2,1-fw/2);fy=clamp(fy,fh/2,1-fh/2);
    g.drawImage(view,0,0);g.fillStyle='rgba(0,0,0,.45)';const x=(fx-fw/2)*PH_BW,y=(fy-fh/2)*PH_BH;
    g.fillRect(0,0,PH_BW,y);g.fillRect(0,y+PH_H,PH_BW,PH_BH);g.fillRect(0,y,x,PH_H);g.fillRect(x+PH_W,y,PH_BW,PH_H);
    g.setLineDash([6,5]);g.strokeStyle='rgba(255,230,140,.9)';g.lineWidth=2;g.strokeRect((tx-fw/2)*PH_BW,(ty-fh/2)*PH_BH,PH_W,PH_H);g.setLineDash([]);
    g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(x,y,PH_W,PH_H);g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.35)';for(const k of[1,2]){g.beginPath();g.moveTo(x+PH_W*k/3,y);g.lineTo(x+PH_W*k/3,y+PH_H);g.moveTo(x,y+PH_H*k/3);g.lineTo(x+PH_W,y+PH_H*k/3);g.stroke()}
    requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
  const snap=()=>{if(!run)return;run=false;removeEventListener('keydown',kd);sfx.snap();
    const off=Math.hypot((fx-tx)*PH_BW,(fy-ty)*PH_BH),comp=clamp(1-off/55,0,1);
    const light={golden:.6,dawn:.4,day:0,dusk:.2,night:-3}[c.lt]+({storm:-1,rain:id==='falls'?.2:-.4,fog:id==='falls'?.4:-.2,snow:.2}[c.wx]||0);
    const q=+clamp(lvl-(1-comp)*2.5+light+camQuality(),1,10).toFixed(1);
    const ph={id,q,lt:c.lt,wx:c.wx,se:c.se,seed,cx:+fx.toFixed(3),cy:+fy.toFixed(3),day:S.day};
    S.energy-=3;S.time+=20;P.shot[id]=S.day;P.album.unshift(ph);let dropped='';if(P.album.length>30){P.album.pop();dropped='<p class=sub>Your album holds 30. The oldest one got tossed.</p>'}
    const first=!P.firstAt||!P.firstAt[id];P.firstAt=P.firstAt||{};P.firstAt[id]=1;
    xp('Photography',10+comp*12+(first?20:0)+(q>=7?10:0));S.st.views[id]=1;
    const open=PH_QUESTS.filter(qq=>!P.done[qq.id]&&lvl>=qq.lv&&qq.ok(ph));
    const url=phURL(ph);
    openModal(`<h2>${phGrade(q)}</h2><img class=polaroid src="${url}" alt="Your photo of ${esc(L.name)}"><dl class=stats><dt>Quality</dt><dd>${q}/10</dd><dt>Framing</dt><dd>${Math.round(comp*100)}%</dd><dt>Light</dt><dd>${PH_LTNAME[c.lt]}${c.wx!=='clear'?', '+c.wx:''}</dd><dt>Print value</dt><dd>$${phPrice(q)}</dd></dl>${open.length?`<p><b>The Pioneer wants this!</b> Fits "${esc(open[0].name)}". Drop it off at any Help Wanted board.</p>`:''}${dropped}<div class=btns><button class="btn hot" data-a=close>Into the album</button></div>`);
  };
}

/* ---------- photo quests (Skamania County Pioneer) ---------- */
const PH_QUESTS=[
  {id:'falls1',lv:1,name:'Falls for the front page',desc:'Any photo of Lower Lewis Falls, quality 2+',pay:40,ok:p=>p.id==='falls'&&p.q>=2},
  {id:'adams1',lv:1,name:'Mt. Adams postcard',desc:'Mt. Adams, quality 3+',pay:60,ok:p=>p.id==='adams'&&p.q>=3},
  {id:'helens1',lv:2,name:'May 18th anniversary',desc:'Mt. St. Helens, quality 4+',pay:80,ok:p=>p.id==='helens'&&p.q>=4},
  {id:'adamsG',lv:3,name:'Golden hour on Adams',desc:'Mt. Adams at sunrise or sunset golden hour, quality 5+',pay:120,ok:p=>p.id==='adams'&&p.lt==='golden'&&p.q>=5},
  {id:'fallsMist',lv:4,name:'Falls in the mist',desc:'Lower Lewis Falls in fog or rain, quality 6+',pay:150,ok:p=>p.id==='falls'&&(p.wx==='fog'||p.wx==='rain')&&p.q>=6},
  {id:'helensW',lv:5,name:'Winter on the volcano',desc:'Mt. St. Helens in winter, quality 6+',pay:160,ok:p=>p.id==='helens'&&p.se==='Winter'&&p.q>=6},
  {id:'fallsFall',lv:6,name:'Fall color at the falls',desc:'Lower Lewis Falls in fall, quality 7+',pay:200,ok:p=>p.id==='falls'&&p.se==='Fall'&&p.q>=7},
  {id:'helensDusk',lv:6,name:'Alpenglow on Helens',desc:'Mt. St. Helens at dusk or golden hour, quality 7+',pay:220,ok:p=>p.id==='helens'&&(p.lt==='dusk'||p.lt==='golden')&&p.q>=7},
  {id:'adamsCal',lv:8,name:'Calendar cover',desc:'Mt. Adams, quality 9+',pay:400,ok:p=>p.id==='adams'&&p.q>=9},
  {id:'gallery',lv:9,name:'Gallery show in Trout Lake',desc:'All three landmarks, each quality 9.5+',pay:1000,multi:1,ok:p=>p.q>=9.5}
];
function phQuestMatch(qq){const P=phState();if(qq.multi){const pick=['adams','helens','falls'].map(id=>P.album.find(p=>p.id===id&&qq.ok(p)));return pick.every(Boolean)?pick:null}const p=P.album.filter(qq.ok).sort((a,b)=>a.q-b.q)[0];return p?[p]:null}
function photoDesk(back){
  const P=phState(),lvl=lv('Photography');
  let h=`<h2>Skamania County Pioneer</h2><p class="sub quote">Marge at the photo desk: "${esc(keepPick('marge',['We pay for pictures folks wanna look at. Not your thumb.','Golden hour, hon. Everything looks better at golden hour.','Fog at the falls sells. Don\'t ask me why.','Bring me somethin\' that looks like a painting and I\'ll put it on the wall.']))}"</p><p>Photography level ${lvl}. ${P.album.length} photo${P.album.length===1?'':'s'} in your album.</p><h3>Wanted</h3>`;
  for(const qq of PH_QUESTS){if(P.done[qq.id])continue;const locked=lvl<qq.lv,m=!locked&&phQuestMatch(qq);
    h+=`<div class=row><div><b>${esc(qq.name)}</b><small>${esc(qq.desc)}${locked?` · needs Photography ${qq.lv}`:m?' · you have one':''}</small></div><div class=r><span class=price>$${qq.pay}</span><button class=btn data-a=turn data-v=${qq.id} ${m?'':'disabled'}>Turn in</button></div></div>`}
  const dn=PH_QUESTS.filter(q=>P.done[q.id]).length;if(dn)h+=`<p class=sub>${dn} of ${PH_QUESTS.length} assignments done.</p>`;
  h+=`<div class=btns><button class=btn data-a=album>Sell prints from your album</button>${back?'<button class=btn data-a=back>Back to the board</button>':''}<button class="btn hot" data-a=close>Done</button></div>`;
  openModal(h,{turn:id=>{const qq=PH_QUESTS.find(x=>x.id===id),m=phQuestMatch(qq);if(!m)return;for(const p of m)P.album.splice(P.album.indexOf(p),1);P.done[id]=1;S.money+=qq.pay;xp('Photography',30+qq.lv*8);addRep('Stevenson',6);sfx.goal();toast(`The Pioneer bought it. +$${qq.pay}.`);if(id==='gallery')toast('Your photos hang in a Trout Lake gallery now. Folks drive up from Portland to see \'em.');photoDesk(back)},album:()=>photoAlbum(true,back),back:()=>back&&back()});
}
function photoAlbum(selling,back){
  const P=phState();let h=`<h2>Photo album</h2><p class=sub>${selling?'Marge buys prints. Better photos pay more.':'Take photos at viewpoints around the county: look for the binocular signs. Pick the camera at a viewpoint, or use "Take a photo" there.'}</p>`;
  if(!P.album.length)h+='<p class=sub>Nothin\' in here yet.</p>';
  P.album.forEach((p,i)=>{h+=`<div class=row><div><b>${esc(LANDMARKS[p.id].name)} · ${phGrade(p.q)}</b><small>${p.q}/10 · ${PH_LTNAME[p.lt]}${p.wx!=='clear'?', '+p.wx:''} · ${p.se}, day ${p.day}</small></div><div class=r><button class=btn data-a=view data-v=${i}>Look</button>${selling?`<span class=price>$${phPrice(p.q)}</span><button class=btn data-a=sell data-v=${i}>Sell</button>`:''}</div></div>`});
  h+=`<div class=btns>${selling?'<button class=btn data-a=desk>Back to Marge</button>':''}<button class="btn hot" data-a=close>Done</button></div>`;
  openModal(h,{view:i=>{const p=P.album[+i];if(!p)return;openModal(`<h2>${esc(LANDMARKS[p.id].name)}</h2><img class=polaroid src="${phURL(p)}" alt="Photo of ${esc(LANDMARKS[p.id].name)}"><p class=sub>${phGrade(p.q)} · ${p.q}/10 · ${PH_LTNAME[p.lt]}</p><div class=btns>${selling?'':'<button class=btn data-a=fr>Frame it for the house ($15)</button>'}<button class="btn hot" data-a=bk>Back</button></div>`,{fr:()=>{framePhoto(+i);photoAlbum(selling,back)},bk:()=>photoAlbum(selling,back)})},
    sell:i=>{const p=P.album[+i];if(!p)return;P.album.splice(+i,1);S.money+=phPrice(p.q);xp('Photography',3);sfx.pick();photoAlbum(selling,back)},desk:()=>photoDesk(back)});
}
// Camera tool near a viewpoint frames a landmark shot instead of the squatch viewfinder
function nearLandmark(){for(const o of OBJ)if(o.t==='view'&&dist(pl.x,pl.y,o.x,o.y)<3)return o.id;return null}
