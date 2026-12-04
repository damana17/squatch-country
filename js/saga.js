/* ---------- the long story: clue quests, the 1980 trail, the threat, the home, fire season, endings ----------
   Acts: 1 1969 · 2 trust & clues · 3 the 1980 trail · 4 the threat · 5 the home · 6 fire season · 7 after the story
   Each act from 3 on is a list of steps. A step is done when its check() passes, or else when all its tasks are done.
   Tasks are markers out in the world (sparkly stakes) you walk up to. */
ZONES.push(['Dark Divide',166,44,16]);
const DD={x:166,y:44};
ITEMS['Old Coffee Can']={sell:0};ITEMS['Carved River Stone']={sell:0};
const SG_SPOTS=new Map();
function sgSpot(x,y){const k=x+','+y;if(SG_SPOTS.has(k))return SG_SPOTS.get(k);let r_=[x,y];
  outer:for(let r=0;r<10;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const tx=Math.floor(x)+dx,ty=Math.floor(y)+dy,t=at(tx,ty);if(footOK(t)&&t!==RD&&t!==BD){r_=[tx+.5,ty+.6];break outer}}
  SG_SPOTS.set(k,r_);return r_}
function dirTxt(x,y){const dx=x-pl.x,dy=y-pl.y,d=Math.hypot(dx,dy);if(d<4)return'right here';const a=Math.atan2(dy,dx),c=['E','SE','S','SW','W','NW','N','NE'][((Math.round(a/(Math.PI/4))%8)+8)%8];return`${c}, ${d*.15<1?'under a mile':Math.round(d*.15)+' mi'}`}
const SG=()=>{const s=ST();if(!s.sg)s.sg={i:0,t:{},n:{}};return s.sg};
const sgHas=(k,n=1)=>inv(k)>=n;
const sgNight=()=>isNight();
// a task marker: [id, x, y, icon, label, requirement check (returns why not, or ''), what happens]
const sgT=(id,x,y,icon,lab,req,fn)=>({id,x,y,icon,lab,req:req||(()=>''),fn});
const GIFTS=['Huckleberries','Huckleberry Pie','Maple Bars','Donuts','Huckleberry Fritters','Chinook Salmon','Smoked Salmon','Steelhead','Venison','Elk Meat'];

/* --- act 2: each town makes you prove yourself before it talks --- */
const CLUE_Q={
  Cougar:{ask:'Hank wipes down the bar a long time. "Pop never talked sober. Bring me two steelhead for the smoker and I\'ll tell you what he said drunk."',need:[['Steelhead',2]]},
  Carson:{ask:'"Sighting cards are evidence. I trade evidence for evidence. Get me a trail cam photo of somethin\' big walkin\' on two legs."',need:[['Trail Cam Photo',1]]},
  Stevenson:{ask:'"Granddaddy hid his negatives in a coffee can at his fishin\' hole on the Lewis River, under the big split cedar. Bring me that can and I\'ll show you."',need:[['Old Coffee Can',1]]},
  'Trout Lake':{ask:'"Grandpa Walt drives up from Home Valley on Sundays for pie. He won\'t talk about \'69 on an empty plate. Bring me a pie, and ten handfuls of berries so I can bake him a second, and I\'ll get him talkin\'."',need:[['Huckleberry Pie',1],['Huckleberries',10]]}
};
// returns true when the town is ready to give its clue (items handed over)
function sagaClue(town,who){
  const s=ST();s.cq=s.cq||{};const q=CLUE_Q[town];if(!q)return true;
  if(!s.cq[town]){s.cq[town]=1;hudCache='';say(who,q.ask+`\n(Need: ${q.need.map(([k,n])=>`${n} ${k}`).join(', ')}. It\'s in your journal.)`);return false}
  if(!q.need.every(([k,n])=>sgHas(k,n))){say(who,`Still waitin\' on ${q.need.map(([k,n])=>`${n} ${k} (you have ${inv(k)})`).join(', ')}.`);return false}
  for(const[k,n]of q.need)give(k,-n);s.cq[town]=2;return true}
function clueJournal(){const s=ST();if(!s||s.act!==2||!s.cq)return'';const l=Object.keys(s.cq).filter(t=>s.cq[t]===1&&!s.clues.includes(t));
  return l.length?'<h3>Favors owed</h3>'+l.map(t=>`<p class=sub><b>${t}:</b> ${CLUE_Q[t].need.map(([k,n])=>`${n} ${k} (${Math.min(inv(k),n)}/${n})`).join(', ')}${t==='Stevenson'&&!sgHas('Old Coffee Can')?` · the can is under the split cedar on the Lewis River, ${dirTxt(...sgSpot(81,59))}`:''}</p>`).join(''):''}

/* --- the steps of acts 3 to 6 --- */
const ACTS={
  3:[
    {id:'trail',goal:g=>`Retrace Dale's 1980 trail (${g}/5)`,info:'Five places from Dale\'s 1980 trail: the Ape Cave lava flow, the St. Helens viewpoint (Prospecting 3), the huckleberry meadow (Photography 3), Takhlakh Lake after dark, and Mud Hole Flats (Tracking 3).',tasks:[
      sgT('lava',122,88,'mark','Look at the scratches on the lava rock',null,()=>say('Ape Cave lava flow','Scratched deep in the rock: a spiral, and under it "D.M. 5/80 → E". Your compass spins like a top out here. Dale came this way.')),
      sgT('cache',24,17,'cache','Dig under the cairn',()=>lv('Prospecting')<3?'The cairn\'s cemented with ash. You need Prospecting 3 to work it loose.':'',()=>{xp('Prospecting',20);say('St. Helens viewpoint','Under the cairn, a rusted ammo can. Inside: Dale\'s 1980 notebook. "They went east. The old one limps. Little one\'s scared of engines. Divide country, past the meadows."')}),
      sgT('huck',120,52,'mark','Photograph the stripped bushes',()=>lv('Photography')<3?'You\'ll need Photography 3 to get a shot anybody would believe.':'',()=>{xp('Photography',25);say('Huckleberry meadow','Bushes stripped clean, seven and a half feet up. Click. That\'s not a bear. Bears don\'t reach like that.')}),
      sgT('lake',104,40,'mark','Knock on the old snag',()=>sgNight()?'':'Dale\'s notebook says "knock after dark." Come back at night.',()=>{sfx.thud();setTimeout(()=>sfx.thud(),260);setTimeout(()=>sfx.thud(),520);say('Takhlakh Lake','Three knocks. You wait. Way off, east, three knocks come back. Slower than yours. Older.')}),
      sgT('mud',28,86,'tracks','Read the tracks in the mud',()=>lv('Tracking')<3?'Too many tracks. You need Tracking 3 to sort them out.':'',()=>{xp('Tracking',25);say('Mud Hole Flats','Under the elk prints: two big ones, side by side. One drags a foot. Both headed east toward the Divide.')})]},
    {id:'sign',goal:()=>`Find Squatch sign (${S.ev}/6)`,info:'Sign is thicker east of the Wind River now.',check:()=>S.ev>=6},
    {id:'photo',goal:()=>'Photo it up close at night',info:'Find it after dark and get a clear photo. Bring the carved tooth. Don\'t shoot it.',photo:1}
  ],
  4:[
    {id:'clean',goal:g=>`Clean up the east woods (${g}/7)`,info:'Four poacher snares (Tracking 3) and three drone bait stations, east of the Wind River.',tasks:[
      ...[[140,70],[150,62],[158,78],[146,84]].map(([x,y],i)=>sgT('snare'+i,x,y,'snare','Disarm the snare',()=>lv('Tracking')<3?'It\'s hidden too well. You need Tracking 3 to spot the trigger wire.':'',()=>{xp('Tracking',15);addShady(-3);toast('Snare sprung on a stick. Steel cable, bear-sized. Somebody\'s not after bears.')})),
      ...[[172,60],[160,30],[184,48]].map(([x,y],i)=>sgT('drone'+i,x,y,'drone','Wreck the drone bait station',null,()=>{xp('Woodcraft',10);toast('A feeder full of molasses and a drone dock with a "CASCADIA BIOLOGICS" sticker. Not anymore.')}))]},
    {id:'cam',goal:g=>(S.cams||[]).some(c=>dist(c.x,c.y,DD.x,DD.y)<20)?`Wait on the trail cam (${SG().n.cam||0}/2)`:'Trail cam in the Dark Divide',info:()=>`Strap a trail cam to a tree in the Dark Divide (${dirTxt(DD.x,DD.y)}) and give it two nights.`,check:()=>(SG().n.cam||0)>=2,
      done:nx=>cutscene([{panel:'eyes',text:'The trail cam caught it at 3 AM: a white pickup with a steel cage in the bed. Door decal: CASCADIA BIOLOGICS. FIELD STATION 7.'},{who:'Doc Marla (on the phone)',text:'Cascadia? They\'ve been buyin\' up sightings for two years. If they want a live one, they\'ll need a cage and a road. Find that field station.'}],nx)},
    {id:'lab',goal:()=>'Find the Cascadia field station',info:'Southeast of the Divide, off the old logging spurs.',tasks:[sgT('lab',178,70,'lab','Look around the field station',null,()=>labChoice())]},
    {id:'free',goal:()=>ST().path==='report'?'Evidence to the sheriff':'Bail Dale out ($25k)',info:()=>ST().path==='report'?'Take the lab evidence to Sheriff Pruitt in Stevenson.':`Bail is $25,000 at the sheriff in Stevenson. You have $${S.money.toLocaleString()}.`,sheriff:1}
  ],
  5:[
    {id:'spot',goal:()=>'Spot the Divide from up high',info:()=>`Climb the Red Mountain fire lookout at night (${dirTxt(150,24)}), or build a lookout tower at camp.`,tasks:[sgT('lookout',150,24,'mark','Climb the old fire lookout',()=>sgNight()?'':'You\'d see a campfire glow better after dark.',()=>{})],check:()=>campDone('tower')||!!SG().t.lookout,
      done:nx=>cutscene([{text:'From up high, after dark, you see it: no fire, no light. Just a hollow in the Divide where the fog sits wrong, and nothin\' moves. Dale grins. "That\'s it. That\'s home."'},{who:'Uncle Dale',text:'Don\'t you go barrelin\' in. You go slow. Leave somethin\' at the old stump, every day, and don\'t look back. Let \'em get to know you.'}],nx)},
    {id:'gifts',goal:()=>{const n=SG().n;return`Gift at the stump (${n.taken||0}/5)`},info:()=>`One gift a day on the old stump in the Divide (${dirTxt(...sgSpot(166,44))}): berries, salmon, maple bars, pie. ${SG().n.lastGift===S.day?'You left one today. Come back tomorrow.':''}`,check:()=>(SG().n.taken||0)>=5,
      tasks:[sgT('stump',166,44,'stump','Leave a gift on the stump',()=>SG().n.lastGift===S.day?'You already left somethin\' today. Don\'t crowd \'em.':GIFTS.some(k=>sgHas(k,k==='Huckleberries'?5:1))?'':`Nothin\' worth leavin\'. Try: ${GIFTS.slice(0,6).join(', ')}.`,()=>leaveGift())]},
    {id:'home',goal:()=>'Into the hollow at night',info:'After dark, with the carved tooth. Go slow.',tasks:[sgT('home',186,34,'mark','Walk into the hollow',()=>!sgNight()?'Not in daylight. They only come out after dark.':!sgHas('Carved Tooth')?'Bring the carved tooth. They\'ll know it.':'',()=>{})],
      done:nx=>cutscene([{panel:'reveal',text:'The hollow is a cedar grove so old the trunks are wider than your truck. Bark mats, a stream, bones picked clean. And three of them.'},{text:'The old one, gray to the shoulders, limping. A big one, watchful, between you and the little one. The little one\'s not so little now.'},{text:'The old one takes the carved tooth from your hand, turns it over, and gives it back. Then it presses a carved river stone into your palm. Your spiral, on its stone.'},{who:'Uncle Dale',text:'Fifty-seven years, and they let you in in a summer. Huh. Don\'t you dare tell your mother.'}],()=>{give('Carved River Stone');nx()})}
  ],
  6:[
    {id:'hikers',goal:g=>`Find the lost hikers (${g}/3)`,info:'Fire on the Divide. Three hikers are unaccounted for.',tasks:[[158,52],[176,40],[150,38]].map(([x,y],i)=>sgT('hiker'+i,x,y,'hiker','Lead the hiker out',null,()=>{xp('Outdoors',20);addRep(pick(['Trout Lake','Carson','Cougar']),8);toast(pick(['"I thought I was done for!" They follow the creek down to the road.','"Smoke came outta nowhere." You point them down to the trailhead.','A soaked Boy Scout leader and his map, upside down. You turn it around for him.']))}))},
    {id:'line',goal:()=>`Cut a fire line (${SG().n.chop||0}/8)`,info:'Chop trees near the fire, in the Dark Divide.',check:()=>(SG().n.chop||0)>=8,
      done:nx=>cutscene([{text:'The wind shifts in the night. The fire hits your line, eats what\'s left, and lays down. Smoke jumpers find you asleep against a stump at dawn.'},{who:'Ranger Pat',text:'That line saved the hollow and half of Trout Lake. And now the county wants to punch a loggin\' road right through there for "fire access." Funny how that works.'},{who:'Uncle Dale',text:'Cascadia\'s money behind that road. Only way to stop it is from inside the county. Run, kid.'}],nx)},
    {id:'file',goal:()=>'Run for commissioner',info:()=>`Need 75 trust in 4 towns (${TOWNN.filter(t=>rep(t)>=75).length}/4) and $2,000. File at the county office in Stevenson.`,tasks:[sgT('file',...inTown('stevenson',30,26.2),'mark','File to run for county commissioner',()=>TOWNN.filter(t=>rep(t)>=75).length<4?`You need 75 trust in 4 towns first (${TOWNN.filter(t=>rep(t)>=75).length}/4).`:S.money<2000?'Filing and signs run $2,000.':'',()=>{S.money-=2000;toast('Filed. Lawn signs go up from Cougar to Trout Lake.')})]},
    {id:'vote',goal:()=>`Election in ${3-(SG().n.vote||0)} day${3-(SG().n.vote||0)===1?'':'s'}`,info:'Shake hands. Keep folks happy.',check:()=>(SG().n.vote||0)>=3,
      done:nx=>cutscene([{panel:'sheriff',text:'Election night at the Lava Rock Tavern. Cougar votes. Carson votes. Trout Lake votes twice, they swear by accident.'},{who:'Sheriff Pruitt',text:'Commissioner. Huh. First order of business?'},{who:'You',text:'Ordinance 69-01 stays. The loggin\' road doesn\'t.'}],nx)},
    {id:'final',goal:()=>'Go see Dale at camp',info:'He\'s in his lawn chair by the fire.',final:1}
  ]
};
function sgStep(){const s=ST();if(!s)return null;const a=ACTS[s.act];if(!a)return null;if(s.act===3&&!(s.f1980&&inv('Carved Tooth')))return null;return a[SG().i]||null}
const tDone=t=>!!SG().t[t.id];
function stepDone(st){return st.check?st.check():st.tasks?st.tasks.every(tDone):false}
function sagaGoal(){const st=sgStep();if(!st)return'';return st.goal(st.tasks?st.tasks.filter(tDone).length:0)}
function sagaJournal(){const s=ST();if(!s)return clueJournal();const a=ACTS[s.act];if(!a)return clueJournal();const i=SG().i;
  const inf=st=>typeof st.info==='function'?st.info():st.info,cur=sgStep();
  return`<h3>Story so far</h3>`+a.map((st,k)=>`<p class=sub>${k<i?'✔':k===i?'▸':'·'} ${k<=i?esc(st.goal(st.tasks?st.tasks.filter(tDone).length:0)):'???'}${k===i&&cur===st?`<br><small>${esc(inf(st))}${sagaNear(st)?' Nearest: '+sagaNear(st)+'.':''}</small>`:''}</p>`).join('')}
function sagaNear(st){if(!st.tasks||st.check)return'';const left=st.tasks.filter(t=>!tDone(t));if(!left.length)return'';const n=left.map(t=>sgSpot(t.x,t.y)).sort((a,b)=>dist(pl.x,pl.y,...a)-dist(pl.x,pl.y,...b))[0];return dirTxt(...n)}
const ACT_NAMES={1:'April 1969',2:'Earn their trust',3:'The 1980 trail',4:'The threat',5:'The home',6:'Fire season',7:'After the story'};
function storyTitle(s){if(s.act===7)return{keeper:'The Keeper',fame:'After the story',woods:'Into the Woods',sellout:'The Sellout'}[s.ending]||'After the story';return s.act===1?'April 1969':`Act ${s.act}: ${ACT_NAMES[s.act]}`}

/* --- advancing --- */
function sgAdvance(){const s=ST(),st=sgStep();if(!st)return;SG().i++;hudCache='';save();
  const next=()=>{const nx=sgStep();if(nx){toast('Goal: '+storyGoal());if(nx.start)nx.start()}else finishAct(s.act)};
  if(st.done)st.done(next);else{sfx.goal();next()}}
const NOMARK=['stump','lab'];
function finishAct(n){if(n===3)return;if(n===4)return;if(n===5)return startAct(6);if(n===6)return}
function startAct(n){const s=ST();s.act=n;s.sg={i:0,t:{},n:{}};hudCache='';save();
  const intro={
    4:[{panel:'eyes',text:'That night a drone whines over the ridge, low, lights off. Then another. Somebody else is lookin\' for it, and they\'re not bringin\' a camera.'},{who:'Uncle Dale (through the bars)',text:'Snares. Bait. Drones. That ain\'t a YouTuber. That\'s money. Clean up those woods, and find out who\'s payin\'.'}],
    5:[{panel:'visit',text:'Dale\'s first night out, he sleeps in a lawn chair by your campfire and won\'t go inside. "Fifty-seven years of walls. I\'m good."'},{who:'Uncle Dale',text:'Now. You found one. I want you to find where they live. Not to show nobody. So we know what we\'re protectin\'.'}],
    6:[{panel:'eyes',text:'August. Dry lightning all night. By mornin\' there\'s a column of smoke over the Divide you can see from Stevenson.'},{who:'Ranger Pat (on the radio)',text:'Big Hollow Fire, two thousand acres and runnin\'. We\'ve got hikers unaccounted for up there. Anybody who knows that country, we need you.'}]
  }[n];
  if(intro)cutscene(intro,()=>toast('Goal: '+storyGoal()));else toast('Goal: '+storyGoal())}
function sagaTick(dt){
  const s=ST();if(!s||FL)return;sagaTick.t=(sagaTick.t||0)+dt;
  if(s.act===6&&SG().i<=1&&dist(pl.x,pl.y,DD.x,DD.y)<45&&!S.scene&&rnd()<dt*6)parts.push({x:pl.x+rr(-9,9),y:pl.y+rr(-7,4),vx:rr(.2,.8),vy:rr(-.6,-.1),life:rr(1,2.2),c:rnd()<.15?'#e8783a':'#8a8580',s:rr(.8,1.8)});
  if(sagaTick.t<.5)return;sagaTick.t=0;
  const st=sgStep();if(st&&!st.photo&&!st.sheriff&&!st.final&&stepDone(st)&&$('#modal').hidden)sgAdvance()}
function sagaDay(){
  const s=ST();if(!s)return'';const st=sgStep();if(!st)return'';const n=SG().n;let o='';
  if(st.id==='cam'&&(S.cams||[]).some(c=>dist(c.x,c.y,DD.x,DD.y)<20)){n.cam=(n.cam||0)+1;o=n.cam>=2?'\nYour Dark Divide trail cam caught somethin\'. Not a squatch. A truck.':'\nDark Divide trail cam: just elk so far.'}
  if(st.id==='gifts'&&n.lastGift===S.day-1){n.taken=(n.taken||0)+1;o=`\nThe gift on the stump is gone. ${['Big prints in the moss around it.','Somethin\' left a pinecone right where it was. On purpose.','A cedar twig tied in a knot, left on the stump.','Three clean salmon bones, laid out in a row.','A river stone with your spiral scratched into it.'][Math.min(4,n.taken-1)]} (${n.taken}/5)`}
  if(st.id==='vote'){n.vote=(n.vote||0)+1;if(n.vote<3)o=`\nCampaign day ${n.vote}: ${pick(['Shook every hand at the Carson Store.','Mom mailed fifty yard signs. They\'re pink.','The Cougar bar endorsed you. On a napkin.'])}`}
  return o}
function sagaChop(x,y){const s=ST();if(!s||s.act!==6)return;const st=sgStep();if(st&&st.id==='line'&&dist(x,y,DD.x,DD.y)<26){SG().n.chop=(SG().n.chop||0)+1;hudCache='';toast(`Fire line: ${SG().n.chop}/8`)}}
function leaveGift(){const k=GIFTS.find(k=>sgHas(k,k==='Huckleberries'?5:1));if(!k)return;give(k,k==='Huckleberries'?-5:-1);const n=SG().n;n.lastGift=S.day;xp('Tracking',8);toast(`You leave the ${k.toLowerCase()} on the stump and walk away without lookin\' back.`)}
function labChoice(){
  say('Cascadia Biologics, Field Station 7','A trailer, a generator, and a steel transport cage big enough for a grizzly. A whiteboard: "SUBJECT: juvenile / adult. SEDATION DOSE?" A clipboard of sightings: yours are on it.\nA man in a fleece vest steps out. "Ah. The nephew. We pay well for directions."',
    [['Photograph everything and report it','rep'],['Wreck the cage and the generator','sab'],['Take their money ($5,000)','sell']],
    {rep:()=>{if(lv('Photography')<4)return toast('Your hands are shakin\'. You need Photography 4 to get usable shots.');SG().t.lab=1;ST().path='report';xp('Photography',40);closeModal();toast('Every page, every dose chart, the cage. Got it all.')},
     sab:()=>{SG().t.lab=1;ST().path='sab';addShady(12);closeModal();toast('Sugar in the generator, bolt cutters on the cage. They\'ll be weeks gettin\' new gear.')},
     sell:()=>{SG().t.lab=1;ST().path='sell';S.money+=5000;addShady(40);closeModal();toast('"Pleasure doing business." $5,000. You point them north. Wrong way. Probably.')}})}
function sagaSheriff(){
  const s=ST(),st=sgStep();
  if(s.act!==4||!st||st.id!=='free')return say('Sheriff Pruitt',s.daleFree?pick(['Your uncle behavin\'?','Quiet week. I like quiet weeks.','Heard about the fire line. Nice work.']):'He\'s still in there. Visit\'s your five minutes.');
  const free=how=>{s.daleFree=1;SG().i++;cutscene([{panel:'visit',who:'Sheriff Pruitt',text:how},{who:'Uncle Dale',text:'Eighty-two years old and I walked outta jail twice for the same animal. Take me home, kid. I want my lawn chair.'}],()=>startAct(5))};
  if(s.path==='report')return free('Dose charts. A cage. A sighting list with your uncle\'s name on it. ...Cascadia filed the drone complaint against him. Charges are dropped. I\'ll be makin\' some calls to the state.');
  if(S.money<25000)return say('Sheriff Pruitt',`Bail\'s twenty-five thousand. You\'ve got $${S.money.toLocaleString()}. Or bring me somethin\' that says he shouldn\'t be in here.`);
  say('Sheriff Pruitt','Twenty-five thousand. Cash, check, or a whole lot of fish?',[['Pay the bail','pay'],['Not yet','close']],{pay:()=>{S.money-=25000;closeModal();free('Bail\'s posted. Don\'t let him leave the county. Ha. Like he would.')}})}
function daleTalk(){
  const s=ST(),st=sgStep();
  if(st&&st.final)return finalChoice();
  if(s.act===7)return say('Uncle Dale',pick(['Heard it knock last night. Three times. I knocked back.','You did right, kid. Mostly.','Keep them drones off the ridge for me, would ya?']));
  say('Uncle Dale',pick({5:['Go slow with \'em. Slower than that.','Maple bars. Trust me.','Every day, kid. They count.'],6:['Smoke\'s thick. Wet your bandana.','Fire don\'t care about property lines. Neither do they.','Win that election. Then we\'ll talk.']}[s.act]||['Good to be home.']))}
function finalChoice(){
  const s=ST(),sh=(S.shady||0)>=50;
  say('Uncle Dale',`Fire\'s out. Road\'s dead. You\'ve got the best Sasquatch picture ever taken, the trust of a family nobody believes in, and a county that\'ll do what you say.\nSo. What now, ${pName()}?`,
    [...(sh?[['Sell the hollow to Cascadia','sellout']]:[['Keep the secret. Protect the woods.','keeper']]),['Go public with the photo','fame'],['Walk into the Divide with them','woods']],
    {_lock:1,keeper:()=>ending('keeper'),fame:()=>ending('fame'),woods:()=>sagaEnding('woods'),sellout:()=>sagaEnding('sellout')})}
function sagaEnding(k){const s=ST();s.act=7;s.ending=k;s.daleFree=1;closeModal();award('photo');
  if(k==='woods')cutscene([{panel:'keeper',who:'The Into the Woods ending',text:'You leave the truck keys on Dale\'s lawn chair with a note: "Feed the trail cams."'},{panel:'eyes',text:'Folks in Trout Lake still argue about it. Some say you moved to Portland. Some say on still nights, past the hollow, there are four of them now.'},{text:'The game keeps goin\'. The woods are yours.'}],()=>{save();toast('The story is over. Keep playin\'.')});
  else cutscene([{panel:'fame',who:'The Sellout ending',text:'Cascadia\'s check clears on a Tuesday. By Friday there are trucks on the Divide and a cage on a flatbed.'},{panel:'eyes',text:'Dale never speaks to you again. On the trail cams, for years after, nothing walks on two legs.'},{text:'The game keeps goin\'. You did this.'}],()=>{save();toast('The story is over. Keep playin\'.')})}
function sagaPhotoReady(){const st=sgStep();return!!(st&&st.photo)}
// after the photo in act 3: no ending yet
function sagaContact(){SG().i++;save();cutscene([{text:'You lower the camera. It holds your eyes a long time, then turns and walks east, slow, toward the Divide.'},{who:'Uncle Dale (through the bars, later)',text:'You saw it. Up close. Good. Now keep it to yourself a while. Somethin\'s wrong out there. I can feel it.'}],()=>startAct(4))}

/* --- world markers --- */
function sagaObjs(){
  const s=ST(),o=[];if(!s||FL)return o;
  if(s.act===2&&s.cq&&s.cq.Stevenson===1&&!sgHas('Old Coffee Can')){const[x,y]=sgSpot(81,59);o.push({t:'saga',icon:'can',x,y,lab:'Dig under the split cedar',fn:()=>{give('Old Coffee Can');sfx.goal();say('Under the split cedar','A rusted Folgers can, sealed with tar. It rattles. Peg\'s gonna want this.')}})}
  if(s.daleFree)o.push({t:'saga',icon:'dale',x:64,y:65.6,lab:'Talk to Uncle Dale',fn:daleTalk});
  const st=sgStep();if(st&&st.tasks)for(const t of st.tasks){if(tDone(t)&&t.id!=='stump')continue;const[x,y]=sgSpot(t.x,t.y);
    o.push({t:'saga',icon:t.icon,x,y,lab:t.lab,fn:()=>{const why=t.req();if(why)return say(t.lab,why);if(!NOMARK.includes(t.id))SG().t[t.id]=1;hudCache='';sfx.pick();t.fn()}})}
  return o}
function drawSaga(o,sx,sy){
  if(o.icon==='dale')return drawPerson(sx,sy,'d',0,{shirt:'#c8b98c',plaid:'#a8986c',pants:'#3f5f8f',beard:'#ececec',hair:'#e0e0e0',nocap:1});
  if(o.icon==='hiker')return drawPerson(sx,sy,'d',0,{shirt:'#d84a3a',plaid:null,pants:'#4a4a4a',cap:'#e8c030',hair:'#5a3a22'});
  bx=sx-8*p;by=sy-14*p;fl=false;fw=16;SHD(8,13.6,5,1.2);
  switch(o.icon){
    case'snare':LN('#9a9a9a',.4,[[3,13],[8,9],[13,13]]);E('#9a9a9a',8,11,3,1.6,0,0);E('rgba(0,0,0,0)',8,11,2.2,1,0,0);RR('#5a3a22',7.4,4,1.2,9.6,.3);break;
    case'drone':RR('#3a3a3a',3,8,10,4,.8);LN('#2a2a2a',.4,[[1,7],[15,7]]);E('#c8c8c8',1,7,2,.4,0,0);E('#c8c8c8',15,7,2,.4,0,0);E(Math.floor(T*3)%2?'#ff3030':'#401010',8,10,.6,.6,0,0);RR('#7a5a32',5,12,6,1.6,.3);break;
    case'stump':RR('#6a4a2a',3,8,10,5.6,.8);E('#a8804a',8,8,5,1.6,0,0);E('#8a6a3a',8,8,3,.9,0,0);if(SG().n.lastGift===S.day)E('#c83a5a',8,7,1.4,1,0,0);break;
    case'lab':RR('#e8e8e0',0,3,16,10,1);RR('#7a8a9a',2,5,4,3,.3,0);RR('#5a5a5a',10,7,4,6,.3);RR('#2a5a7a',0,9,16,1.2,0,0);break;
    case'cache':for(let i=0;i<4;i++)E('#8a8478',8+(i%2)*2-1,12-i*2.2,3.4-i*.6,1.6,0,0);break;
    case'tracks':for(let i=0;i<3;i++){E('#3a2a1a',4+i*4,12-i,1.2,2,.3,0)}break;
    case'can':RR('#8a3a2a',5,7,6,6,.6);RR('#c8a040',5,8.6,6,1.6,0,0);break;
    default:RR('#7a5a32',7.2,4,1.6,10,.3);RR('#f3dc8f',8.6,4,5,3,.4)}
  if((T+o.x)%2<.5){LN('#ffffff',.35,[[8,-2],[8,2]]);LN('#ffffff',.35,[[6,0],[10,0]])}}

/* --- saves and dev --- */
function sagaLoad(){const s=ST();if(!s)return;if(s.act===4&&s.ending){s.act=7;s.daleFree=1}}
function sagaJump(n){const s=ST();s.act=n;s.sg={i:0,t:{},n:{}};if(n>=5)s.daleFree=1;if(n>=5)s.path='report';give('Carved Tooth');s.f1980=true;S.ev=Math.max(S.ev,6);hudCache=''}
