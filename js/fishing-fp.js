// First-person fishing (stage 2: three methods, lures, bites, strikes and the fight)
// Catches go through the game's own caught(), so XP, the log, quests, prices and the catch card all still work.
const fxLerp=(a,b,t)=>a+(b-a)*t;
const FX_MIN=2.2,FX_MAX=16,FX_RNG=FX_MAX-FX_MIN;

/* ---------- gear ---------- */
const FX_LURES={
  fly:[{id:'adams',name:'Adams Dry Fly',kind:'dry',win:[.45,1.6]},{id:'nymph',name:'Pheasant Tail Nymph',kind:'nymph',win:[0,1]},{id:'streamer',name:'Olive Woolly Bugger',kind:'streamer',win:[0,.8]},{id:'egg',name:'Peach Egg Fly',kind:'nymph',win:[0,1]}],
  spinner:[{id:'pm',name:'Panther Martin',flash:.5,win:[0,.7]},{id:'mepps',name:'Mepps Aglia',flash:.8,win:[0,.7]},{id:'spoon',name:'Gold Kastmaster',flash:.9,win:[0,.7]},{id:'vibrax',name:'Blue Fox Vibrax',flash:.9,win:[0,.7]}],
  bobber:[{id:'worm',name:'Nightcrawler',win:[.1,1.3]},{id:'roe',name:'Salmon Roe',win:[.1,1.3]},{id:'corn',name:'Corn & Maggot',win:[.1,1.3]},{id:'jig',name:'Marabou Jig',win:[.1,1.3]}]
};
const FX_METHODS=[['fly','Fly rod'],['spinner','Spinner'],['bobber','Bobber']];
const FXS={method:'bobber',lure:{fly:'adams',spinner:'mepps',bobber:'worm'},depth:4};
const fxLureObj=(m,id)=>FX_LURES[m||FXS.method].find(l=>l.id===(id||FXS.lure[m||FXS.method]));
// p power, t toughness, l leap odds, sw spinner speed it likes, d depth (ft), tm [low light, midday, night] feeding,
// s lure scores in the order of FX_LURES (fly, spinner, bobber)
const FXSP={
  'Rainbow Trout':{p:.45,t:1,l:.3,sw:.5,d:3,tm:[.9,.8,.45],s:{fly:[.95,.8,.4,.35],spinner:[.85,.6,.3,.15],bobber:[.75,.35,.6,.45]}},
  'Lunker Rainbow':{p:.65,t:1.4,l:.45,sw:.5,d:4,tm:[1,.5,.45],s:{fly:[.35,.5,.8,.4],spinner:[.4,.55,.7,.55],bobber:[.5,.6,.4,.5]}},
  'Brook Trout':{p:.35,t:.8,l:.15,sw:.4,d:2,tm:[.8,.9,.4],s:{fly:[.9,.8,.5,.3],spinner:[.8,.5,.25,.1],bobber:[.8,.4,.5,.3]}},
  'Kokanee':{p:.32,t:.8,l:0,sw:.35,d:6,tender:1,tm:[.7,1,.4],s:{fly:[.1,.45,.2,.35],spinner:[.55,.35,.8,.1],bobber:[.2,.45,.95,.4]}},
  'Brown Trout':{p:.55,t:1.1,l:0,sw:.4,d:5,tm:[1,.45,.9],s:{fly:[.4,.6,.95,.3],spinner:[.45,.85,.5,.7],bobber:[.6,.3,.15,.5]}},
  'Cutthroat Trout':{p:.45,t:.95,l:.2,sw:.5,d:3,tm:[.9,.8,.45],s:{fly:[.95,.75,.5,.35],spinner:[.7,.8,.35,.2],bobber:[.7,.4,.5,.4]}},
  'Steelhead':{p:.75,t:1.4,l:.55,sw:.6,d:5,tm:[1,.55,.45],s:{fly:[.05,.45,.7,.95],spinner:[.25,.5,.85,.75],bobber:[.5,.95,.2,.85]}},
  'Chinook Salmon':{p:.95,t:1.8,l:.1,sw:.7,d:7,tm:[1,.4,.9],s:{fly:[0,.1,.35,.4],spinner:[.1,.3,.6,.95],bobber:[.15,.85,.05,.55]}},
  'Bull Trout':{p:.7,t:1.3,l:.1,sw:.6,d:6,tm:[1,.5,.6],s:{fly:[.1,.3,.9,.4],spinner:[.3,.6,.6,.85],bobber:[.3,.5,.1,.6]}},
  'Walleye':{p:.5,t:1.1,l:0,sw:.35,d:6,tm:[1,.35,.9],s:{fly:[0,.2,.7,.2],spinner:[.3,.5,.7,.5],bobber:[.7,.3,.3,.95]}},
  'Smallmouth Bass':{p:.55,t:1.1,l:.35,sw:.5,d:4,tm:[.8,.9,.4],s:{fly:[.3,.4,.9,.2],spinner:[.6,.9,.6,.6],bobber:[.8,.2,.4,.7]}},
  'American Shad':{p:.5,t:1,l:.4,sw:.55,d:4,tm:[.9,.9,.4],s:{fly:[0,.4,.5,.3],spinner:[.8,.5,.9,.1],bobber:[.1,.3,.2,.4]}},
  'White Sturgeon':{p:.9,t:2,l:0,sw:.2,d:8,tm:[.8,.8,.9],s:{fly:[0,0,0,0],spinner:[0,0,.05,.1],bobber:[.6,.9,.1,.1]}}
};
const fxSp=n=>FXSP[n]||FXSP['Rainbow Trout'];

/* ---------- lures are items you buy ---------- */
// Flies, spinners and jigs are tackle: they last until a line snaps or runs out. Worms, roe and corn are bait: used up on a hooked fish.
const FX_ITEM={adams:'Adams Dry Fly',nymph:'Pheasant Tail Nymph',streamer:'Olive Woolly Bugger',egg:'Peach Egg Fly',pm:'Panther Martin',mepps:'Mepps Aglia',spoon:'Gold Kastmaster',vibrax:'Blue Fox Vibrax',worm:'Worms',roe:'Salmon Roe',corn:'Corn & Maggot',jig:'Marabou Jig'};
const FX_BAIT=new Set(['worm','roe','corn']);
const FX_DESC={
  adams:'Floats on top. Rainbows, brookies and cutthroat rise to it, mostly during a hatch.',nymph:'Drifts under a yarn indicator. Trout feed on nymphs in the afternoon.',streamer:'Strip it like a hurt minnow. Browns, bull trout and bass eat it.',egg:'Dead-drift it like a loose egg. Steelhead cannot resist.',
  pm:'Small and subtle. Trout and shad take it. Reel medium-slow.',mepps:'The classic silver blade. Browns and bass love it.',spoon:'Heavy, flutters on the fall. Kokanee, shad and steelhead.',vibrax:'Big and loud. For chinook, steelhead and bull trout.',
  worm:'Fresh and wriggly. Everything eats a worm. Nightcrawlers bite even faster.',roe:'Egg clusters. Deadly for steelhead and chinook. Big fish go for it.',corn:'Sweet and smelly. Kokanee go nuts for it.',jig:'Bounces under the bobber. Walleye, steelhead and bass.'};
{
  Object.assign(ITEMS,{
    'Adams Dry Fly':{buy:[9,3],desc:'Fly. Floats on top. Rise bait. Pack of 3.',lure:1},'Pheasant Tail Nymph':{buy:[9,3],desc:'Fly. Drifts under a yarn indicator. Pack of 3.',lure:1},
    'Olive Woolly Bugger':{buy:[10,3],desc:'Fly. Strip it like a hurt minnow. Pack of 3.',lure:1},'Peach Egg Fly':{buy:[9,3],desc:'Fly. Dead-drift it for steelhead. Pack of 3.',lure:1},
    'Panther Martin':{buy:[8,1],desc:'Spinner. Small and subtle.',lure:1},'Mepps Aglia':{buy:[9,1],desc:'Spinner. The classic silver blade.',lure:1},
    'Gold Kastmaster':{buy:[10,1],desc:'Spinner. Heavy, flutters on the fall.',lure:1},'Blue Fox Vibrax':{buy:[12,1],desc:'Spinner. Big and loud for big fish.',lure:1},
    'Corn & Maggot':{buy:[4,10],desc:'Bobber bait. Kokanee go nuts. Jar of 10.'},'Marabou Jig':{buy:[6,3],desc:'Bobber jig. Walleye and steelhead. Pack of 3.',lure:1}
  });
  // Any store that sells worms now sells tackle too
  for(const sc of Object.values(SCN))if(sc.stock&&sc.stock.includes('Worms'))for(const n of['Adams Dry Fly','Panther Martin','Mepps Aglia','Corn & Maggot','Marabou Jig'])if(!sc.stock.includes(n))sc.stock.push(n);
}
const fxItem=(m,id)=>id==='worm'?(inv('Nightcrawlers')>0?'Nightcrawlers':'Worms'):FX_ITEM[id];
const fxCount=(m,id)=>id==='worm'?inv('Nightcrawlers')+inv('Worms'):inv(FX_ITEM[id]);
const fxHave=(m,id)=>fxCount(m,id)>0;
function fxLureName(m,id){return fxLureObj(m,id).name}

/* ---------- conditions ---------- */
const fxMin=()=>S.time%1440;
function fxHatch(){const t=fxMin();if(t>=570&&t<720)return'dry';if(t>=720&&t<960)return'nymph';if(t>=1050&&t<1230)return'dry';return'none'}
function fxClarity(){const w=wx();return w==='rain'||w==='storm'?'murky':(act()===1?'Spring':season())==='Spring'?'stained':'clear'}
const fxTri=(t,c,w)=>Math.max(0,1-Math.abs(t-c)/w);
function fxMood(name){
  const t=fxMin(),low=Math.max(fxTri(t,360,200),fxTri(t,1170,230)),sp=fxSp(name),night=t<300||t>1290,k=name.length;
  const base=sp.tm[0]*low+sp.tm[1]*(1-low),f=.5+.5*Math.sin(t/(21+k)+k*5);
  return(night?Math.min(base,sp.tm[2]):base)*(.3+.7*f);
}

/* ---------- state ---------- */
let fx=null; // {phase:'charge'|'fly'|'wait'|'bite'|'fight', method, lure, ...}
const fxRetr=()=>fx&&(fx.method==='spinner'||(fx.method==='fly'&&fxLureObj('fly',fx.lure).kind==='streamer'));
const fxOn=()=>pov==='fp'&&fpKind==='fish';

// Where the crosshair (screen center) meets the ground
function fxAim(){
  const dy=RH/2-cam.hz;if(dy<=1)return null;
  const rd=cam.eye*cam.f/(dy+.5);
  if(rd>FX_MAX||rd<FX_MIN)return{ok:false,rd};
  const wx_=cam.x+Math.cos(cam.h)*rd,wy_=cam.y+Math.sin(cam.h)*rd,t=tAt(wx_,wy_);
  return{ok:WATER(t)&&fxOpen(t),wx:wx_,wy:wy_,rd,t};
}
// frozen lakes can be fished only with an ice auger
const fxOpen=t=>!frozen(t)||inv('Ice Auger')>0;
function fxWaterAhead(){for(let d=1;d<=FX_MAX+4;d+=.5){const t=tAt(pl.x+pl.dx*d,pl.y+pl.dy*d);if(WATER(t))return fxOpen(t)}return false}
function fxRaise(){
  for(let d=1;d<=FX_MAX+4;d+=.5){const t=tAt(pl.x+pl.dx*d,pl.y+pl.dy*d);if(WATER(t)){if(!fxOpen(t))return toast('Lake\'s froze solid. Darlene sells an ice auger.');break}}
  if(!fxWaterAhead())return toast('Face the water to fish.');
  fx=null;if(S.fxs){FXS.method=S.fxs.method;Object.assign(FXS.lure,S.fxs.lure);FXS.depth=S.fxs.depth}fxPick();enterFP('fish');fxBar();
}
// make sure the rigged lure is one you actually have
function fxPick(){
  if(fxHave(FXS.method,FXS.lure[FXS.method]))return;
  const own=FX_LURES[FXS.method].find(l=>fxHave(FXS.method,l.id));
  if(own){FXS.lure[FXS.method]=own.id;return}
  for(const[m]of FX_METHODS){const l=FX_LURES[m].find(x=>fxHave(m,x.id));if(l){FXS.method=m;FXS.lure[m]=l.id;return}}
}
function fxEnd(){fx=null;document.body.classList.remove('fxon')}

/* ---------- actions ---------- */
function fxAction(){
  if(!fx)return{label:'Hold to cast',fn:fxPress};
  switch(fx.phase){
    case'charge':return{label:'Release to cast',fn:fxPress};
    case'wait':return{label:fxRetr()?'Hold to reel':'Hold to reel in',fn:fxPress};
    case'bite':return{label:fx.bite.stage==='nibble'?'Hold still...':'Set the hook!',fn:fxPress};
    case'fight':return{label:fx.f.call,fn:fxPress};
  }
  return null;
}
function fxPress(){
  if(!fx){if(!fxHave(FXS.method,FXS.lure[FXS.method])){fxPick();fxBar();return toast(fxHave(FXS.method,FXS.lure[FXS.method])?'Out of that one. Switched you to '+fxLureName(FXS.method,FXS.lure[FXS.method])+'.':'Nothing to fish with. Darlene sells worms and tackle.')}fx={phase:'charge',method:FXS.method,lure:FXS.lure[FXS.method],depth:FXS.depth,pw:0,pd:1,ph:0,line:.22,rings:[]};return}
  if(fx.phase==='bite')fxStrike();else if(fx.phase==='fight')fxBow();
}
function fxSetMethod(m){
  if(fx&&fx.phase!=='wait'&&fx.phase!=='charge')return;
  const l=FX_LURES[m].find(x=>x.id===FXS.lure[m]&&fxHave(m,x.id))||FX_LURES[m].find(x=>fxHave(m,x.id));
  if(!l)return toast('No '+FX_METHODS.find(x=>x[0]===m)[1].toLowerCase()+' tackle. Darlene sells it.');
  fx=null;FXS.method=m;FXS.lure[m]=l.id;fxBar()}
function fxSetLure(id){
  if(fx&&fx.phase!=='wait'&&fx.phase!=='charge')return;
  if(!fxHave(FXS.method,id))return toast('You\'re out of those. Darlene sells tackle.');
  fx=null;FXS.lure[FXS.method]=id;fxBar()}
function fxCycleLure(){const a=FX_LURES[FXS.method],i=a.findIndex(l=>l.id===FXS.lure[FXS.method]);fxSetLure(a[(i+1)%a.length].id)}
function fxDepth(d){FXS.depth=clamp(FXS.depth+d,1,8);fxBar()}
function fxMend(){if(!fx||fx.phase!=='wait'||fx.method!=='fly'||fxRetr())return;fx.drag=0;fx.skate=false;fx.rings.push({t:0,x:fx.x,y:fx.y,s:.5});toast('Mended. Clean drift.')}
addEventListener('keydown',e=>{
  if(!fxOn()||!started||!$('#modal').hidden)return;
  if(e.code==='Digit1')fxSetMethod('fly');else if(e.code==='Digit2')fxSetMethod('spinner');else if(e.code==='Digit3')fxSetMethod('bobber');
  else if(e.code==='KeyC')fxCycleLure();else if(e.code==='KeyR')fxMend();
  else if(e.code==='BracketLeft')fxDepth(-1);else if(e.code==='BracketRight')fxDepth(1);
});

/* ---------- casting ---------- */
function fxRelease(){
  const a=fxAim();let dT=a?a.rd:FX_MAX;dT=clamp(dT,FX_MIN,FX_MAX);const tick=(dT-FX_MIN)/FX_RNG;
  let p,q,scat;
  if(fx.method==='fly'){p=fx.line;const e=((fx.ph-.94+1.5)%1)-.5;q=clamp(1-Math.abs(e)/.16,0,1);scat=(1-q)*3.2+.25}
  else{p=fx.pw;q=clamp(1-Math.abs(p-tick)/.14,0,1);scat=Math.abs(p-tick)*7+.3}
  scat*=1-.03*(lv('Fishing')-1);
  const rd=FX_MIN+p*FX_RNG,lat=(rnd()-.5)*2*scat,h=cam.h;
  const x=cam.x+Math.cos(h)*rd-Math.sin(h)*lat,y=cam.y+Math.sin(h)*rd+Math.cos(h)*lat,t=tAt(x,y);
  if(!WATER(t)||!fxOpen(t)){fx=null;sfx.miss();return toast('The cast fell on the bank. Match the white tick over water.')}
  if(frozen(t)&&fx.method!=='bobber'){fx=null;return toast('Through the ice you can only jig bait. Switch to the bobber.')}
  if(!useEnergy(2)){fx=null;return}
  toast(q>.88?'Perfect cast':q>.6?'Nice cast':q>.3?'Sloppy cast':'Slapped the water');
  fx={phase:'fly',method:fx.method,lure:fx.lure,depth:fx.depth,x,y,u:0,t:0,dur:.4+.025*rd,rings:[],q,tile:t,
    water:t===RV?'river':t===CR?'columbia':t===DP?'deep':'shore',h0:cam.h,d0:rd,drag:0,skate:false,speed:0,sinceFast:9,held:0,cool:2,dip:0,bite:null,f:null};
}

/* ---------- fishing: bites ---------- */
function fxInterest(name,lu){
  const d=fxSp(name),idx=FX_LURES[fx.method].indexOf(lu);let I=d.s[fx.method][idx]||0;
  // conditions: the hatch, and how bright the water is
  const h=fxHatch(),cl=fxClarity();
  if(fx.method==='fly'){if(lu.kind==='dry')I*=h==='dry'?1.4:.55;if(lu.id==='nymph')I*=h==='nymph'?1.3:.9}
  if(fx.method==='spinner'||lu.kind==='streamer'){const fl=lu.flash==null?.5:lu.flash;I*=cl==='murky'?1+(fl-.5)*.6:cl==='clear'?1+(.5-fl)*.5:1}
  // presentation: your skill
  let pres;
  if(fx.method==='fly'&&lu.kind!=='streamer')pres=fx.drag<.65?1:.08;
  else if(fx.method==='fly')pres=fx.sinceFast<1.1&&fx.speed<.15?1.25:fx.speed>.18&&fx.speed<.7?.65:.25;
  else if(fx.method==='spinner')pres=Math.max(0,1-Math.abs(fx.speed-d.sw)/.38);
  else pres=Math.max(0,1-Math.abs(fx.depth-d.d)/2.4);
  return I*fxMood(name)*pres;
}
function fxRoll(dt){
  if(fx.cool>0){fx.cool-=dt;return}
  const lu=fxLureObj(fx.method,fx.lure),bt=fx.method==='bobber'?fxItem('bobber',fx.lure):null,tbl=FISH[fx.water],SM={Spring:{Steelhead:2},Summer:{Kokanee:2,'Rainbow Trout':1.2},Fall:{'Chinook Salmon':2.5,Steelhead:1.3,'Brown Trout':1.5},Winter:{Steelhead:1.8,Kokanee:.5}}[act()===1?'Spring':season()]||{};
  let tot=0,base=0;const ws=tbl.map(x=>{const sm=SM[x[0]]||1,I=fxInterest(x[0],lu),w=x[1]*sm*fishRareMult(x[2])*rodRare(x[2])*(bt?baitRare(bt,x[2]):1)*I;tot+=w;base+=x[1]*sm;return[x[0],x[2],w,I]});
  const rate=.22*(tot/base)*fishBiteMult()*rodBite()*(bt?baitSpeed(bt):1)*(act()!==1&&season()==='Winter'?.72:1)*(wx()==='rain'||wx()==='storm'?1.4:1);
  if(rnd()>=rate*dt)return;
  let r=rnd()*tot,ch=ws[0];for(const x of ws){r-=x[2];if(r<=0){ch=x;break}}
  fxStartBite(ch[0],ch[1],ch[3],lu);
}
function fxStartBite(name,diff,I,lu){
  const w=lu.win,wide=1+.05*(lv('Fishing')-1),mid=(w[0]+w[1])/2,hw=(w[1]-w[0])/2*wide;
  const B={name,diff,t:0,stage:'take',win:[mid-hw,mid+hw]};
  if(fx.method==='bobber'){B.stage='nibble';B.nib=1+((rnd()*3)|0);B.nt=.6;B.done=0;B.go=rnd()<.4+.6*clamp(I*1.6,0,1)}
  if(fx.method==='fly'&&lu.kind==='dry')fx.rings.push({t:0,x:fx.x,y:fx.y,s:1.6});
  fx.bite=B;fx.phase='bite';if(B.stage==='take')sfx.bite();
}
function fxUpdBite(dt){
  const B=fx.bite;B.t+=dt;
  if(B.stage==='nibble'){
    B.nt-=dt;
    if(B.nt<=0){B.done++;fx.dip=.35;B.nt=rr(.7,1.4);fx.rings.push({t:0,x:fx.x,y:fx.y,s:.5});
      if(B.done>=B.nib){if(B.go){B.stage='take';B.t=0;sfx.bite()}else{fx.bite=null;fx.phase='wait';fx.cool=4;toast('He lost interest.');return}}}
  }else if(B.t>B.win[1]){fx.bite=null;fx.phase='wait';fx.cool=10;sfx.miss();toast(fx.method==='bobber'?'He spat it out. Too slow.':fx.method==='spinner'?'He let go. Set the hook faster.':'He got away with it.');return}
  if(fx.dip>0)fx.dip-=dt;
}
function fxStrike(){
  const B=fx.bite;
  if(B.stage==='nibble'){fx.bite=null;fx.phase='wait';fx.cool=20;sfx.miss();return toast('Too eager! He felt it and bolted.')}
  if(B.t<B.win[0]){fx.bite=null;fx.phase='wait';fx.cool=12;sfx.miss();return toast('Too quick! You pulled it right out of his mouth.')}
  const mid=(B.win[0]+B.win[1])/2,hw=(B.win[1]-B.win[0])/2,q=clamp(1-Math.abs(B.t-mid)/hw,0,1);
  if(rnd()<.5+.45*q+.01*lv('Fishing'))fxHook(B,q);
  else{fx.bite=null;fx.phase='wait';fx.cool=8;sfx.miss();toast('Missed him!')}
}

/* ---------- the fight ---------- */
// The green tension band: a better rod and more Fishing skill make it wider
function fxBand(){const zs=rodZone()+.012*(lv('Fishing')-1),w=clamp(.44+(zs-.24)*1.25,.4,.7);return[.52-w/2,.52+w/2]}
function fxHook(B,hookQ){
  // the Wind River below the polluted creek
  if(fx.water==='river'&&pl.x>105&&pl.y>100&&creekBad()&&rnd()<.4){fx=null;sfx.miss();return toast('You reel in a dead trout, belly up and milky-eyed. Somethin\'s wrong upstream.')}
  if(FX_BAIT.has(fx.lure))give(fxItem(fx.method,fx.lure),-1);
  const d=fxSp(B.name),dL=Math.max(.3,Math.hypot(fx.x-pl.x,fx.y-pl.y)/FX_MAX)*.8+.2;
  cam.h=fx.h0;pl.dx=Math.cos(cam.h);pl.dy=Math.sin(cam.h);
  fx.f={name:B.name,diff:B.diff,d,T:.4,stam:1,D:dL,D0:dL,state:'rest',st:rr(.8,1.4),dir:1,lat:0,zoneT:0,hiT:0,t:0,slack:0,jumps:0,bowed:0,bow:false,runs:0,call:'Reel!',hookQ};
  fx.phase='fight';fx.bite=null;fx.held=0;toast('FISH ON! Reel while he rests. Let him run.');
}
function fxBow(){const f=fx.f;if(f.state!=='leap'||f.bow)return;f.bow=true;f.bowed++;f.T=Math.max(.2,f.T-.25);f.stam-=.05;toast('Bowed to the jumper. Good.')}
function fxLose(msg,lost){
  const m=fx.method,id=fx.lure;fx=null;sfx.miss();
  if(lost&&!FX_BAIT.has(id)){give(FX_ITEM[id],-1);msg+=` Lost your ${fxLureName(m,id)}.`;fxPick();fxBar()}
  toast(msg)}
function fxFish(){ // where the fish is, in world tiles
  const f=fx.f,frac=clamp(f.D/f.D0,0,1.2),d=fxLerp(1.6,fx.d0,frac),ca=Math.cos(fx.h0),sa=Math.sin(fx.h0);
  for(let k=1;k>=0;k-=.25){const lat=f.lat*(.22*d+.3)*k,x=pl.x+ca*d-sa*lat,y=pl.y+sa*d+ca*lat;if(k===0||WATER(tAt(x,y)))return{x,y}}
}
function fxUpdFight(dt){
  const f=fx.f,d=f.d,held=inp.held;f.t+=dt;f.st-=dt;
  // hold the view on the fish; A and D steer the rod instead of turning you around
  const ro=clamp(readAxes().ax,-1,1);cam.h=fx.h0;pl.dx=Math.cos(cam.h);pl.dy=Math.sin(cam.h);fx.ro=fxLerp(fx.ro||0,ro,Math.min(1,dt*8));
  if(f.st<=0){
    if(f.state==='rest'){
      if(d.l&&rnd()<d.l*(.4+.6*f.stam)){f.state='leap';f.st=.95;f.bow=false;f.jumps++;fx.rings.push({t:0,...fxFish(),s:1.4});sfx.splash();toast('HE JUMPED! Press the action button to bow!')}
      else{f.state='run';f.st=rr(1.3,2.5)*(.55+.6*f.stam);f.dir=rnd()<.5?-1:1;f.runs++}
    }else{
      if(f.state==='leap'&&!f.bow){f.T=Math.min(1,f.T+.32);if(rnd()<.45)return fxLose('He threw the hook on the jump. You forgot to bow.')}
      f.state='rest';f.st=rr(1.4,2.8)*(1.15-.4*f.stam);
    }
  }
  const pb={rest:.22,run:1,leap:.7}[f.state],pull=d.p*pb*(.45+.55*f.stam);
  let target=pull*.85+(held?.3+.18*pull:0);
  const side=f.state==='run'?-f.dir*fx.ro:0;if(f.state==='run'&&side<-.3)target+=.14;
  f.T+=(target-f.T)*Math.min(1,dt*3.2);
  if(!held&&f.T>.85)f.T=.85;
  if(f.T>.8)f.hiT+=dt;
  if(f.T>=(d.tender?.9:1)&&held)return fxLose(d.tender?'The hook tore out of his soft mouth. Too much pressure.':'SNAP! Too much pressure and he took your lure.',true);
  const bd=fxBand();if(f.T>bd[0]&&f.T<bd[1]){f.zoneT+=dt;f.stam-=dt*(.04+(side>.3?.05:0))/d.t}else if(f.T<bd[0])f.stam=Math.min(1,f.stam+dt*.02);
  f.stam=clamp(f.stam,0,1);
  const reelRate=.1*(1.2-.6*f.stam)*(f.stam<.1?1.8:1);
  if(held)f.D-=reelRate*(f.state==='run'?.35:1)*dt;
  else f.D+=(f.state==='run'?d.p*.09:f.state==='leap'?.02:.008)*dt*(.6+.5*f.stam);
  if(f.D>1.35)return fxLose('He ran you out of line. Gone.',true);
  if(!held&&f.T<.12&&f.state!=='rest')f.slack+=dt;else f.slack=Math.max(0,f.slack-dt);
  if(f.slack>1.6)return fxLose('Slack line. He spat the hook.');
  f.lat+=((f.state==='run'?f.dir*.8:Math.sin(f.t*1.3)*.25)-f.lat)*Math.min(1,dt*(f.state==='run'?1.4:.8));
  if(f.D<=.06){if(f.stam>.35){f.state='run';f.st=1.6;f.dir=rnd()<.5?-1:1;f.D=.22;toast("He's not done yet! Last run.")}else return fxLand()}
  f.call=f.state==='run'?(side>.3?'Turning him! Ease off':'LET HIM RUN! Steer away'):f.state==='leap'?'BOW!':'Reel!';
  if(f.state==='run'&&rnd()<.3)fx.rings.push({t:0,...fxFish(),s:.7});
}
function fxLand(){
  const f=fx.f,cf={name:f.name,diff:f.diff*FISH_EASE,water:fx.water,bait:fxLureObj(fx.method,fx.lure).name,fightT:f.t,zoneT:f.zoneT,jumps:f.jumps,jumpsHit:f.bowed,closeT:f.hiT};
  fx=null;caught(cf);
}

/* ---------- per-frame update ---------- */
function updFx(dt){
  document.body.classList.toggle('fxon',fxOn()&&(!fx||fx.phase==='wait'));
  if(!fx)return;
  for(let i=fx.rings.length-1;i>=0;i--){fx.rings[i].t+=dt;if(fx.rings[i].t>1.4)fx.rings.splice(i,1)}
  if(fx.phase==='charge'){
    if(fx.method==='fly'){fx.ph+=dt*1.15;if(fx.ph>=1){fx.ph-=1;fx.line=Math.min(1,fx.line+.14)}}
    else{fx.pw+=fx.pd*dt*.95;if(fx.pw>=1){fx.pw=1;fx.pd=-1}if(fx.pw<=0){fx.pw=0;fx.pd=1}}
    if(!inp.held)fxRelease();
  }else if(fx.phase==='fly'){
    fx.t+=dt;fx.u=Math.min(1,fx.t/fx.dur);
    if(fx.u>=1){fx.phase='wait';fx.t=0;fx.rings.push({t:0,x:fx.x,y:fx.y,s:fx.q<.35?2:1});sfx.splash()}
  }else if(fx.phase==='wait'){
    fx.t+=dt;fx.held=inp.held?fx.held+dt:0;
    const dRem=Math.hypot(fx.x-pl.x,fx.y-pl.y);let step=0;
    if(fxRetr()){fx.speed=clamp(fx.speed+(inp.held?1.5:-1.3)*dt,0,1);if(fx.speed>.45)fx.sinceFast=0;else fx.sinceFast+=dt;step=fx.speed*5*dt}
    else{fx.speed=0;if(fx.held>.4)step=6*dt}
    if(fx.method==='fly'&&!fxRetr()){fx.drag+=dt*(.11+.05*Math.max(0,Math.sin(T*1.7)));if(fx.drag>1&&!fx.skate){fx.skate=true;toast('DRAG! Your fly is skating. Press R to mend.')}}
    if(step){const nx=fx.x+(pl.x-fx.x)/dRem*step,ny=fx.y+(pl.y-fx.y)/dRem*step;if(!WATER(tAt(nx,ny))||dRem<1.8){fx=null;return toast(fxRetr()?'Retrieve done. Cast again.':'Reeled in.')}fx.x=nx;fx.y=ny}
    if(fx.dip>0)fx.dip-=dt;
    fxRoll(dt);
  }else if(fx.phase==='bite')fxUpdBite(dt);
  else if(fx.phase==='fight')fxUpdFight(dt);
}

/* ---------- drawing (onto the low-res first-person buffer, so it stays pixel-crisp) ---------- */
function fxPoly(g,pts,col){
  const y0=Math.floor(Math.min(...pts.map(p=>p[1]))),y1=Math.ceil(Math.max(...pts.map(p=>p[1])));
  for(let y=y0;y<=y1;y++){const xs=[];for(let i=0;i<pts.length;i++){const a=pts[i],b=pts[(i+1)%pts.length];if((a[1]<=y+.5&&b[1]>y+.5)||(b[1]<=y+.5&&a[1]>y+.5))xs.push(a[0]+(y+.5-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
    xs.sort((p,q)=>p-q);for(let i=0;i+1<xs.length;i+=2){const x0=Math.round(xs[i]),x1=Math.round(xs[i+1]);for(let x=x0;x<x1;x++){g.fillStyle=typeof col==='function'?col(x,y):col;g.fillRect(x,y,1,1)}}}
}
function fxBez(g,x0,y0,cx,cy,x1,y1,col,a){
  g.fillStyle=col;g.globalAlpha=a;let px=-1,py=-1;const n=Math.max(30,Math.hypot(x1-x0,y1-y0)|0);
  for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=Math.round(u*u*x0+2*u*t*cx+t*t*x1),y=Math.round(u*u*y0+2*u*t*cy+t*t*y1);if(x!==px||y!==py){g.fillRect(x,y,1,1);px=x;py=y}}
  g.globalAlpha=1;
}
function fxRing(g,x,y,r,a){g.fillStyle='#e8f6f8';g.globalAlpha=a;const ry=r*.3;for(let i=0;i<24;i++){const an=i/24*6.283;g.fillRect(Math.round(x+Math.cos(an)*r),Math.round(y+Math.sin(an)*ry),1,1)}g.globalAlpha=1}
function fxTip(){
  let tx=RW*.64+Math.sin(T*1.3)*RW*.004,ty=RH*.5+Math.cos(T*1.7)*RH*.004;
  if(!fx)return[tx,ty];
  if(fx.phase==='charge'){
    if(fx.method==='fly'){const p=(1-Math.cos(fx.ph*6.283))/2;tx+=RW*.1*p;ty-=RH*.3*p}
    else{tx+=RW*.07*fx.pw;ty-=RH*.22*fx.pw}
  }else if(fx.phase==='fly'){const p=Math.sin(Math.min(1,fx.u*1.6)*Math.PI);tx+=RW*.06*p;ty-=RH*.2*p}
  else if(fx.phase==='bite'&&fx.bite.stage==='take')ty+=RH*.02+Math.sin(T*40)*1;
  else if(fx.phase==='fight'){tx-=fx.ro*RW*.07;ty+=fx.f.T*RH*.05-RH*.01+(fx.f.state==='leap'?RH*.02:0)}
  return[tx,ty];
}
function drawFishFP(g){
  const u=RW/320,[tx,ty]=fxTip();
  let ex=null,ey=0,q=null,s=1,sag=.35,lp=null;
  if(fx&&fx.phase!=='charge'){
    lp=fx.phase==='fight'?fxFish():{x:fx.x,y:fx.y};
    q=fpScreen(lp.x,lp.y);
    if(q){
      if(fx.phase==='fly'){const k=fx.u;ex=fxLerp(RW*.64,q.x,k);ey=fxLerp(RH*.5,q.bot,k)-Math.sin(Math.PI*k)*RH*.28;sag=.9}
      else{ex=q.x;ey=q.bot;sag=fx.phase==='fight'?Math.max(0,.6-fx.f.T):fx.phase==='bite'?.1:.35}
      s=q.s;
    }
    for(const r of fx.rings){const qq=fpScreen(r.x||lp.x,r.y||lp.y);if(qq){const k=r.t/1.4;fxRing(g,qq.x,qq.bot,(1+k*10)*(r.s||1)*Math.max(.4,qq.s/40),1-k)}}
  }
  if(ex!==null){
    const mx=(tx+ex)/2,my=(ty+ey)/2+sag*(Math.abs(ex-tx)*.12+Math.abs(ey-ty)*.2+3);
    fxBez(g,tx,ty,mx,my,ex,ey,fx.method==='fly'?'#f2e6b8':'#e8f0f0',.9);
    if(fx.phase==='fight')fxDrawFish(g,ex,ey,s);else fxDrawLure(g,ex,ey,s);
  }else if(!fx||fx.phase==='charge'){
    const sw=fx&&fx.phase==='charge'&&fx.method==='fly'?(1-Math.cos(fx.ph*6.283))/2:0;
    fxBez(g,tx,ty,tx-RW*.05-sw*RW*.12,ty+RH*.04-sw*RH*.02,tx-3-sw*RW*.2,ty+RH*.15,'#e8f0f0',.8);
  }
  fxDrawRod(g,tx,ty,u);
}
function fxDrawLure(g,x,y,s){
  const w=Math.max(2,Math.round(s*.07)),h=Math.max(3,Math.round(s*.1)),take=fx.phase==='bite'&&fx.bite.stage==='take',lu=fxLureObj(fx.method,fx.lure);
  x=Math.round(x);y=Math.round(y);
  if(fx.method==='bobber'){
    const dip=take?1.1:clamp(fx.dip*2.2,0,.8),off=Math.round(dip*h);
    g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x-w,y+(h>>1),w*2,1);
    if(dip<1){g.fillStyle='#fff';g.fillRect(x-(w>>1),y-h+off+(h>>1)+1,w,Math.max(1,(h>>1)-off));g.fillStyle='#d8382a';g.fillRect(x-(w>>1),y-h+off,w,Math.max(1,Math.min(h>>1,h-off)))}
    return;
  }
  if(fx.method==='fly'&&lu.kind==='dry'){if(take){fxRing(g,x,y,Math.max(3,s*.08),.9);return}g.fillStyle='#d8d8d0';g.fillRect(x-1,y-Math.max(1,w>>1),2,Math.max(1,w>>1)+1);g.fillStyle='#8a7a56';g.fillRect(x-1,y,3,1);if(fx.skate){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x-3,y+1,7,1)}return}
  if(fx.method==='fly'&&lu.kind==='nymph'){const dp=take?2:0;g.fillStyle='#fff';g.fillRect(x-1,y-h+dp,2,1);g.fillStyle='#ff7a1a';g.fillRect(x-1,y-(h>>1)+dp,Math.max(2,w),(h>>1)+1);if(fx.skate){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x-3,y+2,7,1)}return}
  g.fillStyle='rgba(255,255,255,'+clamp(fx.speed,.15,.7)+')';g.fillRect(x-Math.round(w*1.5),y+1,Math.round(w*3),1);g.fillRect(x-Math.round(w*2.5),y+2,Math.round(w*5),1);
  g.fillStyle=Math.sin(T*28)>0?'#fff':'#c8d0d4';if(lu.id==='spoon'||lu.id==='vibrax')g.fillStyle=Math.sin(T*28)>0?'#ffe48a':'#fff';
  g.fillRect(x-1,y-1,Math.max(2,w),Math.max(2,w));
}
function fxDrawFish(g,x,y,s){
  const f=fx.f,w=Math.max(4,Math.round(s*.3)),h=Math.max(2,Math.round(w*.4)),art=(typeof FART!=='undefined'&&FART[f.name])||['#4a5a66'];x=Math.round(x);y=Math.round(y);
  if(f.state==='leap'){const k=1-f.st/.95,up=Math.round(Math.sin(k*Math.PI)*s*.9);g.fillStyle=art[0];g.fillRect(x-(w>>1),y-up-h,w,h*2);g.fillStyle=art[1];g.fillRect(x-(w>>1),y-up,w,h);g.fillStyle='#fff';g.fillRect(x+(w>>2),y-up-h+1,1,1);return}
  g.globalAlpha=f.state==='run'?.9:.65;g.fillStyle='#10242c';g.fillRect(x-(w>>1),y-(h>>1),w,h);g.fillStyle=art[0];g.fillRect(x-(w>>1)+1,y-(h>>1),w-2,Math.max(1,h>>1));g.globalAlpha=1;
  if(f.state==='run'){g.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<5;i++)g.fillRect(Math.round(x-f.dir*((w>>1)+i*3)+rr(-1,1)),Math.round(y+rr(-1,1)),2,1)}
}
function fxDrawRod(g,tx,ty,u){
  const bx=RW*.95,by=RH+8,bend=fx&&fx.phase==='fight'?fx.f.T*6*u:fx&&fx.phase==='bite'?3*u:1,cxp=fxLerp(bx,tx,.55)+bend*.3,cyp=fxLerp(by,ty,.55)+bend;
  for(let i=0;i<=90;i++){
    const t=i/90,k=1-t,x=Math.round(k*k*bx+2*k*t*cxp+t*t*tx),y=Math.round(k*k*by+2*k*t*cyp+t*t*ty),w=Math.max(1,Math.round((t<.2?4:t<.55?3:t<.85?2:1)*u));
    g.fillStyle=t<.2?'#c8a060':t<.55?'#2a2018':'#463426';g.fillRect(x-(w>>1),y,w,w);
    if(t>.04&&t<.8&&i%14===0){g.fillStyle='#c0392b';g.fillRect(x-(w>>1),y,w,1)}
  }
  const gx=Math.round(fxLerp(bx,tx,.14)),gy=Math.round(fxLerp(by,ty,.14)),rx=gx-Math.round(12*u),ry=gy+Math.round(4*u),R=Math.max(3,Math.round(8*u));
  g.fillStyle='#1a1a1a';for(let a=-R;a<=R;a++){const w=Math.round(Math.sqrt(R*R-a*a));g.fillRect(rx-w,ry+a,w*2,1)}
  g.fillStyle='#5a5f66';for(let a=-R+2;a<=R-2;a++){const w=Math.round(Math.sqrt((R-2)*(R-2)-a*a));g.fillRect(rx-w,ry+a,w*2,1)}
  const reeling=inp.held&&fx&&(fx.phase==='fight'||(fx.phase==='wait'&&(fxRetr()||fx.held>.4))),ang=T*(reeling?16:0);
  g.fillStyle='#d8d8d8';for(let k=0;k<3;k++){const a=ang+k*2.09;g.fillRect(Math.round(rx+Math.cos(a)*(R-3)),Math.round(ry+Math.sin(a)*(R-3)),1,1)}
  g.fillStyle='#c03a2a';g.fillRect(Math.round(rx+Math.cos(ang)*R),Math.round(ry+Math.sin(ang)*R),2,2);
  const fl=(x,y)=>((x>>2)+(y>>2))%2?((x%6===0||y%6===0)?'#2a0f0c':'#9c2c20'):((x%6===0||y%6===0)?'#2a0f0c':'#7a2018');
  fxPoly(g,[[gx-5*u,gy+16*u],[gx+12*u,gy+16*u],[RW+8,RH],[gx+30*u,RH+4]],fl);
  fxPoly(g,[[rx-26*u,RH+2],[rx-10*u,RH+2],[rx+4*u,ry+14*u],[rx-14*u,ry+12*u]],fl);
  g.fillStyle='#d9a47c';g.fillRect(gx-6*u,gy+5*u,10*u,9*u);g.fillRect(rx-4*u,ry+8*u,9*u,7*u);
  g.fillStyle='#b9825c';g.fillRect(gx-6*u,gy+12*u,10*u,2*u);g.fillRect(rx-4*u,ry+13*u,9*u,2*u);
}

/* ---------- HUD on the real screen: crosshair, meters, fight gauges ---------- */
function fxFont(px,al){ctx.fillStyle='#f3dc8f';ctx.font=`${Math.round(px*dpr)}px 'Tiny5','Pixelify Sans',sans-serif`;ctx.textAlign=al||'center';ctx.textBaseline='alphabetic'}
function fxBarH(x,y,w,h,v,tick,col,label){
  const d=dpr;ctx.fillStyle='#2e1c0d';ctx.fillRect(x-3*d,y-3*d,w+6*d,h+6*d);ctx.fillStyle='#1a0f06';ctx.fillRect(x,y,w,h);
  ctx.fillStyle=col;ctx.fillRect(x,y,w*clamp(v,0,1),h);
  if(tick!=null){ctx.fillStyle='#fff';ctx.fillRect(x+w*tick-1.5*d,y-3*d,3*d,h+6*d)}
  if(label){fxFont(11);ctx.fillText(label,x+w/2,y-6*d)}
}
function fxBarV(x,y,w,h,v,col,label,zone){
  const d=dpr;ctx.fillStyle='#2e1c0d';ctx.fillRect(x-3*d,y-3*d,w+6*d,h+6*d);ctx.fillStyle='#1a0f06';ctx.fillRect(x,y,w,h);
  if(zone){ctx.fillStyle='rgba(139,195,74,.4)';ctx.fillRect(x,y+h*(1-zone[1]),w,h*(zone[1]-zone[0]));ctx.fillStyle='#8bc34a';ctx.fillRect(x,y+h*(1-zone[1]),w,2*d);ctx.fillRect(x,y+h*(1-zone[0])-2*d,w,2*d)}
  ctx.fillStyle=col;ctx.fillRect(x,y+h*(1-clamp(v,0,1)),w,h*clamp(v,0,1));
  fxFont(11);ctx.fillText(label,x+w/2,y-8*d);
}
function drawFishHUD(vw,vh){
  const d=dpr,cx=vw/2,by=vh-(isTouch?(vh/d>520?290:118):92)*d;
  if(!fx||fx.phase==='charge'){
    const a=fxAim(),ok=a&&a.ok;
    ctx.save();ctx.strokeStyle=ok?'rgba(255,255,255,.95)':'rgba(255,110,90,.9)';ctx.lineWidth=Math.max(1.5,2*d);
    ctx.beginPath();ctx.ellipse(cx,vh/2,9*d,3.6*d,0,0,6.283);ctx.stroke();ctx.fillStyle=ctx.strokeStyle;ctx.fillRect(cx-d,vh/2-d,2*d,2*d);ctx.restore();
    if(fx&&fx.phase==='charge'){
      const dT=clamp(a?a.rd:FX_MAX,FX_MIN,FX_MAX),tick=(dT-FX_MIN)/FX_RNG,w=Math.min(vw*.5,280*d);
      if(fx.method==='fly'){
        fxBarH(cx-w/2,by,w,12*d,fx.line,tick,'#ffb347','LINE OUT');
        const p=(1-Math.cos(fx.ph*6.283))/2,y2=by+26*d;
        fxBarH(cx-w/2,y2,w,10*d,0,null,'#ffb347','RHYTHM: let go in the green, rod moving forward');
        ctx.fillStyle='rgba(139,195,74,.7)';ctx.fillRect(cx-w/2,y2,w*.18,10*d);ctx.fillStyle='#fff';ctx.fillRect(cx-w/2+w*p-4*d,y2-2*d,8*d,14*d);
      }else fxBarH(cx-w/2,by,w,14*d,fx.pw,tick,'#ffb347','POWER: let go on the white tick');
    }
    return;
  }
  if(fx.phase==='wait'&&fxRetr()){
    const h=Math.min(vh*.3,180*d);fxBarV(vw-36*d,vh*.52,22*d,h,fx.speed,'#ffb347','SPEED');
  }
  if(fx.phase==='fight'){
    const f=fx.f,h=Math.min(vh*.32,200*d),y=vh*.28,bd=fxBand(),col=f.T>.82?'#e5533d':f.T>bd[1]||f.T<bd[0]?'#e0b030':'#8bc34a';
    fxBarV(14*d,y,22*d,h,f.T,col,'TENSION',bd);
    fxBarV(48*d,y,22*d,h,f.stam,'#5aa0e0','ENERGY');
    fxFont(14);ctx.fillStyle=f.state==='run'?'#ff8a5a':f.state==='leap'?'#ffd35a':'#f3dc8f';ctx.fillText(f.call.toUpperCase(),cx,vh*.2);
  }
}

/* ---------- gear bar (works on touch too) ---------- */
const fxCompact=()=>matchMedia('(pointer:coarse),(max-height:520px)').matches;
function fxBar(){
  let b=document.getElementById('fxBar');
  if(!b){b=document.createElement('div');b.id='fxBar';b.className='sign';document.body.appendChild(b);b.addEventListener('pointerdown',e=>{const t=e.target.closest('button');if(!t)return;e.preventDefault();e.stopPropagation();const a=t.dataset;if(a.m)fxSetMethod(a.m);else if(a.l)fxSetLure(a.l);else if(a.dp)fxDepth(+a.dp);else if(a.mend)fxMend();else if(a.box){fx=null;openMenu('tackle')}else if(a.gear)b.classList.toggle('col');if(fxCompact()&&!a.gear&&!a.dp&&!a.mend)b.classList.add('col')})}
  if(fxCompact()&&!b.dataset.init){b.classList.add('col');b.dataset.init=1}
  const m=FXS.method;S.fxs={method:m,lure:{...FXS.lure},depth:FXS.depth};
  b.innerHTML=`<button class="gearbtn" data-gear="1">${FX_METHODS.find(x=>x[0]===m)[1]}: ${fxLureName(m,FXS.lure[m])} ▾</button>`+FX_METHODS.map(([k,n],i)=>`<button data-m="${k}" class="${m===k?'on':''}">${i+1} ${n}</button>`).join('')
    +'<hr>'+FX_LURES[m].map(l=>{const n=fxCount(m,l.id);return`<button data-l="${l.id}" class="${FXS.lure[m]===l.id?'on':''}${n?'':' no'}">${l.name} <small>x${n}</small></button>`}).join('')
    +(m==='bobber'?`<hr><div class="row"><button data-dp="-1">−</button><b>Depth ${FXS.depth} ft</b><button data-dp="1">+</button></div>`:'')
    +(m==='fly'?'<hr><button data-mend="1">Mend (R)</button>':'')
    +'<hr><button data-box="1">Tackle box</button>';
}

/* ---------- Tackle tab: your lures, and the fish guide ---------- */
const FX_NOTES={
  'Rainbow Trout':'Sips mayflies off the top during a hatch. Likes riffles and moving water. Jumps.',
  'Lunker Rainbow':'A big, old rainbow holed up deep in the lake. Wants a meal, not a snack.',
  'Brook Trout':'Small and eager. Loves cold, shallow water and a bug on the surface.',
  'Kokanee':'Landlocked sockeye. Schools up deep and turns red in the fall. Soft mouth. Go easy on the pressure.',
  'Brown Trout':'Moody and loves low light. Hides under the banks. Eats big bugs and little fish.',
  'Cutthroat Trout':'The Lewis River native. A willing riser. Fights harder than it looks.',
  'Steelhead':'Chrome-bright sea-run rainbow. Fights like a freight train and leaps. Best in low light.',
  'Chinook Salmon':'The king of the river. Holds deep. Wants big flashy lures, fast. Heavy fight, bring patience.',
  'Bull Trout':'Protected. You can catch one but you have to let it go. Eats big streamers.',
  'Walleye':'Glass-eyed and nocturnal. Dawn, dusk and night. Likes a jig bounced low.',
  'Smallmouth Bass':'Hard-fighting river bass. Hits blades and streamers. Jumps.',
  'American Shad':'Silver runners in spring and summer. Light spinners. They leap and run.',
  'White Sturgeon':'A living dinosaur. Sits on the bottom and eats bait. Protected, so you let it go.'
};
const fxStars=(v,known)=>known?`<span class="price">${'★'.repeat(Math.round(v*5))}<span style="opacity:.3">${'★'.repeat(5-Math.round(v*5))}</span></span>`:'<span class="price" style="opacity:.4">?????</span>';
function fxDex(){const d={};for(const x of S.fishLog||[]){const e=d[x.name]||(d[x.name]={n:0,best:0});e.n++;e.best=Math.max(e.best,x.len)}return d}
function tackleTab(){
  let h=menuTabs('tackle')+'<h2>Tackle box</h2><p class="sub">Match the lure to the fish and the water. Tap a lure to rig it. Flies, spinners and jigs are lost when a line snaps. Bait is used up on a hooked fish.</p>';
  for(const[m,n]of FX_METHODS){
    h+=`<h3>${n}</h3>`+FX_LURES[m].map(l=>{const c=fxCount(m,l.id),on=FXS.method===m&&FXS.lure[m]===l.id;
      return`<div class="row"><div style="flex:1"><b>${esc(l.name)}</b>${on?' <small class="price">Rigged</small>':''}<small>${esc(FX_DESC[l.id])} Have ${c}.</small></div><div class="r"><button class="btn${on?' hot':''}" data-a="rig" data-v="${m}:${l.id}" ${c?'':'disabled'}>${on?'Rigged':'Rig it'}</button></div></div>`}).join('');
  }
  const dex=fxDex(),names=[...new Set(Object.values(FISH).flat().map(x=>x[0]))];
  h+='<h3>Fish guide</h3><p class="sub">Catch a species once to learn which lures it bites. Until then you only have rumors.</p>';
  for(const name of names){
    const e=dex[name],sp=fxSp(name),c=document.createElement('canvas');c.width=120;c.height=60;paintFish(c,name);
    h+=`<div class="row"><img src="${c.toDataURL()}" width="96" height="48" style="image-rendering:pixelated;${e?'':'filter:brightness(0) opacity(.3);'}border-radius:6px;flex:none" alt=""><div style="flex:1"><b>${e?esc(name):'Unknown fish'}</b><small>${esc(FX_NOTES[name]||'')}</small>`;
    if(e){
      h+=`<small>Caught ${e.n} · best ${e.best} in · likes the spinner about ${Math.round(sp.sw*100)}% fast · holds about ${sp.d} ft down</small>`;
      for(const[m,mn]of FX_METHODS){const top=FX_LURES[m].map((l,i)=>[l,sp.s[m][i]]).sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>0).slice(0,2);h+=`<small>${mn}: ${top.length?top.map(([l,v])=>`${esc(l.name)} ${fxStars(v,true)}`).join(' · '):'nothing works'}</small>`}
    }else h+='<small>Fly: ??? · Spinner: ??? · Bobber: ???</small>';
    h+='</div></div>';
  }
  h+='<div class="btns"><button class="btn hot" data-a="close">Done</button></div>';
  openModal(h,{tab:t=>openMenu(t),rig:v=>{const[m,id]=v.split(':');FXS.method=m;FXS.lure[m]=id;S.fxs={method:m,lure:{...FXS.lure},depth:FXS.depth};if(fx&&fx.phase==='wait')fx=null;fxBar();tackleTab();toast('Rigged: '+fxLureName(m,id))}});
}
