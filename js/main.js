// Game loop and startup (must load last)
/* ---------- loop ---------- */
let last=performance.now(),bbCache='';
function updBB(){const fb=$('#fireBar');const sit=mode==='sit'&&started&&!paused;if(fb.hidden===sit)fb.hidden=!sit;if(sit){const lt=`Add a log (${inv('Firewood')})`;if($('#fbLog').textContent!==lt)$('#fbLog').textContent=lt;const bt=!pl.burn?'Burn a stick':pl.burn.t>2?'Wave it around':'Hold it there...';if($('#fbBurn').textContent!==bt)$('#fbBurn').textContent=bt}const l=(pov==='fp'&&fpKind!=='drive')?'Lower':(mode==='sit'||mode==='canoe')?`Beer ${inv('Beer')}`:mode==='truck'?'Horn':'Tool';if(l!==bbCache){bbCache=l;$('#bB').textContent=l}}
function loop(now){
  const dt=clamp((now-last)/1000,0,.05);last=now;T+=dt;
  devTick();winterTick(dt);sagaTick(dt);huntTick(dt);lavaTick();
  if(started&&!paused){
    S.time+=dt*2;
    if(S.time>=1560){endDay(true)}
    else if(act()===1&&S.time>=25*60&&ST().step!=='arrested'&&ST().step!=='arrestwait'){ST().step='arrestwait';arrest()}
    else if(S.scene){if(pl.sip>0)pl.sip-=dt;buzz=Math.max(0,buzz-dt/70);updScene(dt)}
    else{if(pl.sip>0)pl.sip-=dt;buzz=Math.max(0,buzz-dt/70);updRocks(dt);updPlayer(dt);if(act()===1&&ST().step==='track'&&ST().deer&&dist(pl.x,pl.y,ST().deer.x,ST().deer.y)<5.5){say('You read it right','A blacktail doe, browsin\' in the brush right where the tracks led. You let her be.\nBack to camp. It\'ll be dark soon.');a1('dark')}updFish(dt);updFx(dt);updAnimals(dt);updSquatch(dt);updZone();updDog(dt);updChains();updRival(dt);updNPCs(dt);updFireSit(dt);if(FL){updFlash(dt)}else
      for(let i=evid.length-1;i>=0;i--){const e=evid[i];if(mode==='foot'&&dist(e.x,e.y,pl.x,pl.y)<signReach()){evid.splice(i,1);S.ev+=signGain();xp('Tracking',15);if(S.dog)dogXp(3);sfx.goal();toast({print:'Squatch print! Sixteen inches if it\'s one.',hair:'Clump of long dark hair snagged on the bark. Smells like a wet dog in a dumpster.',branch:'Branch snapped clean off, eight feet up. Ain\'t no deer did that.',scat:'That is a LOT of scat. You bag it. For science.'}[e.k]+` Sign: ${S.ev}`);if(S.ev===3)toast('Uncle Dale\'s gonna want to hear about this. The big fella knows you\'re lookin\'.');if(S.ev>=5)award('evid5')}}
    }
  }
  for(let i=parts.length-1;i>=0;i--){const pt=parts[i];pt.x+=pt.vx*dt*.3;pt.y+=pt.vy*dt*.3;pt.vy+=6*dt;pt.life-=dt;if(pt.life<=0)parts.splice(i,1)}
  if(flash>0)flash=Math.max(0,flash-dt);
  if(toastT>0){toastT-=dt;if(toastT<=0)$('#toast').classList.remove('on')}else if(toastQ.length&&!paused){$('#toast').textContent=toastQ.shift();$('#toast').classList.add('on');toastT=2.8}
  frame();
  if(started){updHud();updHint();updBB()}
  requestAnimationFrame(loop);
}
// Saves from before a map change can leave you or the truck inside something solid; move to the nearest open spot
function fixSavedSpots(){
  if(mode==='foot'&&(!footOK(tAt(pl.x,pl.y))||tAt(pl.x,pl.y)===BD)){const sp=spotNear(pl.x,pl.y);pl.x=sp.x;pl.y=sp.y}
  if(!truckFree(S.truck.x,S.truck.y)){let best=null,bd=1e9;for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){if(at(x,y)!==RD)continue;const d=dist(x+.5,y+.5,S.truck.x,S.truck.y);if(d<bd&&truckFree(x+.5,y+.5)){bd=d;best=[x+.5,y+.5]}}if(best){S.truck.x=best[0];S.truck.y=best[1];if(mode==='truck'){pl.x=best[0];pl.y=best[1]}}}
}
function startGame(saved,smode){
  S=saved||newState();
  if(!S.chopped)S.chopped=[];gen();applyChopped();applyCamp();sagaLoad();buildFlow();buildProps();chopT=null;buildMM();chunks.clear();groundPx=null;if(S.truck.h===undefined)S.truck.h=Math.atan2(S.truck.dy||0,S.truck.dx||1);exitFP();tv=0;
  if(!S.st.views)S.st.views={};
  mode=S.mode==='canoe'||S.mode==='truck'?S.mode:'foot';
  pl.x=S.player.x;pl.y=S.player.y;
  if(mode==='truck'){pl.x=S.truck.x;pl.y=S.truck.y}if(mode==='canoe'){pl.x=S.canoe.x;pl.y=S.canoe.y}
  fixSavedSpots();
  if(!S.weather)pickWeather();spawnAnimals();spawnEvidence();spawnChains();spawnForage();buildNPCs();if(!S.rq&&questsOn())rqDay();buildRQMarks();FL=null;bait=null;sq=null;fishing=null;dayLog={fish:0,meat:0,money0:S.money};dogP.x=pl.x;dogP.y=pl.y;
  if(S.scene&&!SCN[S.scene])S.scene=null;
  if(S.scene&&!sceneFree(pl.x,pl.y)){const rw=SCN[S.scene].rows;pl.x=rw[rw.length-1].indexOf('E')+1;pl.y=rw.length-1.5} // the room was rearranged since this save: stand at the door
  started=true;$('#title').hidden=true;$('#title').style.display='none';hudCache='';lastZone='';updZone();buildHotbar();updHotbar();
  paused=false;
  if(!saved&&smode==='story'){newStory();hudCache='';spawnEvidence()}
  else if(!saved)creator('new',()=>say('Uncle Dale',"Well, butter my biscuit, you made it. Your granddad swore up and down he saw a Squatch out by Ape Cave in '82. Nobody believed him.\nWe're gonna prove it. Hunt, fish, run the truck through the mud, whatever pays the bills. Find his sign out in the woods. Once you've got 3 pieces, he'll start comin' round at night.\nDarlene at the Cougar Store, south down the road, sells everything. Tent's right here when you're tuckered out.",[['Let\'s go','close']]));
  else toast(`Welcome back. Day ${S.day}.`);
}
gen();buildFlow();buildProps();resize();addEventListener('resize',resize);
const sv=loadSave();if(sv&&sv.day)$('#bCont').hidden=false;
if(isTouch)$('#ctrlHelp').textContent='Left stick to move · orange A button for action · tap the tool bar to switch';
$('#bNew').addEventListener('click',()=>{au();if(sv&&sv.day){try{localStorage.removeItem('squatchCountry1')}catch(e){}}startGame(null,'story')});
$('#bFree').addEventListener('click',()=>{au();if(sv&&sv.day){try{localStorage.removeItem('squatchCountry1')}catch(e){}}startGame(null)});
$('#bCont').addEventListener('click',()=>{au();startGame(sv)});
pl.x=96;pl.y=46;
requestAnimationFrame(loop);
