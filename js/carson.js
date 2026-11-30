// Carson and Stabler: old timber town and Forest Service outpost. Also the Carson hatchery and the Wind River camp hosts.
/* ---------- outsides (see js/bldg-art.js) ---------- */
// Carson's shared bits: a raised boardwalk and porch posts
const crsWalk=(u,x0=-3,x1=0)=>{RR('#7a5a3a',x0,u.B-2.4,u.W-x0+x1+0,2.6,.3);const s=[];for(let x=x0+3;x<u.W+x1;x+=4)s.push([x,u.B-2.4,x,u.B]);baLines('#4a3420',.4,s)};
const crsPost=(x,y0,y1,c='#6a4a2a')=>{RR(c,x-1.1,y0,2.2,y1-y0,.3);LN(c,1,[[x,y0+5],[x+4,y0+.6]]);LN(c,1,[[x,y0+5],[x-4,y0+.6]])};
Object.assign(BLDG_ART,{
  // Curvy false front, upstairs balcony and batwing doors
  crs_saloon:u=>{const{W:w,B}=u,wall='#8a5a34',red='#7a2420',cr='#e8d8b0';
    baBatten(0,2,w,B-2,wall,3.4);PG(sh(wall,.08),[[0,4],[0,-10],[12,-10],[18,-18],[w/2-8,-18],[w/2,-23],[w/2+8,-18],[w-18,-18],[w-12,-10],[w,-10],[w,4]]);LN(cr,1.4,[[0,-10],[12,-10],[18,-18],[w/2-8,-18],[w/2,-23],[w/2+8,-18],[w-18,-18],[w-12,-10],[w,-10]]);
    baSnow(u,[[0,-10.4],[12,-10.4],[18,-18.4],[w/2,-23],[w-18,-18.4],[w-12,-10.4],[w,-10.4]],1.8);
    baText('WIND RIVER',w/2,-11.6,w-34,6,red);baText('SALOON',w/2,-3.4,w-20,9,red);
    for(const x of[8,24,48,64])baWin(u,x-1,6,9,12,{trim:cr,rows:2,arch:0});
    RR('#5a3a22',-3,24,w+6,2.2,.3);baRail('#6a4a2a',-1,w+1,18,6);RR('rgba(0,0,0,.2)',0,26.2,w,4,0,0);for(const x of[-1,20,w-20,w+1])crsPost(x,26,B-2);
    baWin(u,5,33,15,12,{trim:cr,mull:2});baWin(u,w-20,33,15,12,{trim:cr,mull:2});baNeon(u,[[w-17,41],[w-14,36],[w-11,41],[w-8,36]],'#ffb040',.7);baText('BEER',12.5,39,11,4.4,u.night?'#ff6a5a':'#b8302a');
    RR('#2a1a10',w/2-8,32,16,B-34,.3);RR(u.night?'#ffc860':'#5a3a22',w/2-7,33,14,B-36,.2,0);for(const s of[-1,1]){PG(red,[[w/2+s*.4,40],[w/2+s*7.4,38],[w/2+s*7.4,50],[w/2+s*.4,50]]);baLines(sh(red,-.3),.5,[[w/2+s*1.4,42,w/2+s*6.4,41],[w/2+s*1.4,45,w/2+s*6.4,44.6],[w/2+s*1.4,48,w/2+s*6.4,48]])}
    crsWalk(u);LN('#5a3a22',1.4,[[1,B-9],[18,B-9]]);LN('#5a3a22',1.2,[[3,B-9],[3,B]]);LN('#5a3a22',1.2,[[16,B-9],[16,B]]);RR('#7a4a2a',w-14,B-10,7,9,2);baLines('#3a3a3a',.7,[[w-14,B-7.6,w-7,B-7.6],[w-14,B-3.4,w-7,B-3.4]]);E('#d8a860',w-10,-21.5,0.1,0.1,0,0)},
  // Old shingled spa hotel with a steaming bathhouse and cedar tubs out front
  crs_springs:u=>{const{W:w,B}=u,wall='#8a6248',cr='#efe4cc',rf='#4a3a34';
    const st=(x,y,n=3)=>{for(let i=0;i<n;i++){const t=(T*.35+i/n+x*.07)%1;E(`rgba(245,248,248,${.5*(1-t)})`,x+Math.sin(T*.8+i*2+x)*2,y-t*18,2+t*4,1.6+t*3,0,0)}};
    baShingle([[-1,B],[-1,16],[60,16],[60,B]],wall);baShingle([[-5,18],[8,-6],[52,-6],[64,18]],rf);baSnow(u,[[-5,18],[8,-6],[52,-6],[64,18]],2.8);
    baClap(22,-20,16,15,cr);for(const x of[24.6,32])baWin(u,x,-16,4,8,{trim:cr,mull:1,arch:1});PG(rf,[[18,-19],[30,-28],[42,-19]]);baSnow(u,[[18,-19],[30,-28],[42,-19]],1.6);
    for(const x of[5,18,34,47])baWin(u,x,21,8,11,{trim:cr,shut:'#4a6a5a'});
    baStone(60,26,38,B-26,'#a8a094',7);PG(rf,[[57,28],[79,8],[101,28]]);baSnow(u,[[57,28],[79,8],[101,28]],2.4);RR(cr,73,12.4,12,7,.4);baLines('#6a5a4a',.7,[[74,14,84,14],[74,16,84,16],[74,18,84,18]]);st(79,10,4);
    baText('BATHHOUSE',79,32,32,4.6,'#4a2a1a');for(const x of[65,76,87])baWin(u,x,40,7,10,{trim:cr,arch:1,mull:1,glass:u.night?'#ffd97a':'#cfe0dc'});LN('#8a6a3a',1.6,[[61,B-8],[97,B-8],[97,44]]);LN('#8a6a3a',1.4,[[70,B-8],[70,B-14]]);E('#b8302a',70,B-15,1.8,1.8);
    // veranda
    RR(cr,-4,38,66,2.6,.3);RR('rgba(0,0,0,.2)',-2,40.6,62,4,0,0);baSign('HOT SPRINGS RESORT',3,36,54,7,'#5a2a1a',{trim:cr});for(const x of[-2,14,60])crsPost(x,44,B-2,cr);
    baWin(u,4,48,12,14,{trim:cr,mull:2});baDoor(u,w/2,12,22,'#4a6a5a',{glass:true,trim:cr,up:0});baWin(u,24,48,13,14,{trim:cr,mull:2,box:'#5a3a22'});crsWalk(u,-4,-34);
    for(const x of[67,86]){RR('#8a5a34',x-6,B-11,13,10,1.4);baLines('#5a3a22',.5,[[x-3,B-10,x-3,B-2],[x,B-10,x,B-2],[x+3,B-10,x+3,B-2]]);baLines('#3a3a3a',.8,[[x-6,B-8,x+7,B-8],[x-6,B-3,x+7,B-3]]);E('#8ac0c8',x+.5,B-11,5.8,1.8);st(x,B-12)}},
  // General store: stepped false front, deep porch, elk antlers, pop signs
  crs_store:u=>{const{W:w,B}=u,wall='#a8743a',red='#8a2e22',cr='#f0e2bc';
    baClap(0,14,w,B-14,wall,3);baClap(0,-8,w,24,sh(wall,.1),3);RR(cr,-1,-10,14,2.4,.2);RR(cr,w-13,-10,14,2.4,.2);baClap(12,-18,w-24,12,sh(wall,.1),3);RR(cr,11,-20,w-22,2.4,.2);baSnow(u,[[11,-20],[w-11,-20]],1.8);baSnow(u,[[-1,-10],[12,-10]],1.6);
    RR(red,8,-9,w-16,14,.8);RR(cr,8.8,-8.2,w-17.6,.8,0,0);baText('CARSON STORE',w/2,-3,w-26,9,cr);baText('DRY GOODS  GROCERIES  BAIT',w/2,9.4,w-20,4.4,cr);
    E('#e8dcc0',w/2,-15,2,2.4);LN('#e8dcc0',1.2,[[w/2-1,-16],[w/2-8,-21],[w/2-12,-27]]);LN('#e8dcc0',1.2,[[w/2+1,-16],[w/2+8,-21],[w/2+12,-27]]);for(const s of[-1,1]){LN('#e8dcc0',.9,[[w/2+s*8,-21],[w/2+s*6,-26]]);LN('#e8dcc0',.9,[[w/2+s*10,-24],[w/2+s*15,-25]])}
    for(const x of[6,22,66,82])baWin(u,x-1,16,9,10,{trim:cr,rows:2});
    PG('#5a4a3a',[[-5,38],[3,29],[w-3,29],[w+5,38]]);baSnow(u,[[-5,38],[3,29],[w-3,29],[w+5,38]],2.2);RR('rgba(0,0,0,.22)',0,38,w,5,0,0);for(const x of[-2,24,w-24,w+2])crsPost(x,38,B-2);
    baWin(u,6,46,26,16,{trim:cr,mull:3,rows:2});baWin(u,w-32,46,26,16,{trim:cr,mull:3,rows:2});
    for(const[x,c]of[[9,'#e8c030'],[14,'#c8402a'],[20,'#3a6a8a'],[25,'#8a6a42']]){RR(c,x,56,4,5,.6)}
    baDoor(u,w/2,13,23,red,{glass:true,trim:cr});E('#c8302a',w/2-13,52,4,4);baText('POP',w/2-13,52,6,3,'#fff');RR('#3a6a44',w/2+9.4,48,8,9,.5);baText('WORMS',w/2+13.4,52.4,7,2.4,'#f0e2bc');
    crsWalk(u);for(const x of[5,12]){RR('#7a4a2a',x,B-11,6.4,9,2);baLines('#3a3a3a',.6,[[x,B-8.6,x+6.4,B-8.6],[x,B-4.4,x+6.4,B-4.4]])}RR('#8a6038',w-24,B-8,18,1.6,.3);RR('#8a6038',w-24,B-13,18,1.4,.3);LN('#6a4424',1,[[w-23,B-13],[w-23,B-2]]);LN('#6a4424',1,[[w-7,B-13],[w-7,B-2]])},
  // Little honor-system gas shack with a hip-roof drive-through
  crs_gas:u=>{const{W:w,B}=u,wall='#c8b890',gr='#3f6a5a';
    baBatten(8,20,w-16,B-20,wall,3);PG('#5a3a2a',[[-5,22],[8,6],[w-8,6],[w+5,22]]);baLines('#3a2418',.4,[[0,17,w,17],[4,12,w-4,12]]);baSnow(u,[[-5,22],[8,6],[w-8,6],[w+5,22]],2.6);
    LN('#4a3a2a',1,[[16,6],[16,-4]]);LN('#4a3a2a',1,[[w-16,6],[w-16,-4]]);RR('#b8322a',8,-16,w-16,15,1);RR('#f4ecd8',9.4,-14.6,w-18.8,12.2,.6,0);baText('GAS',w/2,-8.4,w-26,11,'#b8322a');baSnow(u,[[8,-16],[w-8,-16]],1.4);
    for(const x of[-2,w+2]){PG('#8a8074',[[x-2.4,B],[x-1.6,B-12],[x+1.6,B-12],[x+2.4,B]]);RR('#6a4a2a',x-1.1,22,2.2,B-34,.3)}
    baWin(u,12,30,12,12,{trim:gr,mull:2,rows:2});baDoor(u,w/2,10,22,gr,{glass:true,trim:'#e8dcc0'});baWin(u,w-24,30,12,12,{trim:gr});
    // the cat in the window
    E('#e08a3a',w-18,40,3,2.2,0,0);E('#e08a3a',w-15.6,37,1.8,1.7,0,0);PG('#e08a3a',[[w-17,36.4],[w-16.6,34.4],[w-15.6,36]],0);PG('#e08a3a',[[w-15.2,36],[w-14.6,34.4],[w-14,36.4]],0);
    RR('#f4ecd8',10,45,15,5,.3);baText('HONOR SYSTEM',17.5,47.6,13,2.6,'#b8322a');for(let i=0;i<2;i++)E('#26262a',13,B-2-i*2.6,4,1.8);E('#d8c8a0',w-14,B-4,4.6,4.6);E(wall,w-14,B-4,2.4,2.4,0,0);RR('#e8e0d0',w-16,B-8,0.1,0.1,0,0)},
  // Brown-and-green ranger station on a stone base, with a fire danger dial
  crs_fs:u=>{const{W:w,B}=u,wall='#5a4230',gr='#2f5a3a',cr='#e0d0a0';
    baClap(0,22,w,B-22,wall,3.4);baStone(0,B-18,w,18,'#8a8478',13);baShingle([[-6,26],[14,-4],[w-14,-4],[w+6,26]],'#3a4a38');baSnow(u,[[-6,26],[14,-4],[w-14,-4],[w+6,26]],3);
    PG(wall,[[w/2-24,26],[w/2,0],[w/2+24,26]]);PG('#3a4a38',[[w/2-28,28],[w/2,-5],[w/2+28,28],[w/2+24,30],[w/2,1],[w/2-24,30]]);baSnow(u,[[w/2-28,28],[w/2,-5],[w/2+28,28]],2.4);
    PG(gr,[[w/2-8,8],[w/2+8,8],[w/2+7,18],[w/2,23],[w/2-7,18]]);PG(cr,[[w/2-6.4,9.6],[w/2+6.4,9.6],[w/2+5.6,17.4],[w/2,21],[w/2-5.6,17.4]],0);PG(gr,[[w/2,10.6],[w/2+3.4,16],[w/2-3.4,16]],0);RR('#5a3a22',w/2-.7,16,1.4,2.8,0,0);
    for(const x of[7,24,w-37,w-20])baWin(u,x,34,12,15,{trim:gr,mull:2,rows:3});
    baSign('FOREST SERVICE',w/2-25,31,50,8,'#3a2a1a',{trim:gr,col:cr});
    for(const x of[w/2-13,w/2+13]){RR('#6a4a30',x-2,40,4,B-52,.6);baStone(x-3.4,B-12,6.8,12,'#8a8478',x)}baDoor(u,w/2,13,24,gr,{glass:true,trim:cr});RR('#9a9488',w/2-12,B-2,24,2,.3);
    // fire danger dial: needle follows the season
    LN('#5a3a22',1.2,[[11,B],[11,B-14]]);LN('#5a3a22',1.2,[[25,B],[25,B-14]]);RR('#5a3a22',7,B-27,22,14,.8);const cs=['#4a9a4a','#4a7ac8','#e8d040','#e8902a','#c8302a'],cx=18,cy=B-15;for(let i=0;i<5;i++){const a=Math.PI+i*Math.PI/5;PG(cs[i],[[cx,cy],[cx+Math.cos(a)*8.6,cy+Math.sin(a)*8.6],[cx+Math.cos(a+Math.PI/5)*8.6,cy+Math.sin(a+Math.PI/5)*8.6]],0)}const lvl={Spring:1,Summer:3.6,Fall:2.6,Winter:.4}[season()]||1,an=Math.PI+lvl/5*Math.PI+.2;LN('#1a1a1a',1,[[cx,cy],[cx+Math.cos(an)*7.4,cy+Math.sin(an)*7.4]]);
    baFlag(w-8,B,64);baBush(u,w-18,B,3.6,'#3a6a3a');baBush(u,w-26,B,3,'#4a7a3a')},
  // White false-front post office with a clock, flag and blue mailbox
  crs_po:u=>{const{W:w,B}=u,wh='#eee8d8',bl='#2a4a6a';
    baClap(0,20,w,B-20,wh,2.8);baClap(6,-8,w-12,30,sh(wh,-.05),2.8);RR(bl,4,-11,w-8,3,.3);RR(bl,-1,19,w+2,2.6,.3);PG(wh,[[w/2-18,-11],[w/2,-22],[w/2+18,-11]]);LN(bl,1.2,[[w/2-18,-11],[w/2,-22],[w/2+18,-11]]);baSnow(u,[[w/2-18,-11],[w/2,-22],[w/2+18,-11]],1.8);baSnow(u,[[4,-11],[w/2-18,-11]],1.4);baSnow(u,[[w/2+18,-11],[w-4,-11]],1.4);
    E(bl,w/2,-.6,7,7);E('#f8f4e8',w/2,-.6,5.8,5.8,0,0);{const t=S?S.time/60:9;LN('#1a1a1a',.9,[[w/2,-.6],[w/2+Math.sin(t/12*6.283)*3,-.6-Math.cos(t/12*6.283)*3]]);LN('#1a1a1a',.6,[[w/2,-.6],[w/2+Math.sin(t*6.283)*4.6,-.6-Math.cos(t*6.283)*4.6]])}
    baSign('POST OFFICE',14,8,w-28,9,bl,{trim:'#c8a040'});baText('CARSON, WASHINGTON',w/2,24,w-30,3.8,bl);
    baWin(u,7,31,18,24,{trim:bl,mull:3,rows:3});baWin(u,w-25,31,18,24,{trim:bl,mull:3,rows:3});baAwning(3,28,26,6,bl,'#f4f0e4',6);baAwning(w-29,28,26,6,bl,'#f4f0e4',6);
    RR(bl,w/2-11,34,22,2.4,.3);baDoor(u,w/2,15,28,bl,{dbl:1,glass:true,full:1,trim:'#f8f4e8'});RR('#c8a040',w-27,60,6,4,.4);baText('MAIL',w-24,62,5,2,'#3a2a1a');
    crsWalk(u);RR('#2a5aa8',4,B-15,9,11,3);RR('#2a5aa8',4,B-11,9,8,.4);RR('#f4f0e4',5.6,B-12,6,1,.2,0);LN('#2a3a5a',1.2,[[5.4,B-3],[5.4,B]]);LN('#2a3a5a',1.2,[[11.6,B-3],[11.6,B]]);baFlag(w-3,B,58)},
  // Tall white farmhouse with a red door and a wagon wheel
  crs_farm:u=>{const{W:w,B}=u,wh='#efe9da';
    baClap(8,0,w-16,B,wh,2.6);baShingle([[2,4],[w/2,-22],[w-2,4]],'#7a3a2e');baSnow(u,[[2,4],[w/2,-22],[w-2,4]],2.6);PG(wh,[[14,3],[w/2,-14],[w-14,3]]);baWin(u,w/2-4,-8,8,8,{trim:'#8a8478'});for(const x of[14,w/2-4.5,w-23])baWin(u,x,9,9,11,{trim:'#8a8478',rows:2});
    PG('#5a4a3a',[[-2,32],[6,25],[w-6,25],[w+2,32]]);baSnow(u,[[6,25],[w-6,25]],1.8);for(const x of[2,22,42,62])crsPost(x,32,B-2,'#f4f0e4');baWin(u,12,37,10,13,{trim:'#8a8478'});baWin(u,w-22,37,10,13,{trim:'#8a8478'});baDoor(u,w/2,10,21,'#a8302a',{});crsWalk(u,0);
    E('#6a4424',8,B-6,6,6);E(wh,8,B-6,4.4,4.4,0,0);for(let i=0;i<4;i++){const q=i*Math.PI/4;LN('#6a4424',.9,[[8-Math.cos(q)*5,B-6-Math.sin(q)*5],[8+Math.cos(q)*5,B-6+Math.sin(q)*5]])}baChimney(u,w-20,-14,5,12,'#8a5a44')},
  // Steep A-frame with a deck
  crs_aframe:u=>{const{W:w,B}=u,c=w/2;
    PG('#a8784a',[[6,B],[c,-18],[w-6,B]]);baLines('#8a5c34',.5,[[c-18,20,c+18,20],[c-12,6,c+12,6]]);PG(u.glow,[[c-13,18],[c,-8],[c+13,18]],0);baLines('#5a3820',1,[[c,-8,c,18],[c-7,5,c+7,5]]);
    PG('#4a5a44',[[-4,B],[c,-25],[c,-17],[4,B]]);PG(sh('#4a5a44',-.15),[[w+4,B],[c,-25],[c,-17],[w-4,B]]);baSnow(u,[[-2,B-6],[c,-25],[w+2,B-6]],3);for(let i=0;i<5;i++)E('#6a8a4a',6+i*4.6,B-14-i*14,1.8,1.2,0,0);
    RR('#6a4424',14,22,w-28,2,.3);baRail('#6a4424',15,w-15,16,6);baWin(u,c-18,32,9,12,{trim:'#e8dcc0'});baWin(u,c+9,32,9,12,{trim:'#e8dcc0'});baDoor(u,c,11,22,'#c8702a',{glass:true,trim:'#e8dcc0'});RR('#8a6a42',2,B-2,w-4,2.2,.3)},
  // Shake-sided cabin buried in firewood
  crs_wood:u=>{const{W:w,B}=u,wall='#9a7a54';
    baShingle([[3,B],[3,22],[w-3,22],[w-3,B]],wall);baShingle([[-5,25],[10,0],[w-10,0],[w+5,25]],'#5a5046');baSnow(u,[[-5,25],[10,0],[w-10,0],[w+5,25]],3);baChimney(u,10,-12,7,18,'#8a8074');
    PG('#5a5046',[[w/2-12,26],[w/2,14],[w/2+12,26]]);baDoor(u,w/2,11,24,'#3a5a4a',{});baWin(u,w-19,30,12,11,{trim:'#e8dcc0',mull:2,box:'#5a3a22'});
    for(let j=0;j<6;j++)for(let i=0;i<5-(j>3?1:0);i++){E(['#b88a52','#a87a44','#c89a62'][(i+j)%3],4.6+i*4.2+(j%2)*2,B-2.4-j*4,2.2,2);E('#8a5c34',4.6+i*4.2+(j%2)*2,B-2.4-j*4,.8,.8,0,0)}RR('#8a8a8a',w-12,B-6,9,5,1);LN('#6a4424',1.1,[[w-10,B-6],[w-4,B-17]]);PG('#9aa0a4',[[w-6,B-19],[w-1,B-17],[w-4,B-14]]);E('#8a5c34',w-8,B-1,5,1.8)},
  // Double-wide with a satellite dish, a deck and too many gnomes
  crs_trailer:u=>{const{W:w,B}=u;
    RR('#e2ddd0',-3,20,w+6,B-28,1);baLines('#c8c2b2',.5,[[-3,26,w+3,26],[-3,32,w+3,32],[-3,38,w+3,38],[-3,44,w+3,44]]);RR('#3a7a8a',-3,34,w+6,3.4,0,0);RR('#8a8a86',-4,16.6,w+8,4.4,1.4);baSnow(u,[[-4,16.6],[w+4,16.6]],2.2);const s=[];for(let x=-2;x<w+3;x+=3)s.push([x,B-8,x,B]);baLines('#a89a80',1.6,s,.9);
    baWin(u,4,26,14,8,{trim:'#f8f8f4',mull:2,shut:'#3a7a8a'});baWin(u,w-19,26,14,8,{trim:'#f8f8f4',mull:2,shut:'#3a7a8a'});baDoor(u,w/2,10,20,'#f0ece0',{glass:true,trim:'#8a8a86',up:5});RR('#8a6a42',w/2-12,B-6,24,2.4,.3);RR('#8a6a42',w/2-8,B-3,16,3,.3);
    LN('#8a8a8a',1,[[w-8,16],[w-8,8]]);E('#c8ccd0',w-7,6,5,4.4,-.5);E('#8a8a8a',w-7,6,1,1,0,0);LN('#8a8a8a',.6,[[w-7,6],[w-11,3]]);
    for(const[x,c]of[[4,'#c8302a'],[11,'#2a6ad8'],[w-12,'#5a9a3a'],[w-5,'#e8c030']]){E('#e3b08a',x,B-5,1.5,1.5);PG(c,[[x-1.8,B-5.8],[x,B-11],[x+1.8,B-5.8]]);RR(c,x-1.6,B-4,3.2,4,1);E('#f4f0e8',x,B-3.6,1.2,1.4,0,0)}},
  // Retired logger's place: big saw blades, a spar pole and a chainsaw bear
  crs_logger:u=>{const{W:w,B}=u,wall='#7a6a52',rd='#a83a2a';
    baBatten(2,20,w-4,B-20,wall,4);PG('#6a3028',[[-4,22],[w*.36,2],[w+4,22]]);baSnow(u,[[-4,22],[w*.36,2],[w+4,22]],2.6);LN('#8a6a42',2,[[w-5,B],[w-5,-20]]);LN('#3a3a3a',.5,[[w-5,-19],[w*.4,4]]);LN('#3a3a3a',.5,[[w-5,-19],[w+6,24]]);RR('#3a3a3a',w-7,-16,4,3,.8);
    E('#b8bcc0',w*.36,14,6,6);for(let i=0;i<14;i++){const q=i/14*6.283;PG('#b8bcc0',[[w*.36+Math.cos(q)*5.6,14+Math.sin(q)*5.6],[w*.36+Math.cos(q+.16)*7.2,14+Math.sin(q+.16)*7.2],[w*.36+Math.cos(q+.3)*5.6,14+Math.sin(q+.3)*5.6]],0)}E('#3a3a3a',w*.36,14,1,1,0,0);
    baWin(u,6,28,13,12,{trim:rd,mull:2});baWin(u,w-20,28,11,12,{trim:rd});baDoor(u,w/2,11,22,rd,{});RR('#9aa0a4',6,44,18,3,.4);PG('#9aa0a4',Array.from({length:9},(_,i)=>[6+i*2.25,47+(i%2)*1.6]).concat([[24,46],[6,46]]),0);
    E('#5a3a22',w-15,B-5,4,5);E('#5a3a22',w-15,B-13,3.2,3.2);E('#5a3a22',w-17.4,B-15.4,1.2,1.2);E('#5a3a22',w-12.6,B-15.4,1.2,1.2);E('#c8a070',w-15,B-12,1.6,1.2,0,0);E('#1a1a1a',w-16,B-13.6,.4,.4,0,0);E('#1a1a1a',w-14,B-13.6,.4,.4,0,0);RR('#8a6a42',w-20,B-2,10,2.4,.6)},
  // Mossy river cabin going back to the forest
  crs_moss:u=>{const{W:w,B}=u,wall='#6a5a48';
    baClap(3,22,w-6,B-22,wall,3.2);baShingle([[-5,27],[6,2],[w-6,6],[w+5,27]],'#4a5a3a');for(let i=0;i<26;i++)E(['#5e8e30','#6a9a3a','#4e7a2a'][i%3],9+((i*17)%46),8+((i*11)%17),2.6,1.5,0,0);baSnow(u,[[-5,27],[6,2],[w-6,6],[w+5,27]],3);
    for(const x of[14,40]){LN('#4a3424',1.2,[[x,6],[x,-3]]);PG('#3a6a3a',[[x-4,0],[x,-12],[x+4,0]]);PG('#3a6a3a',[[x-3,-5],[x,-15],[x+3,-5]])}
    baWin(u,8,31,12,12,{trim:'#8a9a6a',mull:2,rows:2});baWin(u,w-20,31,12,12,{trim:'#8a9a6a',mull:2,rows:2});baDoor(u,w/2,11,23,'#4a6a6a',{arch:1,trim:'#8a9a6a'});if(!u.snow)for(let i=0;i<9;i++){const x=5+i*7;LN('#4a7a3a',.7,[[x,27],[x+Math.sin(i)*2,33+(i%3)*2]])}
    for(const x of[6,13,w-13,w-6]){E('#d8c8a8',x,B-2,1.2,2);E(x%2?'#c8402a':'#b87a4a',x,B-4,2.6,1.5);E('#f4f0e4',x-.6,B-4.4,.5,.4,0,0)}RR('#8a8074',w/2-8,B-1.6,16,2,.6)},
  // Carson National Fish Hatchery: long CCC building with a salmon mural
  crs_hatch:u=>{const{W:w,B}=u,wall='#d8dccc',gr='#3f6a4a';
    baClap(0,18,w,B-18,wall,2.8);baStone(0,B-10,w,10,'#8a8a82',17);baShingle([[-5,21],[6,2],[w-6,2],[w+5,21]],gr);baSnow(u,[[-5,21],[6,2],[w-6,2],[w+5,21]],3);
    RR(wall,w/2-9,-12,18,14,.4);baLines(gr,.7,[[w/2-7,-9,w/2+7,-9],[w/2-7,-6.6,w/2+7,-6.6],[w/2-7,-4.2,w/2+7,-4.2]]);PG(gr,[[w/2-13,-11],[w/2,-20],[w/2+13,-11]]);baSnow(u,[[w/2-13,-11],[w/2,-20],[w/2+13,-11]],1.6);LN('#5a5a5a',.8,[[w/2,-20],[w/2,-25]]);{const q=Math.sin(T*.5)>0?1:-1;E('#c86a5a',w/2,-26,5,1.6);PG('#c86a5a',[[w/2-4*q,-26],[w/2-7.4*q,-28.4],[w/2-7.4*q,-23.6]],0)}
    baSign('FISH HATCHERY',w/2-28,21.4,56,8,gr,{trim:'#e8dcc0'});
    // mural
    RR('#5a9ab0',4,32,32,14,.6);LN('#8ac0d0',.8,[[6,42],[14,40],[22,42],[34,40]]);E('#c8605a',18,38,9,2.8,-.12);PG('#c8605a',[[26,37],[31,33.6],[31,40.6]],0);E('#e8a090',17,39.2,6,1,-.12,0);E('#1a1a1a',11.4,38,.6,.6,0,0);E('#8aa0a8',29,42.6,3.6,1.2);
    baWin(u,w-38,32,13,13,{trim:gr,rows:2,mull:2});baWin(u,w-20,32,13,13,{trim:gr,rows:2,mull:2});baDoor(u,w/2,14,25,gr,{dbl:1,glass:true,trim:'#e8dcc0'});
    for(const x of[6,16])RR('#b8bcc0',x,B-8,8,8,1.4);RR('#8a6a3a',w-16,B-9,10,9,.6);baText('FEED',w-11,B-4.6,8,3,'#f4ecd8')},
  // Camp hosts: every one lives in something different
  camp_beaver:u=>{const{W:w,B}=u,st='#c4ccd2';
    RR(st,-3,6,w+6,B-12,10);RR(sh(st,.4),1,8,w-2,4,3,0);const s=[];for(let x=4;x<w;x+=7)s.push([x,7,x,B-7]);baLines(sh(st,-.18),.4,s,.8);RR('#3a6a5a',-3,24,w+6,2,0,0);baSnow(u,[[2,6],[w-2,6]],2.4);E('#2a2a2a',11,B-4,4.6,4.6);E('#8a8a8a',11,B-4,2,2,0,0);E('#2a2a2a',w-10,B-4,4.6,4.6);E('#8a8a8a',w-10,B-4,2,2,0,0);
    baWin(u,3,14,11,8,{trim:'#8a9298'});baDoor(u,w/2,9,20,sh(st,-.1),{glass:true,trim:'#8a9298',up:4});RR('#8a6a42',w/2-5,B-3,10,3,.3);baAwning(w/2+6,10,20,7,'#3a6a5a','#f4f0e4',5);LN('#8a8a8a',.6,[[w+2,17],[w+3,B]]);baSign('CAMP HOST',2,-4,w-4,7,'#3a5a4a',{trim:'#e8dcc0'});E('#5a3a22',w+1,B-3,2.4,2.8);},
  camp_mineral:u=>{const{W:w,B}=u;
    baStone(0,14,w,B-14,'#8a8a80',23);baShingle([[-6,17],[4,-4],[w-4,-4],[w+6,17]],'#5a4a38');for(let i=0;i<9;i++)E('#5e8e30',4+i*5,-1+((i*7)%14),2.6,1.3,0,0);baSnow(u,[[-6,17],[4,-4],[w-4,-4],[w+6,17]],2.6);baStone(w-13,-14,8,16,'#8a8a80',3);for(let i=0;i<2;i++){const t=(T*.4+i/2)%1;E(`rgba(214,214,214,${.4*(1-t)})`,w-9+t*3,-15-t*9,1.6+t*2,1.2+t*1.6,0,0)}
    baWin(u,4,20,10,10,{trim:'#5a3a22',rows:2});baWin(u,w-14,20,10,10,{trim:'#5a3a22',rows:2});baDoor(u,w/2,11,20,'#3a5a3a',{arch:0,trim:'#5a3a22'});baSign('CAMP HOST',5,7,w-10,7,'#3a2a1a',{trim:'#8a6a3a'})},
  camp_panther:u=>{const{W:w,B}=u,cv_='#e0d4b4';
    RR(cv_,1,16,w-2,B-18,.6);PG(sh(cv_,-.08),[[-4,19],[w/2,-8],[w+4,19]]);PG(cv_,[[-2,18.4],[w/2,-7],[w/2,18.4]],0);baLines('#b8a888',.5,[[12,18,12,B-3],[w-12,18,w-12,B-3],[w/2,-7,w/2,18]]);baSnow(u,[[-4,19],[w/2,-8],[w+4,19]],2.4);LN('#6a4a2a',1.2,[[w/2,-8],[w/2,-14]]);
    PG('#3a2a1c',[[w/2-5,B-2],[w/2-5,24],[w/2,19],[w/2+5,24],[w/2+5,B-2]]);PG(u.night?'#ffc860':'#5a4630',[[w/2-4,B-2],[w/2-4,25],[w/2,21],[w/2,B-2]],0);PG(sh(cv_,-.14),[[w/2+1,B-2],[w/2+1,22],[w/2+6,26],[w/2+8,B-2]]);
    for(let i=0;i<9;i++)PG(['#c8402a','#e8c030','#2a6ad8','#5a9a3a','#e87ab0'][i%5],[[-3+i*6,20+Math.sin(T*2+i)*.4],[1+i*6,20+Math.sin(T*2+i)*.4],[-1+i*6,24.6]],0);baSign('CAMP HOST',4,6,w-8,7,'#5a4632',{trim:'#8a6a3a'});RR('#7a5a3a',-1,B-2.6,w+2,2.8,.3);E('#2a6a4a',8,B-5,3,3.8);E('#c86a2a',w-8,B-5,3,3.8);LN('#8a6a42',.8,[[w-2,B],[w-5,B-18]])},
  camp_paradise:u=>{const{W:w,B}=u,lg='#7a5434';
    RR(lg,1,12,w-2,B-12,.6);for(let y=14;y<B;y+=4.4){LN(sh(lg,-.3),.5,[[1,y+2.2],[w-1,y+2.2]],.8);E(sh(lg,.25),0,y,2,2);E(sh(lg,.25),w,y,2,2)}PG('#4a6a34',[[-5,15],[4,-2],[w-4,-2],[w+5,15]]);for(let i=0;i<18;i++){const x=((i*13)%w),y=((i*5)%14);E(['#6a9a3a','#5e8e30','#7aa84a'][i%3],x,y,2,1.2,0,0);if(i%4===0&&!u.snow)LN('#8aaa4a',.6,[[x,y],[x+.6,y-4]])}baSnow(u,[[-5,15],[4,-2],[w-4,-2],[w+5,15]],2.8);RR('#4a4a4a',w-12,-13,3.4,13,.4);E('#4a4a4a',w-10.3,-13,3,1.2);
    LN('#d8c8a0',1,[[w/2,10],[w/2-6,6],[w/2-8,1]]);LN('#d8c8a0',1,[[w/2,10],[w/2+6,6],[w/2+8,1]]);baWin(u,4,20,9,9,{trim:'#c8a070',rows:2});baDoor(u,w/2,10,19,'#4a2e1a',{trim:'#c8a070'});baWin(u,w-13,20,9,9,{trim:'#c8a070',rows:2});baSign('CAMP HOST',6,11,w-12,6.4,'#3a2a1a',{trim:'#8a6a3a'});for(let i=0;i<4;i++)E('#b88a52',4+i*3,B-2-(i%2)*2.4,1.9,1.7)},
  /* Stabler: dark green and brown, stone bases, moss */
  // Log store with a giant ice cream cone
  stb_store:u=>{const{W:w,B}=u,lg='#6a4830',gr='#2f5a3a';
    RR(lg,2,18,w-4,B-18,.6);for(let y=20;y<B-6;y+=4.4){LN(sh(lg,-.3),.5,[[2,y+2.2],[w-2,y+2.2]],.8);E(sh(lg,.25),1,y,2,2);E(sh(lg,.25),w-1,y,2,2)}baStone(2,B-8,w-4,8,'#8a8a80',29);baShingle([[-5,22],[w/2,-6],[w+5,22]],gr);baSnow(u,[[-5,22],[w/2,-6],[w+5,22]],2.6);
    baSign('STABLER STORE',6,9,w-12,8,'#3a2a1a',{trim:'#8a9a5a'});PG('#4a3a2a',[[-3,29],[3,24],[w-3,24],[w+3,29]]);baSnow(u,[[3,24],[w-3,24]],1.4);for(const x of[0,w])crsPost(x,29,B);
    baWin(u,7,33,13,12,{trim:'#8a9a5a',mull:2});baWin(u,w-20,33,13,12,{trim:'#8a9a5a',mull:2});baDoor(u,w/2,11,22,gr,{glass:true,trim:'#8a9a5a'});
    PG('#d8a050',[[w-10,B],[w-15,B-14],[w-5,B-14]]);baLines('#a87830',.5,[[w-13,B-9,w-8,B-14],[w-11,B-4,w-6,B-12],[w-7,B-9,w-12,B-14]]);E('#f4e4d0',w-10,B-16,5.4,4);E('#6a4a8a',w-10,B-20,4.6,3.8);E('#f0a8b8',w-10,B-24,3.6,3.2);E('#c8302a',w-10,B-27.4,1.1,1.1);RR('#8a6038',5,B-8,15,1.5,.3);LN('#6a4424',1,[[6,B-7],[6,B]]);LN('#6a4424',1,[[19,B-7],[19,B]])},
  // Canopy Crane station: steel field lab with the crane tower behind it
  stb_crane:u=>{const{W:w,B}=u,gr='#3a5a48',yl='#e8b830',tx=w-18;
    const s=[];for(let y=-26;y<24;y+=6)s.push([tx-3,y,tx+3,y+6],[tx+3,y,tx-3,y+6]);baLines(yl,.7,s);baLines(yl,1.2,[[tx-3,-28,tx-3,26],[tx+3,-28,tx+3,26]]);baLines(yl,1.1,[[-4,-24,w+6,-24],[-4,-21,w+6,-21]]);const q=[];for(let x=-4;x<w+5;x+=5)q.push([x,-24,x+2.5,-21],[x+2.5,-21,x+5,-24]);baLines(yl,.5,q);RR('#5a5a5e',w,-21,7,5,.4);{const gx=8+(Math.sin(T*.25)+1)*18,gy=-8+Math.sin(T*.4)*5;LN('#3a3a3a',.5,[[gx,-21],[gx,gy]]);RR(yl,gx-4,gy,8,6,.6);RR(u.glow,gx-3,gy+1,6,2.6,.2,0)}
    if(u.night)E(Math.floor(T*1.5)%2?'#ff3030':'#6a1010',tx,-28,1.3,1.3,0,0);
    RR('#b8c0b4',0,22,w,B-22,.6);const c=[];for(let x=3;x<w;x+=3)c.push([x,24,x,B-9]);baLines('#98a094',.4,c,.8);baStone(0,B-9,w,9,'#8a8a80',31);PG(gr,[[-3,24],[-3,18],[w+3,12],[w+3,18]]);baSnow(u,[[-3,18],[w+3,12]],2);RR('#b8c0b4',0,19,w,0.1,0,0);
    baSign('CANOPY CRANE',6,26,w-12,7.4,gr,{trim:yl});baWin(u,6,38,18,10,{trim:gr,mull:3});baWin(u,w-24,38,18,10,{trim:gr,mull:3});baDoor(u,w/2,12,22,gr,{glass:true,trim:yl});for(const[x,k]of[[4,'#c8402a'],[9,'#2a6ad8'],[14,yl]]){E(k,x,B-3,2.2,2);}RR('#e8e0c8',w-17,B-8,11,7,.4);baText('HARD HATS',w-11.5,B-4.6,9,2.4,'#c8402a')},
  // Old fire lookout turned house, up on timber legs
  stb_lookout:u=>{const{W:w,B}=u,wd='#6a4a30',gr='#2f5a3a';
    for(const[x0,x1]of[[10,6],[w-10,w-6]])LN(wd,2.4,[[x0,20],[x1,B]]);LN(wd,1.2,[[8,30],[w-6,B-6]]);LN(wd,1.2,[[w-8,30],[6,B-6]]);baClap(16,32,w-32,B-32,wd,3);baDoor(u,w/2,11,21,gr,{trim:'#c8b080'});
    RR(wd,-2,18,w+4,3,.4);baRail(wd,-1,w+1,11,7);baClap(8,-4,w-16,22,'#e0d8c0',3);baWin(u,10,-1,w-20,11,{trim:gr,mull:6,rows:2});PG(gr,[[0,-3],[w/2,-22],[w,-3]]);baSnow(u,[[0,-3],[w/2,-22],[w,-3]],2.4);LN('#5a5a5a',.8,[[w/2,-22],[w/2,-28]]);baLines('#8a6a42',.8,[[w-14,21,w-20,B],[w-10,21,w-16,B]]);for(let i=0;i<7;i++){const y=25+i*5,x=w-14.8-i*.85;LN('#8a6a42',.7,[[x,y],[x+4,y]])}baBush(u,8,B,4,'#3a6a3a');baBush(u,w-6,B,3.4,'#4a7a3a')},
  // Squared-log cabin with a canoe under the eaves
  stb_canoe:u=>{const{W:w,B}=u,lg='#4a3a2c';
    RR(lg,2,20,w-4,B-20,.5);for(let y=22;y<B;y+=5){LN('#d8ccb0',1,[[2,y+2.6],[w-2,y+2.6]],.8)}baShingle([[-6,24],[w/2,-4],[w+6,24]],'#3a5040');for(let i=0;i<8;i++)E('#6a9a3a',8+i*6,16-Math.abs(i-3.5)*-.6,2.4,1.1,0,0);baSnow(u,[[-6,24],[w/2,-4],[w+6,24]],2.6);PG('#5a4a38',[[18,22],[w/2,4],[w-18,22]]);baWin(u,w/2-5,11,10,8,{trim:'#8a9a5a'});
    PG('#c8402a',[[4,27],[10,25],[w-10,25],[w-4,27],[w-10,30],[10,30]]);LN('#f0e2bc',.6,[[8,27],[w-8,27]]);baWin(u,7,35,12,11,{trim:'#8a9a5a',mull:2,box:'#5a3a22'});baWin(u,w-19,35,12,11,{trim:'#8a9a5a',mull:2,box:'#5a3a22'});baDoor(u,w/2,11,21,'#8a3a2a',{});LN('#8a6a42',1,[[w-4,B],[w-8,B-20]]);E('#8a6a42',w-8.4,B-22,1.4,3);RR('#8a8074',w/2-8,B-1.6,16,2,.5)}
});
// Buildings that live in js/core.js instead of a town map
for(const b of BLDGS){const k={'Beaver Campground':'camp_beaver','Government Mineral Springs':'camp_mineral','Panther Creek Campground':'camp_panther','Paradise Creek Campground':'camp_paradise'}[b.campName];if(k)b.art=k;if(b.scene==='hatchery_carson')b.art='crs_hatch'}

/* ---------- rooms ---------- */
const crsStove=(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{E('#2a2a2c',16,12,10,3.4);RR('#2a2a2c',8,1,16,11,4);RR('#ff8a2a',12.4,5,7,4,.8,0);E('#ffd060',16+Math.sin(T*6),7.6,1.8,1.4,0,0);RR('#3a3a3e',14.4,-16,3.2,18,.4);E('#4a4a4e',16,1,7,1.8)});
Object.assign(SCN.bar_carson,{
  rows:["##################","#OOOOOOOOOO..yyy.#","#............yyy.#","#KKKKKKKKKK......#","#ssssssssss...PPP#","#.............PPP#","#.TT.............#","#.TT...qq....TT..#","#......qq....TT..#","#J.............SS#","#................#","########EE########"],
  fin:{floor:'plank',floorCol:['#7a5230','#6e4828'],wall:'plank',wallCol:'#6a3a2a',trim:'#3a2014',decor:[['trophy',11,0,1,'#8a6238'],['stripe',13,1,3,2,'#4a2e1a'],['neon',13,0,3,'LIVE','#ffb040'],['pic',2,0,2,'#d8c8a0','#5a3a22','face'],['tools',5,0,3],['pic',9,0,2,'#c8d8d0','#3a5a44','mtn'],['stain',8,6,2,1]]},
  spots:{y:['Listen to Clem play','salfiddle'],q:['Sit in on a hand of cards ($5)','salcards'],S:['Warm up by the stove','fire']},
  npc:[SCN.bar_carson.npc[0],SCN.bar_carson.npc[1],{...SCN.bar_carson.npc[2],x:12.4,y:8.2,d:'r'},{x:14.5,y:3.3,d:'d',o:{shirt:'#5a4a2a',plaid:null,overalls:'#3a4a6a',hat:'cowboy',cap:'#8a6a42',beard:'#c8c8c8'},name:'Clem',act:'salfiddle'}],
  furn:{S:crsStove,
    y:(x,y,r,sc)=>stvOnce(x,y,sc,3,2,()=>{RR('#8a5c34',-1,2,50,30,.5);baLines('#6a4424',.5,[[0,10,48,10],[0,18,48,18],[0,26,48,26]]);E('#c8302a',8,12,5,4);E('#e8e0d0',8,11,5,3);RR('#5a3420',38,0,8,12,1);LN('#d8b860',.8,[[40,0],[40,-6]])}),
    q:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{E('#4a2e1a',16,18,15,12);E('#2a6a44',16,16,14,11);for(const[a,b2]of[[10,12],[22,12],[16,21]]){RR('#f8f4ec',a-2,b2-2,3,4.2,.4);RR('#f8f4ec',a+1,b2-2,3,4.2,.4);E('#c8302a',a+6,b2,1.2,.8,0,0)}E('#e8c030',16,16,2.2,1.4)}),
    T:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{E('#4a2e1a',16,18,13,10);E('#8a6038',16,16,13,10);RR('#d8a030',11,12,3,4,.6);E('#f8f4ec',12.5,12,1.6,.7,0,0);RR('#d8a030',19,16,3,4,.6);E('#f8f4ec',20.5,16,1.6,.7,0,0)}),
    K:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#4a2a1a',0,3,16.2,12,0,0);RR('#7a4a2a',-.1,1,16.3,4,.4,0);LN('#c8a040',.9,[[0,13],[16,13]]);if(x%4===1){RR('#d8a030',6,-2,3,4,.6);E('#f8f4ec',7.5,-2,1.6,.7,0,0)}}}
});
Object.assign(SCN.carson_store,{
  rows:["##################","#HHHHHHHH..hhhhhh#","#................#","#..bb.....cc.....#","#..bb..SS.cc..kk.#","#.............k..#","#.HHH..HHH....k..#","#.HHH..HHH....kk.#","#................#","########EE########"],
  fin:{floor:'wide',floorCol:['#a8824e','#9c7644'],wall:'clap',wallCol:'#b88a52',trim:'#5a2e1c',decor:[['rug',6,4,4,2,'#8a2e22','#e8c880'],['trophy',9,0,1,'#8a6238'],['sign',3,0,4,'DRY GOODS','#8a2e22'],['shelf',12,0,4,['#c8402a','#3a6a8a','#e8c030','#8a6a42']]]},
  spots:{...SCN.carson_store.spots,b:['Fish a pickle out of the barrel ($1)','cspickle'],c:['Look over the candy jars','cscandy'],h:['Try on a hat','cshats'],S:['Warm up by the stove','fire']},
  npc:[{...SCN.carson_store.npc[0],x:15.5,y:5.9},{x:6.4,y:5,d:'r',o:{shirt:'#4a6a5a',plaid:'#2a4a3a',hair:'#e8e8e8',bun:1},name:'Hattie',act:'cshattie'}],
  furn:{k:stvCounter('#c89a5a','#8a5a30'),S:crsStove,H:stvShelf('#7a5230',['#c8402a','#e8c030','#3a6a8a','#e0d0a0','#6a8a4a']),
    h:(x,y,r)=>{RR('#5a3820',0,-3,16.2,18,.3);LN('#8a8a8a',1,[[0,0],[16,0]]);for(let i=0;i<3;i++)RR(['#c8402a','#3a6a44','#2a4a7a','#8a6a42'][Math.floor(r()*4)],1+i*5,0,4,9,1);for(let i=0;i<3;i++)E('#4a2e1a',3+i*5,12.6,2,1.6)},
    b:(x,y)=>{RR('#8a5a30',2,2,12,13,3);baLines('#3a3a3a',.9,[[2,5,14,5],[2,12,14,12]]);E('#6a8a3a',8,2.6,5,1.8);E('#8aaa4a',6.6,2.4,1.6,.7,0,0)},
    c:(x,y)=>{RR('#7a5230',0,6,16.2,9,.4);for(let i=0;i<2;i++){RR('rgba(220,240,245,.7)',1+i*7.6,-2,6.4,9,1.4);for(let k=0;k<6;k++)E(['#c8302a','#e8c030','#5a9a3a','#e87ab0','#8a4a9a'][(k+x+i)%5],2.6+i*7.6+(k%3)*1.7,1+Math.floor(k/3)*2.8,1,1,0,0);RR('#c8302a',2+i*7.6,-3,4.4,1.6,.4)}}}
});
Object.assign(SCN.gas_carson,{
  rows:["############","#HHH.rr..VV#","#..........#","#.kk....mm.#","#.......mm.#","#oo........#","#..........#","####EE######"],
  fin:{floor:'check',floorCol:['#c8c0a0','#8a9a80'],wall:'plank',wallCol:'#6a7a5a',trim:'#4a3a2a',decor:[['rug',7,3,4,3,'#6a4a5a','#b89a8a'],['stain',3,5,2,1],['posters',1,0,2,['#c8402a','#3f6a5a']],['fish',4,0,1,'#8a9aa0'],['clock',7,0,1],['pic',9,0,2,'#d8ccb0','#3a2a1a','squatch']]},
  spots:{...SCN.gas_carson.spots,r:['Listen to the radio','cgradio'],V:['Use the vending machine','vend'],m:['Poke the old man in the recliner','cgorv'],o:['Kick the tires','gastire']},
  npc:[{...SCN.gas_carson.npc[0],x:2.5,y:2.7}],
  furn:{k:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#7a6a4a',0,4,16.2,11,.4);if(!q.l){RR('#a83a2a',4,-2,7,7,1);baText('$',7.5,1.6,5,4,'#f4ecd8')}else{RR('#f4ecd8',3,4,9,4,.3);baText('HONOR',7.5,6,8,2.4,'#b8322a')}},
    r:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#6a4a2a',1,4,30,11,.5);RR('#8a5a30',6,-5,18,10,3);E('#e8d8a0',12,0,3.4,3.4);RR('#3a2a1a',17,-3,5,6,.4,0);E('#c8302a',12,0,.8,.8,0,0)}),
    o:(x,y)=>{for(let i=0;i<3;i++){E('#26262a',8,13-i*4,6.4,3);E('#6a6a6e',8,12.6-i*4,2.4,1.1,0,0)}},
    m:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{RR('#7a4a3a',2,-2,28,30,5);RR('#8a5a48',6,2,20,20,3,0);RR('#7a4a3a',0,10,6,16,2);RR('#7a4a3a',26,10,6,16,2);E('#e3b08a',16,4,4,4.4);E('#f0f0f0',16,7,4.4,3.4,0,0);RR('#c84a2a',11.4,-2,9.2,4,1.6);RR('#4a6a8a',9,10,14,13,3);RR('#5a4a7a',8,18,16,10,2);const z=(T*.4)%1;pc.globalAlpha=1-z;baText('z',24+z*4,-2-z*8,6,5,'#f4f0e4');pc.globalAlpha=1})}
});
Object.assign(SCN.forest_service,{
  rows:["##################","#QQQQQQ...xxx.uu.#","#................#","#......kkkkk.....#","#................#","#..mmmm......rr..#","#..mmmm..........#","#................#","#.ff..........oo.#","########EE########"],
  fin:{floor:'plank',floorCol:['#9a7a4e','#8e6e44'],wall:'log',wallCol:'#6a5236',trim:'#2f4a35',mat:'#2f4a35',decor:[['rug',2,4,6,4,'#2f5a3a','#c8b070'],['flag',7,0,1,'us'],['flag',9,0,1,'wa'],['trophy',13,0,1,'#8a6238'],['clock',8,0,1]]},
  spots:{...SCN.forest_service.spots,m:['Look over the relief map','fsrelief'],x:['Look at the fire tools','fstools'],u:['Look in the packs','fspacks'],r:['Listen to the lookout radio','fsradio'],o:['Look at the owl','fsowl'],f:['Peek in the files','fsfiles']},
  npc:[{...SCN.forest_service.npc[0],x:9.5,y:2.5},{x:12.3,y:6.6,d:'r',o:{shirt:'#7a8a5a',plaid:null,pants:'#4a4a3a',hat:'cap',cap:'#2f4a35',hair:'#c86a2a',long:1,beard:null},name:'Juniper (seasonal)',act:'fsjuni'}],
  furn:{k:stvCounter('#b88a52','#2f4a35'),
    Q:(x,y,r,sc)=>stvOnce(x,y,sc,6,1,()=>{RR('#5a3a22',0,-3,96,18,.6);RR('#d8d4ac',2,-1.4,92,14.6,.3,0);for(let i=0;i<14;i++)E(['#8aaa6a','#7a9a5a','#a8ba80'][i%3],6+((i*23)%84),2+((i*7)%10),6,2.6,0,0);LN('#4a8fae',1.1,[[50,-1],[46,4],[52,8],[48,13]]);LN('#4a8fae',.8,[[20,0],[30,6],[47,8]]);PG('#f4f6fa',[[74,6],[80,-1],[86,6]],0);PG('#f4f6fa',[[8,6],[13,0],[18,6]],0);for(const[a,b2]of[[30,3],[58,9],[70,4],[40,11]])E('#c8302a',a,b2,1,1,0,0)}),
    m:(x,y,r,sc)=>stvOnce(x,y,sc,4,2,()=>{RR('#5a3a22',-1,0,66,33,1);RR('#7a9a5a',2,2,60,27,.6,0);for(const[a,b2,q]of[[14,16,10],[30,12,8],[48,18,12],[24,22,7],[40,24,6]]){E('#5a7a44',a,b2,q,q*.6,0,0);E('#8aa870',a-1,b2-2,q*.6,q*.36,0,0);E('#f4f6fa',a-1,b2-3,q*.26,q*.18,0,0)}LN('#4a8fae',1.4,[[36,2],[34,12],[38,20],[34,29]])}),
    x:(x,y,r,sc)=>{RR('#8a6a42',0,-4,16.2,19,.3);for(const a of[4,11]){LN('#6a4424',1.1,[[a,-2],[a,13]]);x%2?(PG('#8a8a8e',[[a-3,-2],[a+3,-1],[a+3,1],[a-3,.6]])):(RR('#c8302a',a-2.6,9,5.2,4,.4))}},
    u:(x,y)=>{RR('#5a3820',0,-3,16.2,18,.3);E('#c86a2a',8,6,5.6,7);RR('#a8541e',4,6,8,5,1);LN('#3a2a1a',1,[[5,0],[5,10]]);E('#e8c030',8,-2,4,2.6)},
    r:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a4632',0,4,32,11,.5);RR('#2e3a34',3,-5,18,10,.8);E('#ffb040',7,-1,1,1,0,0);E('#5ae05a',11,-1,1,1,0,0);RR('#8ab0a0',6,1,12,2.4,.3,0);RR('#f4f0e4',23,5,7,5,.2);LN('#8a8a8a',.7,[[19,-5],[22,-14]])}),
    o:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',4,9,24,6,.6);LN('#8a6a42',2,[[6,8],[26,7]]);E('#7a5a3a',16,1,5,6.6);E('#7a5a3a',16,-5,4.4,4);E('#f0e4c8',14.2,-5,1.8,1.9,0,0);E('#f0e4c8',17.8,-5,1.8,1.9,0,0);E('#1a1a1a',14.2,-5,.9,1,0,0);E('#1a1a1a',17.8,-5,.9,1,0,0);PG('#d8a030',[[15.2,-3.6],[16.8,-3.6],[16,-2]],0);for(let i=0;i<5;i++)E('#e0d0b0',13.4+(i%3)*2.4,1+Math.floor(i/3)*3,.6,.6,0,0)})}
});
Object.assign(SCN.post_office,{
  rows:["##############","#mmmmmm#wwwww#","#......#.....#","#......kkkkk.#","#............#","#BB......ppp.#","#........ppp.#","#..d.........#","######EE######"],
  fin:{floor:'hex',floorCol:['#e8e4d8','#6a8098'],wall:'panel',wallCol:'#5a4632',trim:'#c8a040',mat:'#2a4a6a',decor:[['sign',2,0,4,'CARSON','#2a4a6a'],['clock',9,0,1],['flag',11,0,1,'us'],['lamp',7,0,1]]},
  spots:{...SCN.post_office.spots,w:['Peek at the sorting wall','posort'],p:['Look at the package pile','popile'],d:['Try the pen on the chain','popen']},
  npc:[{...SCN.post_office.npc[0],x:9.5,y:2.6},{x:8.3,y:6.2,d:'r',o:{shirt:'#8ab0d0',plaid:null,pants:'#3a4a6a',cap:'#2a4a6a',beard:'#8a8a8a'},name:'Curtis (mail carrier)',act:'pocurtis'}],
  furn:{k:stvCounter('#c8a070','#5a3820'),
    m:(x,y)=>{RR('#8a6a2a',0,-4,16.2,19,.2);for(let i=0;i<3;i++)for(let j=0;j<3;j++){RR('#c8a448',.8+i*5.1,-3+j*6,4.5,5.4,.3);RR('#f4ecd0',1.6+i*5.1,-2+j*6,2.8,1.6,.2,0);E('#4a3414',3+i*5.1,1+j*6,.6,.6,0,0)}},
    w:(x,y,r)=>{RR('#7a5a3a',0,-4,16.2,19,.2);for(let j=0;j<3;j++)for(let i=0;i<3;i++){RR('#3a2a1c',.8+i*5.1,-3+j*6,4.5,5.2,.2,0);if(r()<.7)RR(['#f4f0e4','#e8d8b0','#d8e0e8'][Math.floor(r()*3)],1.4+i*5.1,-1+j*6,3.4,3,.2,0)}},
    B:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',0,-4,32,16,.6);RR('#b88a58',1.6,-2.6,28.8,13,.2,0);for(const[a,b2,w,h,c]of[[3,-1,6,7,'#f4f0e4'],[11,-2,7,5,'#e8d070'],[20,-1,8,6,'#d8d8d8'],[4,7,8,3,'#f0b8b8'],[14,4,5,6,'#f4f0e4']])RR(c,a,b2,w,h,.2);RR('#2a2a2a',22,1,4,3.4,.3,0)}),
    p:(x,y,r,sc)=>stvOnce(x,y,sc,3,2,()=>{for(const[a,b2,w,h]of[[2,10,18,18],[21,14,14,14],[34,8,12,20],[6,-2,12,12],[22,3,12,11]]){RR('#b8905a',a,b2,w,h,.5);LN('#e0c890',1,[[a+w/2,b2],[a+w/2,b2+h]]);RR('#f4f0e4',a+2,b2+3,5,3,.2,0)}baText('LIVE',28,22,10,4,'#c8302a')}),
    d:(x,y)=>{RR('#6a4424',1,4,14,11,.5);RR('#f4f0e4',3,4.6,6,4,.2,0);LN('#1a1a1a',.8,[[11,8],[13,2]]);LN('#8a8a8a',.5,[[13,2],[14,6],[12,10]])}}
});
Object.assign(SCN.hatchery_carson,{
  rows:["##################","#WWWWWWWW.tttttt.#","#................#","#..~~~..~~~..~~~.#","#..~~~..~~~..~~~.#","#..~~~..~~~..~~~.#","#................#","#.kkk......i...e.#","#................#","########EE########"],
  fin:{floor:'concrete',floorCol:['#b4b8ac','#a8aca0'],wall:'clap',wallCol:'#a8bca0',trim:'#3f6a4a',mat:'#3a3a3a',decor:[['stain',2,2,4,1,'rgba(60,110,130,.2)'],['stain',11,6,3,1,'rgba(60,110,130,.2)'],['sign',10,0,5,'HATCHERY','#3f6a4a'],['fish',2,0,1,'#c86a5a'],['fish',4,0,1,'#8aa0a8'],['fish',6,0,1,'#c86a5a']]},
  spots:{...SCN.hatchery_carson.spots,W:['Look through the viewing window','hcview'],t:['Check the egg trays','hctrays'],e:['Look through the microscope','hcscope']},
  npc:[{...SCN.hatchery_carson.npc[0],x:3.5,y:6.6},{x:13.6,y:6.8,d:'l',o:{shirt:'#4a6a8a',plaid:null,overalls:'#e8902a',cap:'#3f6a4a',beard:null,hair:'#3a2a1a'},name:'Ned (fish tagger)',act:'hcned'}],
  furn:{k:stvCounter('#c8ccc4','#5a7a64'),
    W:(x,y,r,sc)=>stvOnce(x,y,sc,8,1,()=>{RR('#4a4e50',-1,-6,130,21,.6);RR('#2f6a86',1,-4,126,17,.4,0);pc.save();pc.beginPath();pc.rect(X(1),Y(-4),126*p,17*p);pc.clip();for(let i=0;i<9;i++){const q=((T*(6+i%3*2)+i*37)%150)-12,yy=-1+((i*5)%12);E(i%3?'#8aa8b0':'#c8706a',q,yy,5,1.6,0,0);PG(i%3?'#8aa8b0':'#c8706a',[[q-4,yy],[q-7.4,yy-2],[q-7.4,yy+2]],0)}for(let x2=16;x2<126;x2+=16)LN('#4a4e50',.8,[[x2,-4],[x2,13]]);for(let i=0;i<6;i++)E('rgba(255,255,255,.35)',10+i*22,10-((T*8+i*9)%14),.8,.8,0,0);pc.restore()}),
    t:(x,y,r)=>{RR('#8a9298',0,-4,16.2,19,.3);for(let j=0;j<3;j++){RR('#3a5a6a',1,-3+j*6,14,5,.3,0);for(let i=0;i<12;i++)E('#e8864a',2+((i*5)%12),-1.6+j*6+((i*3)%3),.8,.8,0,0)}},
    '~':(x,y,r,sc)=>stvOnce(x,y,sc,3,3,()=>{E('#6a6e6c',24,26,24,20);E('#9aa09c',24,23,24,20);E('#3a7a8a',24,22,21,17,0,0);E('#2f6676',24,24,15,11,0,0);for(let i=0;i<10;i++){const q=T*.5+i*.63+x,rd=9+(i%3)*4;E('#b8ccd0',24+Math.cos(q)*rd,22+Math.sin(q)*rd*.78,1.9,.8,q+1.57,0)}RR('#8a8a8a',23,-2,2,10,.4)}),
    e:(x,y)=>{RR('#6a7a6a',0,5,16,10,.5);RR('#2a2a2a',6,-3,3,8,.6);LN('#2a2a2a',1.6,[[8,-3],[11,1]]);E('#e8f0f0',8,4,3,1,0,0)}}
});
Object.assign(SCN.hot_springs,{
  rows:["##################","#AA.AA.AA.#WWWWWW#","#AA.AA.AA.#......#","#.........#kkk...#","#................#","#AA.AA.AA.#......#","#AA.AA.AA.#.SSSS.#","#.........#......#","#...........f....#","########EE########"],
  fin:{floor:'hex',floorCol:['#e4e8e4','#7aa0a0'],wall:'tile',wallCol:'#d8e0d8',trim:'#6a3a2a',mat:'#6a3a2a',decor:[['stripe',11,2,6,6,'#a87a4e'],['rug',12,4,4,2,'#6a3a2a','#e0c090'],['sign',3,0,4,'BATHS','#6a3a2a'],['lamp',11,0,1],['lamp',16,0,1]]},
  spots:{...SCN.hot_springs.spots,f:['Drink from the mineral fountain','hsdrink']},
  npc:[{...SCN.hot_springs.npc[0],x:12.5,y:2.55},{x:3.5,y:4.7,d:'r',o:{shirt:'#f4f4f0',plaid:null,pants:'#f4f4f0',nocap:1,hair:'#c8a060',beard:'#c8a060'},name:'Big Arne',act:'hsarne'}],
  furn:{k:stvCounter('#c8a070','#6a3a2a'),
    A:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{RR('#c8c4b8',1,4,30,26,12);RR('#f8f8f4',1,1,30,26,12);RR('#8ac4c4',4,4,24,20,9,0);E('rgba(255,255,255,.5)',12,10,4,1.4,0,0);RR('#b8862a',14.6,-3,3,6,.8);for(const a of[5,27]){E('#b8862a',a,29,2,1.6)}for(let i=0;i<3;i++){const t=(T*.4+i/3+x*.13)%1;E(`rgba(250,252,252,${.45*(1-t)})`,10+i*6+Math.sin(T+i)*1.5,10-t*16,2.4+t*3,1.8+t*2,0,0)}}),
    S:(x,y,r,sc)=>{RR('#5a3a22',1,1,14,14,.6);RR('#f4f0e8',2,0,12,13,1.4);RR('#e0e8e8',3,0,10,4,1.4);RR('#c8a8c8',2,6,12,7,1)},
    f:(x,y)=>{E('#8a8478',8,13,7,3);RR('#a8a094',5.6,2,4.8,11,1);E('#b8b0a4',8,3,6.4,3);E('#8ac4c4',8,2.6,5,2,0,0);LN('#c8e8e8',.9,[[8,2],[8,-3],[10,1]]);E('#c87a3a',8,8,2.4,.8,0,0)}}
});
Object.assign(SCN.stabler_store,{
  rows:["############","#HHHH..ZZZ.#","#..........#","#.kkk...hh.#","#..........#","#..........#","#UU....bb..#","#..........#","#####EE#####"],
  fin:{floor:'wide',floorCol:['#8a6a44','#7e5f3c'],wall:'log',wallCol:'#5a4630',trim:'#2f5a3a',mat:'#2f5a3a',decor:[['rug',4,4,3,2,'#2f5a3a','#c8a860'],['window',9,0,2,'#2f5a3a','trees'],['trophy',5,0,1,'#8a6238'],['sign',6,0,3,'CONES $3','#6a4a8a']]},
  spots:{...SCN.stabler_store.spots,Z:['Get a huckleberry cone ($3)','stcone'],h:['Look over the trail gear','stgear'],U:['Warm up by the stove','fire'],b:['Sign the hiker register','stbook']},
  npc:[{...SCN.stabler_store.npc[0],x:3.5,y:2.6},{x:8.4,y:5.6,d:'l',o:{shirt:'#e8c030',plaid:null,pants:'#4a5a6a',hat:'beanie',cap:'#c84a8a',beard:'#8a5a2a',hair:'#8a5a2a'},name:'Moonpie (thru-hiker)',act:'stmoon'}],
  furn:{k:stvCounter('#b88a52','#2f5a3a'),H:stvShelf('#4a3420',['#2f5a3a','#c8402a','#e8c030','#e0d0a0']),
    Z:(x,y,r,sc)=>stvOnce(x,y,sc,3,1,()=>{RR('#e8ecec',0,2,48,13,1);RR('#bfe0ee',1.6,0,45,6,.6,0);for(let i=0;i<5;i++){E(['#6a4a8a','#f4e4c0','#e8a0b0','#7a4a2a','#a8d0a0'][i],6+i*9,3,3.8,1.9)}RR('#6a4a8a',0,10,48,2,0,0)}),
    h:(x,y,r)=>{RR('#5a4630',0,-3,16.2,18,.3);for(let i=0;i<3;i++){E(['#c86a2a','#2a6a8a','#5a8a3a'][(i+x)%3],3+i*5,3,2.2,5);}for(let i=0;i<3;i++)E('#3a2a1a',3+i*5,12.6,2.2,1.4)},
    b:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#6a4a2a',1,4,30,11,.6);RR('#f4ecd8',4,2,12,7,.3);baLines('#6a6a6a',.4,[[5,4,15,4],[5,6,15,6]]);RR('#8a6a42',19,0,10,9,.6);baText('FREE',24,4.6,8,3,'#f4ecd8')}),
    U:(x,y,r,sc)=>crsStove(x,y,r,sc)}
});
Object.assign(SCN.crane_station,{
  rows:["################","#qqqqq..NNN.ggg#","#..............#","#..........YY..#","#.kk.......YY..#","#..............#","#..ttt.......a.#","#..ttt.........#","#######EE#######"],
  fin:{floor:'concrete',floorCol:['#bcc0b4','#b0b4a8'],wall:'panel',wallCol:'#4a6454',trim:'#e8b830',mat:'#3a3a3a',decor:[['stripe',10,2.6,4.2,3,'rgba(232,184,48,.35)'],['window',5,0,3,'#3a5a48','trees'],['posters',1,0,2,['#5a9a3a','#8a6a42']]]},
  spots:{...SCN.crane_station.spots,g:['Look at the climbing harnesses','crharness'],t:['Count the rings','crrings'],a:['Look in the terrarium','crvole']},
  npc:[{...SCN.crane_station.npc[0],x:3,y:3.5},{x:13.6,y:5.7,d:'l',o:{shirt:'#e8902a',plaid:null,pants:'#3a4a5a',hat:'cap',cap:'#e8c030',beard:'#5a3a1a'},name:'Mick (crane operator)',act:'crmick'}],
  furn:{k:stvCounter('#c8ccc4','#3a5a48'),
    q:(x,y,r)=>{RR('#8a9298',0,4,16.2,11,.2);RR('#c8ccc8',0,2,16.2,3.4,0,0);r()<.5?(RR('#2a2a2a',5,-4,3,7,.6),E('#e8f0f0',6.5,2.6,3,1,0,0)):(RR('rgba(200,230,220,.8)',3,-3,4,6,.6),E('#5a8a4a',5,0,1.4,1.6,0,0),RR('#f4f0e4',9,1,5,3,.2))},
    N:(x,y,r,sc)=>stvOnce(x,y,sc,3,1,()=>{RR('#5a3a22',0,-4,48,18,.4);RR('#e8f0e0',1.6,-2.6,44.8,15,.2,0);for(let i=0;i<6;i++){const a=6+i*7;LN('#5a3a22',1.2,[[a,11],[a,0]]);PG('#4a7a44',[[a-3,9],[a,-2],[a+3,9]],0)}LN('#e8b830',1.2,[[42,11],[42,-2],[20,-2]]);LN('#3a3a3a',.4,[[26,-2],[26,2]])}),
    g:(x,y,r)=>{RR('#6a5236',0,-3,16.2,16,.3);for(const a of[4,11]){LN(['#c8402a','#2a6ad8','#e8c030'][Math.floor(r()*3)],1.4,[[a,-1],[a-2,5],[a,9],[a+2,5],[a,-1]]);E('#b8bcc0',a,10,1.4,1.2)}E('#e8c030',8,-1,3,2)},
    Y:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{LN('#3a3a3a',.9,[[16,-14],[4,-2]]);LN('#3a3a3a',.9,[[16,-14],[28,-2]]);RR('#e8b830',0,-2,32,30,1.6);RR('#8ac0d8',3,1,26,10,.6,0);LN('#b8882a',1,[[16,1],[16,11]]);RR('#b8882a',0,13,32,2,0,0);RR('#3a3a3a',11,16,10,12,.4);baText('250 FT',16,21,9,3.4,'#e8b830')}),
    t:(x,y,r,sc)=>stvOnce(x,y,sc,3,2,()=>{E('#4a3020',24,18,24,15);E('#c89a62',24,16,22,13.4,0,0);for(let i=5;i>0;i--){pc.globalAlpha=.6;pc.beginPath();pc.ellipse(X(24),Y(16),i*3.9*p,i*2.4*p,0,0,6.283);pc.strokeStyle='#8a5c34';pc.lineWidth=.7*p;pc.stroke();pc.globalAlpha=1}for(const[a,b2]of[[34,12],[30,20],[40,18]]){LN('#c8302a',.7,[[a,b2],[a,b2-6]]);RR('#f4f0e4',a-2,b2-9,6,3,.2)}}),
    a:(x,y)=>{RR('#5a4630',0,8,16,7,.4);RR('rgba(190,225,230,.65)',0,-4,16,13,.6);E('#4a7a3a',5,6,4,2,0,0);LN('#6a4a2a',1.2,[[3,7],[13,0]]);E('#a85a2a',11,5.6,1.8,1.2,0,0);E('#1a1a1a',12.2,5.2,.3,.3,0,0)}}
});
// Camp hosts: a silver trailer, a stone guard station, a wall tent and a tiny log cabin
const crsCamp=(i,o)=>{const sc=SCN['camp'+i];Object.assign(sc,o,{spots:{...sc.spots,...o.spots},npc:[{...sc.npc[0],...o.at}]})};
const crsWoodRack=(x,y)=>{RR('#5a3a22',0,-2,16.2,17,.3);for(let j=0;j<4;j++)for(let i=0;i<4;i++)E(['#b88a52','#a87a44','#c89a62'][(i+j)%3],2.2+i*3.9,1+j*4,1.8,1.7)};
const crsBoard=(x,y)=>{RR('#5a3a22',0,-3,16,15,.5);RR('#b88a58',1.4,-1.6,13.2,12,.2,0);RR('#f4f0e4',2.6,0,4,5,.2);RR('#e8d070',8,-.6,5,4,.2);RR('#d8d8d8',6,6,6,3.4,.2)};
crsCamp(0,{rows:["############","#HHkk.B.rUU#","#..........#","#..........#","#####EE#####"],at:{x:5.5,y:2.1},spots:{r:['Try the ham radio','chradio']},
  fin:{floor:'check',floorCol:['#e8e4d4','#8ab0a0'],wall:'chrome',wallCol:'#b8c2c8',trim:'#3a6a5a',mat:'#3a6a5a',decor:[['window',9,0,2,'#8a9298','river'],['window',1,0,2,'#8a9298','trees'],['garland',3,0,5,'#e8c030','#3a6a5a']]},
  furn:{H:crsWoodRack,B:crsBoard,U:crsStove,k:stvCounter('#e8e4d4','#3a6a5a'),r:(x,y)=>{RR('#6a4a2a',0,5,16,10,.4);RR('#3a3a3a',2,-3,12,8,.8);E('#ffb040',6,1,1.6,1.6,0,0);E('#c8ccd0',11,1,1.2,1.2,0,0);LN('#8a8a8a',.7,[[13,-3],[15,-12]])}}});
crsCamp(1,{rows:["############","#UU..ww..HH#","#..........#","#..kkk.....#","#........B.#","#..........#","#####EE#####"],at:{x:4.5,y:2.6},spots:{w:['Look at the old photographs','chphotos']},
  fin:{floor:'stone',floorCol:['#a8a498','#9c988c'],wall:'stone',wallCol:'#8a8a80',trim:'#5a3a22',mat:'#5a3a22',decor:[['rug',3,4,4,1.6,'#3a5a3a','#c8b080'],['window',8,0,2,'#5a3a22','trees'],['trophy',4,0,1,'#8a6238']]},
  furn:{H:crsWoodRack,B:crsBoard,U:crsStove,k:stvCounter('#9a7042','#5a3a22'),w:(x,y,r)=>{RR('#5a3a22',0,-3,16,14,.4);RR('#d8ccb0',1.4,-1.6,13,11,.2,0);RR('#8a7a5a',3,2,10,5,.2,0);PG('#6a5a42',[[2,2],[8,-1],[14,2]],0);for(let i=0;i<4;i++)RR('#3a3024',4+i*2.4,6,1.2,3,.4,0)}}});
crsCamp(2,{rows:["##########","#B.hh..HH#","#........#","#.kk..UU.#","#........#","####EE####"],at:{x:3,y:2.6},spots:{h:['Dig in the hiker box','chbox']},
  fin:{floor:'plank',floorCol:['#a8845a','#9c784e'],wall:'canvas',wallCol:'#d8caa8',trim:'#8a6a3a',mat:'#5a4632',decor:[['rug',3,4,3,1,'#c8402a','#e8c880'],['garland',1,0,8,'#c8402a','#2a6ad8']]},
  furn:{H:crsWoodRack,B:crsBoard,U:crsStove,k:stvCounter('#b88a52','#7a5a3a'),h:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#8a6038',1,2,30,13,.6);RR('#4a3420',2.6,0,27,5,.4,0);E('#c8402a',8,1,3,2.4);RR('#e8c030',13,-2,4,6,.6);E('#5a8a3a',21,1,3,2.2);RR('#f4f0e4',24,-1,5,4,.3);baText('HIKER BOX',16,10,26,4,'#f4ecd8')})}});
crsCamp(3,{rows:["##########","#UU..HH.B#","#........#","#.kk...gg#","#......gg#","#........#","####EE####"],at:{x:3,y:2.6},spots:{g:['Look at the carvings by the bunk','chcarve']},
  fin:{floor:'wide',floorCol:['#7a5a3a','#6e5032'],wall:'log',wallCol:'#6a4a2e',trim:'#3a2414',mat:'#3a2a1a',decor:[['rug',3,3,3,2.4,'#4a3424','#8a6a42'],['window',3,0,1,'#c8a070','trees'],['trophy',6,0,1,'#6a4a2a']]},
  furn:{H:crsWoodRack,B:crsBoard,U:crsStove,k:stvCounter('#8a6038','#4a3020'),g:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{RR('#5a3a22',0,-2,32,34,.8);RR('#8a2e22',2,6,28,24,1.4);baLines('#2a1a14',1.2,[[2,12,30,12],[2,18,30,18],[2,24,30,24],[9,6,9,30],[16,6,16,30],[23,6,23,30]],.7);RR('#f0ece0',4,0,24,7,2)})}});

/* ---------- what you can do in them ---------- */
Object.assign(INTERIOR_ACTS,{
  salfiddle:()=>{[392,440,494,523,587,523,494,440,392,494,587,784].forEach((f,i)=>tone(f,.14,'sawtooth',.03,0,i*.13));say('Clem',pick(['That one\'s called "Dale\'s Last Donut." It\'s a sad one.','My granddad played this for loggers. They danced with axes. Fewer folks danced every year.','Play it slow on a still night and somethin\' up the Wind keeps time. Knock, knock. Knock, knock.']))},
  salcards:()=>{if(S.money<5)return toast('Five bucks to sit in.');S.money-=5;S.time+=15;const r=rnd();if(r<.12){S.money+=20;sfx.goal();toast('Full house! You rake in $20. Dusty says a word.')}else if(r<.42){S.money+=10;sfx.goal();toast('Two pair holds up. +$10')}else{sfx.miss();toast(pick(['Pair of threes. Beat by a pair of fours.','You bluff. They know. Everybody always knows.','Busted flush. Doc Marla winks at you.']))}},
  cspickle:()=>{if(S.money<1)return toast('A dollar for a pickle. You don\'t have it.');if(!onceToday('cspickle'))return toast('Wanda limits folks to one a day, since the incident.');S.money-=1;S.energy=Math.min(100,S.energy+8);sfx.pick();toast('Cold, sour, perfect. +8 energy')},
  cscandy:()=>say('The candy jars','Horehound, licorice whips, root beer barrels, huckleberry drops. One jar is labeled FOR THE BIG FELLA and gets filled every Friday. It is always empty by Saturday.'),
  cshats:()=>toast(pick(['Too small. Everything in here is too small or for a horse.','A coonskin cap. The coon looks surprised.','A straw hat. You look like you know about hay.'])),
  cshattie:()=>say('Hattie',pick(['I was born in the room over this store. Wanda keeps the Christmas lights in it now.','In \'58 my brother took a picture up the Wind. Sold it to a man from Seattle. Never saw the man or the picture again.','You sit by this stove long enough, you\'ll hear everything twice.'])),
  cgradio:()=>say('The radio',pick(['Static, then a steel guitar, then a man selling a goat. He sounds sad about it.','"...and the pass is bare and wet. Chains advised above three thousand feet..."','Static. Then three slow knocks. Then static. The cat leaves the room.'])),
  cgorv:()=>say('Grandpa Orv',pick(['"...put it in the can..." he says, without opening his eyes.','He snores. It sounds exactly like the pump out front.','"Ain\'t for sale," he mumbles. You didn\'t ask about anything.','He opens one eye. "You seen it too, huh." Then he\'s asleep again.'])),
  fsrelief:()=>say('The relief map','The whole Gifford Pinchot in plaster: St. Helens with her top gone, Adams all white, the Wind River cut like a knife mark. Over on the Divide, somebody has pressed a thumbprint into the plaster, and then four more, in a curve.'),
  fstools:()=>say('The fire tools','Pulaskis, shovels and drip torches, every edge filed bright. Initials on the handles go back to the thirties.'),
  fspacks:()=>say('The packs','Forty-five pounds each: hose, water, shelter, and one squashed peanut butter sandwich per firefighter.'),
  fsradio:()=>say('The lookout radio',pick(['"Red Mountain, clear. Visibility sixty miles. One elk. He\'s lookin\' at me."','"Lookout to base, I got a smoke. Cancel that. That\'s a fella barbecuin\'."','"...somebody\'s knockin\' on trees down below me again. Tell \'em to quit."'])),
  fsowl:()=>say('The owl','A barred owl found by the highway, mounted long ago. The card says DO NOT PET. The head is worn smooth.'),
  fsfiles:()=>toast('Timber sales, trail permits, and a fat folder marked MISC (TALL).'),
  fsjuni:()=>say('Juniper (seasonal)',pick(['Four months of trail work. I\'ve dug so many water bars I dream in gravel.','I found a nest of ferns up Falls Creek. Bed-sized. Pat said elk. Elk don\'t weave.','Huckleberries come in up by Indian Heaven in late summer. Bears know. Beat the bears.'])),
  posort:()=>toast('RURAL ROUTE 1, RURAL ROUTE 2, HOT SPRINGS, and a slot that just says DALE. It\'s stuffed with fan mail.'),
  popile:()=>say('The package pile','Boots, chainsaw parts and a crate stamped LIVE with a lot of holes in it. Something inside peeps. The return address is a chick hatchery. Probably.'),
  popen:()=>toast('Out of ink since 1994. The chain still works great.'),
  pocurtis:()=>say('Curtis (mail carrier)',pick(['Sixty-one miles of dirt road a day. I\'ve been bit by everything but a fish.','There\'s a mailbox past Panther Creek with no house. Somebody empties it, though.','Neither snow nor rain, they say. They don\'t say a thing about what throws rocks at the truck.'])),
  hcview:()=>{if(onceToday('hcview'))xp('Fishing',3);say('The viewing window','You\'re nose to nose with a spring Chinook as long as your leg. It looks at you. It is not impressed.')},
  hctrays:()=>say('The egg trays','Thousands of orange eggs, each with two black dots. The dots are eyes. They are all looking at you.'),
  hcscope:()=>say('The microscope','A fish scale, ringed like a tree. Ned says you can read every year it spent at sea, if you squint right.'),
  hcned:()=>say('Ned (fish tagger)',pick(['I clip a fin and drop in a tag no bigger than a pencil dot. Forty thousand so far. My thumbs are ruined.','One came back with a tag from Alaska and a bite out of it. Seal, probably. Big seal.','Night shift, somethin\' takes one fish off the rack. Just one. Leaves the bones stacked real neat.'])),
  hsdrink:()=>{if(!onceToday('hsdrink'))return toast('One cup a day. Any more and you\'ll set off a compass.');S.energy=Math.min(100,S.energy+6);buzz=0;toast('Warm eggs and old pennies. You feel oddly wonderful. +6 energy')},
  hsarne:()=>say('Big Arne',pick(['Thirty-one years in the woods. My knees only talk to me in here.','I used to set chokers with Dale. Man could whistle so loud the trees leaned.','Water\'s hot \'cause of the volcano. Nobody likes when I say that out loud.'])),
  stcone:()=>{if(S.money<3)return toast('Three bucks for a cone.');if(S.energy>=100)return toast('You\'re stuffed. Save it for after the hike.');S.money-=3;S.energy=Math.min(100,S.energy+18);sfx.pick();toast('Huckleberry. It melts down your wrist. Worth it. +18 energy')},
  stgear:()=>say('Trail gear','Boots, trail mix and bear bells. Bev has crossed out BEAR BELLS and written DINNER BELLS.'),
  stbook:()=>{const f=onceToday('stbook');if(f)addRep('Carson',1);say('The hiker register',pick(['"Mile 2,170. Knees gone. Morale: cone." -Moonpie','"Followed for three miles above Panther Creek. Polite distance. Left it a granola bar." -Tumbleweed','"Best store on the trail. Only store on the trail." -Crumbs']))},
  stmoon:()=>say('Moonpie (thru-hiker)',pick(['Walked here from Mexico. The cone freezer was visible from California, spiritually.','You lose track of days. I\'m pretty sure it\'s either Tuesday or June.','Somethin\' stacked my trekking poles in an X outside the tent. Neat trick. No footprints I\'d call feet.'])),
  crharness:()=>say('The harnesses','Every buckle has been checked and initialed. One harness is in a size nobody here ordered. It would fit a refrigerator.'),
  crrings:()=>{if(onceToday('crrings'))xp('Woodcraft',3);say('The log slice','You count rings until you lose your place around 1850. Little flags mark the big fires. One flag near the outer edge just says "1969: ???"')},
  crvole:()=>say('The terrarium','A red tree vole looks up from a fir needle like you\'ve interrupted something. The label says HE CAME BACK.'),
  crmick:()=>say('Mick (crane operator)',pick(['Two hundred fifty feet up and the wind talks to you. Mostly it says come down.','I can set that gondola on a treetop soft as an egg. Never broke a branch. Broke a thermos.','From the cab I can see every clearing for miles. There\'s one that wasn\'t there last year. Round. Trampled.'])),
  chradio:()=>say('The ham radio',pick(['"CQ, CQ, this is Beaver Campground..." Somebody in Finland answers. They want to know about Bigfoot.','Static, and a voice reading river levels like poetry.','Vern leans in. "Lars, up at Paradise. You awake?" A long pause. "No."'])),
  chphotos:()=>say('The old photographs','Men in wool and suspenders, a log guard station going up, a fancy hotel by the spring. In the back row of the crew picture, one man stands a head and a half over everybody. He\'s blurry. He\'s the only one who\'s blurry.'),
  chbox:()=>{if(!onceToday('chbox'))return toast('Picked over. Two socks, neither a friend of the other.');if(rnd()<.5){const it=pick(['Candy Bar','Trail Mix','Jerky']);give(it);sfx.pick();toast(`Score: somebody left a ${it.toLowerCase()}.`)}else toast(pick(['A paperback with the last page torn out.','Half a tube of sunscreen. Expired in another century.','A note: "Took the rope. Left the good vibes."']))},
  chcarve:()=>say('The carvings','Names and dates back to 1911, cut into the logs. Lowest of all, near the floor, is a hand. Not carved around a hand. Just a hand, pressed into the wood, the fingers as long as your forearm. Lars hangs his hat over it.')
});
