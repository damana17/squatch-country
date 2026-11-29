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
  ['keeper','Endgame: Keeper'],
  ['fame','Endgame: Fame']
];
const DEV_LOOK={name:'Tester',kin:'nephew',skin:1,hair:1,beard:true,outfit:'flannel',hat:'cap'};
const isDev=()=>!!(S&&S.dev);
let devOn=/[?&]dev(=1)?(&|$)/.test(location.search);
try{if(localStorage.getItem('squatchDevOn')==='1')devOn=true}catch(e){}

function devShowTitle(){const b=$('#bDev');if(b)b.hidden=!devOn}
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
  if(f.own){S.biz=S.biz||{};S.bizUp={};for(const id of BIZ_ORDER){S.biz[id]=1;S.bizUp[id]={};for(const u of BUSINESS[id].ups)S.bizUp[id][u[0]]=1}S.base=S.base||{};S.base.cabin=1;S.base.add={};for(const a of CABIN_ADDONS)S.base.add[a[0]]=1}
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
      if(f.jump==='keeper'||f.jump==='fame'){s.act=4;s.ending=f.jump;S.flags.photo=true}
    }
    buildNPCs();
  }
  devApply(f);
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
    apply:()=>{devApply(devForm());closeModal();toast('Dev settings applied.')}
  });
}

// Infinite money: keep the wallet topped up
function devTick(){if(started&&S&&S.dev&&S.dev.inf&&S.money<1e6)S.money=1e6}

// Title button and backtick key
{const box=$('#tbox .btns');if(box){const b=document.createElement('button');b.className='btn';b.id='bDev';b.textContent='Developer';b.hidden=true;b.addEventListener('click',()=>{au();devPanel()});box.appendChild(b)}devShowTitle()}
addEventListener('keydown',e=>{
  if(e.code!=='Backquote'||(e.target&&/INPUT|SELECT/.test(e.target.tagName)))return;
  if(!started){if(!devOn)devToggle();devPanel();return}
  if(isDev()){if($('#modal').hidden)devPanel();else if(!(modalH&&modalH._lock))closeModal()}
});
