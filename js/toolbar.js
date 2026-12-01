// Tool bar loadout: seven slots that start as your base tools (Hands, Rod, Rifle, Camera, Eat, Bait, Axe). Swap any slot
// for another tool you own (gold pan, prospecting pick, trail cam, ice auger) from the Tools tab, and reset any time.
const BASE_BAR=['Hands','Rod','Rifle','Camera','Eat','Bait','Axe'];
// own: do you have it; count: the little number on the slot
const TOOL_DEFS={
  Hands:{own:()=>true,desc:'Pick things up, wood knocks, talk to your dog, strap up trail cams.'},
  Rod:{own:()=>true,count:()=>BAITS.reduce((a,n)=>a+inv(n),0),desc:'Cast and reel. Uses your best bait.'},
  Rifle:{own:()=>true,count:()=>AMMOS.reduce((a,n)=>a+inv(n),0),desc:'Raise the scope and shoot.'},
  Camera:{own:()=>true,desc:'Photos of squatches and landmarks.'},
  Eat:{own:()=>true,count:()=>foodCount(),desc:'Eat your best food for energy.'},
  Bait:{own:()=>true,count:()=>DONUTS.reduce((a,n)=>a+inv(n),0),desc:'Set out donuts for the big fella at night.'},
  Axe:{own:()=>!!S.up.axe,desc:'Chop trees for firewood.'},
  'Gold Pan':{own:()=>inv('Gold Pan')>0,count:()=>inv('Gold Flake'),desc:'Pan the Wind River for gold.'},
  'Prospecting Pick':{own:()=>inv('Prospecting Pick')>0,desc:'Prospect the Wind River banks for a pay streak.'},
  'Trail Cam':{own:()=>inv('Trail Cam')>0,count:()=>inv('Trail Cam'),desc:'Strap a trail camera to the tree you\'re facing.'},
  'Ice Auger':{own:()=>inv('Ice Auger')>0,desc:'Drill the lake ice in winter and fish through the hole.'}
};
function bar(){if(typeof belts==='function'&&S)belts();if(!S.bar||S.bar.length!==7)S.bar=BASE_BAR.slice();return S.bar}
const curTool=()=>S?bar()[S.tool]||'Hands':'Hands';
const toolIs=n=>curTool()===n;

/* ---------- icons ---------- */
function toolIcon(name){
  const base=BASE_BAR.indexOf(name);if(base>=0)return iconArt(base);
  const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d');const P=(col,x,y,w=1,h=1)=>{g.fillStyle=col;g.fillRect(x*2,y*2,w*2,h*2)};
  if(name==='Gold Pan'){P('#3a3a3a',1,7,14,6);P('#6a6a6a',2,8,12,4);P('#8a7a60',4,9,8,2);P('#f0c840',6,10,1,1);P('#f0c840',9,9,1,1);P('#f0c840',10,10,1,1)}
  if(name==='Prospecting Pick'){for(let k=0;k<10;k++)P('#8a5a2e',3+k*.9,14-k,1.5,1.5);P('#8a8f98',6,2,9,2);P('#5a5f68',13,3,2,3);P('#5a5f68',5,3,1,2)}
  if(name==='Trail Cam'){P('#4a5a32',3,4,10,10);P('#3a4a28',3,4,10,2);P('#111',6,7,4,4);P('#4a6a8a',7,8,2,2);P('#e33',11,12,1,1);P('#2a2a2a',1,8,2,2);P('#2a2a2a',13,8,2,2)}
  if(name==='Ice Auger'){P('#c83a2a',7,1,2,3);P('#2a2a2a',4,3,8,2);for(let k=0;k<10;k++)P(k%2?'#c8ccd0':'#8a9098',7,5+k,2,1);P('#8a9098',7,14,2,1);P('#c8e0ea',2,14,12,1)}
  return c;
}
function buildHotbar(){const hb=$('#hotbar');hb.innerHTML='';bar().forEach((n,i)=>{const b=document.createElement('button');b.className='slot';b.title=n;b.setAttribute('aria-label',n);b.appendChild(toolIcon(n));b.insertAdjacentHTML('beforeend',`<kbd>${i+1}</kbd><small></small>`);b.addEventListener('pointerdown',e=>{e.preventDefault();au();if(started&&!paused)selTool(i)});hb.appendChild(b)})}
function updHotbar(){const sl=$('#hotbar').querySelectorAll('.slot:not(.beltBtn)'),B=bar();for(let i=0;i<sl.length;i++){const d=TOOL_DEFS[B[i]]||{};sl[i].classList.toggle('sel',i===S.tool);sl[i].style.opacity=d.own&&!d.own()?.45:1;const n=d.count?d.count():'';sl[i].querySelector('small').textContent=n===''?'':n}}
function selTool(i){const n0=bar()[i];
  // click the gun slot again to cycle through everything you can hunt with
  if(i===S.tool&&n0==='Rifle'&&typeof cycleGun==='function'){cycleGun();return}
  if(typeof WEAPON_TOOLS!=='undefined'&&WEAPON_TOOLS.includes(n0)&&inv(n0))S.gun=n0;
  S.tool=i;sfx.click();updHotbar();if(fishing&&curTool()!=='Rod'&&curTool()!=='Ice Auger')endFish();const n=curTool();toast(n==='Bait'?'Bait: box of donuts':n==='Rifle'&&typeof gunName==='function'?gunName():n)}

/* ---------- what the extra tools do ---------- */
function extraToolAction(n){
  if(mode!=='foot')return null;
  if(n==='Gold Pan'){if(!inv('Gold Pan'))return{label:'Gold pan (Darlene sells one)',fn:()=>toast('No gold pan yet. Darlene sells \'em for $15.')};return windWaterAhead()?{label:nearClaim()?'Pan your claim':'Pan for gold',fn:panGold}:{label:'Pan (face the Wind River)',fn:()=>toast('Face the Wind River. That\'s where the color is.')}}
  if(n==='Prospecting Pick'){if(!inv('Prospecting Pick'))return{label:'Pick (Darlene sells one)',fn:()=>toast('No prospecting pick yet. Darlene sells \'em for $35.')};return windDist(pl.x,pl.y)<4?{label:'Prospect the bank',fn:prospect}:{label:'Prospect (only the Wind River has color)',fn:()=>toast('Nothin\' but plain rock out here. Gold\'s along the Wind River.')}}
  if(n==='Trail Cam'){if(!inv('Trail Cam'))return{label:'Trail cam (none left)',fn:()=>toast('No trail cams in your pack. Darlene sells \'em.')};return treeAhead()?{label:'Strap a trail cam to this tree',fn:placeCam}:{label:'Trail cam (face a tree)',fn:()=>toast('Face a tree to strap it up.')}}
  if(n==='Ice Auger'){if(!inv('Ice Auger'))return{label:'Ice auger (Darlene sells one)',fn:()=>toast('No ice auger yet. Darlene sells \'em for $45.')};return snowOn()?{label:'Drill the ice and fish',fn:fxRaise}:{label:'Ice auger (lakes freeze in winter)',fn:()=>toast('No ice to drill till winter.')}}
  return null;
}

/* ---------- the Tools tab ---------- */
function toolsTab(pickSlot){
  const B=bar();let h=menuTabs('tools')+`<h2>Tool bar</h2><p class=sub>Seven slots. Your base tools are Hands, Rod, Rifle, Camera, Eat, Bait and Axe. Tap a slot to swap in somethin' else you own.</p>`+(typeof beltsHTML==='function'?beltsHTML():'');
  h+='<div class=tbar>'+B.map((n,i)=>`<button class="btn tslot${pickSlot===i?' on':''}" data-a=slot data-v=${i}><span class=tnum>${i+1}</span><canvas data-tool="${esc(n)}" width=32 height=32></canvas><small>${esc(n)}</small></button>`).join('')+'</div>';
  if(pickSlot!=null){const list=Object.keys(TOOL_DEFS);h+=`<h3>Put in slot ${pickSlot+1}</h3>`+list.map(n=>{const d=TOOL_DEFS[n],own=d.own(),inBar=B.indexOf(n);return`<div class=row><div><b>${esc(n)}</b><small>${esc(d.desc)}${own?'':' · not owned yet'}${inBar>=0&&inBar!==pickSlot?` · in slot ${inBar+1} (they\'ll swap)`:''}</small></div><div class=r><button class=btn data-a=put data-v="${esc(n)}" ${inBar===pickSlot?'disabled':''}>${inBar===pickSlot?'Here':'Use'}</button></div></div>`}).join('')}
  h+='<div class=btns><button class=btn data-a=reset>Reset to base tools</button><button class="btn hot" data-a=close>Back to the woods</button></div>';
  openModal(h,{...(typeof beltHandlers==='object'?beltHandlers:{}),tab:t=>openMenu(t),slot:i=>toolsTab(+i),
    put:n=>{const i=pickSlot,j=B.indexOf(n);if(j>=0)B[j]=B[i];B[i]=n;buildHotbar();updHotbar();sfx.pick();toolsTab(null)},
    reset:()=>{S.bar.splice(0,7,...BASE_BAR);buildHotbar();updHotbar();toast('Tool bar back to your base tools.');toolsTab(null)}});
  document.querySelectorAll('canvas[data-tool]').forEach(cv=>{cv.getContext('2d').drawImage(toolIcon(cv.dataset.tool),0,0)});
}
