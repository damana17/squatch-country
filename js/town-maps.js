// Town layouts: ASCII maps stamped onto the world map, plus their buildings
/* ---------- town maps ----------
   Each town is drawn as text, one character per map tile, then stamped onto
   the world at (x0, y0). Edit the rows to redesign a town.

   Legend
     .  grass         ,  meadow        T  conifer      Y  maple/alder
     ~  creek, river or pond (rows from seaRow down become the Columbia)
     W  deep Columbia =  paved road    :  gravel road  p  parking
     -  trail         s  sand/beach    _  sidewalk/plaza
     x  railroad      B  bridge        d  dock         h  hot spring pool
     r  boulder       ^  cliff         u  huckleberry bush
     o  building floor (the building list below decides what stands there)
     l b * t f        lamp, bench, flowers, shrub, fence: drawn as grass for now

   Buildings use the town's own tile coordinates (0,0 is the top-left of the
   rows). The door is the tile just below the bottom-middle; keep it walkable.
     kind   house | grocery | diner | bar | sheriff | lodge | gas | (anything
            else is a plain storefront you can't go into yet)
     scene  interior to enter (see SCN in js/towns.js)
     price  for lodges: cost of a night
   People and signs that belong to a town are set up in js/core.js (OBJ)
   and js/npcs.js (NPCDEF, AMB).

   Stevenson and Carson are adapted from the Skamania County town maps in the
   earlier "Sasquatch Country" prototype.
*/
const TOWN_MAPS=[
  {
    id:'stevenson',name:'Stevenson',x0:30,y0:142,style:'river',seaRow:34,
    rows:[
      'T..T~~..TT.T.TT.T..=TT.TTTTTTTTTTTTT.T.T..TT...T..TT..TTTT.T',
      'TT..~~T.TTTTT..TTTT=.T.TT.TTTT.T.....TTTT.TTTTTTT.TTTTTT....',
      'T..T~~.TT.TTTTTT.TT=TTTTT.TTT.TTT.T..TT..TT.TTT.TT..T.T..TTT',
      '.T..~~..ooooooooo.T=T..TTT..TT...T..T.T.TT.T.T.TTT.T..TTTTT.',
      '..TT~~TToooooooooT.=T.TT.TTTT.T.T..TTTT.TT.TTTTT...TTT.T..TT',
      'TTTT~~..oooooooooTT=ToooooooT.T.TT.T.T...TTT.T.T.TT......TTT',
      '..TT~~TToooooooooTT=ToooooooTT.T..TTTTTT..T.TTT.T..T..T..T..',
      '.TTT~~.Tooooooooo.T=.ooooooo.T.TTTT..TTTTTT.TTTT.T.TTTTTT...',
      '.TT.~~TTT.T.....TTT=Tooooooo..T.TTTTT..T.T.T..TT.TTTTTT.T...',
      'T...~~......:::::::::::::.TT.TT..T.TTT.TT.TTT.T...TTTTT..TT.',
      '..T.~~.............=...........T..........T......T..........',
      '.T..~~.............=..........T..........oooo...............',
      'T...~~.............=......oooo.oooo.oooo.oooo.....oooo......',
      '....~~T............=......oooo.oooo.oooo.oooo....Toooo...T..',
      '....~~.............=......oooo.oooo.oooo.oooo.....oooo......',
      '....~~.............=........................................',
      '...T~~.............=......................................T.',
      '..T.~~.===================================================..',
      '....~~........T...T.....=....................=..............',
      '....~~..T....T..........=..................T.=..T..TT.....T.',
      '.~~~~~~~~~..............=.......oooooooo.....=..............',
      '.~~~~~~~~~.ooooo.oooooo.=.ooooo.oooooooooooo.=.oooooooo.....',
      '.~~~~~~~~~.ooooo.oooooo.=.ooooo.oooooooooooo.=.oooooooo.....',
      '.~~~~~~~~~.ooooo.oooooo.=.ooooo.oooooooooooo.=.oooooooo.....',
      '.~~~~~~~~~.ooooo.oooooo.=.ooooo.oooooooooooo.=.oooooooo.....',
      '.~~~~~~~~~______________=____________________=__________....',
      '....~~....______________=____________________=__________....',
      '====BB======================================================',
      '====BB======================================================',
      '....~~........................ppppppppppp...................',
      'xxxxBBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
      '....~~....l.......l.......l.......l.......l.......l.........',
      '....~~.____________________________________________________.',
      '....~~........b.....ssssssssssbssss.....dd....b...ssssssssss',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~dd~~~~~~~~~~~~~~~~~~',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~dd~~~~~~~~~~~~~~~~~~',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
    ],
    buildings:[
      {x:11,y:21,w:5,h:4,name:'GAS',kind:'gas',wall:'#e2ded2',blurb:"The attendant's asleep in a lawn chair behind the counter. The pump out front works on the honor system.",roof:'#8a2a24',sign:'#b8322a'},
      {x:17,y:21,w:6,h:4,name:'GORGE GROCERY',kind:'grocery',scene:'grocery',wall:'#c8bfa8',roof:'#4a5a6a',sign:'#2a5a3a'},
      {x:26,y:21,w:5,h:4,name:'RIVERSIDE DINER',kind:'diner',scene:'diner',wall:'#d8c8a0',roof:'#8a2a24',sign:'#2a3a5a'},
      {x:32,y:20,w:8,h:5,name:'SHERIFF',kind:'sheriff',scene:'jail',wall:'#c8c0a8',roof:'#3a4a3a',sign:'#3a3a3a'},
      {x:40,y:21,w:4,h:4,name:'HARDWARE',kind:'shop',blurb:'Nails, rope, a stuffed bobcat and a hand-lettered sign: BACK IN 10 MIN. The dust says otherwise.',wall:'#b8a888',roof:'#5a4a3a',sign:'#6a3a22'},
      {x:47,y:21,w:8,h:4,name:'COLUMBIA GORGE INN',kind:'lodge',price:35,wall:'#d8d0c0',roof:'#3a4a6a',sign:'#2a3a5a'},
      {x:21,y:5,w:7,h:4,name:'GORGE MUSEUM',kind:'museum',blurb:'Displays on the Ice Age floods, the old fish wheels and the steamboats that ran the Columbia. Closed Mondays, and today feels like a Monday.',wall:'#d0c8b4',roof:'#4a3a2e',sign:'#3a2a1a'},
      {x:8,y:3,w:9,h:5,name:'THE LODGE',kind:'lodge',price:90,wall:'#8a6a4a',roof:'#2e3a2e',sign:'#3a2a1a'},
      {x:41,y:11,w:4,h:4,name:'CHURCH',kind:'church',blurb:'The reader board out front says: BIGFOOT IS REAL. SO IS SIN. Sunday 10 AM.',wall:'#ece6d6',roof:'#5a3a2a',sign:'#4a4a4a'},
      {x:26,y:12,w:4,h:3,kind:'house',wall:'#c9b28a',roof:'#6a3a2a'},
      {x:31,y:12,w:4,h:3,kind:'house',wall:'#a8b8c0',roof:'#3a4a5a'},
      {x:36,y:12,w:4,h:3,kind:'house',wall:'#d8c8b0',roof:'#5a5a5a'},
      {x:50,y:12,w:4,h:3,kind:'house',wall:'#b89a7a',roof:'#6a3a2a'}
    ]
  },
  {
    id:'carson',name:'Carson',x0:92,y0:133,style:'west',
    rows:[
      'TTTTTTTTTTTTTTTTTTTT==.TTTTTTTTTTTTTTT~~~TTTTTTT',
      'T..TTTTTT.T.TTTTTTTT==TTTTT.TTTTTTTTTT~~~TT.TTTT',
      'TTTTTTTooooTTTTTTTTT==T...TTT.TTT.TTTT~~~.......',
      'T..oooooooo.........==....TT.T..TT.T..~~~oooooo.',
      'TTToooooooo.T.T...T.==T.T...T.T.....TT~~~oooooo.',
      'T.Toooo............T==T.TT...T......T.~~~oooooo.',
      'T.TT................==................~~~oooooo.',
      'TTT.................==................~~~.......',
      'T.T.........oooooo..==..oooooo........~~~_______',
      'TTT.........oooooo..==..oooooo........~~~_hhhhh_',
      'TTT.........oooooo..==..oooooo.o......~~~_hhhhh_',
      'TTT.T.......oooooo..==..oooooo.......T~~~_hhhhh_',
      'TT..................==................~~~_______',
      'TTT..T..............==................~~~.......',
      'TTT...================================BBB:::::::',
      'TTTTT...............==................~~~T....TT',
      'TT..........ooooo...==..oooooo.oooo...~~~.T.TTTT',
      '.TT.........ooooo...==..oooooo.oooo...~~~....TTT',
      'TTT.........ooooo...==..oooooo.oooo..T~~~....TTT',
      'TT..................==..oooooo........~~~.T...TT',
      'TTToooo.............==................~~~.....TT',
      'TTToooo.............==................~~~T..TT.T',
      '.T.oooo.............==...............T~~~TT..TTT',
      'TTT.................==................~~~T...TTT',
      '.T..................==..,,,,,,,,,,,,..~~~...TTTT',
      'TTT.................==..,,,,,,,,,,,,..~~~..T.TTT',
      'T.Toooo..oooo.oooo..==..,,,,,,,,,,,,..~~~.TT..TT',
      'TTToooo..oooo.oooo..==..,,,,,,,,,,,,..~~~TTT..T.',
      'TT.oooo..oooo.oooo..==..,,,,,,,,,,,,..~~~.T..T.T',
      'TTT.........T.TT....==.T,,,,,,,,,,,,..~~~....TTT',
      'TTT.T.TT.........T..==T.,,,,,,,,,,,,..~~~....TTT',
      'TTTTTTTT.TTTTTTT.TT.==.TTTTT...TT..TTT~~~..TTTTT',
      'TTT.TT.T.TTTTT..T.TT==.TTTTTTTTT.TTTTT~~~.TTTTTT',
      'TTTTTTTTT.TTTTTTTTTT==TTT.TTTTTTTTTTTT~~~.TTTTTT'
    ],
    buildings:[
      {x:12,y:16,w:5,h:3,name:'WIND RIVER SALOON',kind:'bar',scene:'bar_carson',wall:'#7a5a3a',roof:'#3a2a1e',sign:'#3a2a1a'},
      {x:41,y:3,w:6,h:4,name:'HOT SPRINGS RESORT',kind:'lodge',price:45,wall:'#c8b898',roof:'#6a3a2a',sign:'#5a2a1a'},
      {x:24,y:16,w:6,h:4,name:'CARSON STORE',kind:'shop',blurb:'Shelves of jerky, ammo and canned chili. A note on the door: CLOSED FOR INVENTORY.',wall:'#a8753f',roof:'#6a2e22',sign:'#3a2a1a'},
      {x:31,y:16,w:4,h:3,name:'GAS',kind:'gas',wall:'#e0e0e0',blurb:"One pump, one cat, no attendant. Pay inside if anybody's inside.",roof:'#c0392b',sign:'#b8322a'},
      {x:12,y:8,w:6,h:4,name:'FOREST SERVICE',kind:'ranger',blurb:"Maps of the Wind River district pinned to a corkboard, a fire-danger sign set to HIGH, and nobody home. They're out on a fire.",wall:'#8a7a5a',roof:'#2f4a35',sign:'#2f4a35'},
      {x:24,y:8,w:6,h:4,name:'POST OFFICE',kind:'shop',blurb:"A wall of brass mailboxes. Somebody taped a blurry photo of a hairy shape to the bulletin board. It's been there a while.",wall:'#c8c0a8',roof:'#3a4a5a',sign:'#2a3a5a'},
      {x:3,y:3,w:4,h:3,kind:'house'},
      {x:7,y:2,w:4,h:3,kind:'house'},
      {x:3,y:20,w:4,h:3,kind:'house'},
      {x:3,y:26,w:4,h:3,kind:'house'},
      {x:9,y:26,w:4,h:3,kind:'house'},
      {x:14,y:26,w:4,h:3,kind:'house'}
    ]
  }
];
