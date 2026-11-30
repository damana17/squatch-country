// The Wind River Saloon: the detail standard for rooms. Every object is a real thing, put there on purpose.
/* Big pieces (back bar, bar, stage) are painted whole, not tile by tile. 16 units per tile, 0,0 at the piece's top-left tile. */
const salRun=(sc,x,y)=>{const c=sc.rows[y][x];let n=0;while(sc.rows[y][x+n]===c)n++;return n};
const salWood={dk:'#2c1810',md:'#4a2a1a',lt:'#6e4228',hi:'#99633c',brass:'#c89a3c',brassHi:'#f0d078'};
// A bottle standing on yb. k: 0 whiskey (square), 1 wine (tall), 2 gin (slim), 3 rum (round), 4 jug
function salBottle(x,yb,k,col,lab){const w=[3,2.2,2,3,3.6][k],h=[7,8.6,7.6,6.4,6][k],n=[1.1,.9,.8,1,1.2][k],sh_=k===1?3.6:k===4?2:2.4;
  RR(col,x-w/2,yb-h+sh_,w,h-sh_,k===3||k===4?1.4:.5,.25);RR(col,x-n/2,yb-h,n,sh_+.8,.3,0);RR('#2a1a10',x-n/2,yb-h-.7,n,1,.2,0);
  RR('rgba(255,255,255,.4)',x-w/2+.4,yb-h+sh_+.5,.5,h-sh_-1.2,.2,0);if(lab){RR(lab,x-w/2+.2,yb-h+sh_+1.2,w-.4,(h-sh_)*.42,.1,0);LN('rgba(40,20,10,.6)',.25,[[x-w/2+.6,yb-h+sh_+2],[x+w/2-.6,yb-h+sh_+2]])}}
function salMug(x,y,full=1){E('rgba(0,0,0,.28)',x,y+.3,2.3,.8,0,0);E('#d8c090',x,y,2,.75,0,0);RR('rgba(226,236,236,.75)',x-1.5,y-4.4,3,4.4,.5,.2);if(full){RR('#d8962a',x-1.2,y-3.4*full,2.4,3.2*full,.3,0);RR('rgba(255,226,140,.6)',x-.9,y-3*full,.5,2.5*full,.2,0);E('#fff6e0',x,y-3.5*full,1.5,.7,0,0);E('#fffdf4',x-.5,y-3.9*full,.7,.5,0,0)}LN('rgba(226,236,236,.9)',.5,[[x+1.5,y-3.6],[x+2.5,y-3.2],[x+2.5,y-1.8],[x+1.5,y-1.2]]);LN('rgba(255,255,255,.7)',.25,[[x-.4,y-4],[x-.4,y-.6]])}
// A turned-leg stool with a leather seat, brass tacks and a foot ring. Seat center at (x,y).
function salStool(x,y){E('rgba(0,0,0,.3)',x,y+8.4,5,1.6,0,0);
  for(const[a,b]of[[-2.6,-4.2],[2.6,4.2]]){LN(salWood.dk,1.5,[[x+a,y+1],[x+b,y+8]]);LN(salWood.lt,.5,[[x+a-.3,y+1],[x+b-.3,y+8]]);E(salWood.md,x+(a+b)/2,y+4.2,1,.7,0,0)}
  LN(salWood.dk,1.3,[[x,y+1],[x,y+8.6]]);LN(salWood.brass,.8,[[x-3.4,y+5.6],[x,y+6.4],[x+3.4,y+5.6]]);LN(salWood.brassHi,.25,[[x-3.2,y+5.4],[x,y+6.1],[x+3.2,y+5.4]]);
  E(salWood.dk,x,y+1.4,4.9,2.3,0,0);RR('#6e1e18',x-4.7,y-.8,9.4,2,.6,0);E('#8a2a20',x,y-.8,4.7,2.2,0,.2);E('#a8402f',x-.6,y-1.3,3.4,1.3,0,0);E('rgba(255,210,180,.35)',x-1.4,y-1.7,1.5,.5,0,0);
  for(let i=0;i<9;i++){const a=.25+i/8*2.64;E(salWood.brassHi,x+Math.cos(a)*4.6,y+Math.sin(a)*2.1+.7,.28,.28,0,0)}}
function salChair(x,y,dir){// dir: -1 faces right (left of a table), 1 faces left
  E('rgba(0,0,0,.25)',x,y+7,3.6,1.2,0,0);for(const a of[-2.2,2.2])LN(salWood.dk,1,[[x+a,y+2],[x+a*1.1,y+7]]);E(salWood.lt,x,y+2,3.6,2,0,.3);E(salWood.hi,x-.4,y+1.6,2.4,1.1,0,0);const bx2=x+dir*2.9;LN(salWood.md,1.1,[[bx2,y+1.6],[bx2+dir*.8,y-6.4]]);LN(salWood.hi,.4,[[bx2-.2,y+1],[bx2+dir*.7,y-6]]);LN(salWood.md,1.2,[[bx2+dir*.6,y-6.2],[bx2-dir*.6,y-5.2]]);LN(salWood.md,.6,[[bx2+dir*.4,y-3.6],[bx2-dir*.8,y-2.6]])}
function salTable(cx,cy,rx,ry,top,o={}){E('rgba(0,0,0,.3)',cx,cy+9.4,rx*.9,ry*.5,0,0);RR(salWood.dk,cx-1.6,cy+1,3.2,7.4,.6);LN(salWood.dk,1.6,[[cx,cy+7.4],[cx-5,cy+9.4]]);LN(salWood.dk,1.6,[[cx,cy+7.4],[cx+5,cy+9.4]]);E(salWood.dk,cx,cy+1.5,rx,ry,0,0);E(salWood.lt,cx,cy,rx,ry,0,.3);E(top,cx,cy-.1,rx-1.3,ry-1,0,0);if(o.grain){for(const k of[-.5,-.15,.2,.55]){const hw=Math.sqrt(1-k*k)*(rx-2.2);LN('rgba(50,24,12,.35)',.3,[[cx-hw,cy+k*ry*.9],[cx+hw,cy+k*ry*.9]])}}}

const SAL_BACK=(x,y,r,sc)=>{const n=salRun(sc,x,y);if(sc.rows[y][x-1]==='B')return;const W_=n*16,t0=-15,led=3;
  // case and cornice
  RR(salWood.dk,0,t0,W_,30.5,.6,0);RR(salWood.md,1,t0+1,W_-2,28.6,.4,0);
  RR(salWood.lt,-1.4,t0-1.4,W_+2.8,3,.5,.3);RR(salWood.hi,-1.4,t0-1.4,W_+2.8,.7,.3,0);for(let i=2;i<W_-2;i+=3)RR(salWood.dk,i,t0+1.7,1.5,1.3,.1,0);
  const bays=[[4,W_*.31],[W_*.335,W_*.665],[W_*.69,W_-4]];
  bays.forEach(([a,b],i)=>{const mid=i===1,top=t0+(mid?6.6:4),bot=led-1.4;
    if(mid){RR(salWood.dk,a+3,t0+3.2,b-a-6,4,.6,0);RR('#1c0e08',a+4,t0+3.7,b-a-8,3,.4,0);baText('WIND RIVER SALOON',(a+b)/2,t0+5.2,b-a-12,2.7,salWood.brassHi);
      RR(salWood.brass,a+1.4,top+.8,b-a-2.8,bot-top-.6,.6,0);const g=pc.createLinearGradient(X(a),Y(top),X(b),Y(bot));g.addColorStop(0,'#5c7274');g.addColorStop(.45,'#9db2b0');g.addColorStop(.55,'#7f9694');g.addColorStop(1,'#4e6264');pc.fillStyle=g;pc.fillRect(X(a+2),Y(top+1.4),(b-a-4)*p,(bot-top-1.8)*p);
      // what the mirror sees: warm lamps, the window, the backs of bottles
      for(const q of[.22,.5,.78]){E('rgba(255,214,130,.55)',a+(b-a)*q,top+3.4,1.6,1.1,0,0);E('rgba(255,240,200,.9)',a+(b-a)*q,top+3.3,.6,.45,0,0)}PG('rgba(255,255,255,.22)',[[a+8,bot-.6],[a+16,top+1.6],[a+20,top+1.6],[a+12,bot-.6]],0);PG('rgba(255,255,255,.14)',[[a+23,bot-.6],[a+31,top+1.6],[a+32.6,top+1.6],[a+24.6,bot-.6]],0)}
    else{RR('#1e100a',a,top,b-a,bot-top,.4,0);const gl=pc.createLinearGradient(0,Y(top),0,Y(bot));gl.addColorStop(0,'rgba(255,190,100,.30)');gl.addColorStop(1,'rgba(255,190,100,.05)');pc.fillStyle=gl;pc.fillRect(X(a),Y(top),(b-a)*p,(bot-top)*p);
      // shelf of bottles, set out in groups the way a bar stocks them
      const set=i===0?[[0,'#8a4a1e','#e8d8b0'],[0,'#8a4a1e','#e8d8b0'],[0,'#a8641e','#2a2a2a'],[3,'#5a2a16','#d8a030'],[3,'#5a2a16','#d8a030'],[4,'#c8b48a','#7a2a20'],[1,'#1f4a2c','#f0e8d0'],[1,'#1f4a2c','#f0e8d0'],[1,'#4a1420','#f0e8d0']]:[[2,'#b8d4d8','#2a5a8a'],[2,'#b8d4d8','#2a5a8a'],[2,'#7ab08a','#f0f0e8'],[0,'#c88a2a','#f4ecd0'],[0,'#c88a2a','#f4ecd0'],[3,'#2a3a6a','#e8c860'],[1,'#3a1a10','#d8b060'],[4,'#8a5a30','#f0e8d0'],[0,'#6a2a14','#e8e0c8']];
      const st=(b-a-5)/(set.length-1);set.forEach(([k,c,l],j)=>salBottle(a+2.5+j*st,bot-.5,k,c,l));
      RR(salWood.lt,a,bot-.6,b-a,.9,.1,0);RR(salWood.hi,a,bot-.6,b-a,.3,0,0)}});
  // fluted columns between the bays
  for(const cx of[0,W_*.31,W_*.665,W_-4]){const w=cx===0||cx===W_-4?4:W_*.025;RR(salWood.lt,cx,t0+3,w,led-t0-3,.4,.2);for(let k=1;k<3;k++)LN(salWood.dk,.35,[[cx+w*k/3,t0+5],[cx+w*k/3,led-2]]);RR(salWood.hi,cx-.5,t0+3,w+1,1.2,.3,0);RR(salWood.hi,cx-.5,led-2.2,w+1,1.2,.3,0)}
  // work ledge and cabinet doors
  RR(salWood.hi,-1,led-.6,W_+2,2.4,.4,.25);RR('rgba(255,220,170,.5)',-1,led-.6,W_+2,.5,.2,0);
  const doors=Math.round(W_/24),dw=W_/doors;for(let i=0;i<doors;i++){RR(salWood.dk,i*dw+1,led+3,dw-2,9,.4,0);RR(salWood.lt,i*dw+1.8,led+3.8,dw-3.6,7.4,.4,0);RR(salWood.md,i*dw+3,led+5,dw-6,5,.3,0);LN(salWood.hi,.3,[[i*dw+3,led+5],[i*dw+dw-3,led+5]]);E(salWood.brassHi,i*dw+(i%2?3.2:dw-3.2),led+7.4,.55,.55,0,0)}
  // on the ledge: cash register, clean glasses on a towel, a lamp at each end
  const rx=W_*.5+14;RR('#7a5a20',rx,led-5.4,10,5,.5,.2);RR(salWood.brass,rx+.6,led-8,8.8,3.4,.8,.2);RR(salWood.brassHi,rx+1.4,led-7.4,7.2,.5,.2,0);RR('#f4f0e0',rx+2.4,led-10.4,5.2,2.6,.4,.2);baText('$4.00',rx+5,led-9.1,4.6,1.7,'#2a1a10');for(let i=0;i<4;i++)for(let j=0;j<2;j++)E('#f4ecd8',rx+1.8+i*2.1,led-3.9+j*1.6,.6,.5,0,0);
  RR('#e8e0cc',W_*.5-26,led-.9,20,1,.2,0);for(let i=0;i<7;i++){const gx=W_*.5-24.4+i*2.7;RR('rgba(220,236,236,.55)',gx-1,led-3.6,2,2.9,.25,.15);LN('rgba(255,255,255,.8)',.22,[[gx-.5,led-3.3],[gx-.5,led-1.2]])}for(let i=0;i<4;i++){const gx=W_*.5-20.4+i*2.7;RR('rgba(220,236,236,.6)',gx-1,led-6.3,2,2.8,.25,.15)}
  for(const lx of[W_*.31+9,W_*.665-9]){E(salWood.brass,lx,led-.7,1.8,.6,0,0);LN(salWood.brass,.6,[[lx,led-.8],[lx,led-5]]);RR('#2a6a48',lx-3,led-6.8,6,2,1,.2);RR('#4a9a6c',lx-2.6,led-6.6,5.2,.6,.3,0);E('rgba(255,236,170,.9)',lx,led-4.7,2.2,.5,0,0)}
};
const SAL_BAR=(x,y,r,sc)=>{const n=salRun(sc,x,y);if(sc.rows[y][x-1]==='K')return;const W_=n*16;
  E('rgba(0,0,0,.35)',W_/2,16.4,W_/2+2,1.8,0,0);
  // paneled front with a kick board
  RR(salWood.dk,0,3,W_+1,13,.8,0);const ps=Math.round(W_/19),pw=W_/ps;for(let i=0;i<ps;i++){RR(salWood.md,i*pw+.8,4.4,pw-1.2,8.8,.3,0);RR(salWood.lt,i*pw+2,5.4,pw-3.6,6.8,.3,0);RR(salWood.md,i*pw+3,6.3,pw-5.6,5,.3,0);LN(salWood.hi,.35,[[i*pw+2.2,5.5],[i*pw+pw-1.8,5.5]]);LN(salWood.dk,.4,[[i*pw+2.2,12.1],[i*pw+pw-1.8,12.1]]);RR(salWood.lt,i*pw-.6,4,1.4,10,.3,0);LN(salWood.hi,.25,[[i*pw-.3,4.2],[i*pw-.3,13.6]])}
  RR('#1c0e08',0,13.8,W_+1,2.4,.2,0);
  // brass foot rail on brackets
  for(let i=8;i<W_;i+=32){LN('#8a6420',.9,[[i,12.4],[i,15.4]])}LN('#7a5418',1.5,[[.6,15.2],[W_,15.2]]);LN(salWood.brass,1,[[.6,15],[W_,15]]);LN(salWood.brassHi,.35,[[.6,14.7],[W_,14.7]]);
  // the top: thick polished slab with a padded rail on the customer side
  RR(salWood.dk,-1.2,-2.2,W_+3,6.4,1.2,0);RR('#7c4a2c',-1,-2.6,W_+2.6,5.6,1.2,.3);const g=pc.createLinearGradient(0,Y(-2.6),0,Y(3));g.addColorStop(0,'rgba(255,206,150,.4)');g.addColorStop(.35,'rgba(255,206,150,.06)');g.addColorStop(1,'rgba(30,12,6,.35)');pc.fillStyle=g;pc.fillRect(X(-.6),Y(-2.4),(W_+1.8)*p,5.2*p);
  RR('#5c1a16',-1.2,2,W_+3,1.9,.9,.2);LN('rgba(255,190,170,.4)',.35,[[0,2.5],[W_+1,2.5]]);for(let i=2;i<W_;i+=4)E(salWood.brassHi,i,3.5,.26,.26,0,0);
  // the taps: a brass tower with four beers, over a drip tray
  const tx=W_*.46;RR('#3a3a3a',tx-9,-.3,18,2,.4,.2);for(let i=0;i<9;i++)LN('#8a8a8a',.25,[[tx-8+i*2,0],[tx-8+i*2,1.4]]);RR('#8a6420',tx-1.6,-6.6,3.2,6.6,.6,.2);RR(salWood.brassHi,tx-1,-6.4,.7,6,.3,0);RR('#8a6420',tx-8.6,-9.4,17.2,3.4,1.6,.2);RR(salWood.brass,tx-8.4,-9.4,16.8,2.6,1.3,0);RR(salWood.brassHi,tx-7.6,-9.1,15.2,.6,.3,0);E(salWood.brass,tx,-10.4,1.4,1.4);E(salWood.brassHi,tx-.4,-10.8,.4,.4,0,0);
  [['#a82a20','R'],['#e8c030','G'],['#2a5a8a','B'],['#2a6a3a','F']].forEach(([c,l],i)=>{const hx=tx-6.3+i*4.2;LN('#8a6420',.9,[[hx,-6.6],[hx,-4.6],[hx+.5,-3.6]]);LN(salWood.brassHi,.3,[[hx-.2,-6.4],[hx-.2,-4.6]]);PG(c,[[hx-1,-14.6],[hx+1,-14.6],[hx+.6,-9.2],[hx-.6,-9.2]],.25);LN('rgba(255,255,255,.5)',.3,[[hx-.5,-14],[hx-.3,-9.8]]);E('#f4ecd8',hx,-13,.7,.8,0,0);baText(l,hx,-13,1.4,1.2,'#2a1a10')});
  // Dusty's beer, and what's out for everybody
  salMug(W_*.735,.6,.55);
  {const px_=W_*.2;E('rgba(0,0,0,.25)',px_,.9,2.8,.8,0,0);E('#b08a5a',px_,.2,2.6,1.2,0,.2);E('#6a4424',px_,-.2,2.1,.8,0,0);for(const[a,b2]of[[-1.1,-.4],[0,-.7],[1,-.4],[.2,-.2]])E('#d8b070',px_+a,b2,.6,.4,.4,0)}
  {const jx=W_*.31;RR('rgba(214,232,232,.6)',jx-1.6,-4,3.2,4.6,.6,.2);RR('#6a9a5a',jx-1.2,-1.6,2.4,1.8,.2,0);RR('#7aa86a',jx-.8,-2.6,1.8,1.4,.2,0);RR('#f4ecd8',jx-1.4,-1,2.8,1.2,.1,0);baText('TIPS',jx,-.4,2.6,.95,'#7a2a20')}
  {const nx=W_*.93;RR('#c8ccd0',nx-1.6,-3.4,3.2,3.8,.3,.2);RR('#f8f4ea',nx-1.1,-4,2.2,2.6,.1,0)}
};
const SAL_STAGE=(x,y,r,sc)=>stvOnce(x,y,sc,4,2,(w,h)=>{
  E('rgba(0,0,0,.3)',32,33,34,2,0,0);RR(salWood.dk,-1,26,66,7,.4,0);for(let i=0;i<8;i++){RR(salWood.md,i*8.1,27,7.4,5.4,.2,0)}RR('#8a5c38',-1,-1,66,27.4,.6,.2);for(let j=0;j<6;j++){LN('rgba(44,22,12,.5)',.35,[[-1,3.4+j*4.5],[65,3.4+j*4.5]])}RR('#a8744a',-1,25,66,1.6,.3,0);for(let i=3;i<64;i+=6)E(salWood.brassHi,i,29.6,.7,.7,0,0);
  // rug, amp, mic, stool and a fiddle case
  RR('#6a1e24',18,8,30,13,1,.2);RR('#8a3038',19.4,9.2,27.2,10.6,.8,0);RR('#c89a4a',21,10.6,24,7.8,.6,0);RR('#7a2830',22,11.4,22,6.2,.5,0);for(let i=0;i<10;i++){LN('#c89a4a',.4,[[18,8.8+i*1.25],[16.8,8.8+i*1.25]]);LN('#c89a4a',.4,[[48,8.8+i*1.25],[49.2,8.8+i*1.25]])}
  RR('#1e1a18',2,0,12,12,.8,.2);RR('#3a322c',3,3.4,10,7.8,.4,0);for(let j=0;j<5;j++)for(let i=0;i<7;i++)E('#1e1a18',4+i*1.4,4.6+j*1.4,.35,.35,0,0);RR('#c8a860',3,1,10,1.7,.2,0);for(let i=0;i<4;i++)E('#2a2420',4.8+i*2.2,1.85,.5,.5,0,0);E('#ff4030',11.6,1.85,.4,.4,0,0);
  LN('#2a2a2a',.8,[[33,-12],[33,12]]);LN('#2a2a2a',.7,[[29.6,12.8],[33,11.6],[36.4,12.8]]);LN('#2a2a2a',.7,[[33,-12],[35.4,-13.4]]);E('#5a5a5a',36,-13.8,1.5,1.1,-.4,.3);
  PG('#2a1a14',[[52,16],[61,14],[62.4,17.6],[53.4,20]],.3);PG('#8a2a30',[[53.4,16.8],[60.4,15.2],[61.2,17],[54.2,18.8]],0);
  // string of bulbs along the wall
  const pts=[];for(let i=0;i<=16;i++)pts.push([i*4,-13+Math.sin(i/16*Math.PI*3)**2*3]);LN('#2a1a10',.4,pts);pts.forEach(([a,b2],i)=>{if(i%2)return;E(['#ffd060','#ff8a5a','#8ad0ff','#b0e08a'][(i/2)%4],a,b2+1.2,.8,1,0,0);E('rgba(255,220,140,.18)',a,b2+1.2,2.6,2.6,0,0)})});
Object.assign(SCN.bar_carson,{
  rows:["####################","#BBBBBBBBBBBB..yyyy#","#..............yyyy#","#KKKKKKKKKKKK......#","#s.s.s.s.s.s.......#","#..................#","#..TT....qq...PPP..#","#..TT....qq...PPP..#","#..................#","#J.....TT........SS#","#......TT..........#","#########EE#########"],
  fin:{floor:'plank',floorCol:['#86593a','#7c5134'],wall:'wainscot',wallCol:'#5c2e26',trim:'#2c1810',mat:'#3a2a22',
    decor:[['salsaw',13,0,2],['salframe',15,0,1]],glow:[[2.5,3.6,3.4],[6.5,3.6,3.6],[10.5,3.6,3.4],[10,6.6,3],[15.5,6.6,3.2],[4,6.8,2.6],[18,9.2,2.6,'255,130,60'],[16.8,2.4,3]],dim:.34},
  spots:{y:['Listen to Clem play','salfiddle'],q:['Sit in on a hand of cards ($5)','salcards'],S:['Warm up by the stove','fire']},
  npc:[{...SCN.bar_carson.npc[0],x:5.2,y:2.55},{...SCN.bar_carson.npc[1],x:9.5,y:4.62,d:'u',sit:1},{...SCN.bar_carson.npc[2],x:5.1,y:7.34,d:'l',sit:1},{x:17.3,y:2.3,d:'d',o:{shirt:'#5a4a2a',plaid:null,overalls:'#3a4a6a',hat:'cowboy',cap:'#8a6a42',beard:'#c8c8c8'},name:'Clem',act:'salfiddle'}],
  furn:{B:SAL_BACK,K:SAL_BAR,y:SAL_STAGE,s:()=>salStool(8,6),
    T:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{salChair(-1,14,-1);salTable(16,13,13,8.4,'#8a5a36',{grain:1});if(y===6){salMug(20.4,14.6,.6);E('#f8f4ea',13.4,14.6,2.6,1.3,0,.15);RR('#f4ecd8',11.8,12.6,4.4,3,.1,.15);LN('#5a5a5a',.25,[[12.4,13.6],[15.4,13.6]]);LN('#5a5a5a',.25,[[12.4,14.5],[14.6,14.5]])}E('#5a3a22',16.4,10.2,1.6,.9,0,.2);E('#ffd27a',16.4,8.4+Math.sin(T*7)*.15,.5,.9,0,0);RR('rgba(230,240,240,.4)',15.2,6.8,2.4,3.4,.6,0);salChair(33,14,1)}),
    q:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{salChair(-2,14,-1);salChair(34,14,1);salTable(16,14,15.6,10,'#1f5a3c');E('rgba(0,0,0,.12)',16,14,9,5.6,0,0);E('#1f5a3c',16,14,8.6,5.3,0,0);
      const card=(cx,cy,a,face)=>{const c=Math.cos(a),s=Math.sin(a),q=(u,v)=>[cx+u*c-v*s*.8,cy+u*s+v*c*.8];PG('#fbf8f0',[q(-1.3,-2),q(1.3,-2),q(1.3,2),q(-1.3,2)],.2);if(face)E(face,cx,cy,.6,.6,0,0);else PG('#8a2a30',[q(-.9,-1.5),q(.9,-1.5),q(.9,1.5),q(-.9,1.5)],0)};
      for(let i=0;i<5;i++)card(11+i*2.6,14,0,['#c8302a','#1a1a1a','#c8302a','#1a1a1a','#1a1a1a'][i]);for(const[a,b2,k]of[[5,12.6,.5],[6.6,11.8,.5],[25.4,12,-.5],[27,12.8,-.5],[14.8,19.6,0],[17,19.6,0]])card(a,b2,k,0);
      for(const[a,b2,c,k]of[[7.6,16.2,'#c8302a',4],[9.6,17,'#2a5a9a',3],[23.4,16.8,'#2a6a3a',5],[21,18,'#1a1a1a',2],[16,10.4,'#e8c030',3]])for(let i=0;i<k;i++){E(sh(c,-.3),a,b2-i*.5+.25,1.1,.6,0,0);E(c,a,b2-i*.5,1.1,.6,0,0);E('rgba(255,255,255,.5)',a,b2-i*.5,.5,.25,0,0)}
      E('#c8b488',26.6,18.4,1.4,.8,0,.2);LN('#f4f0e4',.4,[[26.2,18.2],[28,17.4]])}),
    J:(x,y)=>{E('rgba(0,0,0,.35)',8,15.4,7.4,1.4,0,0);RR('#4a1c12',1.4,-9,13.2,24.4,6,.3);RR('#8a3a1c',2.4,-8,11.2,22.6,5.2,0);const c=['#ff7a3a','#ffd060','#ff5a8a','#8ad0ff'],k=Math.floor(T*1.5)%4;for(let i=0;i<3;i++){pc.strokeStyle=c[(k+i)%4];pc.lineWidth=1.1*p;pc.beginPath();pc.arc(X(8),Y(-2),(5.6-i*1.2)*p,Math.PI,0);pc.stroke()}
      RR('#2a1410',3.8,-2,8.4,6,.4,0);E('#1a1a1a',8,1.4,3.2,1.4,0,0);E('#c8302a',8,1.4,1,.45,0,0);LN('#c8ccd0',.4,[[11,-.6],[8.6,1.2]]);RR('#f4ecd0',3.6,4.8,8.8,2.6,.2,0);for(let i=0;i<4;i++)RR('#8a3a1c',4+i*2.1,5.2,1.6,.5,.1,0),RR('#8a3a1c',4+i*2.1,6.3,1.6,.5,.1,0);RR(salWood.brass,3.4,8.2,9.2,5.4,.6,.2);for(let i=0;i<5;i++)LN('#5a3a14',.5,[[4.6+i*1.7,8.8],[4.6+i*1.7,13]]);for(const s of[2.2,13.8])LN(c[k],.8,[[s,-2],[s,12.6]])},
    S:crsStove}
});
Object.assign(ROOM_DECOR,{
  // Two-man crosscut saw, hung level on iron hooks
  salsaw:()=>{LN('#1a1a1a',.7,[[5,1],[5,4]]);LN('#1a1a1a',.7,[[27,1],[27,4]]);const pts=[[2.6,4]];for(let i=0;i<=26;i++){const x=2.6+i*1.03;pts.push([x,6.6+Math.sin(i/26*Math.PI)*2.2+(i%2?1:0)])}pts.push([29.4,4]);PG('#a8aeb2',pts,.25);LN('#dfe4e6',.35,[[3.4,4.5],[28.6,4.5]]);for(const x of[1.6,29]){RR('#8a5a30',x,.8,1.6,7.2,.7,.2);LN('#b8803e',.35,[[x+.5,1.4],[x+.5,7.2]])}},
  // Framed photograph: the last mill crew, 1934
  salframe:()=>{RR('#3a2014',1,0,14,11.4,.4,.2);RR(salWood.brass,1.8,.8,12.4,9.8,.2,0);RR('#d8c8a0',2.4,1.4,11.2,8.6,.1,0);PG('#8a7a5c',[[2.4,6],[6,3],[9,5],[13.6,2.4],[13.6,10],[2.4,10]],0);for(let i=0;i<6;i++){const x=3.8+i*1.75,h=i%2?.4:0;RR('#4a3c28',x-.6,5.6+h,1.2,3.4,.3,0);E('#c8b088',x,5.1+h,.55,.6,0,0);RR('#2e2416',x-.7,4.3+h,1.4,.5,.2,0)}RR('#f4ecd8',5.4,9.2,5.2,.9,.1,0)}
});
// Lamps hanging over the bar and the tables, drawn last because they're above everybody's head
SCN.bar_carson.over=(ox,oy)=>{for(const[x,y]of[[2.5,3],[6.5,3],[10.5,3],[15.5,6.3]]){bx=x*ts+ox;by=y*ts+oy;fl=false;fw=16;LN('#1a120c',.5,[[0,-40],[0,-25.4]]);RR(salWood.brass,-.9,-26,1.8,1.6,.3,0);PG('#1f5a3e',[[-1.4,-24.6],[1.4,-24.6],[5,-20.4],[-5,-20.4]],.3);PG('#3f8a64',[[-1,-24.4],[.2,-24.4],[-1.6,-20.8],[-4.4,-20.8]],0);E('rgba(255,240,190,.95)',0,-20.3,4.4,.9,0,0)}};
