// No camping in the snow: in winter you sleep in your cabin or a motel/lodge. Tents, campgrounds and the truck cab are
// out. Pass out in the snow without a cabin and a ranger drops you at the nearest motel, and you pay for the room.
const hasCabin=()=>!!(S.base&&S.base.cabin);
const MOTEL_TXT='It\'s way below freezin\' out here. Nobody camps in this. Build a cabin at camp, or get a room at a motel or lodge in town.';
// True (and explains why) when you try to sleep out in the snow
function winterNoCamp(){if(!snowOn()||hasCabin())return false;say('Too cold to camp',MOTEL_TXT);return true}
function nearestMotel(){let best=null,bd=1e9;for(const b of BLDGS)if(b.kind==='lodge'&&!b.camp){const d=dist(pl.x,pl.y,b.x+b.w/2,b.y+b.h);if(d<bd){bd=d;best=b}}return best}
function winterPassout(loss){if(!snowOn()||hasCabin())return null;const b=nearestMotel();if(!b)return null;const free=b.name==='MT. ADAMS LODGE'&&owns('lodge'),room=free?0:Math.min(S.money,b.price);S.money-=room;wakeAt={x:b.x+b.w/2,y:b.y+b.h+1};
  return`You passed out in the snow. A ranger found you half froze and dropped you at the ${b.name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())}. $${loss} ticket${room?` and $${room} for the room`:''}. Lucky you still got all your toes.`}
function winterNightWarn(){if(!snowOn()||hasCabin()||S.time<21*60||S.coldWarn===S.day||S.scene)return;S.coldWarn=S.day;toast('It\'s gonna drop below zero tonight. No campin\' in this. Get a motel room or build that cabin.')}
