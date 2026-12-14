// Camp Hollow art: a hunting lodge compound. Dark logs with pale chinking, river-rock stone,
// green standing-seam roofs, antlers over the doors, lanterns on the walks.
// Painter units are 16 per map tile, like js/bldg-art.js. Layout lives in js/camp.js.
const CA={log:'#6a4529',logL:'#8a5e38',logD:'#3e2716',chink:'#d6c9a6',roof:'#2f4a35',roofL:'#466a4c',roofD:'#1e3122',
  trim:'#2a1a0e',door:'#7a2e1e',stone:'#8a8478',plank:'#7a5a3a',antler:'#efe4c8',iron:'#2a2a2a'};

/* ---------- pieces ---------- */
// Stacked round logs with chinking between, and saddle-notched log ends past each corner
function caLogs(x,y,w,h,ends=true){
  RR(CA.log,x,y,w,h,.4);const s=[],c=[],step=3.6;
  for(let yy=y+step;yy<y+h-.4;yy+=step){c.push([x,yy,x+w,yy]);s.push([x,yy-.9,x+w,yy-.9])}
  baLines(CA.chink,.55,c,.85);baLines(CA.logD,.4,s,.55);
  for(let yy=y+.4;yy<y+h-1;yy+=step*1.6)baLines(CA.logL,.3,[[x+2+((yy*7)%9),yy+1.2,x+w*.4+((yy*5)%13),yy+1.2]],.5);
  if(ends)for(let yy=y+step/2;yy<y+h;yy+=step){for(const ex of[x-1.4,x+w+1.4]){E(CA.logL,ex,yy,1.9,1.7);E('#b08a5a',ex,yy,1.1,1,0,0);E(CA.logD,ex,yy,.35,.35,0,0)}}}
// Metal roof: standing seams running down the slope
function caRoof(pts,col=CA.roof){PG(col,pts);pc.save();pc.beginPath();pts.forEach(([x,y],i)=>i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y)));pc.closePath();pc.clip();
  const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=[];for(let xx=x0+2.4;xx<x1;xx+=3.4)s.push([xx,y0,xx,y1]);
  baLines(sh(col,.22),.45,s,.7);baLines(sh(col,-.3),.3,s.map(([a,b,c,d])=>[a+.9,b,c+.9,d]),.6);pc.restore()}
// River rock: rounded stones in gray and tan
function caRock(x,y,w,h,seed=1){RR('#5e5a52',x,y,w,h,.8);const r=mulberry(seed*97+Math.round(x*3+y*11));let k=0;
  for(let yy=y+1.5;yy<y+h-.5;yy+=2.8,k++)for(let xx=x+(k%2?2.6:1.4);xx<x+w-.6;xx+=3.4+r()*1.2){const c=['#9a948a','#8a8478','#a89a84','#7e786e','#b0a894'][Math.floor(r()*5)];E(c,Math.min(xx,x+w-1.6),yy,1.6+r()*.5,1.2+r()*.3,0,.3)}}
// A rack of elk antlers on a plaque, centered on (cx,cy)
function caAntlers(cx,cy,s=1){const L=(pts,w)=>LN(CA.antler,w*s,pts.map(([x,y])=>[cx+x*s,cy+y*s]));
  for(const m of[-1,1]){L([[0,0],[m*3,-2],[m*6,-5],[m*8,-9],[m*8.5,-13]],1);L([[m*2.2,-1.5],[m*4,-6]],.7);L([[m*4.6,-3.6],[m*7,-7.6]],.6);L([[m*6.4,-6],[m*5.6,-10.6]],.6);L([[m*7.8,-8.6],[m*10.4,-11]],.55)}
  E('#5a3a22',cx,cy+1*s,2.4*s,2*s);E('#3a2414',cx,cy+.8*s,1.2*s,1*s,0,0)}
function caWin(u,x,y,w,h,o={}){baWin(u,x,y,w,h,{trim:o.trim||'#3a2414',mull:2,rows:2,sill:1,shut:o.shut,box:o.box})}
function caLantern(u,x,y){baLamp(u,x,y,'#ffd890')}
function caSnow(u,pts,d){baSnow(u,pts,d)}

/* ---------- the lodge ---------- */
function drawHouse(sx,sy,Wd,Bt){
  const u={W:Wd,B:Bt,night:dark()>.3,snow:typeof snowOn==='function'&&snowOn()};u.glow=u.night?'#ffd97a':'#a8cad8';
  const two=cabinHas('bunk'),st=24,base=Bt-6,top=base-st*(two?2:1),ridge=top-21,cx=Wd/2;
  bx=sx-Wd/2*p;by=sy-Bt*p;fl=false;fw=Wd;const cel=cabinHas('cellar');SHD(Wd/2+(cel?4:0),Bt,Wd/2+(cabinHas('hottub')?(cel?26:18):cel?10:6),2.8);
  // cellar storm doors on the east end (the west side is the camp road)
  if(cel){const e=Wd;PG('#4a321c',[[e+15,Bt],[e+4,Bt-6],[e+2,Bt-6],[e+2,Bt]]);PG('#5a3e24',[[e+13,Bt],[e+4,Bt-5],[e+4,Bt]],0);LN(CA.iron,.4,[[e+6,Bt-2.6],[e+9,Bt-2.6]])}
  // deck and hot tub off the east end, past the cellar if there is one
  if(cabinHas('hottub')){const x0=Wd+(cel?17:1),x1=x0+30;
    RR('#6a4a2c',x0,Bt-10,x1-x0,4,.3);baLines('#4a321c',.3,[[x0,Bt-8,x1,Bt-8]],.6);baPosts('#4a321c',x0+2,x1-2,4,Bt-7,Bt,1.6);
    E('#4a321c',x0+15,Bt-13,11,5);caLogs(x0+4,Bt-16,22,4,false);E('#7ac8d8',x0+15,Bt-16.4,9.6,3.2,0,0);E('rgba(255,255,255,.35)',x0+12,Bt-17,3,.8,0,0);
    for(let i=0;i<3;i++){const t=(T*.4+i/3)%1;E(`rgba(240,240,240,${.4*(1-t)})`,x0+10+i*5+Math.sin(T+i)*1.4,Bt-18-t*9,1.6+t*1.6,1.1+t,0,0)}
    LN(CA.logD,.8,[[x1-1,Bt-10],[x1-1,Bt-19],[x0+24,Bt-19]]);LN(CA.logD,.8,[[x1-1,Bt-15],[x0+26,Bt-15]])}
  // stone footing, log walls, floor line between stories
  caRock(-2,base,Wd+4,6,3);caLogs(0,top,Wd,base-top);
  if(two){RR(CA.logD,-2,base-st-1.2,Wd+4,2.4,.4);RR(CA.logL,-2,base-st-1.2,Wd+4,.8,.3,0)}
  // big river-rock chimney up the west end
  if(cabinHas('stove'))for(let i=0;i<4;i++){const t=(T*.45+i/4)%1;E(`rgba(214,214,214,${.45*(1-t)})`,-7.5+Math.sin(T+i*2)*1.6+t*4,ridge-10-t*14,1.6+t*2.6,1.2+t*2,0,0)}
  // main roof: one long gable, deep eaves
  caRoof([[-8,top+4],[cx-26,ridge],[cx+26,ridge],[Wd+8,top+4]]);LN(CA.roofD,1.1,[[-8,top+4],[Wd+8,top+4]]);LN(CA.roofL,.8,[[cx-26,ridge],[cx+26,ridge]]);
  caSnow(u,[[-8,top+4],[cx-26,ridge],[cx+26,ridge],[Wd+8,top+4]],3);
  // big river-rock chimney up the outside of the west end, past the eave
  {const chx=-13,chw=11;caRock(chx+1,top+8,chw-2,base-top-2,7);caRock(chx,ridge-6,chw,top+12-ridge+6,9);RR('#5e5a52',chx-1,ridge-8,chw+2,3,.4);if(u.snow)RR('#f4f6fa',chx-1,ridge-9,chw+2,1.4,.6,0)}
  // lookout cupola: a small log cab straddling the middle of the ridge, window on the front, hip roof and a flag
  if(cabinHas('tower')){const x0=cx,cb=ridge+1,ct=ridge-13,rf=[[x0-13,ct+1],[x0-4,ct-8],[x0+4,ct-8],[x0+13,ct+1]];caLogs(x0-10,ct,20,cb-ct,false);RR('#3a2414',x0-7,ct+2.5,14,7,.3);RR(u.glow,x0-6,ct+3.2,12,5.6,.2,0);baLines('#3a2414',.6,[[x0-2,ct+3,x0-2,ct+9],[x0+2,ct+3,x0+2,ct+9]]);
    caRoof(rf);LN(CA.roofL,.6,[[x0-4,ct-8],[x0+4,ct-8]]);LN(CA.iron,.5,[[x0,ct-8],[x0,ct-14]]);PG(CA.iron,[[x0,ct-14],[x0+6,ct-13.4],[x0+7,ct-12.2],[x0,ct-12]],0);
    caSnow(u,rf,1.6)}
  // upstairs windows
  if(two)for(const x of[4,16,Wd-26,Wd-14])caWin(u,x,top+6,10,10);
  // front-facing entry gable with an open log truss and the antler mount
  const gL=cx-18,gR=cx+18,gy=two?base-st-4:top+3,gp=gy-24;
  baBatten(gL+3,gp+4,gR-gL-6,gy-gp-4,'#5a3a22',3);
  pc.save();pc.beginPath();[[gL,gy],[cx,gp],[gR,gy]].forEach(([x,y],i)=>i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y)));pc.closePath();pc.clip();baBatten(gL,gp,gR-gL,gy-gp,'#5a3a22',3);pc.restore();
  LN(CA.logL,2,[[gL+2,gy-1],[gR-2,gy-1]]);LN(CA.logL,1.6,[[cx,gy-1],[cx,gp+4]]);LN(CA.logL,1.2,[[cx,gy-8],[cx-9,gy-1.6]]);LN(CA.logL,1.2,[[cx,gy-8],[cx+9,gy-1.6]]);
  caAntlers(cx,gp+11,.85);baSign('CAMP HOLLOW',cx-13,gy-6.4,26,4.4,'#4a2e1a',{col:'#f0dca0',trim:'#2a1a0e'});
  caRoof([[gL-5,gy+2],[cx,gp-3],[gR+5,gy+2],[gR+1,gy+2],[cx,gp+2],[gL-1,gy+2]]);caSnow(u,[[gL-5,gy+2],[cx,gp-3],[gR+5,gy+2]],2);
  // ground floor: two windows each side of a plank double door with iron straps
  const gw=base-st+6;for(const x of[5,19,Wd-31,Wd-17])caWin(u,x,gw,10,11,{box:cabinHas('porch')?null:undefined});
  const dw=15,dh=20,dx=cx-dw/2,dy=base-dh;RR(CA.trim,dx-1.6,dy-1.6,dw+3.2,dh+1.6,.4);RR(CA.door,dx,dy,dw,dh,.3);baLines(sh(CA.door,-.3),.35,[[dx+dw/4,dy,dx+dw/4,base],[cx,dy,cx,base],[dx+dw*3/4,dy,dx+dw*3/4,base]],.8);
  baLines(CA.iron,.8,[[dx,dy+4,dx+dw,dy+4],[dx,base-4,dx+dw,base-4]]);E('#c8a060',cx-1.6,dy+dh*.55,.6,.6,0,0);E('#c8a060',cx+1.6,dy+dh*.55,.6,.6,0,0);
  RR(u.glow,dx+2,dy+6.4,dw-4,3,.3,0);baLines(CA.trim,.4,[[cx,dy+6.4,cx,dy+9.4]]);
  caLantern(u,dx-4,dy+2);caLantern(u,dx+dw+4,dy+2);
  // covered porch: log posts, rail, rockers; or a plank stoop
  if(cabinHas('porch')){const py=base-st-3;
    caRoof([[-5,py-2],[Wd+5,py-2],[Wd+7,py+3],[-7,py+3]]);LN(CA.roofD,.9,[[-7,py+3],[Wd+7,py+3]]);caSnow(u,[[-7,py+1],[Wd+7,py+1]],1.4);
    RR('#6a4a2c',-6,Bt-5,Wd+12,5,.3);baLines('#4a321c',.3,[[-6,Bt-3,Wd+6,Bt-3]],.6);
    for(const x of[-4,gL+1,gR-1,Wd+4]){RR(CA.logL,x-1.4,py+3,2.8,Bt-5-py-3,.8);RR(CA.logD,x-1.4,py+3,.7,Bt-5-py-3,.3,0)}
    baLines(CA.logL,1.1,[[-4,Bt-11,gL-1,Bt-11],[gR+1,Bt-11,Wd+4,Bt-11]]);baLines(CA.logD,.5,[[-4,Bt-8,gL-1,Bt-8],[gR+1,Bt-8,Wd+4,Bt-8]],.8);
    for(const rx of[11,Wd-11]){RR('#4a2e1a',rx-3,Bt-15,6,1.2,.3);RR('#4a2e1a',rx-3,Bt-11.5,6,1.4,.3);LN('#4a2e1a',.6,[[rx-3,Bt-15],[rx-3,Bt-6]]);LN('#4a2e1a',.6,[[rx+3,Bt-15],[rx+3,Bt-6]]);LN('#4a2e1a',.6,[[rx-5,Bt-5.4],[rx+5,Bt-5.4]])}}
  else{RR('#6a4a2c',cx-11,Bt-4,22,4,.3);RR(CA.roof,cx-11,dy-10,22,3,.4)}
  RR('#8a8478',cx-6,Bt-1.4,12,2.4,.6)}

/* ---------- outbuildings ---------- */
const CAMP_ART={
  // open-front pole shed full of split rounds, chopping block out front
  chest(u){const{W,B}=u;baBatten(1,14,W-2,B-14,'#4a3020',3);
    for(let r=0;r<5;r++)for(let i=0;i<6;i++){const x=4.6+i*4.6+(r%2?2.2:0),y=B-3.4-r*4;if(x>W-3)continue;E(['#b08a5a','#a07a4a','#c09a68'][(i+r)%3],x,y,2.2,2,0,.4);E('#7a5434',x,y,.6,.6,0,0)}
    caRoof([[-3,10],[W+3,10],[W+4,16],[-4,16]]);caSnow(u,[[-4,10],[W+4,10]],2);baPosts(CA.logL,1,W-1,3,16,B,2.2);
    E('#6a4a2c',W+5,B-1.6,3,1.4);RR('#8a6a42',W+2,B-6,6,4.4,.6);E('#c8a878',W+5,B-6,3,1.1,0,0);LN('#4a2e1a',.8,[[W+5,B-6],[W+8.5,B-11]]);PG('#9aa0a6',[[W+7.4,B-12.4],[W+10.2,B-11.6],[W+9.6,B-9.4]],0)},
  // tall narrow plank smokehouse with a vented ridge, and a drying rack of fish
  smoke(u){const{W,B}=u;baBatten(6,12,W-12,B-12,'#6a5a48',2.6);caRoof([[3,14],[W/2,1],[W-3,14]]);RR(CA.roofD,W/2-4,-1,8,3,.4);RR('#2a2a22',W/2-3,0,6,1.4,.2,0);caSnow(u,[[3,14],[W/2,1],[W-3,14]],1.6);
    RR(CA.trim,W/2-4.6,B-15,9.2,15,.3);RR('#5a4632',W/2-3.8,B-14.2,7.6,14.2,.3);LN(CA.iron,.6,[[W/2-3.8,B-10],[W/2+3.8,B-10]]);
    for(let i=0;i<3;i++){const t=(T*.5+i/3)%1;E(`rgba(206,206,206,${.5*(1-t)})`,W/2+Math.sin(T+i*2)*1.4+t*3,-3-t*12,1.4+t*2.4,1.1+t*1.8,0,0)}
    LN(CA.logD,.8,[[-3,B],[-3,B-14]]);LN(CA.logD,.8,[[5,B],[5,B-14]]);LN(CA.logL,.8,[[-4,B-13],[6,B-13]]);for(let i=0;i<3;i++){const x=-2+i*3;LN('#999',.25,[[x,B-13],[x,B-11]]);PG('#c06a4a',[[x-1,B-11],[x+1,B-11],[x+.4,B-5],[x-.4,B-5]],0);PG('#8a4a32',[[x-1.2,B-5],[x+1.2,B-5],[x,B-6.6]],0)}},
  // log shop with barn doors, a stovepipe and a sawhorse out front
  shop(u){const{W,B}=u;const top=14;caRock(-1,B-4,W+2,4,5);caLogs(0,top,W,B-4-top);caRoof([[-6,top+3],[W/2-12,0],[W/2+12,0],[W+6,top+3]]);caSnow(u,[[-6,top+3],[W/2-12,0],[W/2+12,0],[W+6,top+3]],2);
    LN('#3a3a3a',1.6,[[W-9,6],[W-9,-6]]);RR('#2a2a2a',W-11,-7.4,4,1.6,.2);for(let i=0;i<3;i++){const t=(T*.5+i/3)%1;E(`rgba(206,206,206,${.4*(1-t)})`,W-9+t*3,-9-t*10,1.2+t*2,1+t*1.6,0,0)}
    const dw=20,dx=W/2-dw/2-4,dy=B-22;RR(CA.trim,dx-1.2,dy-1.2,dw+2.4,22.4,.3);for(const k of[0,1]){const x=dx+k*dw/2;RR(CA.door,x,dy,dw/2,22,.2);LN(sh(CA.door,.25),.8,[[x+1,dy+1],[x+dw/2-1,dy+21]]);LN(sh(CA.door,.25),.8,[[x+1,dy+1],[x+dw/2-1,dy+1]]);LN(sh(CA.door,.25),.8,[[x+1,dy+21],[x+dw/2-1,dy+21]])}
    caWin(u,W-14,B-21,10,9);baSign('WORKSHOP',W/2-14,top-1,24,4.4,'#4a2e1a',{col:'#f0dca0',trim:'#2a1a0e'});caAntlers(W-9,top+2.6,.45);
    LN('#8a6a42',1,[[-8,B],[-6,B-5]]);LN('#8a6a42',1,[[-4,B],[-6,B-5]]);LN('#8a6a42',1,[[3,B],[1,B-5]]);LN('#8a6a42',1,[[-1,B],[1,B-5]]);RR('#b8905a',-9,B-6,13,1.6,.3)},
  // log garage: wide carriage door with X bracing
  garage(u){const{W,B}=u;const top=14;caRock(-1,B-4,W+2,4,6);caLogs(0,top,W,B-4-top);caRoof([[-6,top+3],[W/2,-1],[W+6,top+3]]);caSnow(u,[[-6,top+3],[W/2,-1],[W+6,top+3]],2);
    const dw=30,dx=4,dy=B-24;RR(CA.trim,dx-1.4,dy-1.4,dw+2.8,24+1.4,.3);RR('#6a4a2c',dx,dy,dw,24,.2);baLines('#4a321c',.4,[[dx+dw/2,dy,dx+dw/2,B]]);
    for(const k of[0,1]){const x=dx+k*dw/2,w=dw/2;baLines('#8a6440',.9,[[x+1,dy+1,x+w-1,B-1],[x+w-1,dy+1,x+1,B-1],[x+1,dy+12,x+w-1,dy+12]])}
    caWin(u,W-10,B-21,7,8);caLantern(u,W-7,B-10);caWin(u,W/2-3,4,6,5)},
  // greenhouse on a log knee wall
  garden(u){const{W,B}=u;caLogs(0,B-7,W,7,false);RR('rgba(205,235,240,.72)',1,14,W-2,B-21,.3);PG('rgba(220,240,245,.8)',[[-1,15],[W/2,3],[W+1,15]]);
    const s=[];for(let x=1;x<=W-1;x+=W/6)s.push([x,14,x,B-7]);s.push([0,B-7-(B-21)/2,W,B-7-(B-21)/2]);baLines(CA.roof,.6,s);LN(CA.roof,.9,[[-1,15],[W/2,3],[W+1,15]]);LN(CA.roof,.9,[[-1,15],[W+1,15]]);
    for(let i=0;i<8;i++){E('#3f8a3a',4+i*(W-8)/7,B-10,2.6,2.2,0,0);if(i%2)E('#d84a3a',4+i*(W-8)/7+1,B-10.6,.9,.9,0,0)}
    RR(CA.roof,W/2-4.6,B-21,9.2,21,.3);RR('rgba(200,230,236,.8)',W/2-3.6,B-20,7.2,19,.2,0);if(u.snow)caSnow(u,[[-1,15],[W/2,3],[W+1,15]],1.6)},
  // little guest cabin: porch, rocker, stone chimney, flower boxes
  guest(u){const{W,B}=u;const top=15;caRock(W-9,-2,8,B-2,4);caRock(-1,B-4,W+2,4,8);caLogs(0,top,W,B-4-top);caRoof([[-5,top+3],[W/2,0],[W+5,top+3]]);caSnow(u,[[-5,top+3],[W/2,0],[W+5,top+3]],2);
    RR('#4a3a2a',W-9.6,-3.4,9.2,2.4,.4);if(u.night)for(let i=0;i<2;i++){const t=(T*.4+i/2)%1;E(`rgba(210,210,210,${.4*(1-t)})`,W-5+t*3,-6-t*10,1.2+t*2,1+t*1.4,0,0)}
    caWin(u,5,B-21,10,9,{box:'#5a3a22'});RR(CA.trim,W/2+3,B-21,12.4,17,.3);RR('#3e5a40',W/2+4,B-20,10.4,16,.3);E('#c8a060',W/2+12,B-12,.6,.6,0,0);
    baSign('GUEST',3,top-1,18,4,'#4a2e1a',{col:'#f0dca0',trim:'#2a1a0e'});
    RR('#6a4a2c',-3,B-4,W+6,4,.3);caRoof([[-5,B-25],[W+5,B-25],[W+6,B-21],[-6,B-21]]);baPosts(CA.logL,-3,W+3,3,B-21,B-4,2.2);
    RR('#4a2e1a',W-12,B-10,6,1.2,.3);LN('#4a2e1a',.6,[[W-12,B-14],[W-12,B-4]]);LN('#4a2e1a',.6,[[W-6,B-10],[W-6,B-4]]);LN('#4a2e1a',.6,[[W-14,B-3.6],[W-4,B-3.6]])}
};
function drawCampB(o,sx,sy){
  const b=o.cb,d=cbDef(b.k),Wd=d[2]*16,Bt=d[3]*16+10;
  if(b.left>0)return drawSite(b,d,sx,sy);
  if(typeof sbCamp==='function'&&sbCamp(b,sx,sy))return;   // baked (tools/storybook/models3.js); painted below is the fallback
  if(b.k==='cabin')return drawHouse(sx,sy,Wd,Bt);
  const night=dark()>.3,u={W:Wd,B:Bt,night,snow:typeof snowOn==='function'&&snowOn(),glow:night?'#ffd97a':'#a8cad8'};
  bx=sx-Wd/2*p;by=sy-Bt*p;fl=false;fw=Wd;SHD(Wd/2,Bt,Wd/2+3,2.4);CAMP_ART[b.k](u)}
function drawSite(b,d,sx,sy){
  const Wd=d[2]*16,Ht=d[3]*16,Bt=Ht+10,f=1-b.left/b.days;bx=sx-Wd/2*p;by=sy-Bt*p;fl=false;fw=Wd;
  RR('rgba(120,88,58,.75)',0,10,Wd,Ht,1.5,0);for(const[x,y]of[[0,10],[Wd,10],[0,Bt],[Wd,Bt]])LN('#e8d8b0',.7,[[x,y],[x,y-3]]);LN('#f0f0e8',.25,[[0,7],[Wd,7],[Wd,Bt-3],[0,Bt-3],[0,7]],.8);
  RR('#8a8478',-1,Bt-4,Wd+2,4,.3);
  const top=Bt-4-(Bt-16)*Math.max(.2,Math.min(1,f*1.6)),n=Math.max(2,Math.round(Wd/8));
  for(let i=0;i<=n;i++){const x=i*Wd/n;if(i/n<=f*1.8+.1)LN('#c8a070',1,[[x,Bt-4],[x,top]])}
  if(f>.3){LN('#b8905a',.9,[[0,top],[Wd,top]]);LN('#b8905a',.6,[[0,(top+Bt)/2],[Wd,(top+Bt)/2]])}
  if(f>.6)for(let i=0;i<n;i++)LN('#b8905a',.5,[[i*Wd/n,top],[Wd/2,top-12],[(i+1)*Wd/n,top]]);
  if(f>.8)PG('rgba(47,74,53,.85)',[[-3,top+1],[Wd/2,top-12],[Wd+3,top+1]]);
  for(let i=0;i<3;i++)RR('#c8a070',Wd+2,Bt-2-i*1.6,9,1.4,.3);
  if(b.help)for(let i=0;i<b.help;i++){const x=Wd*(.2+i*.2),bob=Math.abs(Math.sin(T*4+i))*1.5;RR('#d8a030',x-2,Bt-13-bob,4,6,1);E('#e8c098',x,Bt-15-bob,1.6,1.6);RR('#f0d040',x-2,Bt-17-bob,4,1.6,.6)}}

/* ---------- grounds: gate, fence, lanterns, benches ---------- */
const CAMP_PROPS={
  // timber gate over the drive: two big log posts, a crossbeam, antlers and a hanging sign
  gate(o){const u=o.u,L=-34,R=34;
    for(const x of[L,R]){caRock(x-4,-6,8,6,x>0?2:1);RR(CA.logL,x-2.6,-50,5.2,46,1.2);RR(CA.logD,x-2.6,-50,1.4,46,.6,0);for(let y=-46;y<-6;y+=7)LN(CA.logD,.3,[[x-1,y],[x+2,y+1]],.6)}
    RR(CA.logL,L-6,-53,R-L+12,5.4,2.2);RR(CA.logD,L-6,-49.2,R-L+12,1.6,.6,0);E('#b08a5a',L-6,-50.3,1.4,2.6,0,0);E('#b08a5a',R+6,-50.3,1.4,2.6,0,0);
    caSnow(u,[[L-6,-53],[R+6,-53]],1.6);caAntlers(0,-56,1.2);
    LN(CA.iron,.4,[[-12,-48],[-12,-43]]);LN(CA.iron,.4,[[12,-48],[12,-43]]);baSign('CAMP HOLLOW',-16,-43,32,7,'#4a2e1a',{col:'#f0dca0',trim:'#2a1a0e'});
    caLantern(u,L+4.6,-36);caLantern(u,R-4.6,-36)},
  // post-and-rail fence running off the gate
  fence(o){const n=o.n,dir=o.dir;for(let i=0;i<=n;i++){const x=dir*i*16;RR(CA.logL,x-1.3,-13,2.6,13,.6);RR(CA.logD,x-1.3,-13,.7,13,.3,0)}
    const a=0,b=dir*n*16;baLines(CA.logL,1.3,[[Math.min(a,b),-11,Math.max(a,b),-11],[Math.min(a,b),-6,Math.max(a,b),-6]]);baLines(CA.logD,.4,[[Math.min(a,b),-10.2,Math.max(a,b),-10.2],[Math.min(a,b),-5.2,Math.max(a,b),-5.2]],.7);
    if(o.u.snow)baLines('#f4f6fa',.8,[[Math.min(a,b),-12,Math.max(a,b),-12]])},
  // lantern on a peeled post beside the walk
  lamp(o){RR(CA.logL,-1,-16,2,16,.5);LN(CA.iron,.6,[[0,-16],[3,-16]]);caLantern(o.u,3,-14.8)},
  // split-log bench
  bench(o){RR('#6a4a2c',-9,-3,2.4,3,.3);RR('#6a4a2c',6.6,-3,2.4,3,.3);RR('#8a6440',-10,-5.4,20,3,1.2);RR('#b08a5a',-10,-5.4,20,1.1,.6,0);if(o.u.snow)RR('#f4f6fa',-10,-6.2,20,1.2,.6,0)},
  // stacked firewood by the courtyard
  pile(o){for(let r=0;r<3;r++)for(let i=0;i<5-r;i++){const x=-8+i*4+r*2,y=-2.4-r*3.4;E('#7a5434',x,y,2,1.8);E('#c8a878',x,y,1.3,1.2,0,0)}}
};
function drawCampProp(o,sx,sy){bx=sx;by=sy;fl=false;fw=0;o.u={night:dark()>.3,snow:typeof snowOn==='function'&&snowOn()};o.u.glow=o.u.night?'#ffd97a':'#a8cad8';
  if(o.k!=='fence')SHD(0,0,o.k==='gate'?40:o.k==='bench'?10:4,1.4);CAMP_PROPS[o.k](o)}
let CAMP_LAMPS=[];
function campProps(lodge){
  CAMP_LAMPS=[];const add=(k,x,y,o={})=>{OBJ.push(Object.assign({t:'campp',k,x,y,draw:drawCampProp},o));if(k==='lamp')CAMP_LAMPS.push([x+.2,y-.9]);if(k==='gate')CAMP_LAMPS.push([x-1.8,y-2.2],[x+1.8,y-2.2])};
  if(!lodge)return;
  add('gate',GATE[0],GATE[1]);add('fence',GATE[0]-2.1,GATE[1]-.02,{n:4,dir:-1});add('fence',GATE[0]+2.1,GATE[1]-.02,{n:4,dir:1});
  add('bench',YARD[0],YARD[1]+1.9);add('pile',YARD[0]+2.4,YARD[1]+1.6);
  add('lamp',YARD[0]-2.7,YARD[1]-1.2);add('lamp',YARD[0]+2.9,YARD[1]-.9);
  const west=S.camp.b.some(b=>b.left<=0&&b.x+2<60);if(west){add('lamp',WLANE[1][0],WLANE[1][1]-.5);add('lamp',WLANE[3][0]+.4,WLANE[3][1]-.5)}
  if(campDone('guest'))add('lamp',WLANE[4][0]-.6,WLANE[4][1]+.6)}
function campLights(light){if(!S||act()===1)return;for(const[x,y]of CAMP_LAMPS)light(x,y,1.8,.7);const c=campB('cabin');if(c&&c.left<=0)light(c.x+2.5,c.y+3.1,2.6,.6)}

/* ---------- the courtyard: flagstones laid round the fire ---------- */
function paintCampGround(gc,tx0,ty0,S_,snow){
  if(!S||act()===1||!S.camp||!campDone('cabin'))return;
  const cx=YARD[0],cy=YARD[1]-.25,R=2.5;if(cx+R<tx0-1||cy+R<ty0-1||cx-R>tx0+80||cy-R>ty0+80)return;
  const P=(x,y)=>[(x-tx0)*S_,(y-ty0)*S_];gc.globalAlpha=1;
  gc.fillStyle='#3e3222';gc.beginPath();gc.ellipse(...P(cx,cy),R*S_,R*.86*S_,0,0,6.283);gc.fill();
  gc.fillStyle=snow?'#c8d0da':'#6e665a';gc.beginPath();gc.ellipse(...P(cx,cy),(R-.12)*S_,(R*.86-.12)*S_,0,0,6.283);gc.fill();
  const cols=snow?['#e8edf2','#dde3ea','#f0f3f6']:['#a29a8a','#958c7c','#b0a690','#8a8272','#a89c84'];
  for(const[r,n]of[[.95,7],[1.55,11],[2.1,15]])for(let i=0;i<n;i++){const a=(i+(r*3)%1)/n*6.283+r,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.86,h=hash(Math.round(r*10)+i*7,i*3);
    gc.fillStyle=cols[Math.floor(h*cols.length)];gc.beginPath();const rw=(r*3.14/n)*.86,rh=.27+h*.06;
    gc.ellipse(...P(x,y),rw*S_,rh*S_,a+1.571,0,6.283);gc.fill()}
  gc.fillStyle=snow?'#9aa4b0':'#4a3e30';gc.beginPath();gc.ellipse(...P(cx,cy+.1),.62*S_,.5*S_,0,0,6.283);gc.fill()}
