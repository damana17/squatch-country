// Shady score (0 clean, 100 crooked). Picks which endgame paths open up later.
// Raised by: running Cletus's packages, working with Rusty, letting the lab run, poaching, foraging.
const SHADY_TIERS=[[0,'Clean'],[25,'A little gray'],[50,'Shady'],[75,'Crooked']];
function shadyName(v){let n=SHADY_TIERS[0][1];for(const[t,l]of SHADY_TIERS)if(v>=t)n=l;return n}
function addShady(n,why){
  if(!S||act()===1||!n)return;
  const o=S.shady||0,v=clamp(o+n,0,100);S.shady=v;
  for(const[t,l]of SHADY_TIERS)if(t&&o<t&&v>=t)toast(`Folks are startin' to talk. You're lookin' ${l.toLowerCase()}.`);
  if(why&&Math.abs(n)>=5)toast(`${n>0?'Shady':'Clean'}: ${why}`);
}
// Daily: the lab keeps runnin' if you know about it and haven't turned Rusty in
function shadyDay(){
  const C=S.cl;if(!C)return'';
  if(C.creek==='deal'){addShady(2);return''}
  if(C.creek==='poison'&&C.seenLab){addShady(1);return'\nRusty\'s lab is still dumpin\' in the creek. You know about it. That sits on you.'}
  return'';
}
function shadyHTML(){if(act()===1)return'';const v=Math.round(S.shady||0);return`<h3>Your reputation</h3><div class=row><div><b>${shadyName(v)}</b><small>Runnin' packages, dealin' with Rusty, lettin' the lab run, poachin' and foragin' all add up.</small></div><span class=price>${v}/100</span></div>`}
