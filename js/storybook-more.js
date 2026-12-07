// Storybook art, part two: Bigfoot, the animals, vehicles and town buildings, baked by tools/storybook/models4.js and models5.js
/* ---------- how it works ----------
   Same as js/storybook.js: each sprite has a base point that lands where the thing stands. These are drawn
   at any scale (the map, first person, story panels), so sbDraw takes the size of one 16-unit tile in pixels.
   Things that turn are baked facing each way rather than flipped, so the light always comes from the upper left.
   Until a sheet loads, or if it can't, the painted version is drawn instead. */
sbLoad('crit');sbLoad('moreshadow');
const SB_MARK=(n,k)=>SB_META.marks&&SB_META.marks[n]&&SB_META.marks[n][k];
// the sprite n from sheet g, base point at (sx,sy), drawn for tiles u pixels wide (16*p). False if it isn't ready.
function sbDraw(g,n,sx,sy,u){const i=SB.im[g],m=SB_META[g]&&SB_META[g][n];if(!i||!m)return false;const k=u/108;
  if(pc===ctx&&Math.abs(u-ts)<.5){const q=sbPic(g,n);if(q){pc.drawImage(q.c,Math.round(sx-q.ax),Math.round(sy-q.ay));return true}}
  const s=pc.imageSmoothingEnabled;pc.imageSmoothingEnabled=true;pc.imageSmoothingQuality='high';pc.drawImage(i,m[0],m[1],m[2],m[3],sx-m[4]*k,sy-m[5]*k,m[2]*k,m[3]*k);pc.imageSmoothingEnabled=s;return true}
// its cast shadow, on the map in daylight (people and animals move, so theirs are drawn with them, not on the shared layer)
function sbCast(n,sx,sy,u,g='moreshadow'){const m=SB_META[g]&&SB_META[g][n],i=SB.im[g];if(!m||!i||pc!==ctx||!S||S.scene||pov==='fp')return;const a=sbSun();if(a<=.03)return;
  const c=sbCast.c||(sbCast.c=new Map()),key=n+(snowOn()?'s':'');let q=c.get(key);
  if(!q){q=document.createElement('canvas');q.width=m[2];q.height=m[3];const g2=q.getContext('2d');g2.drawImage(i,m[0],m[1],m[2],m[3],0,0,m[2],m[3]);g2.globalCompositeOperation='source-in';g2.fillStyle=snowOn()?'#4a5a9c':'#2a1f5c';g2.fillRect(0,0,m[2],m[3]);c.set(key,q)}
  const k=u/108*3,A=ctx.globalAlpha;ctx.globalAlpha=A*(snowOn()?.34:.44)*a;ctx.drawImage(q,sx-m[4]*k,sy-m[5]*k,m[2]*k,m[3]*k);ctx.globalAlpha=A}

/* ---------- Bigfoot ---------- */
const sqName=s=>{const v=(s.fx||1)<0?'l':'r';if(s.eat)return'sq_eat'+v;if((s.sp||0)>.2){const ph=((s.anim||0)*5)%6.2832;return`sq_${v}${1+Math.floor(ph/6.2832*4)%4}`}return`sq_${v}0`};
const _drawSquatchPainted=drawSquatch;
drawSquatch=function(s,sx,sy){const n=sqName(s),u=16*p;if(!SB.im.crit||!SB_META.crit||!SB_META.crit[n])return _drawSquatchPainted(s,sx,sy);
  if(pc!==hitG)sbCast(n,sx,sy,u);sbDraw('crit',n,sx,sy,u)};
// where its eyes are, for the glow at night: [x,y] pixels from where it stands, or null
function sqEyes(s,u){const n=sqName(s),a=SB_MARK(n,'eyeL'),b=SB_MARK(n,'eyeR');if(!a||!SB.im.crit)return null;const k=u/108;return[[a[0]*k,a[1]*k],[b[0]*k,b[1]*k]]}

/* ---------- the title screen: Mount St. Helens at dusk, the timber, and him ---------- */
const _paintVistaPainted=paintVista;
paintVista=function(c,kind){if(kind!=='title'||!sbTitle(c))_paintVistaPainted(c,kind)};
function sbTitleTint(i,m,k,col,a){const w=Math.max(1,Math.round(m[2]*k)),h=Math.max(1,Math.round(m[3]*k)),t=document.createElement('canvas');t.width=w;t.height=h;const g=t.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,m[0],m[1],m[2],m[3],0,0,w,h);g.globalCompositeOperation='source-atop';g.globalAlpha=a;g.fillStyle=col;g.fillRect(0,0,w,h);return t}
function sbTitle(c){
  if(!SB.im.base||!SB.im.crit||!SB_META.crit||!SB_META.crit.sq_front){if(!sbTitle.wait){sbTitle.wait=1;const t0=Date.now(),go=()=>{if(started)return;if(SB.im.base&&SB.im.crit){sbTitle.wait=0;paintVista($('#tc'),'title')}else if(Date.now()-t0<15000)setTimeout(go,250)};setTimeout(go,250)}return false}
  const iw=innerWidth||360,ih=innerHeight||640;c.width=Math.floor(iw*dpr);c.height=Math.floor(ih*dpr);
  const g=c.getContext('2d'),w=c.width,h=c.height,r=mulberry(4242),u=Math.min(w,h*1.5),INK='#22182a';
  // the scene sits in a box along the bottom, no taller than it is wide, so a phone gets more sky, not giant trees
  const Hs=Math.min(h,w*.9),Y=y=>h-Hs*(1-y);g.imageSmoothingEnabled=true;
  // sky, stars, moon
  let gr=g.createLinearGradient(0,0,0,h*.78);gr.addColorStop(0,'#1d1940');gr.addColorStop(.42,'#4a3466');gr.addColorStop(.75,'#b0586a');gr.addColorStop(1,'#f0a060');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<110;i++){const x=r()*w,y=r()*h*.45,s=(r()<.1?2.2:1.1)*u/900;g.globalAlpha=.35+r()*.6;g.fillStyle='#fff6dc';g.beginPath();g.arc(x,y,s,0,6.283);g.fill()}g.globalAlpha=1;
  const mx=w*.78,my=h>w?h*.1:h*.19,mr=u*.045;gr=g.createRadialGradient(mx,my,mr*.8,mx,my,mr*5);gr.addColorStop(0,'rgba(255,236,190,.35)');gr.addColorStop(1,'rgba(255,236,190,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#fff1c4';g.beginPath();g.arc(mx,my,mr,0,6.283);g.fill();g.fillStyle='rgba(214,196,150,.55)';for(const[a,b,s]of[[-.3,-.2,.22],[.25,.15,.16],[-.05,.35,.12]]){g.beginPath();g.arc(mx+a*mr,my+b*mr,s*mr,0,6.283);g.fill()}
  g.lineWidth=Math.max(1.5,u/520);g.strokeStyle=INK;g.beginPath();g.arc(mx,my,mr,0,6.283);g.stroke();
  // soft clouds in the afterglow
  for(let i=0;i<9;i++){const x=r()*w,y=Y(.3+r()*.25),a=w*(.08+r()*.12);g.globalAlpha=.16;g.fillStyle=r()<.5?'#f6b48a':'#d888a0';g.beginPath();g.ellipse(x,y,a,a*.12,0,0,6.283);g.fill()}g.globalAlpha=1;
  // Mount St. Helens, blown out on top
  const P=(pts)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x*w,Y(y)):g.moveTo(x*w,Y(y)));g.closePath()};
  const M_=[[.06,.84],[.3,.5],[.39,.405],[.44,.43],[.48,.395],[.53,.42],[.57,.4],[.65,.48],[.94,.84]];
  P(M_);gr=g.createLinearGradient(w*.3,0,w*.7,0);gr.addColorStop(0,'#7a6a96');gr.addColorStop(1,'#4c3e66');g.fillStyle=gr;g.fill();g.lineWidth=Math.max(2,u/380);g.lineJoin='round';g.strokeStyle=INK;g.stroke();
  P([[.3,.5],[.39,.405],[.44,.43],[.48,.395],[.53,.42],[.57,.4],[.65,.48],[.6,.5],[.555,.47],[.51,.5],[.47,.465],[.42,.51],[.37,.48]]);g.fillStyle='#e8dcf0';g.fill();g.lineWidth=Math.max(1.2,u/700);g.stroke();
  P([[.5,.43],[.57,.4],[.65,.48],[.6,.5],[.555,.47],[.51,.5]]);g.fillStyle='rgba(120,100,160,.45)';g.fill();
  g.globalAlpha=.5;g.lineWidth=Math.max(1,u/900);for(const[x0,y0,x1,y1]of[[.35,.56,.3,.68],[.42,.55,.4,.7],[.5,.56,.53,.72],[.58,.55,.64,.68]]){g.beginPath();g.moveTo(x0*w,Y(y0));g.quadraticCurveTo((x0+x1)/2*w+u*.01,Y((y0+y1)/2),x1*w,Y(y1));g.stroke()}g.globalAlpha=1;
  // ridges, each one closer and darker, inked along the top
  const ridge=(y0,amp,col,sd)=>{g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+4;x+=Math.max(3,w/160))g.lineTo(x,Y(y0)-amp*Hs*(vnoise(x/w*5+sd,sd)-.35));g.lineTo(w,h);g.closePath();g.fillStyle=col;g.fill();g.lineWidth=Math.max(1.5,u/600);g.strokeStyle=INK;g.stroke()};
  ridge(.7,.1,'#45385e',1);ridge(.77,.09,'#2f3150',5);
  // the timber: three rows of firs, hazier the farther back
  const kinds=['t_doug0','t_doug1','t_hem0','t_noble0','t_subalp0','t_spruce0','t_doug_young0','t_hem_young0','t_cedar0'];
  const row=(y,ht,haze,col,gap,sd,skip)=>{const rr_=mulberry(sd);for(let x=-ht*.3;x<w+ht*.3;x+=ht*gap*(.55+rr_()*.5)){if(skip&&skip(x))continue;const n=kinds[Math.floor(rr_()*kinds.length)],m=SB_META.base[n];if(!m)continue;const k=ht*(.75+rr_()*.4)/m[3],t=sbTitleTint(SB.im.base,m,k,col,haze);g.drawImage(t,x-m[4]*k,Y(y)+rr_()*Hs*.02-m[5]*k)}};
  row(.8,Hs*.2,.78,'#2c2a4c',.32,11);row(.88,Hs*.3,.6,'#1e2a3c',.36,23);
  // him, between the rows, just looking
  const sm=SB_META.crit.sq_front,sk=Hs*.34/sm[3],sx=w*(h>w?.27:.2),sy=Y(.93);
  g.drawImage(sbTitleTint(SB.im.crit,sm,sk,'#140c18',.42),sx-sm[4]*sk,sy-sm[5]*sk);
  const e=[SB_MARK('sq_front','eyeL'),SB_MARK('sq_front','eyeR')];if(e[0]){for(const q of e){const ex=sx+q[0]*sk,ey=sy+q[1]*sk;gr=g.createRadialGradient(ex,ey,0,ex,ey,u*.012);gr.addColorStop(0,'rgba(255,190,80,.9)');gr.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=gr;g.fillRect(ex-u*.02,ey-u*.02,u*.04,u*.04);g.fillStyle='#ffd070';g.beginPath();g.ellipse(ex,ey,u*.0032,u*.0022,0,0,6.283);g.fill()}}
  row(1.0,Hs*.42,.5,'#121626',.4,37,x=>Math.abs(x-sx)<Hs*.09);
  g.fillStyle='#10141c';g.fillRect(0,h*.985,w,h*.02);
  // warm paper and a soft vignette
  g.globalCompositeOperation='multiply';g.fillStyle='rgba(255,240,220,.35)';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over';
  gr=g.createRadialGradient(w/2,h*.45,Math.min(w,h)*.35,w/2,h*.5,Math.max(w,h)*.8);gr.addColorStop(0,'rgba(10,6,20,0)');gr.addColorStop(1,'rgba(10,6,20,.45)');g.fillStyle=gr;g.fillRect(0,0,w,h);
  return true}

/* ---------- vehicles: baked in 8 headings ---------- */
const head8=h=>((Math.round(h/(Math.PI/4))%8)+8)%8;
// mud: the sprite tinted brown from the wheels up, as far as the dirt goes
function sbMuddy(n,u,dirt){const m=SB_META.crit[n],k=u/108,lv=Math.round(Math.min(1,dirt)*4),key=n+'|'+lv+'|'+Math.round(u);const c=sbMuddy.c||(sbMuddy.c=new Map());let q=c.get(key);
  if(!q){if(c.size>40)c.clear();q=document.createElement('canvas');q.width=Math.max(1,Math.round(m[2]*k));q.height=Math.max(1,Math.round(m[3]*k));const g=q.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(SB.im.crit,m[0],m[1],m[2],m[3],0,0,q.width,q.height);
    g.globalCompositeOperation='source-atop';const by_=m[5]*k,top=by_-q.height*(.22+.2*lv/4),gr=g.createLinearGradient(0,top,0,by_);gr.addColorStop(0,'rgba(94,65,40,0)');gr.addColorStop(.35,`rgba(94,65,40,${.35*lv/4})`);gr.addColorStop(1,`rgba(74,52,32,${.85*lv/4})`);g.fillStyle=gr;g.fillRect(0,0,q.width,q.height);
    const r=mulberry(lv*31+n.length);g.fillStyle=`rgba(70,48,28,${.5*lv/4})`;for(let i=0;i<14*lv;i++){const x=r()*q.width,y=by_-r()*q.height*.35*lv/4;g.beginPath();g.ellipse(x,y,(1+r()*2.4)*k*6,(1+r()*1.6)*k*5,0,0,6.283);g.fill()}c.set(key,q)}
  return q}
const _drawTruckPainted=drawTruck;
drawTruck=function(sx,sy,h,dirt){if(sledOn())return drawSled(sx,sy,h);const i=head8(h),n=(S&&S.canoeOnTruck?'trc':'tr')+i,u=16*p;
  if(!SB.im.crit||!SB_META.crit||!SB_META.crit[n])return _drawTruckPainted(sx,sy,h,dirt);
  if(pc!==hitG)sbCast(n,sx,sy,u);
  if(dirt>.05){const m=SB_META.crit[n],k=u/108,q=sbMuddy(n,u,dirt);pc.drawImage(q,Math.round(sx-m[4]*k),Math.round(sy-m[5]*k));return}
  sbDraw('crit',n,sx,sy,u)};
// someone sitting in a canoe or on the sled: the player cut off where the seat hides them
function sbRider(sx,sy,d,sink,cut){const A=pc;A.save();A.beginPath();A.rect(sx-30*p,sy-80*p,60*p,80*p-cut*p);A.clip();drawPerson(sx,sy+sink*p,d,0,lookOpts());A.restore()}
const _drawCanoePainted=drawCanoe;
drawCanoe=function(sx,sy,dx,dy,rider){const i=head8(Math.atan2(dy,dx)),n='cn'+i,u=16*p;if(!SB.im.crit||!SB_META.crit||!SB_META.crit[n])return _drawCanoePainted(sx,sy,dx,dy,rider);
  if(pc!==hitG)sbCast(n,sx,sy,u);sbDraw('crit',n,sx,sy,u);
  if(rider){const d=facing(dx,dy),pa=Math.sin(T*6)*(pl.moving?1:0);sbRider(sx,sy,d,7,3.4);
    const s=d==='l'?-1:1,side=d==='l'||d==='r';pc.strokeStyle='#22182a';pc.lineWidth=Math.max(2,p*1.1);pc.lineCap='round';const ax=sx+(side?s*1.5:4.6)*p,ay=sy-9*p;pc.beginPath();pc.moveTo(ax+(side?-s*3:0)*p,ay-pa*2*p);pc.lineTo(ax+(side?s*5:1.6)*p,ay+5*p+pa*2*p);pc.stroke();pc.strokeStyle='#c8955a';pc.lineWidth=Math.max(1,p*.55);pc.stroke()}};
const _drawSledPainted=drawSled;
drawSled=function(sx,sy,h){const i=head8(h),n='sl'+i,u=16*p;if(!SB.im.crit||!SB_META.crit||!SB_META.crit[n])return _drawSledPainted(sx,sy,h);
  if(pc!==hitG)sbCast(n,sx,sy,u);sbDraw('crit',n,sx,sy,u);const d=facing(Math.cos(h),Math.sin(h));if(mode==='truck')sbRider(sx-Math.cos(h)*2*p,sy-Math.sin(h)*1*p,d,-3,9.5)};

/* ---------- town buildings (tools/storybook/models5.js) ---------- */
// one sheet per town (b_stv, b_crs, ...) plus its snowed-over twin and its shadows. Signs come blank; the lettering is done here so it stays crisp.
const sbBSheet=b=>b&&b.art&&('b_'+b.art.split('_')[0]);
const SB_FONT={slab:"'Alfa Slab One',serif",block:"900 {s}px 'Arial Black','Helvetica Neue',Arial,sans-serif",script:"italic {s}px Georgia,serif"};
const sbFontOk=()=>!document.fonts||document.fonts.check("12px 'Alfa Slab One'");
function sbLetter(g,n,ax,ay,k){for(const[x,y,w,h,t,ink,font]of(SB_META.signs&&SB_META.signs[n])||[]){const cx=ax+(x+w/2)*k,cy=ay+(y+h/2)*k,f=SB_FONT[font]||SB_FONT.slab,F=s=>f.includes('{s}')?f.replace('{s}',s):`${s}px ${f}`;
  let fs=h*k*.8;g.font=F(fs);const mw=g.measureText(t).width;if(mw>w*k*.94){fs*=w*k*.94/mw;g.font=F(fs)}
  g.save();g.translate(cx,cy);g.scale(1,.9);g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,fs*.05);g.restore()}}
function sbBldPic(b){const g0=sbBSheet(b),n=b.art;if(!g0||!SB_META[g0]||!SB_META[g0][n])return null;sbLoad(g0);sbLoad(g0+'shadow');
  const sn=snowOn()&&SB_META[g0+'snow']&&SB_META[g0+'snow'][n],g=sn?g0+'snow':g0;if(sn)sbLoad(g);if(!SB.im[g])return null;
  return sbLettered(g,n)}
// a sprite with its sign boards lettered, cached per screen size
function sbLettered(g,n){const key='L|'+g+n;let q=SB.pic.get(key);if(q)return q;const s=sbPic(g,n);if(!s)return null;if(!(SB_META.signs&&SB_META.signs[n]))return s;
  const c=document.createElement('canvas');c.width=s.c.width;c.height=s.c.height;const x=c.getContext('2d');x.drawImage(s.c,0,0);sbLetter(x,n,s.ax,s.ay,ts/108);
  q={c,ax:s.ax,ay:s.ay};if(sbFontOk())SB.pic.set(key,q);return q}
// map props from the props sheet, snowed over in winter: [pic, already snowy] for sbPut
sbLoad('props');sbLoad('propshadow');
function sbPropPic(n){if(!SB_META.props||!SB_META.props[n])return null;const sn=snowOn()&&SB_META.propssnow&&SB_META.propssnow[n],g=sn?'propssnow':'props';sbLoad(g);if(!SB.im[g])return null;const q=sbLettered(g,n);return q&&[q,sn?1:0]}
function sbBldGlow(n,sx,sy){const gl=dark()>.3&&SB_META.moreglow&&SB_META.moreglow[n];if(!gl||!gl.length)return;const k=ts/108;ctx.save();ctx.globalCompositeOperation='screen';ctx.globalAlpha=clamp((dark()-.3)*2.5,0,1);
  for(const[x,y,w,h]of gl){const g2=ctx.createRadialGradient(sx+(x+w/2)*k,sy+(y+h*.4)*k,3*k,sx+(x+w/2)*k,sy+(y+h/2)*k,Math.max(w,h)*.7*k);g2.addColorStop(0,'rgba(255,226,150,.95)');g2.addColorStop(1,'rgba(230,140,50,.75)');ctx.fillStyle=g2;ctx.fillRect(sx+x*k,sy+y*k,w*k,h*k)}ctx.restore()}
const _drawBldgPainted=drawBldg;
drawBldg=function(b,sx,sy){if(sbMap()){const q=sbBldPic(b);if(q){pc.drawImage(q.c,Math.round(sx-q.ax),Math.round(sy-q.ay));sbBldGlow(b.art,sx,sy);return}}_drawBldgPainted(b,sx,sy)};
// its baked cast shadow, for the shared shadow layer (js/storybook.js sbShadows). False until it's loaded
function sbBldShadow(b,X_,Y_){const g=sbBSheet(b)+'shadow';if(!SB.im[g]||!SB_META[g]||!SB_META[g][b.art])return false;sbShadowAt(b.art,X_,Y_,1,g);return true}

/* ---------- animals (tools/storybook/models6.js) ---------- */
// Baked side on in each one's old sprite frame, facing right and left. The 3x3 shot test (js/shot.js) still draws the
// painted shape, which sits on the same outline, so where a bullet lands is decided exactly as before.
sbLoad('anishadow');
const sbWalk=g=>g>.5?'wa':g<-.5?'wc':'wb';
function sbAnimalName(a){const A=a.src||a,v=(a.fx||1)<0?'l':'r',dead=a.dead||A.dead,k=a.k;
  if(k==='deer'||k==='elk'){const young=a.young||A.young,pose=anPose(a),se=anSeason()[0];
    const kind=k==='elk'?(young?'calf':a.buck!==false?'bull':'cow'):(young?'fawn':a.buck?'b'+clamp(a.pts||1,1,4):'doe');
    return['ani_'+k,`${kind}_${se}_${pose==='walk'?sbWalk(Math.sin((a.anim||0)*8)):pose}_${v}`]}
  if(k==='bear'||k==='cougar'){const mv=a.sp>.3;return['ani_big',`${k}_${dead?'dead':mv?sbWalk(Math.sin((a.anim||0)*(k==='bear'?7:8))):'stand'}_${v}`]}
  if(k==='squirrel'){const up=a.sp<=.3&&Math.sin(T*.35+(a.x||0)*3)>-.2;return['ani_small',`squirrel_${dead?'dead':up?'sit':a.sp>.3&&Math.sin(a.anim*4)<0?'run1':'run0'}_${v}`]}
  if(k==='turkey'){const tom=!!a.buck,fan=tom&&a.sp<=.3&&Math.sin(T*.25+(a.x||0)*2)>.55;return['ani_small',`turkey${tom?'t':'h'}_${dead?'dead':fan?'fan':a.sp>.3?(Math.sin(a.anim*4)>0?'wa':'wc'):'stand'}_${v}`]}
  if(k==='duck'){const fly=!!A.fly&&!dead;let f='swim';if(dead)f='dead';else if(fly){const ph=T*15+(A.x||0)*3+(A.anim||0),sw=Math.sin(ph);f=Math.cos(ph)<0?(sw>.65?'f0':sw>-.65?'f1':'f2'):(sw<-.65?'f2':sw<.65?'f3':'f0')}return['ani_small',`duck${a.buck?'d':'h'}_${f}_${v}`]}
  return null}
const SB_ANSC={elk:1.3,bear:1.25,squirrel:1.5,turkey:1.15,duck:1.15};
const _drawAnimalPainted=drawAnimal;
drawAnimal=function(a,sx,sy){const q=sbAnimalName(a);if(!q||!SB.im[q[0]]||!SB_META[q[0]]||!SB_META[q[0]][q[1]]){if(q)sbLoad(q[0]);return _drawAnimalPainted(a,sx,sy)}
  const A=a.src||a,u=16*p;let y=sy;
  // the shot test: the painted pass sets the frame (bx/by, head, chest) the part zones read; the baked sprite on top makes every pixel you can see a hit
  if(pc===hitG){const r=_drawAnimalPainted(a,sx,sy),s=[p,bx,by,fl,fw];if(a.k==='duck'&&A.fly&&!A.dead&&!a.src)y-=7*p*1.15;sbDraw(q[0],q[1],sx,y,u);[p,bx,by,fl,fw]=s;return r}
  if(a.k==='duck'){if(A.fly&&!A.dead&&!a.src)y-=7*p*1.15;else if(!A.fly&&!A.dead){const o=pc.globalAlpha;pc.globalAlpha=o*.5;pc.strokeStyle='#e4f4fa';pc.lineWidth=Math.max(1,.5*p);pc.beginPath();pc.moveTo(sx-6.4*p,sy-.6*p);pc.lineTo(sx+6.6*p,sy-.6*p);pc.moveTo(sx-5*p,sy+.3*p);pc.lineTo(sx+4.6*p,sy+.3*p);pc.stroke();pc.globalAlpha=o}}
  if(pc===ctx&&S&&!S.scene&&pov!=='fp')sbCast(q[1],sx,sy,u,'anishadow');
  else if(!(a.k==='duck'&&A.fly)){const w=(SB_ANSC[a.k]||1)*p,o=pc.globalAlpha;pc.globalAlpha=o*.22;pc.fillStyle='#14102a';pc.beginPath();pc.ellipse(sx,sy-.3*p,6.5*w,1.1*w,0,0,6.283);pc.fill();pc.globalAlpha=o}
  sbDraw(q[0],q[1],sx,y,u)};
// the hound and the cat
const _drawDogPainted=drawDog,_drawCatPainted=drawCat;
drawDog=function(sx,sy){const g=Math.sin((dogP.anim||0)*6),n=`dog_${Math.abs(g)<.5?'stand':g>0?'wa':'wc'}_${(dogP.fx||1)<0?'l':'r'}`;if(!SB.im.ani_big||!SB_META.ani_big||!SB_META.ani_big[n]){sbLoad('ani_big');return _drawDogPainted(sx,sy)}
  if(pc===ctx&&S&&!S.scene&&pov!=='fp')sbCast(n,sx,sy,16*p,'anishadow');sbDraw('ani_big',n,sx,sy,16*p)};
drawCat=function(sx,sy){const n='cat_'+(Math.sin(T*.4)>0?'l':'r');if(!SB.im.ani_big||!SB_META.ani_big||!SB_META.ani_big[n]){sbLoad('ani_big');return _drawCatPainted(sx,sy)}
  const o=pc.globalAlpha;pc.globalAlpha=o*.25;pc.fillStyle='#14102a';pc.beginPath();pc.ellipse(sx,sy-.4*p,4.4*p,1*p,0,0,6.283);pc.fill();pc.globalAlpha=o;sbDraw('ani_big',n,sx,sy,16*p)};

/* ---------- the Columbia Belle (tools/storybook/models7.js) ---------- */
// two halves that overlap (she's longer than the bake camera is wide), the stern wheel turning in three steps; the wake and smoke stay painted
const _drawBoatPainted=drawBoat;
drawBoat=function(o,sx,sy){const b=boatPos();if(!b)return;const M=SB_META.boat;if(M)sbLoad('boat');if(!sbMap()||!M||!SB.im.boat||b.dir<0||b.moving)return _drawBoatPainted(o,sx,sy);
  const L=sbLettered('boat','boatL'),R_=sbLettered('boat','boatR'),wk=sbPic('boat','boatwheel'+Math.floor(((T*.5)%(Math.PI/5))/(Math.PI/5)*3));if(!L||!R_||!wk)return _drawBoatPainted(o,sx,sy);
  bx=sx-100*p;by=sy-74*p;fl=false;fw=200;E('rgba(255,255,255,.25)',100,72,110,4,0,0);E('rgba(255,255,255,.4)',10,70,18,2.4,0,0);
  for(const q of[L,R_])pc.drawImage(q.c,Math.round(sx-q.ax),Math.round(sy-q.ay));pc.drawImage(wk.c,Math.round(sx-wk.ax),Math.round(sy-wk.ay));
  // lit windows: each half has them all, so take each window from the half it's nearer the middle of
  const gl=dark()>.3&&SB_META.moreglow;if(gl){const keep=(n,f)=>{const a=gl[n];if(a){const s=gl[n];gl[n]=a.filter(f);sbBldGlow(n,sx,sy);gl[n]=s}};keep('boatL',w=>w[0]+w[2]/2<0);keep('boatR',w=>w[0]+w[2]/2>=0)}
  const night=dark()>.3;for(const x of[164,172])for(let i=0;i<3;i++)E(`rgba(${night?'90,90,95':'190,190,195'},${.5-i*.12})`,x+2.5-(i*6+((T*6)%6))*.4,-12-i*6-((T*4)%6),3+i*1.6,2.2+i,0,0)};
