// Developer mode: jump to any act, set money, skills, shady score, season, time, weather.
// Turn on: add ?dev=1 to the URL, or press ` (backtick) on the title screen.
// In game: ` opens the dev panel, or use the Dev tab in the menu.
// Dev games save to their own slot and never touch the real save.
const DEV_SAVE='squatchCountryDev';
const DEV_JUMPS=[
  ['free','Free play'],
  ['a1','Act 1: 1969 camp'],
  ['a2','Act 2: earn trust, 1969 clues'],
  ['a3','Act 3: start (get the tooth)'],
  ['a3photo','Act 3: ready to photograph Squatch'],
  ['a4','Act 4: the threat'],
  ['a5','Act 5: the home'],
  ['a6','Act 6: fire season'],
  ['keeper','Endgame: Keeper'],
  ['fame','Endgame: Fame']
];
const DEV_LOOK={name:'Tester',kin:'nephew',skin:1,hair:1,beard:true,outfit:'flannel',hat:'cap'};
const isDev=()=>!!(S&&S.dev);
let devOn=/[?&]dev(=1)?(&|$)/.test(location.search);
try{if(localStorage.getItem('squatchDevOn')==='1')devOn=true}catch(e){}

function devShowTitle(){const b=$('#bDev');if(b)b.hidden=!devOn;const c=$('#bDevCont');if(c){let has=false;try{const v=localStorage.getItem(DEV_SAVE);has=!!(v&&JSON.parse(v).day)}catch(e){}c.hidden=!(devOn&&has)}}
function devToggle(){devOn=!devOn;try{localStorage.setItem('squatchDevOn',devOn?'1':'0')}catch(e){}devShowTitle();toast(devOn?'Developer mode on':'Developer mode off')}

// Read the current form values (or defaults)
function devForm(){
  const v=id=>{const e=$('#'+id);return e?e.value:null},c=id=>{const e=$('#'+id);return e?e.checked:false};
  const sk={};SKILLS.forEach(k=>{sk[k]=clamp(+(v('dvS_'+k.replace(/ /g,'_'))||1)|0,1,10)});
  return{jump:v('dvJump')||'free',inf:c('dvInf'),money:Math.max(0,+(v('dvMoney')||0)|0),skills:sk,shady:clamp(+(v('dvShady')||0)|0,0,100),
    own:c('dvOwn'),items:c('dvItems'),season:v('dvSeason')||'Spring',day:clamp(+(v('dvDom')||1)|0,1,28),hour:clamp(+(v('dvHour')||10),0,25.9),weather:v('dvWx')||'clear'};
}

// Every item (except Cletus's package, which brings the law), all gear, the snowmobile, every outfit and hat
const DEV_QTY={Worms:50,Ammo:50,Firewood:200,Donuts:20,'Gas Can':5,'Trail Cam':5};
function devAllItems(){
  for(const n of Object.keys(ITEMS))if(n!=='Mystery Package')S.inv[n]=Math.max(S.inv[n]||0,DEV_QTY[n]||10);
  S.up=S.up||{};for(const g of GEAR)S.up[g.id]=1;S.up.sled=1;S.gear={};for(const[id,G]of Object.entries(GEAR_TIERS))S.gear[id]=G.tiers.length-1;
  S.closet={outfits:Object.keys(OUTFITS),hats:Object.keys(HATS)};
  buildHotbar();updHotbar();
}
function devApply(f){
  S.dev={inf:f.inf};
  S.money=f.money;if(f.inf)S.money=Math.max(S.money,1e6);
  S.xp=S.xp||{};for(const k of SKILLS)S.xp[k]=XPT[f.skills[k]-1];
  S.shady=f.shady;
  if(f.items)devAllItems();
  if(f.own){S.biz=S.biz||{};S.bizUp={};for(const id of BIZ_ORDER){S.biz[id]=1;S.bizUp[id]={};for(const u of BUSINESS[id].ups)S.bizUp[id][u[0]]=1}S.base=S.base||{};S.base.cabin=1;S.base.add={};for(const a of CABIN_ADDONS)S.base.add[a[0]]=1;S.base.chest=1;S.base.smoke=1;S.storage=S.storage||{}}
  if(act()!==1){S.day=SEASONS.indexOf(f.season)*28+f.day;S.time=f.hour*60;S.weather=f.weather}
  hudCache='';save();
}

// Start a fresh dev game at the chosen point
function devStart(f){
  closeModal();toastQ.length=0;
  const st=newState();st.dev={inf:f.inf};st.look=Object.assign({},DEV_LOOK);
  S=st;startGame(st);
  if(f.jump==='a1'){newStory();S.dev={inf:f.inf};return devApplyLater(f)}
  if(f.jump!=='free'){
    S.story={act:1,step:'',clues:[],pages:[],sticks:[],gathered:0,fireLit:true,tentUp:true};S.rep={};
    startAct2();
    const s=ST();
    if(f.jump!=='a2'){
      TOWNN.forEach(t=>{S.rep[t]=60});s.clues=TOWNN.slice();s.act=3;
      if(f.jump!=='a3'){give('Carved Tooth');s.f1980=true;S.ev=3;spawnEvidence()}
      if(f.jump==='keeper'||f.jump==='fame'){s.act=7;s.ending=f.jump;s.daleFree=1;S.flags.photo=true}
      if(/^a[456]$/.test(f.jump))sagaJump(+f.jump[1]);
    }
    buildNPCs();
  }
  devApply(f);
  if(f.jump==='a3photo'){S.ev=6;ST().sg={i:2,t:{},n:{}}}
  if(f.jump==='a3photo')S.time=Math.max(S.time,21*60);
  toast('Dev: '+DEV_JUMPS.find(j=>j[0]===f.jump)[1]);
}
// Act 1 opens with a cutscene; apply settings once it's done
function devApplyLater(f){const wait=()=>{if($('#modal').hidden){devApply(f)}else setTimeout(wait,300)};wait()}

function devPanel(){
  const inGame=started&&isDev();
  const cur=inGame?{inf:S.dev.inf,money:S.money,shady:S.shady||0,season:season(),day:dom(),hour:Math.floor(S.time/60),weather:S.weather||'clear'}
    :{inf:false,money:5000,shady:0,season:'Spring',day:1,hour:10,weather:'clear'};
  const skl=k=>inGame?lv(k):5;
  const opt=(arr,sel)=>arr.map(([v,l])=>`<option value="${v}"${v===sel?' selected':''}>${esc(l)}</option>`).join('');
  let h=`<h2>Developer mode</h2><p class=sub>Testing only. Dev games use their own save slot.</p>`;
  h+=devSavesHTML(inGame);
  h+=`<h3>Jump to</h3><label class=lab>Start point<select id=dvJump class=dvIn>${opt(DEV_JUMPS,'free')}</select></label>`;
  h+=`<h3>Money</h3><label class=lab><input type=checkbox id=dvInf ${cur.inf?'checked':''} style="display:inline;width:auto"> Infinite money</label><label class=lab>Amount<input id=dvMoney type=number min=0 value="${cur.money>=1e6&&cur.inf?5000:cur.money}"></label>`;
  h+=`<h3>Skills</h3><div class=btns>${[1,5,10].map(n=>`<button class=btn data-a=allsk data-v=${n}>All to ${n}</button>`).join('')}</div>`;
  h+='<div class=dvGrid>'+SKILLS.map(k=>`<label class=lab>${k}<input id="dvS_${k.replace(/ /g,'_')}" type=number min=1 max=10 value="${skl(k)}"></label>`).join('')+'</div>';
  h+=`<h3>Items</h3><label class=lab><input type=checkbox id=dvItems style="display:inline;width:auto"> Start with every item, all gear at its best tier, the snowmobile and every outfit and hat</label>`;
  h+=`<h3>Businesses</h3><label class=lab><input type=checkbox id=dvOwn style="display:inline;width:auto"> Own every business, add-on and cabin add-on</label>`;
  h+=`<h3>World</h3><label class=lab>Shady score (0 good, 100 crooked)<input id=dvShady type=number min=0 max=100 value="${cur.shady}"></label>`;
  h+=`<div class=dvGrid><label class=lab>Season<select id=dvSeason class=dvIn>${opt(SEASONS.map(s=>[s,s]),cur.season)}</select></label><label class=lab>Day (1-28)<input id=dvDom type=number min=1 max=28 value="${cur.day}"></label><label class=lab>Hour (0-25)<input id=dvHour type=number min=0 max=25 value="${cur.hour}"></label><label class=lab>Weather<select id=dvWx class=dvIn>${opt(Object.keys(WXI).map(w=>[w,w]),cur.weather)}</select></label></div>`;
  h+=`<div class=btns><button class="btn hot" data-a=start>Start at jump point</button>${inGame?'<button class=btn data-a=apply>Apply to this game</button>':''}<button class=btn data-a=close>Close</button></div>`;
  openModal(h,{
    allsk:n=>SKILLS.forEach(k=>{$('#dvS_'+k.replace(/ /g,'_')).value=n}),
    start:()=>devStart(devForm()),
    apply:()=>{devApply(devForm());closeModal();toast('Dev settings applied.')},
    ...devSaveHandlers()
  });
}

// Infinite money: keep the wallet topped up. Dev games also autosave every 30 seconds.
let devAutoT=0;
function devTick(){if(started&&S&&S.dev&&S.dev.inf&&S.money<1e6)S.money=1e6;if(started&&S&&S.dev&&!paused&&T-devAutoT>30){devAutoT=T;save()}}

/* ---------- dev saves: continue, three slots, export and import ---------- */
const DEV_SLOTS=['squatchDevSlot1','squatchDevSlot2','squatchDevSlot3'];
const lsGet=k=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):null}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){toast('Couldn\'t save: browser storage is full or blocked.');return false}};
function saveLabel(st){if(!st||!st.day)return'empty';const se=SEASONS[Math.floor((st.day-1)/28)%4],act_=st.story?`Act ${st.story.act}`:'Free play';return`${act_} · ${se} ${((st.day-1)%28)+1} · $${st.money}${st.savedAt?` · saved ${new Date(st.savedAt).toLocaleString([],{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'})}`:''}`}
function devLoad(st){if(!st||!st.day)return toast('Nothin\' saved there.');st.dev=st.dev||{};closeModal();S=null;startGame(st);toast('Dev game loaded.')}
function devSavesHTML(inGame){
  const cont=lsGet(DEV_SAVE);
  let h=`<h3>Saves</h3><p class=sub>Dev games save on their own every 30 seconds, when you sleep and when you leave the page. Reloading for an update? Pick up right where you were.</p>`;
  h+=`<div class=row><div><b>Continue dev game</b><small>${esc(saveLabel(cont))}</small></div><div class=r><button class=btn data-a=dcont ${cont&&cont.day?'':'disabled'}>Continue</button></div></div>`;
  DEV_SLOTS.forEach((k,i)=>{const st=lsGet(k);h+=`<div class=row><div><b>Slot ${i+1}</b><small>${esc(saveLabel(st))}</small></div><div class=r>${inGame?`<button class=btn data-a=dslot data-v=${i}>Save here</button>`:''}<button class=btn data-a=dload data-v=${i} ${st&&st.day?'':'disabled'}>Load</button></div></div>`});
  h+=`<div class=btns>${inGame?'<button class=btn data-a=dexp>Export save file</button>':''}<button class=btn data-a=dimp>Import save file</button></div>`;
  return h;
}
function devSnapshot(){save();const st=JSON.parse(JSON.stringify(S));st.savedAt=Date.now();return st}
function devDownload(st){const blob=new Blob([JSON.stringify(st)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`squatch-dev-save-day${st.day}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);document.body.removeChild(a)},500)}
function devSaveHandlers(){return{
  dcont:()=>devLoad(lsGet(DEV_SAVE)),
  dslot:i=>{if(lsSet(DEV_SLOTS[+i],devSnapshot())){toast(`Saved to slot ${+i+1}.`);devPanel()}},
  dload:i=>devLoad(lsGet(DEV_SLOTS[+i])),
  dexp:()=>{devDownload(devSnapshot());toast('Save file downloaded. Keep it somewhere safe.')},
  dimp:()=>{const inp=document.createElement('input');inp.type='file';inp.accept='.json,application/json';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;f.text().then(t=>{let st=null;try{st=JSON.parse(t)}catch(e){}if(!st||!st.day||!st.player)return toast('That doesn\'t look like a Squatch Country save file.');devLoad(st)})};inp.click()}
}}

// Title button and backtick key
{const box=$('#tbox .btns');if(box){const b=document.createElement('button');b.className='btn';b.id='bDev';b.textContent='Developer';b.hidden=true;b.addEventListener('click',()=>{au();devPanel()});box.appendChild(b);
  const c=document.createElement('button');c.className='btn';c.id='bDevCont';c.textContent='Continue dev game';c.hidden=true;c.addEventListener('click',()=>{au();devLoad(lsGet(DEV_SAVE))});box.appendChild(c)}devShowTitle()}
addEventListener('keydown',e=>{
  if(e.code!=='Backquote'||(e.target&&/INPUT|SELECT/.test(e.target.tagName)))return;
  if(!started){if(!devOn)devToggle();devPanel();return}
  if(isDev()){if($('#modal').hidden)devPanel();else if(!(modalH&&modalH._lock))closeModal()}
});
