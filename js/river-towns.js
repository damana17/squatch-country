// Home Valley (1950s fishing stop), Cook (mill and railroad hamlet) and Underwood (orchard bluff): outsides and rooms
/* ---------- outsides (see js/bldg-art.js) ---------- */
const rtTin=(pts,col='#9a5a3a')=>{PG(col,pts);pc.save();pc.beginPath();pts.forEach(([x,y],i)=>i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y)));pc.closePath();pc.clip();const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=[];for(let x=x0;x<x1;x+=2.6)s.push([x,y0,x,y1]);baLines(sh(col,-.25),.5,s,.7);const r=mulberry(Math.round(x1*7+y1));for(let i=0;i<7;i++)E(r()<.5?'rgba(90,40,20,.35)':'rgba(190,180,170,.3)',x0+r()*(x1-x0),y0+r()*(y1-y0),3+r()*4,1.6+r()*2,0,0);pc.restore()};
const rtBoat=(x,y,w,col,trim='#f0ece0')=>{PG(col,[[x,y-6],[x+w,y-8],[x+w-4,y],[x+4,y]]);LN(trim,.9,[[x+.6,y-6],[x+w-.4,y-8]]);LN(trim,.6,[[x+2,y-3],[x+w-2,y-3.6]])};
const rtGambrel=(w,top,eave,ov)=>[[-ov,eave],[w*.14,top+(eave-top)*.38],[w/2,top],[w*.86,top+(eave-top)*.38],[w+ov,eave]];
Object.assign(BLDG_ART,{
  /* Home Valley: faded pastels, neon, drift boats */
  // Mint roadside store and cafe under a giant fiberglass steelhead
  hv_store:u=>{const{W:w,B}=u,mint='#9fc4ae',cr='#f4ecd8',red='#c8483a';
    RR(mint,0,26,w,B-26,.8);baLines(sh(mint,-.12),.4,[[0,36,w,36],[0,46,w,46],[0,56,w,56]],.8);baBrick(0,B-12,w,12,'#b8705a');
    PG(cr,[[-6,30],[-6,22],[w+6,8],[w+6,18]]);PG(red,[[-6,30],[-6,27.4],[w+6,15],[w+6,18]],0);baSnow(u,[[-6,22],[w+6,8]],2.4);
    // the fish
    LN('#5a5a5a',1.2,[[30,20],[30,10]]);LN('#5a5a5a',1.2,[[62,16],[62,8]]);E('#8fa6ae',46,2,30,8,-.1);E('#d8e0e0',44,5,24,3.6,-.1,0);E('rgba(216,110,110,.6)',46,2.4,24,1.8,-.1,0);PG('#8fa6ae',[[72,-1],[86,-11],[84,9]]);PG('#7a9098',[[38,-5],[50,-12],[54,-5.6]]);E('#f8f8f0',24,1,2.2,2.2,0,0);E('#1a1a1a',23.6,1,1.2,1.2,0,0);LN('#3a4a50',.7,[[17,6],[23,6.6]]);for(let i=0;i<12;i++)E('#5a6e76',34+((i*9)%36),-2.6+((i*3)%4),.7,.6,0,0);
    baSnow(u,[[26,-4],[46,-7],[66,-5]],1.6);
    baSign('HOME VALLEY STORE',14,27,w-28,8.6,'#2a4a5a',{trim:cr});baWin(u,5,40,30,19,{trim:cr,mull:3});baWin(u,61,40,30,19,{trim:cr,mull:3});
    baText('EAT',20,50,18,8,u.night?'#ff6a9a':red);if(u.night){const a=pc.globalAlpha;pc.globalAlpha=.2;E('#ff6a9a',20,50,12,8,0,0);E('#40d0ff',76,50,12,8,0,0);pc.globalAlpha=a}baText('BAIT',76,50,20,8,u.night?'#40d0ff':'#2a6a9a');
    baDoor(u,w/2,13,25,red,{glass:true,trim:cr});baAwning(38,38,20,6,red,cr,6);
    rtBoat(1,B-2,26,'#4a7a9a');E('#2a2a2a',14,B-1,2.4,2.4);RR('#e8ecec',w-16,B-13,11,12,1);baText('ICE',w-10.5,B-8,9,4,'#2a6ad8');if(u.snow)RR('#f4f6fa',w-16.4,B-14.4,11.8,2,.8,0)},
  // Turquoise motor court with a big arrow sign and a row of doors
  hv_motel:u=>{const{W:w,B}=u,tq='#6fb0b0',cr='#f6efdc',pk='#d8786a';
    baClap(0,36,w,B-36,cr,3);RR(tq,0,B-14,w,14,.3);PG('#5a6a6a',[[-5,37],[-2,29],[w+2,29],[w+5,37]]);RR(tq,-5,36,w+10,2.4,.3);baSnow(u,[[-2,29],[w+2,29]],2.4);
    // office in the middle pokes up
    baBrick(34,24,28,B-24,'#c89a7a');PG(pk,[[30,26],[34,18],[66,22],[66,27]]);baSnow(u,[[34,18],[66,22]],1.8);
    // sign
    LN('#6a6a6a',1.4,[[w-14,30],[w-14,-10]]);LN('#6a6a6a',1.4,[[w-6,30],[w-6,-10]]);RR(tq,w-30,-24,32,17,2);RR(cr,w-28.6,-22.6,29.2,14.2,1.4,0);baText('MOTEL',w-14,-15.6,26,9,u.night?'#ff5a4a':'#c8402a');PG('#e8b830',[[w-34,-7],[w-6,-7],[w-6,-2],[w-40,-2],[w-40,3],[w-50,-5],[w-40,-12],[w-40,-7]]);
    for(let i=0;i<9;i++)E(u.night?(Math.floor(T*6)%9===i?'#fff6c0':'#b8802a'):'#fff0b0',w-45+i*4.4,-4.6,1,1,0,0);if(u.night)baNeon(u,[[w-29.6,-23.6],[w+1.4,-23.6],[w+1.4,-7.6],[w-29.6,-7.6],[w-29.6,-23.6]],'#ff5a8a',.6);
    for(const[x,n]of[[3,1],[19,2],[65,3],[81,4]]){RR(sh(cr,-.16),x-.8,44,9.6,B-44,.3);RR(pk,x,45,8,B-45,.3);E('#e8c030',x+6.4,60,.6,.6,0,0);baText(String(n),x+4,50,5,4,cr);baWin(u,x+9.6,47,5,9,{trim:tq,mull:1});RR('#d8e0e0',x+9.4,59,5.6,4,.3)}
    baDoor(u,w/2,11,24,'#3f5a3f',{glass:true,trim:cr});baText('OFFICE',w/2,44.6,20,4,'#f6efdc');RR(u.night?'#ff5a3a':'#7a3a2a',38,31,20,5,.6);baText('VACANCY',48,33.6,17,3.4,'#fff0d8');
    for(const x of[14,78]){LN('#f4f4f0',.9,[[x-3,B-9],[x,B-3],[x+5,B-3]]);LN('#f4f4f0',.9,[[x,B-3],[x-2,B]]);LN('#f4f4f0',.9,[[x+4,B-3],[x+5,B]]);LN(pk,1.2,[[x-2.6,B-8],[x,B-3.6]])}E(u.snow?'#f4f6fa':'#e87ab0',1,B-5,2,2.4);LN('#e87ab0',.8,[[1,B-3],[1,B]])},
  // Open timber picnic shelter with tables, string lights and a horseshoe pit
  hv_shelter:u=>{const{W:w,B}=u,tb='#7a5434',gr='#5a7a6a';
    RR('#b8ae9a',0,B-6,w,6,.4);for(const x of[5,w-5]){RR(tb,x-2.4,14,4.8,B-14,.5);baStone(x-3.6,B-9,7.2,9,'#8a8478',x)}for(const x of[w*.34,w*.66])RR(sh(tb,-.2),x-1.4,14,2.8,B-20,.3);
    RR('#8a6038',18,B-13,18,2,.4);LN('#6a4424',1.2,[[21,B-12],[19,B-4]]);LN('#6a4424',1.2,[[33,B-12],[35,B-4]]);RR('#8a6038',16,B-8,5,1.4,.3);RR('#8a6038',33,B-8,5,1.4,.3);E('#c8302a',27,B-14,2.6,1.4);RR('#8a6038',46,B-13,18,2,.4);LN('#6a4424',1.2,[[49,B-12],[47,B-4]]);LN('#6a4424',1.2,[[61,B-12],[63,B-4]]);
    PG(gr,[[-7,16],[10,-6],[w-10,-6],[w+7,16]]);const s=[];for(let x=-4;x<w+6;x+=5)s.push([x,15,x*.8+w*.1,-5]);baLines(sh(gr,-.22),.5,s,.6);LN(sh(gr,-.35),1.2,[[-7,16],[w+7,16]]);baSnow(u,[[-7,16],[10,-6],[w-10,-6],[w+7,16]],2.8);
    baSign('PICNIC SHELTER',w/2-24,5,48,7,'#3a2a1a',{trim:tb});for(let i=0;i<11;i++){const x=6+i*(w-12)/10,y=18+Math.sin(i/10*Math.PI*3)**2*2.6;E(u.night?['#ffd060','#ff7a6a','#7ad0ff'][i%3]:'#e8dcc0',x,y,1.1,1.3,0,0);if(u.night)E('rgba(255,220,130,.16)',x,y,3.6,3.6,0,0)}
    LN('#5a5a5e',1.4,[[w-13,B],[w-13,B-9]]);LN('#8a8a8e',1.2,[[w-15.4,B-1],[w-15.6,B-4],[w-13,B-5.4],[w-10.4,B-4],[w-10.6,B-1]])},
  // Camp host in an old school bus
  camp_homevalley:u=>{const{W:w,B}=u,yl='#e0a830',gr='#3f6a5a';
    RR(yl,-3,8,w-4,B-14,3);RR(yl,w-10,18,13,B-24,2.4);RR('#f0ece0',-1,5.6,w-9,4,2);baSnow(u,[[-1,5.6],[w-10,5.6]],2);RR('#2a2a2a',-3,26,w+4,1.4,0,0);RR('#2a2a2a',-3,30,w+4,1,0,0);
    for(let i=0;i<3;i++){RR('#3a3a3a',1+i*8.6,12,7.6,9,.6);RR(u.glow,1.8+i*8.6,12.8,6,7.4,.4,0)}RR(gr,1.8,12.8,2,7.4,.2,0);RR(gr,16.6,12.8,2,7.4,.2,0);RR(u.glow,w-18,12,7,9,.4);E('#f4f0c8',w+1.6,25,1.4,1.8);
    for(const x of[8,w-7]){E('#1a1a1a',x,B-4.4,5,5);E('#9a9a9a',x,B-4.4,2.2,2.2,0,0)}baDoor(u,w/2,10,20,gr,{glass:true,trim:'#3a3a3a',up:4});RR('#8a6a42',w/2-6,B-3,12,3,.3);RR('#5a5a5a',4,-2,3,9,.4);E('#5a5a5a',5.5,-2.4,2.6,1);
    baSign('CAMP HOST',5,-5.4,w-12,7,'#3a2a1a',{trim:yl});E('#c86a2a',-2,B-3,2.4,2.8);for(let i=0;i<4;i++)E(['#e87ab0','#f4f0e4','#7ad0ff','#5a9a3a'][i],19+i*3,23.8,1,1,0,0)},
  /* Cook: weathered boards, rusty tin, rail ties */
  // Fish hatchery in the old sawmill: flume, water wheel, rusted roof
  ck_hatch:u=>{const{W:w,B}=u,bd='#8a7a68';
    baBatten(14,20,w-14,B-20,bd,3.6);rtTin([[8,24],[w*.62,-14],[w+6,16],[w+6,24]]);baSnow(u,[[8,24],[w*.62,-14],[w+6,16]],3);PG(sh(bd,-.1),[[32,24],[w*.62,-4],[w-12,24]]);const s=[];for(let x=38;x<w-14;x+=3.6)s.push([x,24,x,24-Math.max(0,(1-Math.abs(x-w*.6)/30)*22)]);baLines('#5a4c3e',.4,s,.6);baWin(u,w*.62-7,6,14,11,{trim:'#5a4632',mull:3,rows:2});
    baSign('FISH HATCHERY',30,26,58,8.4,'#3f5a3f',{trim:'#b8a888'});
    // flume and water wheel
    RR('#6a5440',-4,26,34,4,.3);baLines('#4a3828',.8,[[2,30,2,B],[26,30,26,B-40]]);RR('#7ab0c0',-4,25,32,1.6,0,0);const cx=13,cy=54,a=T*.8;E('#5a4432',cx,cy,18,18);E('#3a5a68',cx,cy,13.6,13.6,0,0);for(let i=0;i<10;i++){const q=a+i*Math.PI/5;LN('#7a5c40',1.4,[[cx,cy],[cx+Math.cos(q)*16,cy+Math.sin(q)*16]]);LN('#9a7a58',2,[[cx+Math.cos(q)*15,cy+Math.sin(q)*15],[cx+Math.cos(q)*19,cy+Math.sin(q)*19]])}E('#3a2a1e',cx,cy,3,3);if(!u.snow)for(let i=0;i<5;i++){const t=(T*1.4+i/5)%1;E('rgba(220,240,245,.7)',27+Math.sin(i*3)*1.6,30+t*36,1.2,1.8,0,0)}E('#7ab0c0',18,B-1.6,17,2.4,0,0);
    baWin(u,64,40,12,15,{trim:'#5a4632',mull:2,rows:3});baWin(u,80,40,12,15,{trim:'#5a4632',mull:2,rows:3});baDoor(u,w/2,14,25,'#6a3a2a',{dbl:1,trim:'#b8a888'});
    E('#a87a44',60,B-3,4,3.4);E('#c89a62',60,B-3,2.2,1.8,0,0);E('#a87a44',68,B-3,4,3.4);E('#c89a62',68,B-3,2.2,1.8,0,0);E('#a87a44',64,B-8.6,4,3.4);E('#c89a62',64,B-8.6,2.2,1.8,0,0);baChimney(u,w-14,-10,6,18,'#7a5a4a')},
  // Retired red caboose on its own bit of track
  ck_caboose:u=>{const{W:w,B}=u,rd='#a8342a';
    RR('#8a8078',-4,B-4,w+8,4,.3);const s=[];for(let x=-2;x<w+4;x+=6)s.push([x,B-3,x,B]);baLines('#4a3828',2.4,s);LN('#9aa0a4',1.2,[[-4,B-4],[w+4,B-4]]);
    RR(rd,5,20,w-10,B-32,.8);const q=[];for(let x=9;x<w-6;x+=3.4)q.push([x,21,x,B-13]);baLines(sh(rd,-.2),.4,q,.7);RR('#3a3430',1,16,w-2,5,1.4);baSnow(u,[[1,16],[w-1,16]],2.2);RR(rd,w/2-13,3,26,14,.8);RR('#3a3430',w/2-16,0,32,4,1.4);baSnow(u,[[w/2-16,0],[w/2+16,0]],2);baWin(u,w/2-11,6,9,7,{trim:'#e8c860',mull:1});baWin(u,w/2+2,6,9,7,{trim:'#e8c860',mull:1});
    RR('#2a2a2a',2,B-13,w-4,3.4,.4);for(const x of[11,20,w-20,w-11]){E('#2a2a2a',x,B-6,3.6,3.6);E('#7a7a7a',x,B-6,1.4,1.4,0,0)}baWin(u,9,27,10,10,{trim:'#e8c860',box:'#5a3a22'});baWin(u,w-19,27,10,10,{trim:'#e8c860',box:'#5a3a22'});baDoor(u,w/2,10,22,'#e8c860',{trim:'#3a3430',up:8});
    RR('#8a6a42',w/2-8,B-8,16,2.4,.3);RR('#8a6a42',w/2-6,B-4.6,12,4.6,.3);baText('S P & S',w/2,24.4,20,3.6,'#e8c860');for(const x of[0,w]){LN('#e8c860',.9,[[x,20],[x,B-11]]);LN('#e8c860',.9,[[x-2,30],[x+2,30]])}RR('#3a3430',8,6,3,11,.4)},
  // Round house in the old sawdust burner
  ck_burner:u=>{const{W:w,B}=u;
    const pts=[[4,B],[16,8],[w-16,8],[w-4,B]];rtTin(pts,'#8a5440');baLines('#5a3426',.8,[[7.4,42,w-7.4,42],[10.6,28,w-10.6,28],[13,18,w-13,18]]);E('#6a6460',w/2,7,w/2-15,4);PG('#8a8480',[[16,7],[22,-6],[w/2,-11],[w-22,-6],[w-16,7]]);baLines('#5a5450',.5,[[22,-6,20,7],[w/2,-11,w/2,7],[w-22,-6,w-20,7],[19,1,w-19,1]]);baSnow(u,[[16,7],[22,-6],[w/2,-11],[w-22,-6],[w-16,7]],2);for(let i=0;i<3;i++){const t=(T*.3+i/3)%1;E(`rgba(210,210,210,${.35*(1-t)})`,w/2+t*5,-13-t*10,2+t*3,1.6+t*2,0,0)}
    for(const x of[16,w-25])baWin(u,x,31,9,10,{trim:'#e8d8b0',arch:1});E('#e8d8b0',w/2,24,5,5);E(u.glow,w/2,24,4,4,0,0);baLines('#e8d8b0',.6,[[w/2-4,24,w/2+4,24],[w/2,20,w/2,28]]);baDoor(u,w/2,12,20,'#3a5a6a',{arch:1,trim:'#e8d8b0'});RR('#8a6a42',w/2-9,B-2,18,2.2,.3);for(const x of[9,w-9])baBush(u,x,B,3.4,'#6a7a3a')},
  // Little train depot with a semaphore
  ck_depot:u=>{const{W:w,B}=u,yl='#d8b868',gr='#3a5a44';
    RR('#7a5a3a',-4,B-3,w+8,3.2,.3);const s=[];for(let x=0;x<w+4;x+=4)s.push([x,B-3,x,B]);baLines('#4a3420',.4,s);baBatten(5,22,w-10,B-25,yl,3.2);RR(gr,5,40,w-10,2,0,0);PG('#6a4438',[[-7,25],[10,4],[w-10,4],[w+7,25]]);baLines('#4a2c24',.4,[[0,18,w,18],[4,12,w-4,12]]);baSnow(u,[[-7,25],[10,4],[w-10,4],[w+7,25]],2.8);PG(yl,[[w/2-9,20],[w/2,9],[w/2+9,20]]);E(gr,w/2,16,3.4,3.4);E('#f4f0e4',w/2,16,2.6,2.6,0,0);LN('#1a1a1a',.5,[[w/2,16],[w/2,14]]);LN('#1a1a1a',.5,[[w/2,16],[w/2+1.4,16.6]]);
    for(const x of[4,w-4]){LN(gr,1.2,[[x,36],[x+(x<9?-7:7),25]])}baWin(u,10,29,11,11,{trim:gr,rows:2});baWin(u,w-21,29,11,11,{trim:gr,rows:2});baDoor(u,w/2,10,22,gr,{glass:true,trim:'#f0e4c0',up:2});RR('#f0e4c0',w/2-9,25.6,18,5,.3);baText('COOK',w/2,28.2,16,4,'#3a2a1a');
    LN('#f4f0e4',1.4,[[w+1,B],[w+1,-12]]);{const u2=Math.sin(T*.3)>0?-.6:.2;PG('#c8302a',[[w+1,-10],[w+1+Math.cos(u2)*11,-10+Math.sin(u2)*11-1.6],[w+1+Math.cos(u2)*11,-10+Math.sin(u2)*11+2],[w+1,-6.6]])}E(u.night?'#40ff60':'#3a8a4a',w+1,-12,1.4,1.4);RR('#7a4a2a',8,B-10,9,7.4,.5);RR('#8a6038',10,B-15,6,5,.5);baLines('#3a2a1a',.6,[[8,B-7,17,B-7]])},
  // Net-hung house on pilings
  ck_stilts:u=>{const{W:w,B}=u,bd='#7a8a90';
    for(const x of[6,18,w-18,w-6]){LN('#5a4632',2.2,[[x,36],[x,B]])}baLines('#5a4632',1,[[6,B-4,18,40],[w-6,B-4,w-18,40]]);baClap(3,16,w-6,24,bd,2.8);rtTin([[-4,18],[w/2,-8],[w+4,18]],'#8a6048');baSnow(u,[[-4,18],[w/2,-8],[w+4,18]],2.6);RR('#6a4a2e',-3,38,w+6,3,.3);baRail('#6a4a2e',-1,w/2-9,31,7);baRail('#6a4a2e',w/2+9,w+1,31,7);
    baWin(u,9,21,11,9,{trim:'#e8e0c8'});baWin(u,w-20,21,11,9,{trim:'#e8e0c8'});RR('#e8e0c8',w/2-6,20,12,19,.3);RR('#c86a3a',w/2-5,21,10,18,.3);E('#d8b070',w/2+3,31,.6,.6,0,0);
    for(let i=0;i<6;i++)PG('#8a6a42',[[w/2-6,41+i*3],[w/2+6,41+i*3],[w/2+6,42.6+i*3],[w/2-6,42.6+i*3]],0);const s=[];for(let i=0;i<7;i++){s.push([w-17+i*2.2,41,w-19+i*2.6,B-4]);s.push([w-18,43+i*2,w-3,43+i*2])}baLines('#b8b090',.35,s,.9);for(let i=0;i<4;i++)E(['#e8602a','#f4f0e4'][i%2],w-16+i*4,42,1.3,1.5);rtBoat(1,B,20,'#5a7a4a')},
  /* Underwood: white farmhouses, red barns, fruit crates */
  // Spring Creek Hatchery in a white gambrel barn with a round tank tower
  uw_hatch:u=>{const{W:w,B}=u,wh='#f2eee2',tl='#2f5a6a';
    const ro=rtGambrel(w-26,-12,24,5);baBatten(0,20,w-26,B-20,wh,4);PG(wh,[[0,24],[10,1],[(w-26)/2,-9],[w-36,1],[w-26,24]]);PG(tl,[...ro,[w-26,24],[w-36,3],[(w-26)/2,-7],[10,3],[0,24]]);baSnow(u,ro,2.6);
    baWin(u,(w-26)/2-5,4,10,9,{trim:tl,rows:2});LN('#5a5a5a',.8,[[(w-26)/2,-12],[(w-26)/2,-18]]);{const q=Math.cos(T*.6);E('#c86a5a',(w-26)/2,-19,4.6*Math.max(.3,Math.abs(q)),1.5);PG('#c86a5a',[[(w-26)/2-3*q,-19],[(w-26)/2-6*q,-21],[(w-26)/2-6*q,-17]],0)}
    baSign('SPRING CREEK HATCHERY',2,17,w-30,7,tl,{trim:wh});baWin(u,5,30,14,13,{trim:tl,mull:2,rows:2});PG('#b8403a',[[3,B],[3,48],[17,48],[17,B]]);baLines(wh,.9,[[3,48,17,B],[17,48,3,B]]);baLines(wh,.9,[[3,48,17,48],[3,48,3,B],[17,48,17,B]]);baWin(u,w-38,30,9,13,{trim:tl,rows:2});
    baDoor(u,w/2,13,26,tl,{dbl:1,glass:true,trim:wh});
    // tank tower
    RR('#8a9298',w-25,12,25,B-12,1.4);baLines('#6a7278',.6,[[w-25,24,w,24],[w-25,36,w,36],[w-25,48,w,48]]);E('#7a8288',w-12.5,12,12.5,3.4);PG(tl,[[w-26,11],[w-12.5,-4],[w+1,11]]);baSnow(u,[[w-26,11],[w-12.5,-4],[w+1,11]],2);E('#3a7a9a',w-12.5,32,8,8);E('#8ac0d0',w-12.5,32,6.6,6.6,0,0);E('#c86a5a',w-12.5+Math.sin(T)*3,32,3.4,1.2,0,0);for(let i=0;i<7;i++){LN('#5a6268',.7,[[w-4,16+i*6],[w-1,16+i*6]])}
    for(const[a,b2]of[[w-30,-1+14],[w*.3,-10]])if(!u.snow){E('#f4f4f0',a+Math.sin(T*.7+a)*2,b2-6,1.8,1.2);}},
  // White orchard farmhouse with a wraparound porch, a pear tree and a fruit stand
  uw_farm:u=>{const{W:w,B}=u,wh='#f8f4e8',rd='#a83a2e';
    baClap(6,6,w-14,B-6,wh,2.6);PG('#5a6a62',[[0,10],[16,-10],[w-18,-10],[w-2,10]]);baLines('#46544e',.4,[[4,4,w-6,4],[9,-3,w-11,-3]]);baSnow(u,[[0,10],[16,-10],[w-18,-10],[w-2,10]],2.8);PG(wh,[[20,8],[31,-6],[42,8]]);PG('#5a6a62',[[17,9],[31,-9],[45,9],[42,10],[31,-4],[20,10]]);baWin(u,27,0,8,7,{trim:rd});for(const x of[10,45])baWin(u,x,12,8,11,{trim:rd,rows:2});baWin(u,27,13,8,10,{trim:rd,rows:2});
    PG('#5a6a62',[[-4,34],[4,27],[w-8,27],[w,34]]);baSnow(u,[[4,27],[w-8,27]],1.6);for(const x of[-1,16,44,w-4])RR(wh,x-1.1,34,2.2,B-36,.3);baWin(u,6,38,10,11,{trim:rd,mull:2});baWin(u,45,38,10,11,{trim:rd});baDoor(u,w/2,10,20,rd,{glass:true,trim:wh});baRail(wh,0,15,B-8,6);baRail(wh,45,w-6,B-8,6);RR('#b8a888',-3,B-2,w+2,2.2,.3);
    // pear tree and crates
    LN('#5a4030',1.8,[[w-1,B],[w-1,B-18]]);E(u.snow?'#dfe6e8':season()==='Spring'?'#f4d8e0':season()==='Fall'?'#c8a040':'#5a8a44',w-1,B-25,9,9);if(!u.snow&&season()!=='Spring')for(let i=0;i<6;i++)E('#d8c850',w-6+((i*5)%11),B-29+((i*4)%10),1.1,1.5,0,0);for(const x of[1,9]){RR('#9a7042',x,B-7,7,6,.4);for(let i=0;i<3;i++)E('#d8c850',x+1.4+i*2.1,B-7.6,1.3,1.4,0,0)}},
  // Red gambrel barn made into a house
  uw_barn:u=>{const{W:w,B}=u,rd='#a8382e',wh='#f4efe2';
    baBatten(3,18,w-6,B-18,rd,3.4);const ro=rtGambrel(w,-20,20,4);PG(rd,[[3,20],[w*.14,0],[w/2,-16],[w*.86,0],[w-3,20]]);PG('#4a4e50',[...ro,[w-2,21],[w*.83,1.6],[w/2,-15],[w*.17,1.6],[2,21]]);baSnow(u,ro,2.6);PG(wh,[[w/2-8,14],[w/2-8,0],[w/2,-7],[w/2+8,0],[w/2+8,14]]);PG(u.glow,[[w/2-6.6,13],[w/2-6.6,.8],[w/2,-5],[w/2+6.6,.8],[w/2+6.6,13]],0);baLines(wh,1,[[w/2,-6,w/2,13],[w/2-7,5,w/2+7,5]]);LN('#3a3a3a',1,[[w/2,-20],[w/2,-25]]);LN('#3a3a3a',.8,[[w/2-4,-23],[w/2+4,-23]]);E('#3a3a3a',w/2+2,-26,2.4,1.4);
    for(const x of[6,w-20]){baWin(u,x,27,14,13,{trim:wh,mull:2,rows:2,box:wh})}RR(wh,w/2-10,24,20,B-24,.3);RR(rd,w/2-9,25,18,B-25,.2);baDoor(u,w/2,11,22,'#5a2420',{glass:true,trim:wh});PG(wh,[[w/2-9,30],[w/2,25],[w/2+9,30],[w/2+9,32],[w/2,27.4],[w/2-9,32]],0);E('#d8b860',7,B-4,5,4.4);E('#c8a448',7,B-4,2.4,2.2,0,0);RR('#d8b860',w-15,B-8,12,8,1);baLines('#b8923a',.6,[[w-15,B-5.4,w-3,B-5.4],[w-15,B-2.6,w-3,B-2.6]])},
  // Water tower house with a big wind sock and kites
  uw_tower:u=>{const{W:w,B}=u,wd='#8a6a4a',tl='#3a7a8a';
    PG('#e8e2d0',[[14,B],[20,10],[w-20,10],[w-14,B]]);baLines('#c8c0aa',.5,[[19,18,w-19,18],[18,26,w-18,26],[17,34,w-17,34],[16,42,w-16,42],[15,50,w-15,50]]);baBatten(10,-12,w-20,24,wd,3);baLines('#3a3a3a',.9,[[10,-7,w-10,-7],[10,0,w-10,0],[10,8,w-10,8]]);PG(tl,[[6,-11],[w/2,-25],[w-6,-11]]);baSnow(u,[[6,-11],[w/2,-25],[w-6,-11]],2.2);baWin(u,w/2-8,-4,16,9,{trim:'#f4f0e4',mull:3});RR(wd,6,11,w-12,2.4,.3);baRail(wd,7,w-7,5,6);
    for(const x of[23,w-31])baWin(u,x,18,8,10,{trim:tl});baDoor(u,w/2,11,21,'#e8902a',{glass:true,trim:tl});baClap(-2,34,17,B-34,'#d8e0d8',2.6);PG(tl,[[-5,36],[6,26],[18,36]]);baSnow(u,[[-5,36],[6,26],[18,36]],1.8);baWin(u,2,40,9,9,{trim:tl});
    LN('#8a8a8a',.9,[[w-4,B],[w-4,-8]]);const s=Math.sin(T*2)*1.4;PG('#e8602a',[[w-4,-9],[w+6,-7+s],[w+6,-4+s],[w-4,-3]]);PG('#f4f0e4',[[w,-8.2+s*.4],[w+3,-7.6+s*.7],[w+3,-4+s*.7],[w,-3.6+s*.4]],0);{const kx=8+Math.sin(T*.6)*6,ky=-16+Math.cos(T*.8)*4;LN('#8a8a8a',.3,[[kx,ky+3],[16,36]]);PG('#c8302a',[[kx,ky-4],[kx+4,ky],[kx,ky+5],[kx-4,ky]]);PG('#e8c030',[[kx,ky-4],[kx+4,ky],[kx,ky]],0)}E('#e8c030',w-13,B-12,1.7,11);E('#40a0c8',w-9,B-11,1.6,10)}
});

/* ---------- rooms ---------- */
Object.assign(SCN.hv_store,{
  rows:["##################","#HHHHHH.gg..pp...#","#................#","#......kkkkkkk..w#","#......sssssss..w#","#.HH............w#","#.HH...tt..tt....#","#......tt..tt..yy#","#................#","########EE########"],
  fin:{floor:'check',floorCol:['#f0ead8','#9fc4ae'],wall:'tile',wallCol:'#e8d8c8',trim:'#c8483a',mat:'#2a4a5a',decor:[['neon',7,0,3,'PIE','#ff6a9a'],['fish',4,0,1,'#8fa6ae'],['fish',5,0,1,'#c86a5a'],['clock',11,0,1],['fish',14,0,1,'#8fa6ae'],['posters',1,0,2,['#4a7a9a','#c8483a']],['pic',15,0,2,'#a8d0e4','#4a7a9a','boat']]},
  spots:{...SCN.hv_store.spots,w:['Look in the bait tanks','hvbait'],p:['Look for the pie','hvpie'],t:['Sit down and order','store'],y:['Look at the wall of fame','hvfame']},
  npc:[{...SCN.hv_store.npc[0],x:10.5,y:2.7},{x:12.5,y:4.75,d:'u',o:{shirt:'#4a6a5a',plaid:null,hat:'cap',cap:'#e8e0c8',beard:'#c8c8c8'},name:'Skip',act:'hvskip'}],
  furn:{H:stvShelf('#d8ccb0',['#c8483a','#e8c030','#4a7a9a','#f4f0e4','#9fc4ae']),
    k:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#c8483a',0,5,16.2,10,q.l&&q.r?0:1,0);baLines('#f0ead8',.8,[[0,8,16,8],[0,11.6,16,11.6]]);RR('#f4efe0',-.1,1.4,16.3,4.4,.4,0);if(x%3===0){E('#d8a860',8,1,4,1.4);E('#5b3a6a',8,.4,3,.8,0,0)}if(!q.r){RR('#8a9298',4,-4,8,7,1);RR('#7ab070',5,-3,5,2.4,.3,0)}},
    s:(x,y)=>{LN('#c8ccd0',1.4,[[8,9],[8,14.6]]);E('#8a9298',8,14.6,3,1);E('#4aa0a0',8,8,4.4,2.6);E('#7ac8c4',8,7.4,3,1.4,0,0)},
    g:(x,y,r)=>{RR('#8a9298',0,-2,16.2,17,.3);RR('#4a4e52',1,3,14,5,.4,0);E('#8a4a2a',5,5,2,1.2,0,0);E('#c8302a',12,5,3,1,0,0);RR('#2a2a2a',1,10,14,3.4,.4,0)},
    p:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#8a9298',0,-3,32,18,1);RR('#eaf4f8',1.6,-1.6,28.8,15,.6,0);for(let i=0;i<3;i++)LN('#c8ccd0',.7,[[2,3+i*4.6],[30,3+i*4.6]]);E('#d8a860',8,11.4,4,1.2);RR('#f4f0e4',17,9,11,4,.3);baText('SOLD OUT',22.5,11,10,2.6,'#c8302a')}),
    w:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#4a4e50',1,q.u?0:-2,15,q.d?18:17,.6,0);RR('#3a7a8a',2.4,q.u?1:0,12,13,.6,0);for(let i=0;i<4;i++){const t=T*.8+i*1.7+y;E('#c8d4d8',8+Math.cos(t)*4,7+Math.sin(t*1.3)*4,1.5,.6,t,0)}RR('#f4f0e4',3,12,9,2.4,.2,0)},
    t:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{for(const[a,b2]of[[-1,12],[27,12]])RR('#4aa0a0',a,b2,6,11,2);RR('#8a9298',4,6,24,22,2);RR('#f4efe0',5,5,22,20,1.6,0);RR('#c8302a',13,12,1.8,3.4,.4);RR('#e8c030',16,12,1.8,3.4,.4);E('#fff',10,19,3,2);}),
    y:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',0,-3,32,18,.6);RR('#e8dcc0',1.6,-1.6,28.8,15,.3,0);for(let j=0;j<2;j++)for(let i=0;i<4;i++){RR('#f8f8f4',3+i*7,0+j*7,5.6,5.6,.2);E(['#8fa6ae','#c86a5a'][(i+j)%2],5.8+i*7,3+j*7,2,.8,0,0)}})}
});
Object.assign(SCN.hv_motel,{
  rows:["##############","#ZZ..vv..I.VV#","#............#","#.kkk...cc...#","#.......cc.B.#","#oo..........#","#............#","######EE######"],
  fin:{floor:'carpet',floorCol:['#5a8a8a','#c8a860'],wall:'panel',wallCol:'#a8805a',trim:'#6fb0b0',mat:'#d8786a',decor:[['window',7,0,2,'#f6efdc','street'],['fish',4,0,1,'#8fa6ae'],['clock',3,0,1],['neon',10,0,3,'VACANCY','#ff5a4a'],['rug',7,3,4,2,'#d8786a','#f6efdc']]},
  spots:{...SCN.hv_motel.spots,V:['Use the vending machine','vend'],o:['Look at the rod rack','mtrods'],c:['Flip through the magazines','mtmags']},
  npc:[{...SCN.hv_motel.npc[0],x:3.5,y:2.6},{x:10.6,y:5.6,d:'l',o:{shirt:'#3a5a3a',plaid:null,overalls:'#5a6a4a',hat:'beanie',cap:'#c8483a',beard:'#4a3424'},name:'Pete (steelheader)',act:'mtpete'}],
  furn:{k:stvCounter('#e8d8b0','#6fb0b0'),
    Z:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#f0f4f4',0,1,32,14,1.4);RR('#d8e0e0',1,-1,30,5,1);LN('#8a9298',.8,[[12,4],[20,4]]);baText('FISH ONLY',16,9.6,26,4,'#2a6a9a')}),
    v:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#6a4a2a',2,4,28,11,.8);RR('#3a2a1a',5,-7,22,14,2);RR(['#5a8aaa','#8aaa5a','#aa8a5a'][Math.floor(T*1.5)%3],7,-5,14,10,1.6,0);E('#c8c0a0',24,-3,1.2,1.2,0,0);E('#c8c0a0',24,1,1.2,1.2,0,0);LN('#8a8a8a',.7,[[16,-7],[11,-14]]);LN('#8a8a8a',.7,[[16,-7],[21,-14]])}),
    c:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{RR('#e8902a',1,0,12,14,3);RR('#f0a850',3,2,8,8,2,0);RR('#e8902a',19,0,12,14,3);RR('#f0a850',21,2,8,8,2,0);E('#6a4424',16,22,14,7);E('#8a6038',16,20.6,14,7);RR('#c8302a',9,18,7,5,.3);RR('#4a7a9a',17,19,7,5,.3)}),
    o:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#6a4a2a',1,9,30,5,.6);for(let i=0;i<6;i++){LN(['#3a5a3a','#8a4a2a','#2a3a5a'][i%3],.8,[[4+i*5,11],[6+i*5,-14]]);E('#b8bcc0',4.4+i*5,7,1.3,1.3)}})}
});
crsCamp(4,{rows:["##############","#HHkk.B.UU.bb#","#............#","#............#","######EE######"],at:{x:5.5,y:2.1},spots:{b:['Read the stickers by the bunk','busstick']},
  fin:{floor:'wide',floorCol:['#8a8474','#7e7868'],wall:'panel',wallCol:'#c8a040',trim:'#3f6a5a',mat:'#3a3a3a',decor:[['window',1,0,2,'#3a3a3a','river'],['window',4,0,2,'#3a3a3a','river'],['window',7,0,2,'#3a3a3a','river'],['window',10,0,2,'#3a3a3a','river'],['garland',1,0,12,'#e87ab0','#3f6a5a'],['runner',6,2,2,2,'#3f6a5a','#e0a830']]},
  furn:{H:crsWoodRack,B:crsBoard,U:crsStove,k:stvCounter('#e0c070','#3f6a5a'),b:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',0,-3,32,18,.8);RR('#5a8a9a',1.6,2,28.8,12,1.4);RR('#f4f0e8',2,1,8,9,1.6);for(let i=0;i<5;i++)E(['#c8483a','#e8c030','#4a7a9a'][i%3],13+i*3.6,8,1.2,1.2,0,0)})}});
Object.assign(SCN.hatchery_lws,{
  rows:["##################","#gggg..WWWW..tttt#","#................#","#~~~~~~~~~~~~~...#","#~~~~~~~~~~~~~...#","#................#","#....~~~~~~~~~~~~#","#....~~~~~~~~~~~~#","#.kkk.......i..nn#","#................#","########EE########"],
  fin:{floor:'wide',floorCol:['#8a7660','#7e6a56'],wall:'plank',wallCol:'#7a6a58',trim:'#4a3828',mat:'#3f5a3f',decor:[['tools',1,0,4],['sign',12,0,5,'COOK MILL 1902','#6a3a2a'],['stain',1,2,5,1,'rgba(60,110,130,.2)']]},
  spots:{...SCN.hatchery_lws.spots,g:['Look at the old mill gears','ckgears'],W:['Watch the water wheel','ckwheel'],t:['Check the egg trays','hctrays'],n:['Look at the nets','cknets']},
  npc:[{...SCN.hatchery_lws.npc[0],x:3,y:7.6},{x:14.8,y:5.6,d:'l',o:{shirt:'#8a4a3a',plaid:'#5a2a20',overalls:'#4a5a6a',hat:'cap',cap:'#5a5a5a',beard:'#e8e8e8'},name:'Bram (millwright)',act:'ckbram'}],
  furn:{k:stvCounter('#a88a62','#5a4632'),
    '~':(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#6a5440',q.l?-.1:0,q.u?-.1:0,16.3,16.3,0,0);RR('#3f7a86',q.l?0:2,q.u?0:2.4,16.2-(q.l?0:2)-(q.r?0:2),16.2-(q.u?0:2.4)-(q.d?0:2.4),0,0);const f=((T*10+x*16)%40);for(let i=0;i<2;i++)E('rgba(225,242,245,.4)',(f+i*9)%15+.5,4+((x*5+i*7)%9),1.8,.5,0,0);E('#a8bcc4',8+Math.sin(T*1.2+x*2+y)*4,8+Math.cos(T+x)*3,1.7,.6,0,0)},
    g:(x,y,r,sc)=>stvOnce(x,y,sc,4,1,()=>{const gear=(cx,cy,R,n,d,col)=>{const a=T*.5*d;for(let i=0;i<n;i++){const q=a+i/n*6.283;LN(col,2.4,[[cx+Math.cos(q)*R*.8,cy+Math.sin(q)*R*.8],[cx+Math.cos(q)*R*1.14,cy+Math.sin(q)*R*1.14]])}E(col,cx,cy,R,R);E(sh(col,-.3),cx,cy,R*.72,R*.72,0,0);for(let i=0;i<4;i++){const q=a+i*1.571;LN(col,1.6,[[cx,cy],[cx+Math.cos(q)*R*.8,cy+Math.sin(q)*R*.8]])}E('#2a2a2a',cx,cy,1.6,1.6,0,0)};gear(16,3,12,14,1,'#7a6a5a');gear(36,6,8,10,-1.5,'#8a5a44');gear(52,4,7,9,1.7,'#6a6a6e')}),
    W:(x,y,r,sc)=>stvOnce(x,y,sc,4,1,()=>{RR('#4a3828',0,-10,64,25,.6);RR(dark()>.3?'#16243e':'#a8d0dc',2,-8,60,21,.3,0);const a=T*.8;for(let i=0;i<10;i++){const q=a+i*.628;LN('#6a5440',1.8,[[32,10],[32+Math.cos(q)*18,10+Math.sin(q)*16]]);LN('#8a7058',2.2,[[32+Math.cos(q)*15,10+Math.sin(q)*13],[32+Math.cos(q)*19,10+Math.sin(q)*17]])}RR('#4a3828',0,12,64,4,0,0);for(const q of[16,32,48])LN('#4a3828',1,[[q,-8],[q,13]])}),
    t:SCN.hatchery_carson.furn.t,
    n:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{for(const a of[6,16,26]){LN('#8a6a42',1.2,[[a,14],[a-1,-6]]);E('#b8b090',a-1,-8,4.4,3.4);E('#d8d0b0',a-1,-8,3,2.2,0,0)}})}
});
Object.assign(SCN.hatchery_sc,{
  rows:["################","#LLLLLL..aaaa..#","#LLLLLL........#","#..............#","#.~~~~.....~~~~#","#.~~~~.....~~~~#","#......kkk.....#","#.i.........ee.#","#..............#","#######EE#######"],
  fin:{floor:'brick',floorCol:['#b8846a','#9a6a54'],wall:'clap',wallCol:'#e8e4d8',trim:'#2f5a6a',mat:'#2f5a6a',decor:[['garland',9,0,5,'#d8c850','#5a8a44'],['sign',2,0,4,'FISH LADDER','#2f5a6a'],['stain',6,3,4,1,'rgba(60,110,130,.18)']]},
  spots:{...SCN.hatchery_sc.spots,L:['Watch the fish ladder','uwladder'],a:['Look at the salmon tank','uwtank'],e:['Toss feed to the gulls','uwgulls']},
  npc:[{...SCN.hatchery_sc.npc[0],x:8.5,y:5.6},{x:8.4,y:2.7,d:'l',o:{shirt:'#e8c030',plaid:null,pants:'#3a5a8a',nocap:1,hair:'#a8542a',beard:null},name:'Teddy (volunteer)',act:'uwteddy'}],
  furn:{k:stvCounter('#d8c8a0','#2f5a6a'),
    L:(x,y,r,sc)=>stvOnce(x,y,sc,6,2,()=>{RR('#8a8a86',-1,-4,98,37,.6);for(let i=0;i<6;i++){const yy=22-i*4.6;RR('#3f7a8a',2+i*15.6,yy,14.4,32-yy-2,.3,0);RR('#b8d8e0',2+i*15.6,yy,14.4,2,.3,0);RR('#a8a8a4',1+i*15.6,yy-2,1.6,34-yy,.2,0);if(i<5)for(let k=0;k<3;k++)E('rgba(240,250,250,.7)',15+i*15.6+k*.6,yy-1+((T*9+k*3+i)%5),.9,1.3,0,0)}const t=(T*.5)%1,n=Math.floor(T*.5)%6,x0=8+n*15.6,y0=24-n*4.6;E('#c86a5a',x0+t*15.6,y0-Math.sin(t*Math.PI)*13-t*4.6,4.4,1.5,-.6+t*1.2)}),
    a:(x,y,r,sc)=>stvOnce(x,y,sc,4,1,()=>{RR('#3a4a50',-1,-8,66,23,.8);RR('#2f7088',1,-6,62,18,.6,0);pc.save();pc.beginPath();pc.rect(X(1),Y(-6),62*p,18*p);pc.clip();for(let i=0;i<6;i++){const q=((T*(5+i%3*2)+i*23)%84)-10,yy=-3+((i*5)%13);E(i%3?'#9ab0b8':'#c86a5a',q,yy,4,1.4,0,0);PG(i%3?'#9ab0b8':'#c86a5a',[[q-3,yy],[q-6,yy-1.8],[q-6,yy+1.8]],0)}for(let i=0;i<5;i++)LN('#4a8a5a',1,[[6+i*13,12],[7+i*13+Math.sin(T+i)*1.4,4]]);pc.restore()}),
    '~':(x,y,r,sc)=>stvOnce(x,y,sc,4,2,()=>{RR('#9a9a94',-1,-1,66,34,3);RR('#3f8a98',3,3,58,26,2,0);for(let i=0;i<14;i++){const q=T*.7+i*.8;E('#c8dce0',32+Math.cos(q)*(10+i%4*5),16+Math.sin(q*1.3)*(4+i%3*2.6),1.7,.7,q,0)}LN('#b8dce4',.7,[[8,8],[20,8]]);LN('#b8dce4',.7,[[40,24],[54,24]])}),
    e:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#8a6a42',1,5,30,10,.6);RR('#c8b078',3,-1,10,9,1);baText('FEED',8,3.6,8,3,'#5a3a22');E('#b8bcc0',22,4,5,2.4);E('#8a6a3a',22,3.4,3.6,1.4,0,0);E('#f8f8f4',28,-4+Math.sin(T*2),2.6,1.9);E('#f8f8f4',30,-6+Math.sin(T*2),1.4,1.3);PG('#e8a030',[[31,-6+Math.sin(T*2)],[33,-5.4+Math.sin(T*2)],[31,-5+Math.sin(T*2)]],0)})}
});

/* ---------- what you can do in them ---------- */
Object.assign(INTERIOR_ACTS,{
  hvbait:()=>say('The bait tanks','Minnows, crawdads, and a tank of nightcrawlers the size of garter snakes. One tank is labeled DO NOT TAP. The thing inside taps back.'),
  hvpie:()=>say('The pie case',pick(['Empty. It\'s always empty. Marge shrugs like a woman who has stopped asking.','One slice left! You blink. No slices left.','Crumbs, and a smear of huckleberry at about eight feet up the wall.'])),
  hvfame:()=>{if(onceToday('hvfame'))xp('Fishing',3);say('The wall of fame','Polaroids of big steelhead and bigger grins. In one from 1971, a man holds up a thirty-pounder at dawn. Behind him, out of focus in the willows, somebody very tall is holding up a bigger one.')},
  hvskip:()=>say('Skip',pick(['Been guidin\' the Wind for thirty years. Fish don\'t care. I respect that.','Drift boat\'s out front. Ran Shipherd Falls in her once. Won\'t be doin\' that again.','Best rod I ever lost got pulled out of the holder sideways. Into the trees. Sideways.'])),
  mtrods:()=>say('The rod rack','Every rod has a name tape. Two say DALE. One is bent in a full circle and labeled "THE ONE."'),
  mtmags:()=>toast(pick(['Steelhead Monthly, 1983. The cover fish looks tired.','A boat catalog with all the prices scribbled out by somebody\'s wife.','A crossword. 14 across, "Hairy, elusive": someone wrote MY SON-IN-LAW.'])),
  mtpete:()=>say('Pete (steelheader)',pick(['Four days, no fish. I\'ve never been happier.','You want \'em to bite, you gotta not want \'em to bite.','Fella in room 3 checked in with no luggage and real big boots. Never did see him leave. Never saw him at all, really.'])),
  busstick:()=>say('The stickers','WALL DRUG. SEE ROCK CITY. I BRAKE FOR STEELHEAD. And a bumper sticker from a place that isn\'t on any map: "WHERE IS THE HOLLOW?" Gary says it was on there when he bought the bus.'),
  ckgears:()=>say('The old mill gears','They still turn, though they don\'t drive anything now but memories. Initials are scratched in the biggest one. Bram says it bit a fella\'s thumb off in 1911 and the mill kept the thumb.'),
  ckwheel:()=>{if(onceToday('ckwheel'))S.energy=Math.min(100,S.energy+4);toast('Around and around. You could watch it all day. +a little peace')},
  cknets:()=>toast('Dip nets. One has a hole torn in it big enough for a person. A big person.'),
  ckbram:()=>say('Bram (millwright)',pick(['Cut the last log in \'62. Then the fish people came. Quieter work. Wetter.','Trains used to stop here. Now they just holler at us goin\' by.','Night watch, winter of \'58: somethin\' carried off a sixteen-foot timber. Carried. I saw the tracks. One set.'])),
  uwladder:()=>{if(onceToday('uwladder'))xp('Fishing',3);toast(pick(['One clears the last step and the whole room cheers. The room is you and Teddy.','A big one hangs in the current, thinking it over, then goes.','You catch yourself leaning uphill to help.']))},
  uwtank:()=>say('The salmon tank','A tule fall Chinook, all shoulders and teeth, hangs in the current like a blimp. The plaque says her name is Dolores and she is not to be released under any circumstances.'),
  uwgulls:()=>{toast(pick(['Forty gulls appear out of a clear sky.','One gull gets it all. He looks like he does this for a living.','You throw. They scream. It is a whole conversation.']))},
  uwteddy:()=>say('Teddy (volunteer)',pick(['I\'ve counted nine hundred and six. Then I sneezed. Now I\'ve counted one.','I\'m gonna be a fish scientist. Or a wrestler. Or a fish wrestler.','Mrs. Lindqvist pays me a dollar to chase deer out of the pears. One of \'em stood up. I gave her the dollar back.']))
});
