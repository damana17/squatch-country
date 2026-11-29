// Ape Cave you can walk through, and a compass that goes haywire on the lava flow.
// Ape Cave is a real lava tube on the south side of Mt. St. Helens: an easy sandy Lower Cave with the "Meatball" (a ball
// of lava wedged in the ceiling), and a rough Upper Cave with rockpiles, an 8-foot lava fall to climb and a skylight.
// It's named for the St. Helens Apes, a local outdoors club, not for Bigfoot. Mostly.

/* ---------- the compass on the lava ---------- */
// Old lava is full of iron, so a compass spins on the flow around Ape Cave
const onLava=()=>!!(S&&!S.scene&&act()!==1&&(tAt(pl.x,pl.y)===LV||tAt(pl.x,pl.y)===CV||dist(pl.x,pl.y,124,86)<11.5&&tAt(pl.x,pl.y)===RK));
let lavaWarned=false;
function compassSpin(){return onLava()?T*2.6+Math.sin(T*5.3)*1.4+Math.sin(T*1.7)*2:0}
function lavaTick(){if(!started||!S)return;const on=onLava();if(on&&!lavaWarned){lavaWarned=true;toast('Your compass is spinnin\' like a top. All the iron in this old lava.')}else if(!on&&lavaWarned&&!S.scene)lavaWarned=false}

/* ---------- the cave map ---------- */
const CAVE_W=72,CAVE_H=22;
function buildCave(){
  const g=[...Array(CAVE_H)].map(()=>Array(CAVE_W).fill('#'));
  const inb=(x,y)=>x>0&&y>0&&x<CAVE_W-1&&y<CAVE_H-1;
  const carve=(pts,r,ch)=>{for(let i=0;i<pts.length-1;i++){const[ax,ay]=pts[i],[bx,by]=pts[i+1],L=Math.hypot(bx-ax,by-ay)||1;for(let s=0;s<=L;s+=.2){const x=ax+(bx-ax)*s/L,y=ay+(by-ay)*s/L;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const X=Math.round(x+dx),Y=Math.round(y+dy);if(inb(X,Y)&&Math.hypot(X-x,Y-y)<=r)g[Y][X]=ch}}}};
  carve([[35.5,20],[35.5,15]],1.1,'.');                                         // stairs down from the main entrance
  carve([[35,15],[27,14],[19,16],[11,13],[4,15]],1.6,'.');                     // Lower Cave
  carve([[36,15],[43,12],[50,13],[56,8],[63,6],[68,3]],1.5,'.');               // Upper Cave
  for(let y=0;y<CAVE_H;y++)for(let x=0;x<CAVE_W;x++){const c=g[y][x];if(c!=='.')continue;
    if(x<11)g[y][x]='d';                                                         // sand floor at the end of the Lower Cave
    else if(x>=44&&x<=51&&hash(x,y*3)<.55)g[y][x]='r';                           // rockpiles to scramble over
    else if(x>=54&&x<=55)g[y][x]='F';                                            // the 8-foot lava fall
    else if(Math.hypot(x-67.5,y-3)<1.6)g[y][x]='Y'}                              // skylight
  carve([[62,5],[58,3],[53,2]],.8,'c');                                         // a tight side crawl...
  carve([[53,2],[50,2]],1,'.');                                                  // ...to a little room
  g[CAVE_H-1][35]='E';g[CAVE_H-1][36]='E';
  // features on the tube walls, next to the passage
  const edge=(ch,x,y)=>{let best=null,bd=99;for(let yy=y-3;yy<=y+3;yy++)for(let xx=x-3;xx<=x+3;xx++){if(!inb(xx,yy)||g[yy][xx]!=='#')continue;const nb=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>'.dr'.includes(g[yy+b][xx+a]));const d=Math.hypot(xx-x,yy-y);if(nb&&d<bd){bd=d;best=[xx,yy]}}if(best)g[best[1]][best[0]]=ch};
  edge('X',38,17);edge('M',22,14);edge('L',14,12);edge('P',6,16);edge('T',61,8);edge('N',49,1);
  return g.map(r=>r.join(''));
}
SCN.apecave={name:'Ape Cave',kind:'cave',rows:buildCave(),floor:['#38332e','#322d29'],wall:'#151311',
  spots:{X:['Read the old sign','cSign'],M:['Look up at the Meatball','cMeat'],L:['Look at the lavacicles','cLava'],P:['Study the huge footprint','cPrint'],T:['Pick up the old lantern','cLantern'],F:['Climb the 8-foot lava fall','cClimb'],Y:['Stand in the skylight','cSky'],N:['Look at the bed of ferns','cNest']}};
const caveWalk=c=>c==='d'||c==='r'||c==='c'||c==='Y'||(c==='F'&&!!(S&&S.caveClimb===S.day));

/* ---------- things to do in there ---------- */
Object.assign(INTERIOR_ACTS,{
  cSign:()=>say('Ape Cave','A weathered Forest Service sign: "APE CAVE. Discovered 1947 by Lawrence Johnson. Explored in 1951 by the St. Helens Apes, a local scout and outdoors club. Lower Cave 3/4 mile, easy. Upper Cave 1 1/2 miles, rough. Bring two lights."\nSomebody scratched "AND A REAL ONE" under it.'),
  cMeat:()=>say('The Meatball','Wedged in a crack in the ceilin\' is a ball of lava the size of a truck tire. It floated down the tube when this was a river of fire, and got stuck here when it cooled. Two thousand years and it hasn\'t budged.\nYou walk under it a little faster anyway.'),
  cLava:()=>say('Lavacicles','Little drips of rock hang off the ceilin\' like icicles: lava that splashed and froze on its way past. Your lantern makes \'em glitter.'),
  cPrint:()=>{if(S.caveDay===S.day)return say('The footprint','Still there. Still seventeen inches. Still five toes. You already wrote it down today.');S.caveDay=S.day;S.ev++;xp('Tracking',15);sfx.goal();say('The footprint','Pressed in the sand at the dead end of the Lower Cave: a bare footprint, seventeen inches heel to toe. Five toes. Fresh as this mornin\'.\nSquatch sign +1.');if(S.ev>=5)award('evid5')},
  cLantern:()=>{if(S.caveLantern)return toast('Just a rusty nail where it hung.');S.caveLantern=1;give('Antique Lantern');sfx.goal();say('An old lantern','A rusty miner\'s carbide lamp tucked on a ledge, with initials scratched in the brass: L.J. 1947. Somebody left it a long time ago.\nIt\'d look good on a shelf. Or Darlene\'d buy it.')},
  cClimb:()=>{if(S.caveClimb===S.day)return toast('You already scrambled up. Go on through.');if(!useEnergy(8))return;S.caveClimb=S.day;xp('Outdoors',12);sfx.thud();say('The lava fall','An 8-foot wall of smooth old lava. You find a toe-hold, a hand-hold, a lot of cussin\', and you\'re up.\nThe Upper Cave goes on into the dark.')},
  cSky:()=>{if(!onceToday('skylight'))return toast('Daylight\'s still pourin\' in. Peaceful down here.');S.energy=Math.min(100,S.energy+15);xp('Outdoors',6);say('The skylight','A hole in the roof of the tube lets a shaft of daylight down onto the rocks. Ferns grow in it. Snow drifts down in winter. You stand in the light a minute and breathe. +15 energy.')},
  cNest:()=>{if(S.caveNest){return say('The bed of ferns','Ferns piled waist-deep, pressed flat in the middle by somethin\' heavy. A few long dark hairs. It smells like wet dog and woodsmoke.')}S.caveNest=1;S.ev+=2;xp('Tracking',40);award('evid5');sfx.goal();caveEyes=4;
    cutscene([{text:'Past the crawl is a little round room. In the middle, a bed of ferns, piled waist-deep and pressed flat by somethin\' big. Long dark hairs snagged on the rock. A pile of huckleberry stems.'},{text:'Somethin\' sleeps here. Not tonight, maybe. But it comes back.\nSquatch sign +2.'},{text:'Down the tube, way past the reach of your lantern, two eyes catch the light. Then they\'re gone.'}])}
});
ITEMS['Antique Lantern']=Object.assign(ITEMS['Antique Lantern']||{},{sell:60});
if(typeof HOME_ITEMS!=='undefined')HOME_ITEMS['Antique Lantern']={slot:'shelf',c:3};
let caveEyes=0;

/* ---------- drawing the cave ---------- */
function drawCaveTile(c,x,y,X0,Y0){
  const t=ts,r=mulberry(x*97+y*13+c.charCodeAt(0)),wall=()=>{ctx.fillStyle='#151311';ctx.fillRect(X0,Y0,t+1,t+1)};
  const rock=(px,py,s,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(X0+px*t,Y0+py*t,s*t,s*t*.7,0,0,6.283);ctx.fill()};
  switch(c){
    case'd':ctx.fillStyle='#6e6050';ctx.fillRect(X0,Y0,t+1,t+1);for(let i=0;i<5;i++){ctx.fillStyle='rgba(255,240,210,.08)';ctx.fillRect(X0+r()*t,Y0+r()*t,t*.12,t*.04)}break;
    case'r':for(let i=0;i<4;i++)rock(.2+r()*.6,.2+r()*.6,.14+r()*.12,['#3e3935','#4a443e','#2c2825'][i%3]);break;
    case'c':ctx.fillStyle='#24201d';ctx.fillRect(X0,Y0,t+1,t+1);break;
    case'F':ctx.fillStyle='#2a2522';ctx.fillRect(X0,Y0,t+1,t+1);ctx.fillStyle='#4a423c';ctx.fillRect(X0,Y0+t*.2,t+1,t*.25);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(X0,Y0+t*.45,t+1,t*.3);break;
    case'Y':ctx.fillStyle='#4a5a3a';ctx.fillRect(X0,Y0,t+1,t+1);for(let i=0;i<3;i++){ctx.strokeStyle='#5f8a3c';ctx.lineWidth=Math.max(1,t*.04);const fx=X0+(.2+r()*.6)*t,fy=Y0+(.4+r()*.5)*t;ctx.beginPath();ctx.moveTo(fx,fy);ctx.quadraticCurveTo(fx-t*.1,fy-t*.2,fx-t*.2,fy-t*.25);ctx.moveTo(fx,fy);ctx.quadraticCurveTo(fx+t*.1,fy-t*.2,fx+t*.2,fy-t*.25);ctx.stroke()}if(season()==='Winter'){ctx.fillStyle='rgba(240,244,250,.7)';ctx.fillRect(X0,Y0+t*.6,t+1,t*.4)}break;
    case'X':wall();ctx.fillStyle='#5a3a22';ctx.fillRect(X0+t*.15,Y0+t*.2,t*.7,t*.45);ctx.fillStyle='#e8dcb0';for(let i=0;i<3;i++)ctx.fillRect(X0+t*.22,Y0+t*(.28+i*.11),t*.56,t*.04);break;
    case'M':wall();ctx.fillStyle='#4a3e36';ctx.beginPath();ctx.arc(X0+t*.5,Y0+t*.55,t*.42,0,6.283);ctx.fill();ctx.fillStyle='rgba(255,220,180,.15)';ctx.beginPath();ctx.arc(X0+t*.38,Y0+t*.42,t*.15,0,6.283);ctx.fill();break;
    case'L':wall();ctx.fillStyle='#5a4a40';for(let i=0;i<6;i++){const lx=X0+(.1+i*.15)*t;ctx.beginPath();ctx.moveTo(lx,Y0+t*.55);ctx.lineTo(lx+t*.05,Y0+t*(.75+r()*.2));ctx.lineTo(lx+t*.1,Y0+t*.55);ctx.fill()}break;
    case'P':ctx.fillStyle='#6e6050';ctx.fillRect(X0,Y0,t+1,t+1);ctx.fillStyle='#3e352c';ctx.beginPath();ctx.ellipse(X0+t*.5,Y0+t*.55,t*.16,t*.36,.15,0,6.283);ctx.fill();for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(X0+t*(.36+i*.07),Y0+t*.16+Math.abs(i-1)*t*.02,t*.045,0,6.283);ctx.fill()}break;
    case'T':wall();ctx.fillStyle='#6a5a2a';ctx.fillRect(X0+t*.38,Y0+t*.35,t*.24,t*.32);ctx.fillStyle='#a8902a';ctx.fillRect(X0+t*.42,Y0+t*.28,t*.16,t*.1);break;
    case'N':wall();ctx.fillStyle='#3a5a2e';ctx.beginPath();ctx.ellipse(X0+t*.5,Y0+t*.6,t*.48,t*.32,0,0,6.283);ctx.fill();ctx.fillStyle='#2a3e22';ctx.beginPath();ctx.ellipse(X0+t*.5,Y0+t*.6,t*.25,t*.15,0,0,6.283);ctx.fill();break;
  }
}
// The cave is pitch dark except your lantern, the skylight and a little daylight at the entrance
function caveDark(sc,ox,oy,vw,vh){
  dctx.globalCompositeOperation='source-over';dctx.clearRect(0,0,vw,vh);dctx.fillStyle='rgba(3,3,6,.97)';dctx.fillRect(0,0,vw,vh);dctx.globalCompositeOperation='destination-out';
  const hole=(x,y,r,k)=>{const sx=x*ts+ox,sy=y*ts+oy,R=r*ts,g=dctx.createRadialGradient(sx,sy,0,sx,sy,R);g.addColorStop(0,`rgba(0,0,0,${k})`);g.addColorStop(.5,`rgba(0,0,0,${k*.7})`);g.addColorStop(1,'rgba(0,0,0,0)');dctx.fillStyle=g;dctx.fillRect(sx-R,sy-R,R*2,R*2)};
  hole(pl.x,pl.y-.3,Math.max(3,lightR(0)*.8)+Math.sin(T*7)*.08,.95);
  const rows=sc.rows;for(let y=0;y<rows.length;y++)for(let x=0;x<rows[0].length;x++){const c=rows[y][x];if(c==='Y')hole(x+.5,y+.5,2.2,.9);if(c==='E')hole(x+.5,y+.5,3,.6)}
  dctx.globalCompositeOperation='source-over';ctx.drawImage(dk,0,0);
  // skylight shaft
  for(let y=0;y<rows.length;y++)for(let x=0;x<rows[0].length;x++)if(rows[y][x]==='Y'){ctx.fillStyle='rgba(255,250,220,.05)';ctx.fillRect(x*ts+ox,y*ts+oy,ts,ts)}
  if(caveEyes>0){caveEyes-=1/60;if(Math.floor(T*1.3)%5!==0){const ex=60*ts+ox,ey=6.4*ts+oy;ctx.fillStyle='#ffa040';ctx.fillRect(ex,ey,Math.max(2,ts*.08),Math.max(1,ts*.05));ctx.fillRect(ex+ts*.18,ey,Math.max(2,ts*.08),Math.max(1,ts*.05))}}
}
