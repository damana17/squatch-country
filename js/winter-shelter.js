// No camping in the snow: in winter you sleep in your cabin or a motel/lodge. Tents, campgrounds and the truck cab are
// out. Pass out in the snow without a cabin and a ranger drops you at the nearest motel, and you pay for the room.
const hasCabin=()=>!!(S.base&&S.base.cabin);
const MOTEL_TXT='It\'s way below freezin\' out here. Nobody camps in this. Build a cabin at camp, or get a room at a motel or lodge in town. Short on cash? Work off a room, or ask Pastor Glenn at the Stevenson church about a cot.';
// True (and explains why) when you try to sleep out in the snow
function winterNoCamp(){if(!snowOn()||hasCabin())return false;say('Too cold to camp',MOTEL_TXT);return true}
function nearestMotel(){let best=null,bd=1e9;for(const b of BLDGS)if(b.kind==='lodge'&&!b.camp){const d=dist(pl.x,pl.y,b.x+b.w/2,b.y+b.h);if(d<bd){bd=d;best=b}}return best}
function winterPassout(loss){if(!snowOn()||hasCabin())return null;const b=nearestMotel();if(!b)return null;const free=b.name==='MT. ADAMS LODGE'&&owns('lodge'),room=free?0:Math.min(S.money,b.price);S.money-=room;wakeAt={x:b.x+b.w/2,y:b.y+b.h+1};
  return`You passed out in the snow. A ranger found you half froze and dropped you at the ${b.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())}. $${loss} ticket${room?` and $${room} for the room`:''}. Lucky you still got all your toes.`}
function winterNightWarn(){if(!snowOn()||hasCabin()||S.time<21*60||S.coldWarn===S.day||S.scene)return;S.coldWarn=S.day;toast('It\'s gonna drop below zero tonight. No campin\' in this. Get a motel room or build that cabin.')}

/* ---------- when you can't pay ---------- */
// Work off a motel room: two hours of chores, then you sleep there
function workRoom(b){
  if(S.energy<10)return say('Too wore out','You\'re too tired to be much use. The night clerk points you to the Stevenson church: "Pastor Glenn\'s got cots."');
  const job=pick(snowOn()?['You shovel the whole lot and salt the walks.','You chip ice off the gutters and haul firewood for the lobby stove.']:['You wash a mountain of towels and scrub the ice machine.','You mop the halls and fix a dripping faucet in room 6.']);
  say('Work it off',`${job}\nTwo hours later the night clerk tosses you a key. "Room 3. Checkout\'s at ten."`,[['Hit the sack','go']],{go:()=>{S.energy=Math.max(0,S.energy-15);S.time+=120;xp('Hospitality',10);addRep(b.town,2);wakeAt={x:b.x+b.w/2,y:b.y+b.h+1};closeModal();endDay(false)}});
}
// Free cot at the Stevenson church: you wake there with 70 energy
function churchCot(){
  say('Pastor Glenn',pick(['There\'s cots in the basement for anybody who needs one. No charge, no questions.','Nobody sleeps in the snow on my watch. Cot\'s yours if you want it.','Got a cot and a wool blanket downstairs. Coffee\'s at six.']),[['Sleep on a cot tonight','cot'],['Just visitin\'','close']],{cot:()=>{
    const ch=BLDGS.find(x=>x.kind==='church');if(ch)wakeAt={x:ch.x+ch.w/2,y:ch.y+ch.h+1};addRep('Stevenson',2);xp('Charm',4);closeModal();endDay(false);
    S.energy=70;hudCache='';toast('The cot was lumpy and the furnace clanked all night. 70 energy.')}});
}
