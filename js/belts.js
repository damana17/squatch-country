/* ---------- Tool belts: saved tool bar loadouts you switch between in one tap ----------
   Comes with Everyday, Hunting, Prospecting and Fishing belts. Edit any of them in the Tools tab
   (the bar you edit is the belt you're wearing), add your own, rename or delete them.
   Switch with the belt button left of the tool bar, or the B key. */
const BELT_PRESETS=[
  ['Everyday',BASE_BAR],
  ['Hunting',['Hands','Rifle','Hunting Kit','Camera','Trail Cam','Eat','Axe']],
  ['Prospecting',['Hands','Gold Pan','Prospecting Pick','Rod','Camera','Eat','Axe']],
  ['Fishing',['Hands','Rod','Ice Auger','Camera','Eat','Bait','Axe']]];
const MAX_BELTS=8;
function belts(){
  if(!S.belts||!S.belts.length){S.belts=BELT_PRESETS.map(([name,b],i)=>({name,bar:i===0&&S.bar&&S.bar.length===7?S.bar.slice():b.slice()}));S.belt=0}
  S.belt=clamp(S.belt|0,0,S.belts.length-1);
  // the bar you're using IS the current belt's bar, so editing it edits the belt
  if(S.bar!==S.belts[S.belt].bar){if(S.belts[S.belt].bar.length!==7)S.belts[S.belt].bar=BASE_BAR.slice();S.bar=S.belts[S.belt].bar}
  return S.belts}
function wearBelt(i){const B=belts();if(i<0||i>=B.length)return;S.belt=i;S.bar=B[i].bar;if(fishing&&!['Rod','Ice Auger'].includes(curTool()))endFish();buildHotbar();updHotbar();sfx.click();toast(`Belt: ${B[i].name}`)}
function cycleBelt(){const B=belts();wearBelt((S.belt+1)%B.length)}
// the belt button sits at the left end of the tool bar
const _buildHotbar=buildHotbar;
buildHotbar=function(){_buildHotbar();if(!S)return;const B=belts(),hb=$('#hotbar'),b=document.createElement('button');b.className='slot beltBtn';b.title='Switch tool belt (B)';b.setAttribute('aria-label','Switch tool belt');
  const nm=B[S.belt].name;b.innerHTML=`<small class=beltTag>BELT</small><span class=beltName style="font-size:${nm.length>8?8:nm.length>6?9:10}px">${esc(nm)}</span>`;b.addEventListener('pointerdown',e=>{e.preventDefault();au();if(started&&!paused)cycleBelt()});hb.prepend(b)};
addEventListener('keydown',e=>{if(e.code!=='KeyB'||e.repeat||!started||paused||!S||mode==='sit'||!$('#modal').hidden)return;cycleBelt()});

// the belt section at the top of the Tools tab
function beltsHTML(){const B=belts();
  return`<h3>Tool belts</h3><p class=sub>Saved loadouts. Tap one to wear it; the bar below is the belt you\'re wearing, so swapping slots edits that belt. Switch any time with the belt button by your tool bar, or B.</p>
  <div class=btns style="flex-wrap:wrap">${B.map((b,i)=>`<button class="btn${i===S.belt?' hot':''}" data-a=wear data-v=${i}>${esc(b.name)}</button>`).join('')}</div>
  <div class=row><div><input id=beltName maxlength=14 value="${esc(B[S.belt].name)}" style="font:inherit;padding:6px 8px;border-radius:6px;border:2px solid #5a3a22;background:#f4ecd8;color:#2a1c12;width:100%;max-width:200px" aria-label="Belt name"></div><div class=r><button class=btn data-a=rename>Rename</button></div></div>
  <div class=btns><button class=btn data-a=newbelt ${B.length>=MAX_BELTS?'disabled':''}>New belt (copy of this one)</button><button class=btn data-a=delbelt ${B.length<=1?'disabled':''}>Delete this belt</button></div>`}
const beltHandlers={
  wear:i=>{wearBelt(+i);toolsTab(null)},
  rename:()=>{const v=($('#beltName').value||'').trim().slice(0,14);if(!v)return toast('Give it a name.');belts()[S.belt].name=v;buildHotbar();updHotbar();toast(`Belt renamed: ${v}`);toolsTab(null)},
  newbelt:()=>{const B=belts();if(B.length>=MAX_BELTS)return;B.push({name:`Belt ${B.length+1}`,bar:S.bar.slice()});wearBelt(B.length-1);toolsTab(null)},
  delbelt:()=>{const B=belts();if(B.length<=1)return;const n=B[S.belt].name;B.splice(S.belt,1);S.belt=Math.max(0,S.belt-1);S.bar=B[S.belt].bar;buildHotbar();updHotbar();toast(`Deleted the ${n} belt.`);toolsTab(null)}};
