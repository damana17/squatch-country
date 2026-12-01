/* ---------- Dynamite ----------
   Only Cletus sells it, and only once he trusts you: run a few of his packages first.
   Light it and throw it. Anything in the blast is blown to pieces, so there's nothing to dress, eat or sell.
   Throw it in the water and the fish come up in pieces. Illegal everywhere, and the game warden has ears. */
Object.assign(ITEMS,{'Dynamite':{desc:'A stick of dynamite. Cletus\'s stock. Light it, throw it, run. Leaves nothin\' you can use.'}});
const DYN_PRICE=85,DYN_RUNS=3,DYN_MAX=6;
const cletusTrusts=()=>!!(S&&S.cl&&!S.cl.angry&&(S.cl.runs||0)>=DYN_RUNS);
let dyn=null;   // the stick in the air or on the ground
function throwDynamite(){
  if(mode!=='foot'||S.scene||pov==='fp')return;
  if(!inv('Dynamite'))return toast('No dynamite. Cletus might have some, if he trusts you.');
  if(dyn)return toast('One\'s already lit. Run!');
  if(TOWNS.some(([a,b])=>dist(pl.x,pl.y,a,b)<17))return toast('Not this close to town. Even Cletus has standards.');
  const d=6,x1=clamp(pl.x+pl.dx*d,3,W-3),y1=clamp(pl.y+pl.dy*d,3,H-3);
  give('Dynamite',-1);dyn={x0:pl.x,y0:pl.y-.5,x:pl.x,y:pl.y,x1,y1,t:0,fuse:3.2,water:WATER(at(Math.floor(x1),Math.floor(y1)))};
  tone(900,.1,'square',.04);toast('Fuse lit. Throw it and run!');hudCache='';if(typeof updHotbar==='function')updHotbar()}
function blastAt(x,y,water){
  const R=3.8;noiz(1,.7,260);tone(55,.6,'sawtooth',.16,25);cam.kick=.1;flash=.3;
  for(let i=0;i<40;i++){const an=rnd()*6.283,sp=rr(1,6);parts.push({x,y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-2,life:rr(.4,1),c:water?pick(['#cfe6f2','#8ab8d0','#ffffff']):pick(['#ffb030','#ff6a20','#4a3a2a','#2a2a2a','#8a6a3a']),s:rr(1.2,3.2)})}
  let n=0;const kinds={};
  for(let i=animals.length-1;i>=0;i--){const a=animals[i];const d=dist(a.x,a.y,x,y);
    if(d<R){n++;kinds[a.k]=(kinds[a.k]||0)+1;for(let k=0;k<8;k++)parts.push({x:a.x,y:a.y,vx:rr(-5,5),vy:rr(-6,-1),life:rr(.5,1.1),c:pick(['#b01a14','#7a0c0a','#5a3a22']),s:rr(1,2.4)});animals.splice(i,1);S.st.blasted=(S.st.blasted||0)+1}
    else if(d<30){a.flee=Math.max(a.flee,6);if(a.k==='duck')a.fly=1}}
  if(sq&&dist(sq.x,sq.y,x,y)<30){sq.state='flee';sq.t=4}
  const pd=dist(pl.x,pl.y,x,y);
  if(pd<3.4){S.energy=Math.max(0,S.energy-30);setTimeout(()=>toast('You were too close. The blast knocks you flat. -30 energy.'),900)}
  const txt=water?'The water heaves. Fish come up belly-first and in pieces. Nothin\' left worth a hook or a skillet.':n?`Boom. ${Object.entries(kinds).map(([k,c])=>`${c} ${k}${c>1?'s':''}`).join(' and ')} blown to bits. Nothin' left to dress, eat or sell.`:'Boom. A hole, a smell and a ringin\' in your ears.';
  toast(txt);
  const C=S.cl=S.cl||{heat:0,creek:'poison'};C.heat+=8;addShady(3,'blowin\' things up with dynamite');
  if(rnd()<.35)setTimeout(()=>{const fine=Math.min(S.money,200);S.money-=fine;toast(`A game warden heard that from three ridges over. $${fine} ticket for blasting.`)},2400)}
function dynTick(dt){
  if(!dyn||!started||paused||!S)return;dyn.t+=dt;dyn.fuse-=dt;
  const f=Math.min(1,dyn.t/.6);dyn.x=dyn.x0+(dyn.x1-dyn.x0)*f;dyn.y=dyn.y0+(dyn.y1-dyn.y0)*f;dyn.h=Math.sin(f*Math.PI)*2.2*(f<1?1:0);
  if(dyn.t>.6&&rnd()<dt*30)parts.push({x:dyn.x+rr(-.1,.1),y:dyn.y-.5,vx:rr(-1.5,1.5),vy:rr(-3,-1),life:rr(.2,.5),c:pick(['#ffd040','#ff8a20','#fff']),s:rr(.8,1.6)});
  if(dyn.fuse<=0){const d=dyn;dyn=null;blastAt(d.x1,d.y1,d.water)}}
const _huntTick2=huntTick;huntTick=function(dt){_huntTick2(dt);dynTick(dt)};
OBJ.push({t:'dynstick',get x(){return dyn?dyn.x:-999},get y(){return dyn?dyn.y:-999},draw:(o,sx,sy)=>{if(!dyn)return;const u=16*p,lift=(dyn.h||0)*u;bx=sx-4*p;by=sy-6*p-lift;fl=false;fw=8;
  SHD(4,6.4,3,.8);RR('#c8302a',1,3,6,3,.6,1);RR('#f0d8a0',1,3.8,6,.7,0,0);LN('#3a2a1a',.4,[[4,3],[5,1.4],[6,1]]);
  E(rnd()<.5?'#ffd040':'#ff7a20',6.2,.9,.7+rnd()*.4,.7+rnd()*.4,0,0)}});

/* --- tool bar --- */
Object.assign(TOOL_DEFS,{Dynamite:{own:()=>inv('Dynamite')>0,count:()=>inv('Dynamite'),desc:'Light it and throw it. Blows up animals and fish, and leaves nothin\' usable. Illegal.'}});
const _xta3=extraToolAction;
extraToolAction=function(n){if(n==='Dynamite'&&mode==='foot'){if(!inv('Dynamite'))return{label:'Dynamite (Cletus, once he trusts you)',fn:()=>toast('Out of dynamite. Cletus sells it, but only to folks he trusts.')};return{label:'Light and throw dynamite',fn:throwDynamite}}return _xta3(n)};
const _toolIcon4=toolIcon;toolIcon=function(n){if(n!=='Dynamite')return _toolIcon4(n);const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),P=(col,x,y,w=1,h=1)=>{g.fillStyle=col;g.fillRect(x*2,y*2,w*2,h*2)};
  for(const x of[3,6,9]){P('#c8302a',x,6,3,8);P('#e86a5a',x,6,1,8);P('#f0d8a0',x,9,3,1)}P('#3a2a1a',5,4,1,2);P('#3a2a1a',6,3,2,1);P('#3a2a1a',8,2,2,1);P('#ffd040',10,1,2,2);P('#ff7a20',11,0,1,1);return c};
