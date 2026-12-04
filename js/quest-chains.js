// Quest chains, story-aware lines and personal sightings for the named folks.
// The chain engine is in js/npcs.js (see the comment above qd()). Walt Jr.'s chain lives there as the template.

/* ---------- items the chains hand out ---------- */
ITEMS['Licked-Clean Pie Tin']={sell:0};ITEMS['Firewood Permit']={sell:0};
if(typeof HOME_ITEMS!=='undefined')HOME_ITEMS['Licked-Clean Pie Tin']={slot:'shelf',c:2};

/* ---------- Prospector Gus: what breathes in Ape Cave ---------- */
{const o=QDEF.hide;QDEF.hide={title:"Gus's cave",giver:'gus',steps:[
  {title:o.title,ask:o.ask,need:o.need,done:o.done,reward:o.reward},
  {title:'Past the first bend',ask:"That breathin' in '77. I gotta know what it was before I'm planted, and I ain't goin' back in there. Go clear through Ape Cave: up the lava fall in the Upper Cave and past the crawl. Then come tell me what's back there.",
    say:{gus:["Well? You been in yet?","Bring two lights. I brought one in '77. That was the mistake."]},
    prog:()=>S.caveNest?"You found what's past the crawl. Tell Gus.":"Go through the Upper Cave at Ape Cave, past the lava fall and the crawl",check:()=>!!S.caveNest,
    turnIn:(n,q,fin)=>say(n.name,"Gus leans in so close you can smell the coffee. \"Well? What was breathin'?\"",[["\"A bed of ferns. Somethin' sleeps back there.\"",'truth'],["\"Nothin'. Rocks and bats.\"",'lie']],{
      truth:()=>{q.choice='truth';fin("He sits down on his bucket, slow. \"A bed.\" He laughs till he coughs. \"Forty-some years I been scared of my neighbor's bedroom. I walked in on him sleepin', and he let me walk out.\"\nHe presses his old gold pan into your hands. \"Take it. I'm done diggin' in his yard.\"")},
      lie:()=>{q.choice='lie';fin("\"Rocks and bats!\" He slaps his knee. \"Forty years scared of bats! Well, I'm goin' back in. First thing tomorrow. There's color in that cave, I know it.\"\nHe pays you a guide's fee for the news.")}}),
    reward:q=>{if(q.choice==='truth'){S.money+=40;xp('Prospecting',80);return'+$40 and his gold pan (+Prospecting)'}S.money+=90;return'+$90'}}],
  after:{gus:q=>q.choice==='truth'?["I leave a can of peaches at the cave mouth now and then. Neighborly.","Gold in these hills? Sure. Not in that cave, though. That cave's spoken for."]:
    ["...I don't wanna talk about the cave.","Rocks and bats, you said. ROCKS and BATS.","I walked out backwards again. Second time in my life."]}};}

/* ---------- Rosie: Granddad's still and the tall neighbor ---------- */
{const o=QDEF.still;QDEF.still={title:"Granddad's neighbor",giver:'rosie',steps:[
  {title:o.title,ask:o.ask,items:o.items,itemK:'still',prog:o.prog,reward:q=>o.reward()+(q.choice==='keep'?'':' (and the sheriff owes you one)'),
    turnIn:(n,q,fin)=>{q.spot=q.items[0];say(n.name,"She turns the coil in her hands, and a rolled-up paper slides out of it. Granddad's handwriting:\n\"Two jars to the stump, Sundays, for the tall neighbor. Never look back. He keeps the revenuers lost.\"\nYou tell her the rest: out by the still there's a dozen more jars of his shine, sealed, under the moss.",[["\"Your secret's safe with me.\"",'keep'],["\"Sheriff oughta know about that stash.\"",'tell']],{
      keep:()=>{q.choice='keep';addTrust(n.name,12);addShady(4,'kept quiet about a moonshine stash');fin("\"I knew I liked you.\" She tucks the note in her shirt pocket. \"That's his coil. Thank you. Here, he'd want you to have this. It's mostly coins.\"")},
      tell:()=>{q.choice='tell';addTrust(n.name,-8);addShady(-4,'reported a moonshine stash');addRep('Stevenson',8);fin("Her mouth goes flat. \"Pruitt'll pour fifty years of Granddad down the drain.\" A long breath. \"...It's the law. Fine.\" She still pays you, but she counts it out slow.")}})}},
  {title:'The tall neighbor',when:q=>S.day>q.at,wait:"(Rosie's busy behind the bar. Try her tomorrow.)",
    ask:"Granddad fed that neighbor fifty years. Then he passed and nobody did. Would you leave somethin' at the old stump by the still? After dark. A pie, maybe. Granddad always said he liked sweet.",
    say:{rosie:["Don't look back when you walk away. Granddad was real particular.","Did you go yet? After dark, mind."]},
    items:()=>{const q=qs('still'),p=q&&q.spot||spotNear(146,118);return[{x:p.x,y:p.y}]},itemK:'still',
    onPick:q=>{if(!isNight()){toast("Granddad went after dark. Come back tonight.");return false}if(!inv('Huckleberry Pie')){toast("You need somethin' sweet to leave. A huckleberry pie.");return false}give('Huckleberry Pie',-1);q.left=S.day;return true},
    pickMsg:"You set the pie on the mossy stump and walk away. You don't look back. It's harder than it sounds.",
    prog:q=>q.left===undefined?"Leave a huckleberry pie on the stump by Granddad's still, after dark":S.day>q.left?'Tell Rosie':'Give it a night, then go tell Rosie',
    check:q=>q.left!==undefined&&S.day>q.left,
    done:"She makes you drive her out there at dawn. The pie tin is licked clean, set square in the middle of the stump. In it sits a river stone, worn smooth, with a spiral scratched in.\nRosie laughs and cries at the same time. \"He's still out there. Granddad's neighbor.\" She gives you the tin. She keeps the stone.",
    reward:()=>{give('Licked-Clean Pie Tin');S.ev++;addRep('Carson',10);xp('Tracking',30);return'a licked-clean pie tin (for your shelf), squatch sign +1'}}],
  after:{rosie:q=>q.choice==='keep'?["I leave the jars out Sundays now. Two, like Granddad. They're always gone by Monday.","Don't tell the sheriff. He knows. He just don't KNOW know."]:
    ["Pruitt poured it all in the Wind River. Fish were happy for a week.","I leave pie at the stump now. Pie ain't illegal yet."]}};}

/* ---------- Lookout Dot: the shape on the snowfield ---------- */
{const o=QDEF.lookout;QDEF.lookout={title:"Dot's sighting",giver:'dot',steps:[
  {title:o.title,ask:o.ask,need:o.need,done:o.done,reward:o.reward},
  {title:'The snowfield',ask:"Go look, would you? Where I circled. If I'm seein' things up here, I need to know before I quit. Twelve years alone in a glass box'll do it to you.",
    say:{dot:["Well? Am I crazy?","The ravens saw it too. They won't testify, though."]},
    items:()=>{const L=S.lead&&S.lead.w==='Dot'?S.lead:spotNear(rr(140,175),rr(40,70));return[spotNear(L.x+rr(-4,4),L.y+rr(-4,4))]},itemK:'print',
    onPick:()=>{S.ev++;xp('Tracking',25);return true},
    pickMsg:"Tracks in the old snow. Bare feet, sixteen inches, a stride longer'n you can jump. They go straight up the ridge and don't wander once. You sketch 'em careful. Squatch sign +1.",
    prog:q=>q.items&&q.items[0].t?'Tell Dot what you found':"Find what crossed the snowfield where Dot circled your map",
    done:"Dot reads your sketch three times. \"So I ain't crazy.\" She sits down hard. \"Okay. Okay.\"\n\"Tell you what. I'm up here every night with a scope and a radio and nothin' else. Anything moves on two legs, you'll hear from me first.\"",
    reward:()=>{S.money+=40;xp('Charm',30);return"+$40, and Dot's on your radio now"}}],
  after:{dot:["Keep your radio on. I keep my eyes on.","Clear night. Nothin' on two legs. Yet.","The raven that talks back said a new word today. I won't repeat it."]}};}

/* ---------- Big Swede and Ranger Kim: the ticket ---------- */
{const o=QDEF.firewood;QDEF.firewood={title:"Swede's ticket",giver:'swede',steps:[
  {title:o.title,ask:o.ask,need:o.need,done:o.done,reward:o.reward},
  {title:'The ticket',when:q=>S.day>q.at,wait:"(Big Swede's out cuttin'. Come back tomorrow.)",
    ask:"Ranger Kim, she write me a ticket. Hundred fifty dollar! For cut ONE dead snag by Takhlakh. Forty years I cut there. You talk to her, ya? She don't like me. I don't like her. Is fair.",
    say:{swede:["You talk to the ranger yet? Hundred fifty dollar!","Forty years. FORTY."],kim:["Big Swede send you? Course he did."]},
    visit:{name:'Ranger Kim',btn:"\"About Big Swede's ticket...\"",show:q=>!q.fixed,fn:(n,q)=>{
      if(q.cool===S.day)return say(n.name,"\"We talked about it. Ticket stands.\"");
      say(n.name,"She crosses her arms. \"He dropped a snag right across the lakeshore trail. Kids walk that trail. Forty years of cuttin' there don't make it legal.\"",[["Pay it for him ($150)",'pay'],["\"Give him a permit. He'll cut where you say.\"",'deal'],['Never mind','close']],{
        pay:()=>{if(S.money<150)return say(n.name,"\"You're short, friend. It's a hundred fifty.\"");S.money-=150;q.fixed='pay';say(n.name,"She takes the money and writes PAID across the ticket, hard. \"Tell him next time it's two hundred.\"")},
        deal:()=>{if(trustOf(n.name)<40&&lv('Charm')<3){q.cool=S.day;addTrust(n.name,-3);return say(n.name,"\"Nice try. You don't know me well enough to ask me favors.\"\n(Earn Ranger Kim's trust, or get better at talkin' folks around, and try again tomorrow.)")}
          q.fixed='permit';give('Firewood Permit');addTrust(n.name,8);say(n.name,"A long sigh. She tears up the ticket and writes out a permit instead. \"Blowdown only, east of the campground. And he cuts ten cords for the campground every fall. That's the deal.\"")}})}},
    prog:q=>q.fixed?'Tell Big Swede':"Talk to Ranger Kim at Takhlakh Lake about Swede's ticket",check:q=>!!q.fixed,
    turnIn:(n,q,fin)=>q.fixed==='permit'?(give('Firewood Permit',-1),fin("\"PERMIT?\" He holds it up to the light like a hundred-dollar bill. \"Ten cords for the campground... ya, ya, is fair.\" He squints. \"Maybe she is not so bad. Don't tell her I say.\"")):
      fin("\"You PAY? No, no, no.\" He won't hear about it. He loads your truck with split wood until the springs groan. \"Swede don't owe nobody. Not even you.\""),
    reward:q=>{if(q.fixed==='permit'){addRep('Cougar',10);xp('Charm',40);return'Cougar trust'}give('Firewood',15);addRep('Cougar',6);return'15 firewood'}}],
  after:{swede:q=>q.fixed==='permit'?["Ranger Kim, she bring me coffee now. I give her wood. Is good arrangement.","I have PERMIT. I show you. I show everybody."]:["That ranger. Hmph. You good kid, though.","I cut legal now. Mostly."],
    kim:q=>q.fixed==='permit'?["Swede's cuttin' legal now. Brought ten cords for the campground, too. Don't tell him I smiled."]:["Swede's ticket got paid. Doesn't mean I like how."]}};}

/* ---------- radio calls and other daily follow-ups ---------- */
function chainDay(){let m='';const d=qs('lookout'),g=qs('hide');
  if(d&&d.s==='done'&&S.day-(d.radio||0)>=3&&rnd()<.4&&typeof evid!=='undefined'&&evid.length){const e=pick(evid),a=rnd()*6.283;S.lead={x:e.x+Math.cos(a)*4,y:e.y+Math.sin(a)*4,r:10,d:S.day,w:'Dot'};d.radio=S.day;
    m+=`\nLookout Dot on the radio: "${pick(["Somethin' tall crossed the ridge after midnight.","Eyeshine on the slope. Too high off the ground for elk.","Two legs, in the moonlight. Then nothin'."])} I circled it on your map."`}
  if(g&&g.s==='done'&&g.choice==='lie'&&!g.after){g.after=1;m+="\nRadio news: Prospector Gus walked outta Ape Cave backwards at noon, white as a sheet. He won't say why."}
  return m}

/* ---------- lines that know where the story is ---------- */
// keys: an NPC's id (named folks) or name (townsfolk). jail: while Dale's in the cell. Then one per ending, or end for any.
// tv/hush: after Brent the hiker went on the news, or didn't.
const NPC_CTX={
  kim:{jail:["Your uncle's the one that jumped a hunter's drone? Can't say I'm sorry about the drone."],end:["Quieter in the woods lately. I like quiet."],fame:["Since your photo, I pull bait piles off every trail. Every. Day."],tv:["Thanks to that hiker on Channel 8, I got rental cars parked in the huckleberries."]},
  walt:{jail:["Dale in a cell. Daddy always said he'd end up there or the newspaper."],keeper:["Daddy says Dale come by the motel. They just sat there. Didn't say nothin'. Best visit they ever had."]},
  mae:{jail:["Dale's in that cell eatin' county food? I'll send a pie. He'll steal it anyway, out of habit.","Pruitt locked up Dale? I babysat Pruitt. He bit."],end:["Tell Dale there's a pie on my sill. He knows the rules."]},
  swede:{jail:["Dale in jail? Ya. He hit drone. I would hit drone too."]},
  ray:{jail:["Your uncle's truck's been in my lot since they hauled him off. I ain't chargin' storage. Don't tell him."],fame:["Since that photo, I fixed eleven rental cars stuck at Mud Hole Flats. Bless you."]},
  rosie:{jail:["Drinks are on Dale's tab till he's out. He don't know that yet."],fame:["TV people drink like fish and tip like it's 1950."]},
  tyler:{jail:["Is your uncle a bad guy? Mom says he's a 'character.'"],end:["Biscuit barks at the woods every night now. Like she's sayin' hi."],fame:["I saw your Bigfoot on TV! My brother cried. He says he didn't."]},
  ingrid:{jail:["212 bird species, and not one of 'em ever got arrested for a drone."]},
  pat:{end:["Elk are calmer this year. Somethin's watchin' over 'em, or they're just used to me."]},
  gus:{jail:["Dale and me used to pan the Lewis. He'd find color and give it away. Man's a fool."]},
  dot:{jail:["Saw the sheriff's lights go up 23 the night they took Dale. Ain't seen 'em that fast since the fire of '02."],keeper:["Ain't seen a thing on two legs in weeks. Which tells me somebody's keepin' 'em safe."]},
  'Mayor Lund':{jail:["Pruitt's lockin' up old men over drones now. Election's in November. Just sayin'."],fame:["Bigfoot Days brought in more'n the mill ever did. Don't print that."]},
  'Pastor Glenn':{jail:["I'll be prayin' for your uncle. Tell him that, and watch him roll his eyes."]},
  'Logger Dwight':{tv:["Hunters from Portland parked on my landing. Thanks, Channel 8."],hush:["Heard you talked that hiker down. Good. We don't need the circus."]},
  Becky:{tv:["Sold out of bear spray AND beef jerky. That hiker's my best customer and he don't even live here."]}};
function ctxLines(key){const C=NPC_CTX[key],s=ST();if(!C||!S)return null;const out=[],h=qs('hiker');
  if(s&&s.act>=2&&s.act<=6&&!s.daleFree&&C.jail)out.push(...C.jail);
  if(s&&s.act===7){const l=C[s.ending]||C.end;if(l)out.push(...l)}
  if(h&&h.s==='done'&&h.tv!==undefined){const l=h.tv?C.tv:C.hush;if(l)out.push(...l)}
  return out}

/* ---------- what each of them saw, told once they trust you ---------- */
const NPC_SAW={
  'Ranger Kim':"\"I filed it as a bear. Spring of '19, on 23, it crossed in my headlights. A bear on its hind legs walks like it's carryin' groceries. This walked like it had someplace to be.\"",
  'Walt Jr.':"\"I was eight. Daddy and me were fishin' the Wind. Somethin' threw a rock in the river, big as a ham, right where we were castin'. Daddy packed up without a word. That was the last time he took me.\"",
  'Granny Mae':"\"Somethin' takes one pie a summer off my sill. Just one. Always the huckleberry. Never the apple. And it leaves the tin on the porch rail, licked clean. A bear don't return the tin, hon.\"",
  'Big Swede':"\"Ya. 1987. I am fallin' a big fir, and when it go down I hear somethin' whistle. Not bird. Then it knock on tree, three time. I knock back, three time. Then I go home and I don't cut there no more.\"",
  'Ray the mechanic':"\"Tow call at Mud Hole Flats, two in the mornin'. Truck's empty, doors open. On the hood, two handprints in the mud. Bigger than my face. Driver was up a tree a quarter mile off, wouldn't come down till sunup.\"",
  Rosie:"\"Back door of the saloon, closin' time. I took the trash out and somethin' was standin' by the dumpster. Tall as the eaves. It ate a whole tray of fries and looked at me like I was the weird one.\"",
  Tyler:"\"Promise you won't laugh. ...Okay. When Biscuit ran away, I heard somebody hummin' in the trees. Real low. And when you found her she was all clean. Like somebody brushed her.\"",
  Ingrid:"\"I record birdsong at dawn. One morning at Trout Lake there's a call on my tape that isn't any bird. It's a long, falling whoop, and then every bird in the marsh goes silent for six minutes. I timed it.\"",
  'Dr. Pat':"\"I radio-collar elk. One collar stopped moving for a night in '15, then started again, eleven miles off, by morning. Too fast for a cougar kill. The elk was fine. It wouldn't go near that drainage again.\"",
  'Prospector Gus':"\"Ain't just the cave. Winter of '81, I come back to my claim and somebody'd stacked my firewood. Neat. Better'n I stack it. Bark side up so it'd shed the rain. Ain't a man alive out there does that for free.\"",
  'Lookout Dot':"\"Before the snowfield, I had another one. '14. A shape sat on that rock out there and watched the lookout all night. Didn't move. In the mornin' there was a pile of pinecones on my stairs. Like a gift. Or a bill.\""};
