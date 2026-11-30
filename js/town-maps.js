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
     g  orchard tree
     l b * t f        lamp, bench, flowers, shrub, fence: drawn as grass for now

   Buildings use the town's own tile coordinates (0,0 is the top-left of the
   rows). The door is the tile just below the bottom-middle; keep it walkable.
     kind   house | grocery | diner | bar | sheriff | lodge | gas | shop ...
     scene  interior to enter (SCN in js/towns.js and js/interiors.js)
     act    instead of an interior, an action at the door (INTERIOR_ACTS in
            js/interiors.js), with actLabel as the button text
     blurb  no interior yet: a look-in-the-window line
     price  for lodges: cost of a night
     art    its own outside painter (BLDG_ART in js/bldg-art.js and the
            town files such as js/stevenson.js); without one it gets the
            plain town style
   People and signs that belong to a town are set up in js/core.js (OBJ)
   and js/npcs.js (NPCDEF, AMB).

   Towns listed earlier win where two towns' rectangles overlap (Home Valley
   tucks under Carson's corner at the Wind River mouth).
   Camp hosts are lodges with camp:1, plus campName and campLines.

   All five towns are adapted from the Skamania County town maps in the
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
      {x:11,y:21,w:5,h:4,name:'GAS',art:'stv_gas',kind:'gas',wall:'#e2ded2',scene:'gas_stevenson',roof:'#8a2a24',sign:'#b8322a'},
      {x:17,y:21,w:6,h:4,name:'GORGE GROCERY',art:'stv_grocery',kind:'grocery',scene:'grocery',wall:'#c8bfa8',roof:'#4a5a6a',sign:'#2a5a3a'},
      {x:26,y:21,w:5,h:4,name:'RIVERSIDE DINER',art:'stv_diner',kind:'diner',scene:'diner',wall:'#d8c8a0',roof:'#8a2a24',sign:'#2a3a5a'},
      {x:32,y:20,w:8,h:5,name:'SHERIFF',art:'stv_sheriff',kind:'sheriff',scene:'jail',wall:'#c8c0a8',roof:'#3a4a3a',sign:'#3a3a3a'},
      {x:40,y:21,w:4,h:4,name:'HARDWARE',art:'stv_hardware',scene:'hardware',kind:'shop',wall:'#b8a888',roof:'#5a4a3a',sign:'#6a3a22'},
      {x:47,y:21,w:8,h:4,name:'COLUMBIA GORGE INN',art:'stv_inn',kind:'lodge',price:35,wall:'#d8d0c0',roof:'#3a4a6a',sign:'#2a3a5a'},
      {x:21,y:5,w:7,h:4,name:'GORGE MUSEUM',art:'stv_museum',scene:'museum',kind:'museum',wall:'#d0c8b4',roof:'#4a3a2e',sign:'#3a2a1a'},
      {x:8,y:3,w:9,h:5,name:'THE LODGE',art:'stv_lodge',kind:'lodge',price:90,wall:'#8a6a4a',roof:'#2e3a2e',sign:'#3a2a1a'},
      {x:41,y:11,w:4,h:4,name:'CHURCH',art:'stv_church',scene:'church',kind:'church',wall:'#ece6d6',roof:'#5a3a2a',sign:'#4a4a4a'},
      {x:26,y:12,w:4,h:3,kind:'house',art:'stv_bungalow',wall:'#c9b28a',roof:'#6a3a2a'},
      {x:31,y:12,w:4,h:3,kind:'house',art:'stv_victorian',wall:'#a8b8c0',roof:'#3a4a5a'},
      {x:36,y:12,w:4,h:3,kind:'house',art:'stv_cottage',wall:'#d8c8b0',roof:'#5a5a5a'},
      {x:50,y:12,w:4,h:3,kind:'house',art:'stv_surfer',wall:'#b89a7a',roof:'#6a3a2a'}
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
      {x:12,y:16,w:5,h:3,name:'WIND RIVER SALOON',art:'crs_saloon',kind:'bar',scene:'bar_carson',wall:'#7a5a3a',roof:'#3a2a1e',sign:'#3a2a1a'},
      {x:41,y:3,w:6,h:4,name:'HOT SPRINGS RESORT',art:'crs_springs',kind:'lodge',price:45,wall:'#c8b898',roof:'#6a3a2a',sign:'#5a2a1a'},
      {x:24,y:16,w:6,h:4,name:'CARSON STORE',art:'crs_store',scene:'carson_store',kind:'shop',wall:'#a8753f',roof:'#6a2e22',sign:'#3a2a1a'},
      {x:31,y:16,w:4,h:3,name:'GAS',art:'crs_gas',kind:'gas',wall:'#e0e0e0',scene:'gas_carson',roof:'#c0392b',sign:'#b8322a'},
      {x:12,y:8,w:6,h:4,name:'FOREST SERVICE',art:'crs_fs',scene:'forest_service',kind:'ranger',wall:'#8a7a5a',roof:'#2f4a35',sign:'#2f4a35'},
      {x:24,y:8,w:6,h:4,name:'POST OFFICE',art:'crs_po',scene:'post_office',kind:'shop',wall:'#c8c0a8',roof:'#3a4a5a',sign:'#2a3a5a'},
      {x:3,y:3,w:4,h:3,kind:'house',art:'crs_farm'},
      {x:7,y:2,w:4,h:3,kind:'house',art:'crs_aframe'},
      {x:3,y:20,w:4,h:3,kind:'house',art:'crs_wood'},
      {x:3,y:26,w:4,h:3,kind:'house',art:'crs_trailer'},
      {x:9,y:26,w:4,h:3,kind:'house',art:'crs_logger'},
      {x:14,y:26,w:4,h:3,kind:'house',art:'crs_moss'}
    ]
  },
  {
    id:'homevalley',name:'Home Valley',x0:126,y0:157,style:'west',seaRow:22,
    rows:[
      'TTT.~~~.TT.T.T.T..T..T..TT.T....T.T..TTT',
      '.T.T~~~........T.....T..TT..T.TTT..T.T.T',
      '..T.~~~TTT.TT.T..TTT.....TT.TT.TTTT.T..T',
      '.T.T~~~T..TT.TTTT.TT.T..TT.TTT.TTT.T.TT.',
      '.TTT~~~.TT...TTT.TTTTT.TT...T..T...TTTTT',
      '.T.T~~~...T.TT.TT..TT.T.TTT.T....T..TTTT',
      '...T~~~T..T.........T...T.....pppppppp..',
      '..T.~~~.....Toooooo.TooooooT..pppppppp.T',
      '...T~~~......oooooo.Toooooo...pppppppp..',
      '....~~~......oooooo..oooooo...pppppppp..',
      '....~~~......oooooo..oooooo...pppppppp..',
      '....~~~....T......................T.....',
      '====BBB=================================',
      '====BBB=================================',
      '....~~~.................................',
      '....~~~.................................',
      'xxxxBBBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
      '....~~~.....l.......,,ooooo,,.l..ooo....',
      '....~~~.......b...b.,,ooooo,,.b..ooo....',
      '....~~~dd...........,,,,,,,,,...........',
      '....~~~dd...sssssssssssssssssssssss.....',
      '....~~~dd...sssssssssssssssssssssss.....',
      '~~~~~~~dd~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      '~~~~~~~dd~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
    ],
    buildings:[
      {x:13,y:7,w:6,h:4,name:'HOME VALLEY STORE',art:'hv_store',scene:'hv_store',kind:'shop',wall:'#b89a6a',roof:'#4a3a2a',sign:'#3a2a1a'},
      {x:21,y:7,w:6,h:4,name:'MOTEL',art:'hv_motel',kind:'lodge',price:40,wall:'#d8cfb8',roof:'#5a7a5a',sign:'#3f5a3f'},
      {x:22,y:17,w:5,h:2,name:'PICNIC SHELTER',art:'hv_shelter',kind:'shop',act:'horseshoes',actLabel:'Toss horseshoes'},
      {x:33,y:17,w:3,h:2,name:'CAMP HOST',art:'camp_homevalley',kind:'lodge',camp:1,price:15,style:'log',campName:'Home Valley Park',
        campLines:['County campground, right where the Wind River meets the Columbia.','Quiet hours at ten. The trains don\'t care about quiet hours.','Folks fish the mouth of the Wind at dawn. You didn\'t hear it from me.'],
        wall:'#7a5030',roof:'#3a2a1a',sign:'#5a4632'}
    ]
  },
  {
    id:'cook',name:'Cook',x0:172,y0:160,style:'log',seaRow:19,
    rows:[
      'TTTT.TT.TTTTTT:TTTTTTTTT~~T.TT.T.T',
      'TTT.T..TTTTTTT:T.T..TTT.~~.T.T.TT.',
      '.TT....TT.T.TT:.TTT.T...~~TooooooT',
      'TT.oooo.oooo.T:...TTT.TT~~TooooooT',
      'TTToooo.ooooTT:TT..T.T..~~TooooooT',
      'TT.oooo.ooooT.:....TTTTT~~.ooooooT',
      'TTT.T..T...TTT:.T...T.TT~~.....TTT',
      'TTT.T.T.......:T.TT.T...~~..T.T.TT',
      'TT............:.........~~........',
      '========================BB========',
      '========================BB========',
      '........................~~......TT',
      '........................~~.......T',
      'xxxxxxxxxxxxxxxxxxxxxxxxBBxxxxxxxx',
      '....................~~~~~~~~~~~~~~',
      '...oooo..oooo......dd~~~~~~~~~~~~~',
      '...oooo..oooo......dd~~~~~~~~~~~~~',
      '...oooo..oooo......dd~~~~~~~~~~~~~',
      'TT..................~~~~~~~~~~~~~~',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
    ],
    buildings:[
      {x:27,y:2,w:6,h:4,name:'FISH HATCHERY',art:'ck_hatch',scene:'hatchery_lws',kind:'hatchery',wall:'#a8b0a0',roof:'#3f5a3f',sign:'#3f5a3f'},
      {x:3,y:3,w:4,h:3,kind:'house',art:'ck_burner'},
      {x:8,y:3,w:4,h:3,kind:'house',art:'ck_depot'},
      {x:3,y:15,w:4,h:3,kind:'house',art:'ck_caboose'},
      {x:9,y:15,w:4,h:3,kind:'house',art:'ck_stilts'}
    ]
  },
  {
    id:'underwood',name:'Underwood',x0:208,y0:159,style:'river',seaRow:19,
    rows:[
      '......:....................oooo.....',
      '..g.g.:.g.g.g.g.g.g.g.g.g..oooo.....',
      '......:....................oooo.....',
      '..g.g.:.g.g.g.g.g.g.g.g.g...........',
      '......:.............................',
      '^^^^^^::^^^^^^^^^^^^^^^^^^^^^^^^^^^^',
      '^^^^^^::^^^^^^^^^^^^^^^^^^^^^^^^^^^^',
      '......:.......Y.............YY......',
      '..Y...:..Y..........................',
      '....Y.:..Y..........Y...........YY.Y',
      '====================================',
      '====================================',
      '..oooo....oooo......oooooo..........',
      '..oooo....oooo......oooooo..........',
      '..oooo....oooo......oooooo..........',
      '....................................',
      'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
      '........................ssssssssssss',
      '........................ssssssssssss',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
    ],
    buildings:[
      {x:20,y:12,w:6,h:3,name:'SPRING CREEK HATCHERY',art:'uw_hatch',scene:'hatchery_sc',kind:'hatchery',wall:'#c8c4b8',roof:'#2f5a6a',sign:'#2f5a6a'},
      {x:27,y:0,w:4,h:3,kind:'house',art:'uw_farm',wall:'#e0d8c0',roof:'#6a3a2a'},
      {x:10,y:12,w:4,h:3,kind:'house',art:'uw_barn',wall:'#a8b8c0',roof:'#3a4a5a'},
      {x:2,y:12,w:4,h:3,kind:'house',art:'uw_tower',wall:'#c9b28a',roof:'#5a5a5a'}
    ]
  },
  {
    id:'stabler',name:'Stabler',x0:97,y0:119,style:'log',
    rows:[
      'TTT.TTTTTT.TTTTT',
      'T..........T...T',
      '..oooo..ooooo...',
      '..oooo..ooooo...',
      '..oooo..ooooo...',
      '================',
      '................',
      '.oooo..oooo..*..',
      '.oooo..oooo.....',
      '.oooo..oooo.....',
      'TT...TT....T.TTT'
    ],
    buildings:[
      {x:2,y:2,w:4,h:3,name:'STABLER STORE',art:'stb_store',kind:'shop',scene:'stabler_store',wall:'#8a6a4a',roof:'#3e5a40',sign:'#3a2a1a'},
      {x:8,y:2,w:5,h:3,name:'CANOPY CRANE',art:'stb_crane',kind:'research',blurb:'Field station for the Wind River Canopy Crane, a 250-foot construction crane parked in the old growth so scientists can ride a gondola up into the treetops. Charts of lichens and owls cover the walls.',wall:'#c8c0a8',roof:'#2f4a35',sign:'#2f4a35'},
      {x:1,y:7,w:4,h:3,kind:'house',art:'stb_lookout'},
      {x:7,y:7,w:4,h:3,kind:'house',art:'stb_canoe'}
    ]
  }
];
