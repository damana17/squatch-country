// Conversations: choices, personal trust, and how people share (or don't share) what they've seen
/* ---------- how it works ----------
   Anybody who just says a line when you talk to them now opens a conversation.
   S.trust[name]  how much that person trusts you, 0-100. Town standing helps a little.
   Pass the time  once a day. Everyone has a temper (joker, listener, plain), and
                  answers that suit them build trust. The game never says which.
   The woods      nobody hands out sign. Strangers dodge, acquaintances tell old
                  stories, and people who trust you will talk about what they saw
                  if you ask the right things. They only take so many questions.
   What they say goes in the journal in their words (S.heard). A few will circle a
   rough area on your map (S.lead), never the exact spot.
*/
let talkCtx=null;
const person=n=>{S.trust=S.trust||{};S.ppl=S.ppl||{};if(S.trust[n]===undefined)S.trust[n]=0;return S.ppl[n]=S.ppl[n]||{}};
const nameHash=n=>{let h=7;for(let i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))>>>0;return h};
const temper=n=>['joker','listener','plain'][nameHash(n)%3];
function talkTown(){if(S.scene&&TOWN_OF[S.scene])return TOWN_OF[S.scene];let b='Cougar',bd=1e9;TOWNS.forEach(([x,y],i)=>{const d=dist(pl.x,pl.y,x,y);if(d<bd){bd=d;b=TOWNN[i]}});return b}
function trustOf(n){person(n);return clamp(S.trust[n]+rep(talkTown())*.25+(S.roundDay===S.day&&S.roundAt===S.scene?8:0),0,100)}
function addTrust(n,v){person(n);if(v>0)v*=1+.05*(lv('Charm')-1);S.trust[n]=clamp(S.trust[n]+v,0,100)}
const trustWord=v=>v>=80?'They\'d tell you most anything.':v>=62?'You\'re easy company by now.':v>=45?'They\'re startin\' to open up.':v>=20?'They know your face.':'You\'re a stranger to them.';
// Run whatever talking to someone does. If it turns out to be a plain line, make it a conversation instead.
function talkStart(n,fn){talkCtx={n};try{fn()}finally{talkCtx=null}}

const SMALL=[
  ['Weather\'s been somethin\'. My knee says rain.',['Better forecast than the radio. Does it do lottery numbers?','How\'d you hurt it?','Rain\'s comin\' Thursday. Clouds say so.']],
  ['My brother-in-law\'s been "fixin\'" my truck for six weeks.',['At that rate it\'ll be a classic when it\'s done.','That\'s gotta wear on you.','Probably the starter. Tap it with a wrench.']],
  ['You\'re not from around here. Not all the way, anyhow.',['What gave it away? The shoes or the smile?','Guess not. What was it like, growin\' up here?','No. Dale\'s kin. I\'m here to work.']],
  ['Saw a Subaru with Oregon plates doin\' forty in the fast lane. Forty.',['They were enjoyin\' the view. Of their own hood.','You drive that road a lot?','Deer come out there at dusk. Forty\'s about right.']],
  ['Used to be three mills on this river. Now it\'s kayaks.',['Harder to build a house outta kayaks.','You miss it?','Work\'s work. Kayakers gotta eat.']],
  ['Can\'t sleep lately. Trains. Or somethin\'.',['Have you tried countin\' boxcars?','What\'s it sound like, when it wakes you?','Wax earplugs. Two bucks at the hardware store.']],
  ['Kids these days don\'t know how to sharpen a chainsaw.',['Kids these days don\'t know how to sharpen a pencil.','Who taught you?','Round file, ten strokes a tooth. Same every time.']],
  ['My wife says I talk too much. Forty years she\'s been sayin\' it.',['Sounds like she talks too much.','Forty years. How\'d you two meet?','Forty years is a good run. She must listen some.']],
  ['They want to put a coffee stand in where the feed store was.',['Great, now the horses can get lattes.','You knew the folks who ran it?','Feed store was losin\' money. Shame, though.']],
  ['Huckleberries are late. Or early. I can never keep it straight.',['The bears have a calendar. Ask them.','You got a favorite patch? I won\'t ask where.','Two weeks late up high. Snow held on.']],
  ['Dog\'s been barkin\' at the tree line every night at ten. Same spot.',['Maybe he owes it money.','Must be unnerving, lyin\' there listenin\'.','Could be a cat. They keep a route.']],
  ['I had a good job in Portland once. Lasted eleven days.',['Ten days longer than my record.','What made you come back?','Commute\'d kill anybody.']]];
const SMALL_R={
  great:['That gets a real laugh.','They lean in. You talked longer than you meant to.','"Huh. You\'re all right." They mean it.','They pull out a chair with one boot. "Sit a minute."'],
  ok:['They nod along. Pleasant enough.','"I suppose so." They go back to what they were doin\'.','A half smile. It\'ll do.'],
  off:['That one landed flat. They look at their boots.','"Mm." They find somethin\' to straighten.','They squint at you. Wrong answer, whatever the question was.']};
const AREA={
  Cougar:['Yale and Swift are for boats. The Lewis up above is for fishin\'. The road past is for people who carry a spare.','Ape Cave stays forty-two degrees all year. Bring a coat in August and folks laugh till they\'re in it.'],
  Stevenson:['Wind comes up at two every afternoon like it\'s got a job. Plan around it.','The Lodge is for anniversaries. The diner\'s for everything else.'],
  Carson:['Soak at the springs on a weekday. Weekends it\'s all Portland.','The Wind River\'s got a steelhead run and a mean streak. Wade it careful.'],
  'Trout Lake':['You want berries, go late and go high. Ask the Yakama folks which fields are theirs, and mind it.','The mountain makes her own weather. If she puts on a hat, come down.'],
  'Home Valley':['Mouth of the Wind at first light. That\'s it. That\'s the tip.','Trains run all night. You quit hearin\' \'em about the third year.'],
  Cook:['Drano Lake looks calm. It\'s full of elbows come August.','Used to be a flume ran nine miles down to the river here. Loggers rode it. Once.'],
  Underwood:['Pears in the fall, wind in the summer, and a view of Hood that\'ll ruin you for other places.','Deer eat better than I do up on this bluff.']};
const TALK_GIFTS={Coffee:1,Beer:1,Donuts:1,Jerky:1,'Huckleberry Pie':1,Huckleberries:1,'Candy Bar':1,Soda:1,'Smoked Salmon':1,Firewood:1,Apples:1,'Trail Mix':1};
const DODGE=['Just trees out there.','Bears. Folks see a bear on its hind legs and lose their minds.','You buyin\' somethin\'?','I don\'t talk about that with people I don\'t know.','Who told you to ask me?','Couldn\'t say. *Wouldn\'t*, more like.','You with the TV people?','My eyes ain\'t what they were.'];
const PUSHED=['"I said no." That\'s the end of that.','They turn their back. You\'ve lost some ground.','"Dale\'s kin, all right. Same manners."'];
const BELIEVE=['"I believe I\'m not goin\' up there alone after dark. Call it what you like."','"My dad did. My dad didn\'t lie about much."','"I believe the county paid good money to make that law. You don\'t outlaw nothin\'."','"Believe\'s a Sunday word. I know what I smelled."'];
const SAWME=['They think about it a good while. "Maybe. Ask me when I know you better."','"Once." And that\'s all you get.','They look past you at the door. "Not a thing I\'d say out loud in here."'];
const START=['"All right." They check who else is in earshot. "Somethin\' happened the other night. I ain\'t told but one other person."','"You can\'t laugh." You don\'t. "I been turnin\' it over for days."','"I figured you\'d ask, sooner or later." They set down what they\'re holdin\'.','"You promise me you\'re not out to hurt it?" You promise. "Okay. Okay."'];
const KINDSAY={print:['"Tracks. Barefoot. You could\'ve set a dinner plate in the heel."','"Prints in the soft ground. I put my boot inside one and there was room for my other boot."'],hair:['"Hair. Snagged up on the bark, higher\'n I can reach. Coarse as a brush."','"A hank of hair on a limb. Dog wouldn\'t go near it."'],branch:['"Limbs snapped off. Not wind. Wind don\'t twist \'em."','"Saplings bent over and tucked under each other. Like a door frame."'],scat:['"I won\'t describe it. I\'ll just say it was full of fir tips and it wasn\'t a bear."','"What it left behind. Size of a football. I\'m not proud I looked."']};
const WHY=['"Because you listened the other day. Most folks just wait their turn."','"Because Dale sat in that cell and nobody stood up. I didn\'t stand up."','"Because it looked lonesome. I don\'t know. Forget I said that."','"Because I\'m tired of bein\' the only one."'];
const PAYOFF=['"Put your money away." The door that was open is shut again.','"I ain\'t sellin\' it." They get up. So do you.'];
const SHUT=['"That\'s enough. I said more\'n I meant to."','They shake their head. "No more today."','Somebody comes in. They start talkin\' about the weather, loud.'];

const DIRS8=['east','southeast','south','southwest','west','northwest','north','northeast'];
const dirOf=(dx,dy)=>DIRS8[((Math.round(Math.atan2(dy,dx)/(Math.PI/4))%8)+8)%8];
// A place in the words a local would use: near something with a name, and roughly which side of it
function placeWords(x,y){let best=null,bd=1e9;for(const[n,zx,zy,r]of ZONES){const d=Math.max(0,dist(x,y,zx,zy)-r);if(d<bd){bd=d;best=[n,zx,zy,r]}}
  if(!best||bd>26)return'out in the deep timber, nowhere with a name';const far=bd<2?'right around':bd<10?'not far':bd<18?'a ways':'a good long ways';return bd<2?`${far} ${best[0]}`:`${far} ${dirOf(x-best[1],y-best[2])} of ${best[0]}`}
function roadWords(x,y){let bd=1e9;for(let dy=-14;dy<=14;dy++)for(let dx=-14;dx<=14;dx++){const t=at(Math.floor(x)+dx,Math.floor(y)+dy);if(t===RD||t===TL)bd=Math.min(bd,Math.hypot(dx,dy))}return bd<4?'"Closer to the road than I like. You could hit it with a rock."':bd<9?'"Ten minutes of brush off the road. Bring gloves."':bd<14?'"Long walk in. You\'ll want to start early."':'"There ain\'t a road. That\'s the point, I think."'}
function heard(n,t){S.heard=S.heard||[];S.heard.unshift({d:S.day,w:n,t});S.heard=S.heard.slice(0,10)}
function heardHTML(){if(!S.heard||!S.heard.length)return'';return'<h3>Things folks have said</h3>'+S.heard.map(h=>`<p class=sub><b>${esc(h.w)}</b>, ${S.day-h.d<1?'today':S.day-h.d===1?'yesterday':(S.day-h.d)+' days ago'}: ${esc(h.t)}</p>`).join('')}

function talkPanel(n,text,choices,acts){
  let h=`<h2>${esc(n.name)}</h2><p class=sub>${trustWord(trustOf(n.name))}</p>${String(text).split('\n').map(l=>`<p>${esc(l)}</p>`).join('')}<div class="btns talk">`;
  choices.forEach(([t,a,v],i)=>{h+=`<button class="btn${i===choices.length-1&&a==='close'?' hot':''}" data-a="${a}"${v===undefined?'':` data-v="${v}"`}>${esc(t)}</button>`});
  openModal(h+'</div>',acts)}
// The opening of a conversation
function talkOpen(n,opener){
  if(act()===1||n.cat)return say(n.name,opener||'...');
  const p_=person(n.name),first=!p_.met;p_.met=1;const ch=[];
  if(p_.small!==S.day)ch.push(['Pass the time','small']);ch.push(['Ask about these parts','area']);ch.push(['Bring up the woods','woods']);
  const gifts=Object.keys(TALK_GIFTS).filter(k=>inv(k));if(gifts.length&&p_.gift!==S.day)ch.push(['Give them somethin\'','gift']);ch.push(['So long','close']);
  const back=t=>talkOpen(n,t);
  talkPanel(n,opener||(first?'They look you over. "Help you?"':pick(['"You again." Not unfriendly.','"Well, look who it is."','They nod you over.'])),ch,{
    small:()=>talkSmall(n,back),
    area:()=>back(`"${pick(AREA[talkTown()]||AREA.Cougar)}"`),
    gift:()=>talkPanel(n,'What\'ll you give them?',[...gifts.slice(0,7).map(k=>[`${k} (have ${inv(k)})`,'g',k]),['Never mind','back']],{back:()=>back(),g:k=>{if(!inv(k))return;give(k,-1);p_.gift=S.day;const all=Object.keys(TALK_GIFTS),fav=all[nameHash(n.name+'!')%all.length]===k;addTrust(n.name,fav?14:6);addRep(talkTown(),.5);sfx.pick();back(fav?`"How\'d you know?" They\'re holdin\' the ${k.toLowerCase()} like it\'s Christmas.`:`"Well. That\'s kind of you." The ${k.toLowerCase()} disappears.`)}}),
    woods:()=>talkWoods(n,back)})}
function talkSmall(n,back){
  const p_=person(n.name),[q,o]=SMALL[(nameHash(n.name)+S.day*5)%SMALL.length],kinds=['joker','listener','plain'];
  const order=[0,1,2].sort((a,b)=>hash(nameHash(n.name)+S.day,a)-hash(nameHash(n.name)+S.day,b));
  talkPanel(n,`"${q}"`,order.map(i=>[o[i],'r',String(i)]),{r:v=>{p_.small=S.day;S.time+=10;const want=kinds.indexOf(temper(n.name)),i=+v,res=i===want?'great':(i+1)%3===want?'off':'ok';addTrust(n.name,{great:8,ok:3,off:-2}[res]);if(res!=='off')addRep(talkTown(),res==='great'?1:.4);back(pick(SMALL_R[res]))}})}
// The woods. How far this goes depends on how much they trust you, and on what you ask.
function talkWoods(n,back){
  const t=trustOf(n.name),p_=person(n.name);
  // Named folks tell you their own sighting once, when they trust you enough (js/quest-chains.js)
  if(t>=62&&!p_.told&&typeof NPC_SAW!=='undefined'&&NPC_SAW[n.name]){p_.told=1;addTrust(n.name,4);xp('Charm',15);heard(n.name,NPC_SAW[n.name]);return talkPanel(n,'They go quiet. Then, low: '+NPC_SAW[n.name],[['"Thank you for tellin\' me."','ok']],{ok:()=>back('"Don\'t make me sorry I did."')})}
  if(t<20)return talkPanel(n,`"${pick(DODGE)}"`,[['Fair enough','ok'],['Come on. You know somethin\'.','push']],{ok:()=>{if(p_.easy!==S.day){p_.easy=S.day;addTrust(n.name,2)}back('They relax a little.')},push:()=>{addTrust(n.name,-4);back(pick(PUSHED))}});
  if(t<45)return talkPanel(n,`"${pick(LORE)}"`,[['You believe that?','bel'],['You ever see anything yourself?','saw'],['Good story','ok']],{bel:()=>{if(p_.easy!==S.day){p_.easy=S.day;addTrust(n.name,2)}back(pick(BELIEVE))},saw:()=>back(pick(SAWME)),ok:()=>back('"Ain\'t it, though."')});
  if(p_.lead!==undefined&&S.day-p_.lead<3)return back(pick(['"I told you what I know. Go look for yourself."','"Nothin\' new. I\'d say so."']));
  const used=S.ppl,taken=Object.values(used).map(q=>q.ev).filter(Boolean),o=S.sceneRet||pl,list=evid.filter(e=>!taken.includes(e.x+','+e.y+','+S.day)).sort((a,b)=>dist(o.x,o.y,a.x,a.y)-dist(o.x,o.y,b.x,b.y));
  if(!list.length)return back('"Been quiet. Real quiet. I don\'t care for it."');
  const e=list[nameHash(n.name)%Math.min(3,list.length)];p_.lead=S.day;p_.ev=e.x+','+e.y+','+S.day;S.time+=10;
  const c={n:t>=80?4:t>=62?3:2,got:[],asked:{}};
  const done=line=>{if(c.got.length)heard(n.name,c.got.join(' '));xp('Charm',6);back(line)};
  const ask=text=>{
    const ch=[];if(c.n>0){if(!c.asked.what)ch.push(['What was it you saw?','what']);if(!c.asked.where)ch.push(['Whereabouts?','where']);if(!c.asked.road)ch.push(['How far in?','road']);if(!c.asked.when)ch.push(['When was this?','when']);if(!c.asked.why)ch.push(['Why tell me?','why']);if(!c.asked.pay)ch.push(['I could make it worth your while','pay']);
      if(c.asked.where&&t>=80&&!c.asked.map)ch.push(['Could you show me on a map?','map'])}
    ch.push(['Thanks for trustin\' me','bye']);
    const step=(k,line,note)=>{c.asked[k]=1;c.n--;if(note)c.got.push(note);c.n>0?ask(line):ask(line+'\n'+pick(SHUT))};
    talkPanel(n,text,ch,{
      what:()=>{const l=pick(KINDSAY[e.k]||KINDSAY.print);step('what',l,l)},
      where:()=>{const l=`"It was ${placeWords(e.x,e.y)}."`;step('where',l,l)},
      road:()=>{const l=roadWords(e.x,e.y);step('road',l,l)},
      when:()=>{const l=pick(['"Last night. Moon was behind the ridge."','"Right at first light. I was lettin\' the dog out."','"Couple hours before dark. Everything had gone quiet."']);step('when',l,l)},
      why:()=>{c.asked.why=1;addTrust(n.name,4);ask(pick(WHY))},
      pay:()=>{addTrust(n.name,-10);done(pick(PAYOFF))},
      map:()=>{const a=rnd()*6.283;S.lead={x:e.x+Math.cos(a)*4,y:e.y+Math.sin(a)*4,r:9,d:S.day,w:n.name};step('map','They take the pen and draw a slow, wobbly circle. "Somewhere in there. Don\'t you bring nobody."','They circled a spot on the map.')},
      bye:()=>{addTrust(n.name,2);done(pick(['"Go easy up there."','"You never heard it from me."','"Tell it I said... no. Never mind."']))}})};
  ask(pick(START))}
// Buying a round: nobody spills anything, but the room warms up
function barRound(){const sc=sc_();S.roundDay=S.day;S.roundAt=S.scene;for(const q of sc.npc||[])if(q.name)addTrust(q.name,3);say('Glasses up',pick(['"To the kid!" somebody hollers. Folks make a little room at the bar.','A cheer, and a clap on the back that about takes you off the stool.','The whole room loosens a notch. Somebody asks your name, and waits to hear it.']))}
// Rough areas somebody circled for you
function drawLeads(g,sx,sy){const L=S.lead;if(!L||S.day-L.d>3)return;g.save();g.strokeStyle='#e8c030';g.lineWidth=3;g.setLineDash([7,5]);g.beginPath();g.ellipse(L.x*sx,L.y*sy,L.r*sx,L.r*sy,0,0,6.283);g.stroke();g.restore()}
