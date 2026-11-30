// Cougar (volcano and Squatch country) and Trout Lake (alpine climbing town): outsides and rooms
/* ---------- outsides (see js/bldg-art.js) ---------- */
const mtUp=(id,k)=>!!(S&&S.bizUp&&S.bizUp[id]&&S.bizUp[id][k]),mtOwn=id=>typeof owns==='function'&&owns(id); // owned businesses (js/business.js) show it
const mtLogs=(x,y,w,h,col,step=4.6)=>{RR(col,x,y,w,h,.5);for(let yy=y+step/2;yy<y+h;yy+=step){LN(sh(col,-.32),.5,[[x,yy+step/2],[x+w,yy+step/2]],.8);LN(sh(col,.16),.4,[[x,yy-.6],[x+w,yy-.6]],.6);E(sh(col,.28),x-.6,yy,2.1,2);E(sh(col,.28),x+w+.6,yy,2.1,2);E(sh(col,-.1),x-.6,yy,.8,.8,0,0);E(sh(col,-.1),x+w+.6,yy,.8,.8,0,0)}};
// A chainsaw-carved Bigfoot, h units tall, feet at (x,y)
const mtSquatch=(x,y,h,col='#6a4424',wave=0)=>{const k=h/20;RR(col,x-4*k,y-13*k,8*k,10*k,3*k);RR(col,x-3.6*k,y-5*k,3*k,5*k,k);RR(col,x+.6*k,y-5*k,3*k,5*k,k);LN(col,2.4*k,[[x-4*k,y-11*k],[x-6*k,y-4*k]]);LN(col,2.4*k,wave?[[x+4*k,y-11*k],[x+7*k,y-16*k+Math.sin(T*2)*k]]:[[x+4*k,y-11*k],[x+6*k,y-4*k]]);E(col,x,y-15.6*k,3.4*k,3.8*k);E('#c8a070',x,y-14.8*k,2*k,2.2*k,0,0);E('#1a1a1a',x-1*k,y-15.6*k,.5*k,.5*k,0,0);E('#1a1a1a',x+1*k,y-15.6*k,.5*k,.5*k,0,0);baLines(sh(col,-.3),.5*k,[[x-2*k,y-11*k,x-2.4*k,y-7*k],[x,y-10*k,x,y-6*k],[x+2*k,y-11*k,x+2.4*k,y-7*k]],.7)};
const mtLava=(x,y,w,h,seed)=>{RR('#2a2624',x,y,w,h,.6);const r=mulberry(seed*91+7);let k=0;for(let yy=y+2;yy<y+h-.5;yy+=3.8,k++)for(let xx=x+(k%2?4:2);xx<x+w-1;xx+=5.2){E(sh('#4a4440',(r()-.5)*.4),Math.min(xx,x+w-2.2),yy,2.5,1.7,0,0);if(r()<.4)E('#1a1816',xx+.6,yy,.6,.4,0,0)}};
// Swiss-style cut-out boards along an edge
const mtTrim=(x0,x1,y,col)=>{for(let x=x0;x<x1;x+=4)PG(col,[[x,y],[x+4,y],[x+3,y+2.6],[x+1,y+2.6]],0)};
Object.assign(BLDG_ART,{
  /* Cougar: heavy logs, lava rock, carved Bigfoots */
  // Lava rock tavern with a smoking volcano for a roof
  cg_tavern:u=>{const{W:w,B}=u,c=w/2;
    PG('#4a4440',[[-6,30],[c-34,14],[c-14,-16],[c-9,-13],[c-3,-15],[c+4,-12],[c+12,-16],[c+34,14],[w+6,30]]);PG('#5a524c',[[c-14,-16],[c-9,-13],[c-3,-15],[c-12,14],[c-34,14]],0);
    {const g=.6+Math.sin(T*2)*.2;PG(`rgba(255,${100+g*50|0},40,${u.night?.95:.8})`,[[c-9,-13],[c-3,-15],[c+4,-12],[c+7,0],[c+3,8],[c+10,20],[c+4,19],[c-2,8],[c-5,-2]],0);PG('#ffd060',[[c-5,-12.4],[c-1,-13.4],[c+1,-4],[c-1,2],[c-3,-4]],0)}for(let i=0;i<4;i++){const t=(T*.35+i/4)%1;E(`rgba(120,110,104,${.5*(1-t)})`,c-2+Math.sin(T+i)*2+t*4,-15-t*12,3+t*5,2.2+t*3.4,0,0)}
    if(u.snow)PG('#f4f6fa',[[c-14,-16],[c-9,-13.4],[c-11,-6],[c-17,-2],[c-22,4],[c-24,0]],0),PG('#f4f6fa',[[c+12,-16],[c+8,-13],[c+12,-4],[c+18,2],[c+22,0]],0),baSnow(u,[[-6,30],[c-34,14]],2.4),baSnow(u,[[c+34,14],[w+6,30]],2.4);
    mtLava(0,28,w,B-28,3);for(const x of[2,w-6])mtLogs(x,28,4,B-28,'#6a4830',7);RR('#4a3020',-5,27,w+10,4.4,.8);
    baSign('LAVA ROCK TAVERN',8,31.6,w-16,9,'#7a2a1e',{trim:'#2a1a14'});baWin(u,11,46,20,12,{trim:'#4a3020',mull:2});baWin(u,w-31,46,20,12,{trim:'#4a3020',mull:2});
    baNeon(u,[[14,55],[17,48],[20,55],[23,48],[27,55]],'#ff6a3a',.8);baText('COLD BEER',w-21,52,17,4,u.night?'#60d0ff':'#2a6a9a');
    RR('#4a3020',c-10,44,20,B-44,.5);baDoor(u,c,15,27,'#7a4a2a',{trim:'#4a3020'});E(u.glow,c,B-21,3.4,3.4);E('#b8bcc0',c-4.6,B-12,.8,2.6);
    mtSquatch(w-5,B,23,'#6a4424',mtOwn('tavern'));RR('#7a4a2a',3,B-10,7,9,2);baLines('#3a3a3a',.7,[[3,B-7.6,10,B-7.6],[3,B-3.4,10,B-3.4]]);
    if(mtUp('tavern','patio'))for(let i=0;i<10;i++){E(['#ffd060','#ff7a6a','#7ad0ff'][i%3],2+i*10,42.4+Math.sin(i*1.4)*1.2,1.1,1.3,0,0)}
    if(mtOwn('tavern'))for(let i=0;i<7;i++)PG(['#e8c030','#c8302a','#2a6ad8'][i%3],[[16+i*9,24.6],[21+i*9,24.6],[18.5+i*9,28.4]],0)},
  // Log motel: three cabins in a row and a carved Bigfoot holding the vacancy sign
  cg_motel:u=>{const{W:w,B}=u,lg='#8a5c38',gr='#3a5a3a';
    mtLogs(2,26,w-4,B-26,lg);PG(gr,[[-5,29],[6,14],[w-6,14],[w+5,29]]);baLines(sh(gr,-.25),.4,[[0,24,w,24],[3,19,w-3,19]]);baSnow(u,[[-5,29],[6,14],[w-6,14],[w+5,29]],2.6);
    for(const x of[14,w/2,w-14]){const m=x===w/2;PG(sh(gr,-.12),[[x-15,27],[x,m?-3:4],[x+15,27]]);PG(lg,[[x-10,26],[x,m?5:10],[x+10,26]]);baSnow(u,[[x-15,27],[x,m?-3:4],[x+15,27]],2)}
    baSign('COUGAR MOTEL',w/2-25,19,50,8,'#2a4a2a',{trim:'#c8a060'});LN('#c8a060',1,[[w/2-6,16],[w/2,9]]);LN('#c8a060',1,[[w/2+6,16],[w/2,9]]);
    baWin(u,9,32,10,10,{trim:'#e8d8b0',shut:gr,rows:2});baWin(u,w-19,32,10,10,{trim:'#e8d8b0',rows:2,shut:gr});baDoor(u,w/2,11,23,gr,{glass:true,trim:'#e8d8b0'});baText('1',24,44,4,5,'#e8d8b0');baText('2',w-24,44,4,5,'#e8d8b0');
    RR('#7a5a3a',-3,B-2.4,w+6,2.6,.3);mtSquatch(-1,B,25);RR('#f4ecd8',-9,B-13,16,6.4,.5);baText('VACANCY',-1,B-9.7,14,4.4,u.night?'#ff3a2a':'#a82a1e');for(const x of[30,w-34]){RR('#8a6038',x,B-8,6,1.4,.3);LN('#6a4424',1,[[x,B-13],[x+1,B-2]]);LN('#6a4424',1,[[x+5,B-7],[x+6,B-2]])}},
  // Darlene's store: big log porch, walk-up window for Darlene, the door on the left
  cg_store:u=>{const{W:w,B}=u,lg='#94623a';
    mtLogs(0,24,w,B-32,lg);mtLava(0,B-12,w,12,11);PG('#4a2618',[[-7,27],[w/2,-10],[w+7,27]]);const s=[];for(let i=1;i<9;i++){const y=27-i*4.1,hw=(w/2+7)*(1-i/9);s.push([w/2-hw,y,w/2+hw,y])}baLines('#6a3a28',.5,s,.8);baSnow(u,[[-7,27],[w/2,-10],[w+7,27]],3);
    PG(lg,[[26,26],[w/2,5],[w-26,26]]);mtSquatch(w/2,25,16,'#5a3820',1);for(const q of[-1,1])PG('#3a6a44',[[w/2+q*18-4,26],[w/2+q*18,15],[w/2+q*18+4,26]]);
    baSign('COUGAR STORE',20,27,72,11,'#2f4b30',{trim:'#1f2f20'});RR('#4a2618',-6,40,w+12,3,.5);RR('rgba(0,0,0,.2)',0,43,w,4,0,0);for(const x of[-3,36,76,w+3]){RR('#6a4424',x-1.6,43,3.2,B-45,.6);LN('#6a4424',1.2,[[x,49],[x+(x>56?-5:5),43.6]])}
    // door, walk-up window, side window
    baDoor(u,22,13,25,'#7a3a24',{glass:true,trim:'#e8d0a0',up:2});RR('#e8d0a0',45,47,24,16,.5);RR(u.night?'#ffc860':'#5a4432',46.4,48.4,21.2,13.2,.3,0);for(let i=0;i<5;i++)RR(['#c8402a','#e8c030','#3a6a44','#f4f0e4','#4a7a9a'][i],48+i*3.8,50,2.8,4,.3,0);RR('#b88a52',43,62.4,28,3,.4);baAwning(43,43.4,28,5,'#2f4b30','#f3dc8f',6);
    baWin(u,82,48,20,14,{trim:'#e8d0a0',mull:2});baText('JERKY',92,52.6,15,4.6,'#a82a1e');baText('MAPLE BARS',92,57.6,17,3.2,'#a82a1e');
    RR('#8a6038',-5,B-2.6,w+10,2.8,.4);RR('#b73a2c',101,61,11,14,1);RR('#eeeeee',102.4,63,8.2,3,.5,0);baText('POP',106.5,69.6,9,4,'#fff');
    RR('#e8dcc0',2,50,10,8,.4);E('#8a7a5a',7,55,1.8,2.4,0,0);for(let i=0;i<5;i++)E('#8a7a5a',5+i,52.2,.5,.5,0,0);RR('#7a4a2a',30,B-11,5.6,8,1.8);baLines('#3a3a3a',.6,[[30,B-9,35.6,B-9],[30,B-5,35.6,B-5]]);
    if(mtUp('store','espresso')){RR('#3a2414',1,61,12,6,.5);baText('ESPRESSO',7,64,10,2.6,'#f3dc8f')}if(mtOwn('store'))for(let i=0;i<9;i++)PG(['#e8c030','#c8302a','#2a6ad8'][i%3],[[10+i*10.4,38.6],[15+i*10.4,38.6],[12.5+i*10.4,42.6]],0)},
  // Little house still wearing the ash of 1980, with an eruption marker
  cg_ash:u=>{const{W:w,B}=u;
    baClap(3,16,w-6,B-16,'#8a8e8a',2.8);PG('#6a6866',[[-4,19],[w*.4,-4],[w+4,19]]);PG('#a8a6a2',[[-2,18],[w*.4,-3],[w*.4+6,0],[16,13],[6,18]],0);baSnow(u,[[-4,19],[w*.4,-4],[w+4,19]],2.4);baChimney(u,w-13,-5,5,11,'#5a524c');baWin(u,6,22,9,9,{trim:'#e8e4d8'});baWin(u,w-15,22,9,9,{trim:'#e8e4d8'});baDoor(u,w/2,9,18,'#b8602a',{trim:'#e8e4d8'});
    RR('#a8a6a2',-2,B-3,16,3.4,1.6);RR('#5a3a22',5,B-14,1.6,12,.2);RR('#e8dcc0',0,B-17,12,7,.4);baText('5.18.80',6,B-13.4,10,3.6,'#7a2a1e');E('#9a9894',w-6,B-2,5,2.4)},
  // Bigfoot researcher's shack: dish, scope, plaster casts and a big footprint sign
  cg_squatch:u=>{const{W:w,B}=u,lg='#5a4a34';
    mtLogs(2,15,w-4,B-15,lg,4.4);PG('#3a4a34',[[-4,18],[w/2,-5],[w+4,18]]);baSnow(u,[[-4,18],[w/2,-5],[w+4,18]],2.4);LN('#8a8a8a',1,[[10,10],[10,-6]]);E('#c8ccd0',8,-9,6,5,.5);LN('#8a8a8a',.7,[[8,-9],[13,-13]]);if(u.night)E(Math.floor(T*2)%2?'#ff3030':'#5a1010',13,-13,1,1,0,0);
    E('#e8dcc0',w/2,8,3.6,4.8);for(let i=0;i<5;i++)E('#e8dcc0',w/2-3.2+i*1.6,2.4+Math.abs(i-1.5)*.4,.9,1,0,0);baWin(u,5,21,9,9,{trim:'#8a9a5a',glass:u.night?'#8aff9a':'#a8cad8'});baWin(u,w-14,21,9,9,{trim:'#8a9a5a',glass:u.night?'#8aff9a':'#a8cad8'});baDoor(u,w/2,9,18,'#3a3024',{trim:'#8a9a5a'});
    RR('#e8e0c8',w-13,B-11,12,5,.3);baText('I BELIEVE',w-7,B-8.4,10,2.6,'#3a5a3a');LN('#5a5a5a',1,[[4,B],[8,B-9]]);LN('#5a5a5a',1,[[12,B],[8,B-9]]);LN('#3a3a3a',2.2,[[4,B-8],[13,B-13]])},
  /* Trout Lake: chalets, steep roofs, carved balconies */
  // Chalet cafe with purple shutters and a giant huckleberry
  tl_cafe:u=>{const{W:w,B}=u,wh='#f0e6d0',pu='#5b4a9c',wd='#6a4428',c=w/2;
    baStone(0,B-16,w,16,'#9a948a',19);RR(wh,2,26,w-4,B-42,.4);baBatten(2,26,w-4,16,wd,3);PG('#7a5432',[[6,28],[c,-10],[w-6,28]]);const s=[];for(let x=14;x<w-10;x+=4)s.push([x,28,x,28-Math.max(0,(1-Math.abs(x-c)/(c-6))*37)]);baLines('#5a3a20',.4,s,.7);
    PG('#4a3a34',[[-10,36],[c,-20],[w+10,36],[w+6,39],[c,-12],[-6,39]]);baSnow(u,[[-10,36],[c,-20],[w+10,36]],3.4);mtTrim(16,w-16,28,'#e8c880');
    // huckleberry
    E('#3a2a7a',c,-18,8.6,8);E('#5b4ab0',c-2.4,-20.6,3.4,2.6,0,0);PG('#2a1a5a',[[c-3,-25],[c,-23],[c+3,-25],[c+1.6,-22],[c-1.6,-22]],0);E('#3a7a3a',c+9,-22,5,2.2,-.5);E('#4a8a44',c-9,-23,4.4,2,.5);
    baWin(u,c-8,4,16,11,{trim:wh,mull:2,rows:2,shut:pu});baSign('HUCKLEBERRY CAFE',12,18,w-24,9.4,pu,{trim:wh});
    RR(wd,3,40,w-6,2.4,.3);baRail(wd,4,w-4,33,7);if(!u.snow)for(let i=0;i<14;i++)E(['#8a5ac8','#e87ab0','#f4f0e4','#5b4a9c'][i%4],6+i*6.4,33.4,1.7,1.4,0,0);else RR('#f4f6fa',4,31.4,w-8,2,.8,0);
    baWin(u,8,45,20,13,{trim:wd,mull:3,shut:pu});baWin(u,w-28,45,20,13,{trim:wd,mull:3,shut:pu});baDoor(u,c,13,25,pu,{glass:true,trim:wd});E(wh,c-14,50,3,4.4);E('#8a5ac8',c-14,49,2.4,2.4,0,0);E('#c8302a',c-14,45,1,1,0,0);
    RR('#3a3024',w-14,B-14,10,11,.4);baText('PIE',w-9,B-10,8,4,'#f4f0e4');baText('$5',w-9,B-6,7,3.4,'#e8c030');LN('#5a3a22',1,[[w-14,B],[w-13,B-4]]);LN('#5a3a22',1,[[w-4,B],[w-5,B-4]])},
  // Tall steep climbing lodge: stone base, two balconies, crossed ice axes, prayer flags
  tl_lodge:u=>{const{W:w,B}=u,wd='#6a4a30',gr='#2e3a2e',cr='#e8dcc0',c=w/2;
    baStone(6,B-20,w-12,20,'#8a8780',23);baBatten(8,12,w-16,B-32,wd,3.4);PG(wd,[[8,16],[c,-22],[w-8,16]]);const s=[];for(let x=14;x<w-10;x+=4)s.push([x,16,x,16-Math.max(0,(1-Math.abs(x-c)/(c-8))*37)]);baLines('#4a3220',.4,s,.6);
    PG(gr,[[-8,32],[c,-28],[w+8,32],[w+3,35],[c,-19],[-3,35]]);baSnow(u,[[-8,32],[c,-28],[w+8,32]],3.6);
    // axes
    LN('#8a6a42',1.2,[[c-6,-2],[c+5,-13]]);LN('#8a6a42',1.2,[[c+6,-2],[c-5,-13]]);PG('#c8ccd0',[[c+2,-14],[c+9,-13],[c+5,-11]]);PG('#c8ccd0',[[c-2,-14],[c-9,-13],[c-5,-11]]);
    baWin(u,c-6,1,12,10,{trim:cr,mull:2,rows:2});RR(wd,c-19,14,38,2,.3);baRail('#4a3220',c-18,c+18,8.4,6);mtTrim(c-18,c+18,16,cr);
    baSign('MT. ADAMS LODGE',10,17.6,w-20,8,'#3a2a1a',{trim:cr});baWin(u,13,28,11,9,{trim:cr,shut:'#a83a2a'});baWin(u,w-24,28,11,9,{trim:cr,shut:'#a83a2a'});
    baDoor(u,c,12,23,'#a83a2a',{glass:true,trim:cr,arch:1});for(const x of[c-11,c+11])baLamp(u,x,36);
    for(const[x,k]of[[12,'#c8402a'],[16,'#2a6ad8'],[20,'#e8c030']]){LN(k,1.4,[[x,B-1],[x+2,B-20]])}for(let i=0;i<9;i++)PG(['#2a6ad8','#f4f0e4','#c8302a','#3a8a4a','#e8c030'][i%5],[[w-30+i*3.6,40+Math.sin(T*2+i)*.4+i*.5],[w-27+i*3.6,40.4+Math.sin(T*2+i)*.4+i*.5],[w-27+i*3.6,44+i*.5],[w-30+i*3.6,43.6+i*.5]],0);E('#8a6a42',w-14,B-4,4,4);E('#c89a62',w-14,B-4,2,2,0,0);E('#8a6a42',w-22,B-4,4,4);E('#c89a62',w-22,B-4,2,2,0,0);
    if(mtUp('lodge','hottub')){RR('#7a5432',-2,B-9,14,9,1.6);E('#8ac8d0',5,B-9,6.4,1.8);for(let i=0;i<3;i++){const t=(T*.4+i/3)%1;E(`rgba(250,252,252,${.45*(1-t)})`,3+i*3,B-10-t*12,2+t*3,1.6+t*2,0,0)}}if(mtOwn('lodge'))baFlag(w+2,B,50,'#2e5a3a')},
  // Dairy chalet with milk cans and a cow on the gable
  tl_dairy:u=>{const{W:w,B}=u,wh='#f4eee0',wd='#7a5030',c=w/2;
    RR(wh,3,16,w-6,B-16,.4);baStone(3,B-7,w-6,7,'#9a948a',7);PG(wd,[[4,17],[c,-6],[w-4,17]]);PG('#5a3a2a',[[-6,22],[c,-11],[w+6,22],[w+3,24],[c,-5],[-3,24]]);baSnow(u,[[-6,22],[c,-11],[w+6,22]],2.6);E('#f8f8f4',c,6,5,3.4);E('#1a1a1a',c-2,5.4,1.8,1.4,0,0);E('#1a1a1a',c+2.6,7,1.6,1.2,0,0);E('#f8f8f4',c+5,3.4,2,1.9);E('#e8a0a0',c+6.6,4,1,.9,0,0);
    baWin(u,6,21,9,8,{trim:wd,shut:'#a83a2a',box:wd});baWin(u,w-15,21,9,8,{trim:wd,shut:'#a83a2a',box:wd});baDoor(u,c,9,18,'#a83a2a',{trim:wd,arch:0});for(const x of[6,11]){RR('#b8bec4',x-2,B-8,4.4,8,1.4);RR('#9aa0a6',x-1,B-10,2.4,2.4,.4)}},
  // Climber's tiny chalet: skis, flags and a bolted climbing wall up the side
  tl_climber:u=>{const{W:w,B}=u,wd='#8a6038',c=w/2;
    baBatten(4,14,w-8,B-14,wd,3);PG(wd,[[4,16],[c,-14],[w-4,16]]);PG('#3a4a5a',[[-6,24],[c,-20],[w+6,24],[w+2,26],[c,-12],[-2,26]]);baSnow(u,[[-6,24],[c,-20],[w+6,24]],2.8);baWin(u,c-5,-3,10,9,{trim:'#e8dcc0',mull:2,rows:2});RR('#6a4424',c-12,9,24,2,.3);baRail('#4a2e1a',c-11,c+11,4,5);
    baWin(u,7,23,9,8,{trim:'#e8dcc0'});baDoor(u,c,9,19,'#2a6a8a',{glass:true,trim:'#e8dcc0'});RR('#9a9488',w-16,18,11,B-18,.5);for(let i=0;i<9;i++)E(['#c8302a','#e8c030','#2a6ad8','#5a9a3a','#e87ab0'][i%5],w-14+((i*5)%8),21+i*2.2,1.1,.9,0,0);for(let i=0;i<8;i++)PG(['#2a6ad8','#f4f0e4','#c8302a','#3a8a4a','#e8c030'][i%5],[[2+i*5.6,16+Math.sin(T*2+i)*.4],[6+i*5.6,16+Math.sin(T*2+i)*.4],[6+i*5.6,19.6],[2+i*5.6,19.6]],0);LN('#e8602a',1.3,[[5,B],[3,B-18]]);LN('#e8602a',1.3,[[8,B],[6,B-18]])}
});
// Buildings that live in js/core.js instead of a town map
for(const b of BLDGS){const k={'LAVA ROCK TAVERN':'cg_tavern','COUGAR MOTEL':'cg_motel','HUCKLEBERRY CAFE':'tl_cafe','MT. ADAMS LODGE':'tl_lodge'}[b.name]||{'57,93':'cg_squatch','76,88':'cg_ash','186,107':'tl_dairy','206,97':'tl_climber'}[b.x+','+b.y];if(k&&!b.art)b.art=k}
// The Cougar Store is its own object (type 'store'), seven tiles wide
function drawStoreArt(sx,sy){bx=sx-56*p;by=sy-80*p;fl=false;fw=112;SHD(56,80,60,2.6);const night=dark()>.3;BLDG_ART.cg_store({W:112,B:80,night,snow:typeof snowOn==='function'&&snowOn(),glow:night?'#ffd97a':'#a8cad8'})}

/* ---------- rooms ---------- */
Object.assign(SCN.bar_cougar,{
  rows:["##################","#J..FFFF.OOOOOOOO#","#................#","#........KKKKKKKK#","#.PPP....ssssssss#","#.PPP............#","#..TT...TT....gg.#","#..TT...TT....gg.#","#................#","#xx............yy#","########EE########"],
  fin:{floor:'plank',floorCol:['#5e4430','#543c2a'],wall:'stone',wallCol:'#4a4440',trim:'#6a4830',mat:'#7a2a1e',decor:[['trophy',2,0,1,'#8a6238'],['neon',13,0,3,'LAVA','#ff6a3a'],['pic',11,0,2,'#b8b0a8','#4a4440','mtn'],['rug',3,2,5,1.6,'#7a2a1e','#d8a060'],['trophy',9,0,1,'#6a4a2a'],['stain',7,5,2,1]]},
  spots:{F:['Sit by the lava rock fireplace','fire'],g:['Look at the eruption display','cgash'],x:['Look at the carved Bigfoot','cgcarve'],y:['Look over Dale\'s tab','cgtab']},
  npc:[{...SCN.bar_cougar.npc[0],x:12.5,y:2.7},{...SCN.bar_cougar.npc[1],x:11.5,y:4.75},{x:8.6,y:2.9,d:'l',o:{shirt:'#8a3a4a',plaid:'#5a2a34',hair:'#8a8a8a',long:1,beard:null,hat:'none'},name:'Nadine',act:'cgnadine'}],
  furn:{F:(x,y,r,sc)=>stvOnce(x,y,sc,4,1,()=>{mtLava(0,-12,64,27,5);RR('#1a1210',18,-2,28,17,3);const f=Math.sin(T*8)*1.4;PG('#ff8a2a',[[22,14],[26,4+f],[30,9],[33,1-f],[37,8],[41,3+f],[43,14]],0);PG('#ffd060',[[27,14],[31,7],[34,5+f],[38,14]],0);RR('#5a3a22',-1,-6,66,3.4,.6)}),
    K:(x,y,r,sc)=>{mtLava(0,4,16.2,11.4,x);RR('#6a4830',-.1,1,16.3,4,.4,0);LN('#8a6444',.8,[[0,1.6],[16,1.6]]);if(x%4===2){RR('#d8a030',6,-2,3,4,.6);E('#f8f4ec',7.5,-2,1.6,.7,0,0)}},
    s:(x,y)=>{E('#6a4424',8,12,4.6,2.6);RR('#8a6038',4,7,8,6,1);E('#b88a52',8,7,4.2,2.2)},
    T:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{E('#3a2414',16,19,14,11);E('#9a6e42',16,16,14,11);for(let i=3;i>0;i--){pc.globalAlpha=.5;pc.beginPath();pc.ellipse(X(16),Y(16),i*4*p,i*3*p,0,0,6.283);pc.strokeStyle='#6a4424';pc.lineWidth=.6*p;pc.stroke();pc.globalAlpha=1}RR('#d8a030',11,11,3,4,.6);E('#f8f4ec',12.5,11,1.6,.7,0,0)}),
    g:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{RR('#5a4030',0,12,32,20,.8);RR('rgba(200,225,235,.55)',1,-4,30,18,1);PG('#6a6460',[[4,13],[13,0],[16,2],[19,0],[28,13]]);PG('#f4f6fa',[[10,5],[13,0],[14,4]],0);for(let i=0;i<3;i++)E('#8a8480',16+Math.sin(i)*2,-2-i*2,3+i,2,0,0);baText('5.18.1980',16,22,26,5,'#e8dcc0')}),
    x:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',4,11,24,4,.6);mtSquatch(16,12,26,'#7a5030')}),
    y:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#6a4a2a',1,6,30,9,.6);RR('#f4f0e4',5,-8,8,15,.3);baLines('#6a6a6a',.4,[[6,-5,12,-5],[6,-3,12,-3],[6,-1,12,-1],[6,1,12,1],[6,3,12,3]]);PG('#f4f0e4',[[8,7],[14,7],[15,15],[9,15]]);E('rgba(200,225,235,.8)',23,3,4,4.4);E('#8a8480',23,5,3.4,2,0,0)})}
});
Object.assign(SCN.cougar_motel,{
  rows:["##############","#vv...VV.I.BB#","#............#","#.kkk....SS..#","#........oo..#","#............#","#tt..........#","######EE######"],
  fin:{floor:'wide',floorCol:['#8a6a44','#7e5f3c'],wall:'log',wallCol:'#7a5434',trim:'#3a5a3a',mat:'#2a4a2a',decor:[['trophy',4,0,1,'#8a6238'],['rug',8,3,4,2,'#3a5a3a','#d8c080'],['window',9,0,1,'#e8d8b0','trees'],['sign',1,0,3,'COUGAR','#2a4a2a']]},
  spots:{...SCN.cougar_motel.spots,B:['Study the sightings map','cmmap'],o:['Look at the plaster casts','cmcast'],t:['Look at the jackalope','cmjack']},
  npc:[{...SCN.cougar_motel.npc[0],x:3.5,y:2.6},{x:8.4,y:5.7,d:'r',o:{shirt:'#5a6a3a',plaid:null,pants:'#4a4a34',hat:'cap',cap:'#3a4a2a',beard:'#8a5a2a'},name:'Marv (Bigfoot hunter)',act:'cmmarv'}],
  furn:{k:stvCounter('#b88a52','#3a5a3a'),v:(x,y,r,sc)=>SCN.hv_motel.furn.v(x,y,r,sc),
    S:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#5a3a22',q.l?-.2:0,2,16.4,12.6,1.4);RR('#7a5a34',1,4,14,8,1.4,0);LN('#c8402a',1.4,[[3,6],[13,6]]);LN('#e8c030',1,[[3,8.6],[13,8.6]])},
    B:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',0,-5,32,19,.6);RR('#c8c498',1.6,-3.6,28.8,16,.3,0);for(let i=0;i<7;i++)E('#8aaa6a',4+((i*9)%25),-1+((i*5)%12),4,2,0,0);const pts=[[6,2],[13,8],[18,1],[24,6],[10,-1],[27,10]];LN('#c8302a',.5,pts);for(const[a,b2]of pts)E('#c8302a',a,b2,1,1,0,0)}),
    o:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#6a4424',1,3,30,10,1);for(const a of[8,20]){E('#f0ece0',a,9,3.4,3.6);for(let i=0;i<5;i++)E('#f0ece0',a-3.2+i*1.6,4.4,.9,.9,0,0)}}),
    t:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',4,10,24,5,.6);E('#a8845a',16,6,6,4.6);E('#a8845a',21,1,3.4,3.2);LN('#a8845a',1.8,[[20,-1],[18,-8]]);LN('#a8845a',1.8,[[22,-1],[22,-8]]);LN('#d8c8a0',.9,[[20,-2],[15,-8],[13,-12]]);LN('#d8c8a0',.9,[[23,-2],[27,-8],[29,-12]]);E('#1a1a1a',22,.6,.6,.6,0,0)})}
});
Object.assign(SCN.cougar_store,{
  rows:["##################","#HHHHHH.ccc.FFFF.#","#................#","#..HH..HH...ff...#","#..HH..HH...ff...#","#................#","#.xx.........kkkk#","#.xx.........k...#","#................#","########EE########"],
  fin:{floor:'plank',floorCol:['#a87c4c','#9c7042'],wall:'log',wallCol:'#8a5c38',trim:'#2f4b30',mat:'#2f4b30',decor:[['trophy',7,0,1,'#8a6238'],['sign',8,0,3,'MAPLE BARS','#a82a1e'],['fish',12,0,1,'#8aa0a8'],['fish',13,0,1,'#c86a5a'],['posters',1,0,2,['#3a6a44','#a82a1e']],['rug',6,6,4,2.4,'#2f4b30','#f3dc8f'],['trophy',15,0,1,'#6a4a2a']]},
  spots:{...SCN.cougar_store.spots,c:['Pour a coffee ($1)','cscoffee'],F:['Look in the bait cooler','csbait'],f:['Look over the tackle','cstackle'],x:['Browse the Squatch souvenirs','cssouv']},
  npc:[{...SCN.cougar_store.npc[0],x:15.5,y:7.7},{x:5.4,y:5.7,d:'l',o:{shirt:'#7a5a8a',plaid:'#5a3a6a',hair:'#c86a3a',bun:1},name:'Birdie',act:'csbirdie'}],
  furn:{k:stvWood,H:stvShelf('#6a4424',['#a82a1e','#e8c030','#3a6a44','#f0e2bc','#4a7a9a','#8a5a3a']),
    c:(x,y,r,sc)=>stvOnce(x,y,sc,3,1,()=>{RR('#7a5030',0,4,48,11,.5);RR('#b88a52',0,2,48,3.4,.3,0);RR('#2a2a2a',5,-6,9,9,1);E('#5a3a22',9.5,0,2.6,2,0,0);RR('#2a2a2a',17,-6,9,9,1);E('#5a3a22',21.5,0,2.6,2,0,0);RR('rgba(220,235,240,.7)',30,-5,15,8,.6);for(let i=0;i<3;i++)E('#b8742a',33+i*4.4,.4,2,1.2)}),
    F:(x,y,r)=>{RR('#8a9298',0,-5,16.2,20,.3);RR('#bfe0ee',1.4,-3.6,13.4,15,.4,0);for(let j=0;j<3;j++)for(let i=0;i<3;i++)RR(['#e8e0c8','#5a9a3a','#c86a3a','#f4f4f4'][Math.floor(r()*4)],2.4+i*4,-2.6+j*4.8,3,3.6,.4,0);LN('#6a7278',.8,[[14,2],[14,8]])},
    f:(x,y,r)=>{RR('#5a3a22',0,-2,16.2,17,.3);for(let j=0;j<3;j++)for(let i=0;i<4;i++){const c=['#e8602a','#e8c030','#2a6ad8','#c8302a','#5a9a3a'][Math.floor(r()*5)];E(c,2.4+i*3.9,.6+j*5,1.1,1.7);LN('#c8ccd0',.4,[[2.4+i*3.9,2.2+j*5],[2.4+i*3.9,3.6+j*5]])}},
    x:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{E('#4a2e1a',16,27,15,6);RR('#6a4424',2,16,28,12,1);mtSquatch(9,17,14,'#6a4424');mtSquatch(17,16,18,'#5a3820',1);mtSquatch(25,17,14,'#7a5434');for(let i=0;i<4;i++)RR(['#c8302a','#2a6ad8','#e8c030','#3a6a44'][i],4+i*6.4,20,5,5,.6);baText('SQUATCH STUFF',16,30.4,26,3.4,'#f3dc8f')})}
});
Object.assign(SCN.cafe,{
  rows:["################","#GGGG.hh.WWWWWW#","#..............#","#CCCCCCC.......#","#sssssss....TT.#","#...........TT.#","#..TT...TT.....#","#..TT...TT..UU.#","#..............#","#######EE#######"],
  fin:{floor:'parquet',floorCol:['#c89a62','#a87a48'],wall:'plaster',wallCol:'#f0e6d0',trim:'#5b4a9c',mat:'#5b4a9c',decor:[['garland',1,0,6,'#5b4a9c','#8a5ac8'],['rug',11,6,4,2.2,'#5b4a9c','#e8dcc8'],['clock',7,0,1]]},
  spots:{W:['Look out at Mt. Adams','tlview'],h:['Watch the milkshakes spin','tlshake'],U:['Warm up by the tile stove','fire']},
  npc:[{...SCN.cafe.npc[0],x:5.5,y:2.7},{x:3.5,y:4.75,d:'u',o:{shirt:'#c8402a',plaid:null,pants:'#4a4a4a',hat:'beanie',cap:'#2a6a8a',beard:'#e0e0e0'},name:'Ansel',act:'tlansel'}],
  furn:{C:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#5b4a9c',0,5,16.2,10,0,0);for(let i=0;i<3;i++)E('#8a7ac8',3+i*5,10,1.6,1.8,0,0);RR('#e8d0a0',-.1,1.4,16.3,4.4,.4,0);if(x%3===1){RR('#f4e8f8',6,-3,4,5,.6);E('#8a5ac8',8,-3,2.4,1.4,0,0);E('#c8302a',8,-4.6,.8,.8,0,0)}},
    s:(x,y)=>{LN('#8a6038',1.6,[[5,14],[7,8]]);LN('#8a6038',1.6,[[11,14],[9,8]]);E('#5b4a9c',8,8,4.4,2.6);E('#8a7ac8',8,7.4,3,1.3,0,0)},
    T:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{for(const[a,b2]of[[-2,12],[26,12]]){RR('#7a5030',a,b2-6,8,14,1.4);E('#c8302a',a+4,b2-2,1.2,1.2,0,0)}RR('#f4f0e8',3,5,26,21,2);const s=[];for(let i=0;i<5;i++){s.push([6+i*5,5,6+i*5,26]);s.push([3,8+i*4,29,8+i*4])}baLines('#8a7ac8',1.2,s,.55);E('#fff',11,14,3.4,2.4);E('#6a4ab0',11,13.6,2,1.2,0,0);RR('#8a5ac8',19,10,3,5,.5);E('#f4f0e8',20.5,10,2,1,0,0)}),
    G:(x,y,r)=>{RR('#8a9298',0,-2,16.2,17,.3);RR('#4a4e52',1,3,14,5,.4,0);E('#c8904a',5,5.4,2.6,1.3,0,0);E('#5b4a9c',11,5.4,2.4,1.2,0,0);RR('#2a2a2a',1,10,14,3.4,.4,0)},
    h:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#7a5030',0,5,32,10,.4);for(const a of[6,16,26]){RR('#a8d0c0',a-3,-9,6,5,1.4);LN('#c8ccd0',1,[[a,-4],[a+Math.sin(T*20+a)*.4,2]]);RR('#c8ccd0',a-2.4,-1,4.8,7,.8);E('#8a5ac8',a,-1,2.2,.9,0,0)}}),
    W:(x,y,r,sc)=>stvOnce(x,y,sc,6,1,()=>{RR('#6a4428',0,-12,96,27,.6);const n=dark()>.3;RR(n?'#1a2644':'#a8d0e8',2,-10,92,23,.3,0);PG(n?'#4a5878':'#8aa0b8',[[2,10],[24,0],[38,-7],[46,-9],[54,-7],[70,2],[94,10],[94,13],[2,13]],0);PG(n?'#8a98b8':'#f8fafc',[[30,-3],[38,-7],[46,-9],[54,-7],[62,-2.4],[56,0],[50,-3],[44,1],[38,-2],[33,1]],0);for(let i=0;i<14;i++)PG(n?'#16243a':'#3a6a44',[[2+i*6.6,13],[5+i*6.6,6+(i*7%3)],[8+i*6.6,13]],0);for(const q of[16,32,48,64,80])LN('#6a4428',1,[[q,-10],[q,13]]);mtTrim(0,96,-12,'#e8c880')}),
    U:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#4a7a9a',3,-14,26,29,2);for(let j=0;j<4;j++)for(let i=0;i<3;i++){RR((i+j)%2?'#f4f0e4':'#6a9ab8',5+i*7.6,-12+j*6.6,6.8,5.8,.4,0)}RR('#2a1a14',10,4,12,9,3);E('#ff9a2a',16,10,4,2.6,0,0);RR('#3a6a88',1,-16,30,3,.6)})}
});
{const{U:_u,...keep}=SCN.adams_lodge.spots;Object.assign(SCN.adams_lodge,{
  rows:["##################","#XXXX..FFFF..NNN.#","#................#","#....SS..SS...k..#","#.............k..#","#.mmm.........kkk#","#.mmm............#","#................#","#ww...........bb.#","#................#","########EE########"],
  fin:{floor:'plank',floorCol:['#9a7248','#8e663e'],wall:'panel',wallCol:'#8a6038',trim:'#2e3a2e',mat:'#a83a2a',decor:[['rug',5,2,6,3,'#a83a2a','#e8dcc0'],['garland',1,0,4,'#2a6ad8','#e8c030'],['garland',13,0,4,'#c8302a','#3a8a4a'],['trophy',12,0,1,'#e8e4dc'],['pic',5,0,2,'#b8d0e0','#f4f6fa','mtn']]},
  spots:{...keep,F:['Warm up by the stone hearth','fire'],m:['Trace the route on the model','tlmodel'],w:['Look over the ski rack','tlskis'],b:['Look at the boot wall','tlboots']},
  npc:[{...SCN.adams_lodge.npc[0],x:15.6,y:4.2},{...SCN.adams_lodge.npc[1],x:8,y:4.4},{x:5.6,y:7.2,d:'l',o:{shirt:'#e8a030',plaid:null,pants:'#2a2a3a',hat:'beanie',cap:'#c8302a',hair:'#1a1a1a',beard:null},name:'Petra (sunburned)',act:'tlpetra'}],
  furn:{k:stvCounter('#c8a070','#2e3a2e'),
    F:(x,y,r,sc)=>stvOnce(x,y,sc,4,1,()=>{baStone(0,-14,64,29,'#8a8780',41);RR('#1a1210',17,-3,30,18,3);const f=Math.sin(T*8)*1.4;PG('#ff8a2a',[[21,14],[26,4+f],[30,9],[33,0-f],[38,8],[42,3+f],[44,14]],0);PG('#ffd060',[[27,14],[32,6],[35,4+f],[39,14]],0);RR('#5a3a22',-2,-7,68,3.6,.6);for(const a of[8,56]){LN('#8a6a42',1.2,[[a-4,-9],[a+4,-17]]);PG('#c8ccd0',[[a+2,-18],[a+8,-16],[a+4,-14.4]])}}),
    X:(x,y,r)=>{RR('#6a4a2a',0,-4,16.2,19,.3);LN('#8a8a8a',1,[[4,-2],[4,12]]);PG('#c8ccd0',[[1,-3],[8,-2],[4,0]]);x%2?(E('#c8302a',11,4,3.4,4.4),E('#6a4a2a',11,4,1.8,2.8,0,0)):(RR('#b8bcc0',8,6,7,3,.4),PG('#b8bcc0',Array.from({length:7},(_,i)=>[8+i*1.1,9+(i%2)*3]).concat([[15,8],[8,8]]),0));RR(['#e8c030','#2a6ad8','#e8602a'][x%3],8,-3,6,5,1.6)},
    N:(x,y,r,sc)=>stvOnce(x,y,sc,3,1,()=>{RR('#5a3a22',0,-8,48,23,.5);RR('#e8eef4',1.6,-6.4,44.8,19.8,.3,0);PG('#b8c8d8',[[4,13],[18,-1],[24,-5],[29,-2],[44,13]],0);PG('#ffffff',[[14,3],[18,-1],[24,-5],[29,-2],[33,3],[28,1],[24,4],[20,1]],0);LN('#c8302a',.8,[[22,13],[21,9],[24,6],[25,1],[24,-4]]);for(const[a,b2]of[[21,9],[25,1],[24,-4]])E('#c8302a',a,b2,1,1,0,0)}),
    S:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#5a3a22',q.l?-.2:0,2,16.4,12.6,1.6);RR('#e8dcc0',1,4,14,8,1.6,0);RR('#a83a2a',q.l?9:2,5,5,5,1)},
    m:(x,y,r,sc)=>stvOnce(x,y,sc,3,2,()=>{RR('#5a3a22',0,18,48,14,.8);RR('#6a8a5a',1,10,46,16,2);PG('#8a8a84',[[4,22],[17,0],[24,-8],[30,-4],[45,22]]);PG('#f8fafc',[[13,6],[17,0],[24,-8],[30,-4],[36,6],[31,4],[26,10],[21,5],[17,9]],0);LN('#c8302a',.9,[[22,24],[21,15],[25,8],[24,-6]]);LN('#3a3a3a',.6,[[24,-8],[24,-13]]);PG('#c8302a',[[24,-13],[29,-11.4],[24,-10]],0)}),
    w:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',0,9,32,6,.6);for(let i=0;i<7;i++){const c=['#c8302a','#2a6ad8','#e8c030','#f4f4f0','#3a8a4a'][i%5];LN(c,1.5,[[3+i*4.4,12],[3.6+i*4.4,-14]]);LN(c,1.5,[[3.6+i*4.4,-14],[4.6+i*4.4,-16]])}}),
    b:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#5a3a22',0,-5,32,20,.5);for(let j=0;j<3;j++)for(let i=0;i<4;i++){const c=['#8a5a2a','#3a3a3a','#c86a2a','#4a5a6a'][(i+j)%4];RR(c,2+i*7.4,-3.4+j*6.2,3.4,4,.6);RR(c,2+i*7.4,-1+j*6.2,5.6,2,.8);LN('#1a1a1a',.6,[[2+i*7.4,1.2+j*6.2],[7.6+i*7.4,1.2+j*6.2]])}})}
})}

/* ---------- what you can do in them ---------- */
Object.assign(INTERIOR_ACTS,{
  cgash:()=>{if(onceToday('cgash'))xp('Outdoors',3);say('The eruption display','A little plaster St. Helens with her side blown out, a jar of ash, and a stopped watch. 8:32. Hank swept ash off this bar for a month. Dale wouldn\'t come in. Said he had to go find out who made it.')},
  cgcarve:()=>say('The carved Bigfoot','Eight feet of cedar, done with a chainsaw in one night on a bet. The bet was whether it could be done from memory.'),
  cgtab:()=>say('Dale\'s tab','Eleven receipt rolls, taped end to end. The oldest entry is a root beer. The newest is "bail???" At the bottom, in Hank\'s writing: "He\'s good for it."'),
  cgnadine:()=>say('Nadine',pick(['Sky went black as a boot at eight in the mornin\'. Streetlights came on. Birds just quit.','My dad ran the tree farm up the Lewis. After, there was no up there to go up to.','You know what came back first? Fireweed. Then elk. Then somethin\' that peels bark nine feet up.'])),
  cmmap:()=>{if(onceToday('cmmap'))xp('Tracking',3);say('The sightings map','Red pins all the way back to the fifties, joined with string. Step back far enough and the string makes a circle. There\'s nothing in the middle. Nobody\'s ever seen a thing in the middle.')},
  cmcast:()=>say('The plaster casts','Two casts, left foot and left foot. Doreen says the fella who made \'em swears he found both in the same stride.'),
  cmjack:()=>say('The jackalope','Glass eyes, real antlers, and a tag that says DO NOT FEED. There is a small dish of pellets in front of it. Half are gone.'),
  cmmarv:()=>say('Marv (Bigfoot hunter)',pick(['Nineteen summers. Zero photos. But I have FELT things.','Rule one: never whistle after dark. Rule two: if somethin\' whistles back, see rule one.','I got night vision, parabolic mics and a drone. He got my sandwich.'])),
  cscoffee:()=>{if(S.money<1)return toast('A buck a cup.');if(!onceToday('cscoffee'))return toast('Tommy: "Aunt Darlene says one. She can hear the pot from outside."');S.money-=1;S.energy=Math.min(100,S.energy+10);sfx.pick();toast('Hot, black, strong enough to stand a spoon in. +10 energy')},
  csbait:()=>toast(pick(['Nightcrawlers, next to the potato salad. Read the lid.','Salmon eggs, worms, and Tommy\'s lunch. It\'s a system.','Something in the back row moves. You close the door.'])),
  cstackle:()=>say('The tackle','Spinners, spoons, and a hand-tied fly the size of a fist labeled "SQUATCH, EXPERIMENTAL." The hook is made from a tent stake.'),
  cssouv:()=>say('The souvenirs','Carved Squatches in three sizes, T-shirts, and a plaster foot ashtray. The smallest carving has been turned to face the wall. Tommy says it does that.'),
  csbirdie:()=>say('Birdie',pick(['I just come in for the gossip. And the jerky. Mostly the gossip.','Darlene\'s porch sees more than the sheriff does. And she\'s there on Sundays.','I leave an apple on the fence post every night. Every mornin\' there\'s a fir cone in its place. Seems fair.'])),
  tlview:()=>say('Mt. Adams','All twelve thousand feet of her, right there over the pie case. The glaciers go pink in the evening. June says folks have stopped talking mid-sentence at that window and never finished.'),
  tlshake:()=>toast(pick(['Purple. Purple. Purple. It\'s hypnotic.','June hands you the spoon to lick. Best job in the county.','One mixer is louder than the others. It has a name. The name is Gary.'])),
  tlansel:()=>say('Ansel',pick(['Climbed her first in \'51, in logging boots. Climbed her forty times since. She\'s only let me.','Indian Heaven, late summer, you\'ll pick till your hands are blue. Leave some for the bears. Leave some for everybody.','I saw a line of tracks go straight up the Klickitat side, no switchbacks. Nobody climbs straight up. Nobody like us.'])),
  tlmodel:()=>{if(onceToday('tlmodel'))xp('Outdoors',3);say('The model','Cold Springs, the Lunch Counter, Piker\'s Peak, the top. Every guest has run a finger up the South Climb until it\'s polished. On the far side, where there is no route, there\'s a second polished line.')},
  tlskis:()=>toast('Skis, snowshoes and one wooden toboggan signed by the whole 1938 ski team.'),
  tlboots:()=>say('The boot wall','Every pair has a tag with a date and a summit. One tag has no name, just a date and "BAREFOOT."'),
  tlpetra:()=>say('Petra (sunburned)',pick(['I forgot the roof of my mouth gets sunburned. On snow. From below. I know that now.','Topped out at sunrise. You could see four volcanoes and one very confused helicopter.','Somebody had broken trail ahead of us. Nice even steps. Four feet apart. Uphill.']))
});
