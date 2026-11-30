// Stevenson's look: a Columbia River town of brick, painted clapboard and big windows. Every building its own.
/* ---------- outsides (see js/bldg-art.js) ---------- */
Object.assign(BLDG_ART,{
  // White enamel filling station with a tower, a canopy and a service bay
  stv_gas:u=>{const{W:w,B}=u,red='#b8322a',cream='#f0ece0';
    RR('#cfc8b8',0,26,w,B-26,.8);RR(cream,0,24,w,B-24,2);baLines('#d8d2c2',.4,[[0,36,w,36],[0,48,w,48],[0,60,w,60],[16,24,16,B],[64,24,64,B]],.8);
    RR(red,0,27,w,2,0,0);RR(red,0,31,w,1.2,0,0);RR(sh(cream,-.12),-1,21.6,w+2,3.4,1.4);baSnow(u,[[-1,21.6],[w+1,21.6]]);
    // tower sign
    RR(cream,30,-18,20,42,2.4);RR(red,30,-18,20,3,1.4,0);RR(red,30,-12.6,20,1.2,0,0);'GAS'.split('').forEach((ch,i)=>baText(ch,40,-5.5+i*9.4,14,9,u.night?'#ff6a50':red));
    if(u.night){const a=pc.globalAlpha;pc.globalAlpha=.16;E('#ff5a40',40,4,16,20,0,0);pc.globalAlpha=a}
    LN('#8a8a8a',.8,[[40,-18],[40,-22]]);E('#8aa0a8',40,-24,6,2);PG('#8aa0a8',[[45,-24],[49,-26.6],[49,-21.4]]);E('#1a1a1a',36.6,-24.5,.5,.5,0,0);baSnow(u,[[30,-18],[50,-18]],1.6);
    // office window, door, service bay
    baWin(u,5,45,22,18,{trim:'#8a8a86',mull:3});RR(red,4,64,24,2,.3,0);baText('COFFEE  BAIT  ICE',16,42,24,3.4,red);
    baDoor(u,40,12,22,red,{glass:true,trim:'#8a8a86'});
    RR('#6a6a66',53,42,24,B-42,.5);RR(u.night?'#4a3f28':'#3a3a3a',54.4,43.4,21.2,B-43.4,.3,0);for(let i=0;i<3;i++)RR('#9aa0a0',54.4,43.4+i*4,21.2,3.4,.2,0);
    RR('#c8402a',58,60,13,8,1.4);RR(u.glow,60,61,9,3,.6,0);E('#1a1a1a',60.5,70,2,2.4);E('#1a1a1a',68.5,70,2,2.4);RR('#8a8a8a',57,71.6,15,1.4,.3);
    // canopy
    RR('rgba(0,0,0,.16)',-2,36,w+4,6,0,0);RR(cream,-3,32.6,w+6,4.4,1.4);RR(red,-3,35.2,w+6,1.6,.4,0);baSnow(u,[[-3,32.6],[w+3,32.6]],1.8);for(const x of[2,w-2])RR('#d8d4c8',x-1.2,37,2.4,B-37,.4);
    for(const x of[14,40,66])E(u.night?'#fff2b0':'#e8e4d4',x,37.6,2,.8,0,0);
    for(let i=0;i<3;i++)E('#222',3+i*.6,B-2-i*2.6,3,1.6);RR('#c8ccd0',29.5,60,4.5,12,.6);RR(red,30.2,62,3,3,.3,0)},
  // Bowstring-roof market with a striped awning and produce out front
  stv_grocery:u=>{const{W:w,B}=u,wall='#c9a27a',green='#2a5a3a';
    baBrick(0,26,w,B-26,wall);PG('#4a5a6a',Array.from({length:17},(_,i)=>[-2+(w+4)*i/16,26-Math.sin(i/16*Math.PI)*22]).concat([[w+2,28],[-2,28]]));
    PG(sh('#4a5a6a',.18),Array.from({length:17},(_,i)=>[2+(w-4)*i/16,26-Math.sin(i/16*Math.PI)*17]).concat([[w-2,27],[2,27]]),0);
    PG('#e8dcc0',Array.from({length:17},(_,i)=>[5+(w-10)*i/16,26-Math.sin(i/16*Math.PI)*15]).concat([[w-5,27],[5,27]]));
    baSnow(u,Array.from({length:13},(_,i)=>[2+(w-4)*i/12,25-Math.sin(i/12*Math.PI)*21]),3);
    baSign('GORGE GROCERY',14,15,w-28,10,green,{trim:'#f2ede0'});E('#c8302a',11,20,3.4,3.2);LN('#4a2e1a',.6,[[11,17],[12,15]]);E('#c8302a',w-11,20,3.4,3.2);LN('#4a2e1a',.6,[[w-11,17],[w-10,15]]);
    RR('#f2ede0',0,27,w,3,.3);
    baWin(u,6,40,30,22,{mull:3,trim:green});baWin(u,60,40,30,22,{mull:3,trim:green});
    for(const[x,t]of[[8,'RIBEYE'],[19,'PIE $10'],[63,'APPLES'],[75,'ICE COLD']]){RR('#fff6d8',x,43,10,6,.3);baText(t,x+5,46,9,3,'#c8302a')}
    baDoor(u,w/2,18,25,'#8aa0a8',{glass:true,full:1,dbl:1,trim:green});
    baAwning(2,31,w-4,8,green);
    // produce stands
    for(const[x,cs]of[[4,['#c8302a','#e8a030']],[18,['#5a9a3a','#e8d040']],[62,['#5b4a9c','#c8302a']],[76,['#e8a030','#5a9a3a']]]){RR('#8a6038',x,66,12,7.6,.5);baLines('#6a4424',.4,[[x,70,x+12,70]]);if(u.snow)RR('#f4f6fa',x-.4,64.6,12.8,2,.8,0);else for(let i=0;i<10;i++)E(cs[i%2],x+1.6+(i%5)*2.2,65.8-Math.floor(i/5)*1.6,1.3,1.2,0,0)}
    RR('#d8d4c8',w-5,62,5,12,.6);baText('ICE',w-2.5,66,4,2.6,'#2a6ad8')},
  // Stainless dining car with neon, parked in front of its kitchen
  stv_diner:u=>{const{W:w,B}=u,steel='#c2cad0',blue='#2a4a7a',red='#c8342a';
    baBrick(8,20,w-16,24,'#a8654a');RR('#5a5a5a',6,17.6,w-12,3.4,.6);baSnow(u,[[6,17.6],[w-6,17.6]]);baChimney(u,58,6,6,12,'#8a4a34');
    // roof sign
    LN('#5a5a5a',.8,[[20,20],[20,10]]);LN('#5a5a5a',.8,[[60,20],[60,10]]);RR(blue,8,-6,w-16,17,3);RR('#f4f0e4',9.4,-4.6,w-18.8,14.2,2.2,0);RR(blue,10.2,-3.8,w-20.4,12.6,1.8,0);baText('RIVERSIDE',w/2,-.2,w-28,5.6,'#f3dc8f');baText('DINER',w/2,5.6,w-34,6,u.night?'#ff7a9a':'#f4f0e4');
    baNeon(u,[[8.6,-5.4],[w-8.6,-5.4],[w-8.6,10.4],[8.6,10.4],[8.6,-5.4]],'#ff5a8a',.6);PG(red,[[w-6,-2],[w+3,3],[w-6,8],[w-4,3]]);if(u.night)for(let i=0;i<4;i++)E(Math.floor(T*4)%4===i?'#fff2b0':'#8a6a30',w-5+i*2,3,.8,.8,0,0);
    // the car
    RR(steel,-1,36,w+2,B-39,10);RR(sh(steel,.35),2,37.4,w-4,4,3,0);RR(red,-1,43.6,w+2,2,0,0);RR(blue,-1,64,w+2,2.4,0,0);baLines(sh(steel,-.2),.4,[[0,67.6,w,67.6],[0,69,w,69],[0,70.4,w,70.4],[0,62,w,62],[0,60.6,w,60.6]],.9);
    baNeon(u,[[4,40.6],[w-4,40.6]],'#40d0ff',.6);baSnow(u,[[2,36.4],[w-2,36.4]],2.6);
    for(const x of[5,17,50,62]){RR('#8a9298',x-1,47.6,12,12.6,2);RR(u.glow,x,48.6,10,10.6,1.4,0);RR(red,x,56.6,10,2.6,.6,0);if(u.night)E('rgba(60,30,20,.7)',x+5,55,1.6,2,0,0)}
    RR('#8a9298',31,47,18,B-47,1.4);baDoor(u,w/2,12,22,red,{glass:true,trim:'#8a9298'});
    RR('#4a4a4a',2,B-4,27,3,.6);RR('#4a4a4a',51,B-4,27,3,.6);RR('#9a9488',32,B-1.6,16,2,.3);
    for(const x of[4,70]){RR('#8a4a34',x-2,B-5,10,5,.6);baBush(u,x+3,B-4,3.6)}},
  // Two-story brick courthouse and jail: stone base, barred windows, flag, star, blue lamps
  stv_sheriff:u=>{const{W:w,B}=u,brk='#9a4f3a',lime='#d8cfba';
    baBrick(0,12,w,B-12,brk);baStone(0,B-14,w,14,'#a8a090',3);RR(lime,0,B-16,w,2.4,.2);RR(lime,0,44,w,2,.2);
    RR(lime,-2,9,w+4,4,.4);const d=[];for(let x=1;x<w;x+=5)d.push([x,13,x,15.4]);baLines(lime,2.2,d);baSnow(u,[[-2,9],[38,9]]);baSnow(u,[[90,9],[w+2,9]]);
    // center pavilion
    baBrick(40,8,48,B-8,'#a85a42');PG(lime,[[36,9],[64,-10],[92,9]]);PG(sh(lime,-.12),[[42,7.4],[64,-6.6],[86,7.4]],0);baSnow(u,[[36,8.6],[64,-10.4],[92,8.6]],2.2);
    E('#e8c040',64,2.4,4.6,4.6);PG('#b8862a',Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?1.8:4.2;return[64+Math.cos(a)*r,2.4+Math.sin(a)*r]}),0);
    // upper windows: offices on the right, cells on the left
    for(const x of[6,18,29])baWin(u,x,22,7,13,{trim:lime,arch:1,bars:1,mull:1});for(const x of[92,103,115])baWin(u,x,22,8,13,{trim:lime,arch:1,rows:2});for(const x of[46,74])baWin(u,x,20,8,15,{trim:lime,arch:1,rows:2});
    baWin(u,59,18,10,17,{trim:lime,arch:1,rows:2});
    for(const x of[8,24])baWin(u,x,53,9,8,{trim:lime,bars:1,mull:1});baWin(u,95,51,12,16,{trim:lime,rows:2});baWin(u,112,51,12,16,{trim:lime,rows:2});
    baSign('SHERIFF',45,37,38,7.4,'#2a3a4a',{trim:lime});
    // porch, doors, steps
    for(const x of[47,81]){RR(lime,x-2.4,47,4.8,B-50,.5);RR(sh(lime,-.1),x-3.2,46,6.4,2.2,.3);RR(sh(lime,-.1),x-3.2,B-5,6.4,2.6,.3)}
    baDoor(u,64,18,25,'#4a3424',{dbl:1,trim:lime,arch:1});RR('#b8b0a0',50,B-2.8,28,2.8,.3);RR('#c8c0b0',53,B-4.6,22,2,.3);
    for(const x of[52.4,75.6]){RR('#2a2a2a',x-.6,54,1.2,3,0);E(u.night?'#6ab0ff':'#3a6ab8',x,52.6,1.7,2.2);if(u.night)E('rgba(90,160,255,.3)',x,52.6,5,5,0,0)}
    baFlag(5,B,62);RR('#3a3a3a',88,B-12,5,9,.4);RR('#f0e8d0',88.8,B-11,3.4,4,.2,0);baText('WANTED',90.5,B-5.6,4,1.8,'#f0e8d0');
    LN('#6a6a6a',.6,[[120,9],[120,-12]]);LN('#6a6a6a',.4,[[116,-8],[124,-8]]);LN('#6a6a6a',.4,[[117,-4],[123,-4]])},
  // Tall narrow three-story brick store with a painted wall ad and a saw hanging over the door
  stv_hardware:u=>{const{W:w,B}=u,brk='#7a4a38',cream='#e8d8b0';
    baBrick(0,-12,w,B+12,brk);RR(sh(brk,-.2),-2,-17,w+4,6,.4);for(let x=0;x<w;x+=6)RR(cream,x,-12,3,2.6,.3,0);baSnow(u,[[-2,-17],[w+2,-17]]);RR('#3a3430',6,-24,12,8,.4);RR('#4a443e',5,-25.4,14,2,.4);
    // ghost sign
    const a=pc.globalAlpha;pc.globalAlpha=.8;RR(cream,6,-8,w-12,13,.3,0);pc.globalAlpha=a;baText('ROPE  NAILS  TOOLS',w/2,-4.4,w-18,4.4,'#7a3a2a');baText('SINCE 1908',w/2,1.4,w-30,3.6,'#3a5a4a');
    for(const x of[6,18.6,36.4,49])baWin(u,x,12,9,12,{trim:cream,rows:2,arch:1});
    RR(cream,0,27.6,w,1.6,0,0);RR('#2e4a3a',0,30,w,11,.5);baText('HARDWARE',w/2,35.7,w-8,8,'#f3dc8f');
    RR('#3a5a48',0,42,w,B-42,.3);baWin(u,4,46,17,18,{trim:cream,mull:2,rows:1});baWin(u,43,46,17,18,{trim:cream,mull:2});
    for(const[x,c]of[[6,'#c8402a'],[10,'#e8c030'],[14,'#2a6ad8']]){RR(c,x,57,3,6,.4)}LN('#6a4424',.8,[[46,50],[46,63]]);RR('#8a8a8a',44.4,48.6,3.2,2.4,.3);LN('#6a4424',.8,[[51,52],[51,63]]);PG('#9a9a9a',[[49,63],[53,63],[52.4,58],[49.6,58]]);LN('#6a4424',.8,[[56,50],[56,63]]);E('#8a8a8a',56,50,1.8,1);
    baDoor(u,w/2,12,22,'#8a3a24',{glass:true,trim:cream});
    // the saw
    LN('#2a2a2a',1,[[w-4,44],[w+2,44]]);LN('#2a2a2a',.4,[[w-1,44],[w-1,47]]);E('#b8bcc0',w-1,52+Math.sin(T)*.2,5.4,5.4);for(let i=0;i<12;i++){const q=i/12*6.283;PG('#b8bcc0',[[w-1+Math.cos(q)*5,52+Math.sin(q)*5],[w-1+Math.cos(q+.2)*6.8,52+Math.sin(q+.2)*6.8],[w-1+Math.cos(q+.35)*5,52+Math.sin(q+.35)*5]],0)}E('#3a3a3a',w-1,52,1,1,0,0);
    RR('#8a6038',2,B-9,8,9,1);baLines('#4a3a2a',.6,[[2,B-6,10,B-6],[2,B-3,10,B-3]]);for(let i=0;i<4;i++)LN('#8a6a42',.8,[[3.6+i*1.6,B-9],[2.6+i*2.4,B-19]]);RR('#b8bcc0',w-13,B-6,9,6,1);RR('#8a9298',w-12,B-7.4,7,2,.6);E('#5a7a3a',5,B+1,0.1,0.1,0,0)},
  // Grand old hotel: mansard roof, corner turret, double veranda
  stv_inn:u=>{const{W:w,B}=u,wall='#dfe4e2',navy='#2f4262',wh='#f6f2e8';
    baClap(0,20,w-22,B-20,wall);baShingle([[2,2],[w-26,2],[w-20,21],[-4,21]],navy);RR(wh,-4,20,w-18,2.4,.3);RR(sh(navy,-.2),2,-.4,w-28,2.8,.4);baSnow(u,[[2,-.4],[w-26,-.4]],2);
    for(const x of[12,34,56,78]){PG(navy,[[x-2,5],[x+6,-4],[x+14,5]]);RR(wh,x,4,12,13,.4);baWin(u,x+2,7,8,9,{trim:wh,mull:2});baSnow(u,[[x-2,4.6],[x+6,-4.4],[x+14,4.6]],1.6)}
    baChimney(u,24,-13,6,13,'#8a4a34');baChimney(u,68,-13,6,13,'#8a4a34',0);
    // turret
    baClap(w-26,4,26,B-4,sh(wall,-.05));PG(navy,[[w-30,6],[w-13,-24],[w+4,6]]);baLines(sh(navy,.2),.4,[[w-13,-24,w-21,6],[w-13,-24,w-5,6]],.8);LN('#c8a040',.8,[[w-13,-24],[w-13,-28]]);E('#c8a040',w-13,-27,1.2,1.2,0,0);RR(wh,w-30,5,34,2.6,.4);baSnow(u,[[w-30,5.4],[w-13,-24],[w+4,5.4]],2);
    for(const y of[12,33])for(const x of[w-22,w-11])baWin(u,x,y,7,12,{trim:wh,arch:1});baWin(u,w-21,54,16,13,{trim:wh,mull:3,box:'#5a3a22'});
    // verandas
    for(const x of[5,20,72,87])baWin(u,x,28,8,12,{trim:wh,shut:navy});for(const x of[40,54])baWin(u,x,27,9,15,{trim:wh});
    RR('rgba(20,30,50,.16)',-2,23,w-22,4,0,0);RR(wh,-3,44,w-20,2.6,.3);baRail(wh,0,w-25,37,6.6);baPosts(wh,0,w-25,8,22,44,1.7);
    RR('rgba(20,30,50,.22)',-2,46.6,w-22,5,0,0);for(const x of[5,22,76,90])baWin(u,x,54,9,13,{trim:wh,shut:navy});
    baPosts(wh,0,w-25,8,46,B-1,1.9);for(let i=0;i<8;i++){const x=(w-25)*i/7;PG(wh,[[x-4,46.4],[x+4,46.4],[x,50]],0)}
    baRail(wh,0,46,B-8,6.6);baRail(wh,80,w-25,B-8,6.6);RR('#b8a888',-2,B-1.4,w-20,1.8,.3);
    baSign('COLUMBIA GORGE INN',28,46.4,72,7.6,navy,{trim:'#c8a040'});
    baDoor(u,w/2,13,19,'#7a2a2a',{glass:true,trim:wh});baDoor(u,w/2-19,8,18,'#7a2a2a',{trim:wh});
    for(const x of[53.5,74.5])baLamp(u,x,56);for(const x of[36,86]){E('#8a6038',x,B-3,2.4,2.6);LN('#8a6038',.8,[[x-3,B-8],[x-2,B-2]]);}
    RR(u.night?'#ff5a3a':'#7a3a2a',103,69,9,3,.4);baText('VACANCY',107.5,70.5,8,2.2,'#f4f0e4')},
  // Modern cedar-and-glass museum with a butterfly roof and a turning fish wheel
  stv_museum:u=>{const{W:w,B}=u,cedar='#9a6a44',slate='#4a5258';
    baBatten(0,24,w,B-24,cedar,2.8);baStone(0,40,22,B-40,'#8a8a84',9);baStone(w-14,40,14,B-40,'#8a8a84',5);
    PG(slate,[[-6,4],[w*.56,20],[w*.56,25],[-6,10]]);PG(sh(slate,.12),[[w*.56,20],[w+6,-4],[w+6,2],[w*.56,25]]);baSnow(u,[[-6,4],[w*.56,20],[w+6,-4]],2.4);
    PG(u.glow,[[w*.6,27],[w-4,9],[w-4,27]],0);baLines(slate,.8,[[w*.7,20,w*.7,27],[w*.82,15,w*.82,27],[w*.92,10,w*.92,27]]);PG(u.glow,[[4,13],[w*.5,25],[4,25]],0);baLines(slate,.8,[[18,16,18,25],[34,21,34,25]]);
    RR(slate,24,36,w-40,2,.2);baWin(u,66,42,28,28,{trim:slate,mull:3,rows:2});
    baSign('GORGE MUSEUM',24,27.4,62,8,'#3a2a1a',{trim:cedar,col:'#f3dc8f'});
    baDoor(u,w/2,16,24,slate,{glass:true,full:1,dbl:1,trim:'#2e3438'});RR('#2e3438',44,44,24,2,.3);
    // petroglyph panel and fish wheel
    E('#5a5a56',11,52,7.4,6.6);E('#c8a878',11,52,5,4.4,0,0);E('#5a5a56',11,52,3.4,3,0,0);E('#c8a878',9.6,51.4,.9,1,0,0);E('#c8a878',12.4,51.4,.9,1,0,0);LN('#c8a878',.6,[[9,54],[13,54]]);
    const cx=33,cy=61,a=T*.5;LN('#5a3a22',1.4,[[cx-9,B],[cx,cy]]);LN('#5a3a22',1.4,[[cx+9,B],[cx,cy]]);for(let i=0;i<6;i++){const q=a+i*Math.PI/3;LN('#8a6038',1.1,[[cx,cy],[cx+Math.cos(q)*11,cy+Math.sin(q)*11]]);LN('#b8986a',.8,[[cx+Math.cos(q)*11,cy+Math.sin(q)*11],[cx+Math.cos(q+.5)*10,cy+Math.sin(q+.5)*10]])}E('#4a2e1a',cx,cy,1.6,1.6);
    baBush(u,98,B,4);baBush(u,104,B,3.4,'#5a7a3a');RR('#6a6a66',22,B-2,20,2,.6)},
  // Big timber lodge: steep glass gable, two stone chimneys, wings and balconies
  stv_lodge:u=>{const{W:w,B}=u,tim='#6a4428',roof='#33443a',c=w/2;
    baBatten(0,34,w,B-34,'#8a5c38',4);baStone(0,B-16,w,16,'#8a8478',11);
    baShingle([[-5,36],[8,12],[w-8,12],[w+5,36]],roof);baSnow(u,[[-5,36],[8,12],[44,12]],3);baSnow(u,[[w-44,12],[w-8,12],[w+5,36]],3);
    for(const x of[18,w-30]){baStone(x,-4,12,24,'#8a8478',x);RR('#5a564e',x-1,-6,14,2.6,.4);for(let i=0;i<3;i++){const t=(T*.4+i/3)%1;E(`rgba(214,214,214,${.4*(1-t)})`,x+6+Math.sin(T+i)*2+t*4,-8-t*8,2+t*3,1.4+t*2,0,0)}}
    // gable
    PG('#9a6840',[[c-40,B-10],[c-40,34],[c,-8],[c+40,34],[c+40,B-10]]);PG(u.glow,[[c-30,62],[c-30,36],[c,4],[c+30,36],[c+30,62]],0);
    if(!u.night){PG('rgba(120,170,190,.5)',[[c-30,62],[c-30,50],[c-12,44],[c+6,52],[c+30,46],[c+30,62]],0)}else{E('rgba(255,160,60,.5)',c,56,9,6,0,0)}
    baLines(tim,1.6,[[c,2,c,62],[c-15,20,c-15,62],[c+15,20,c+15,62],[c-30,44,c+30,44],[c-30,62,c+30,62],[c-22,28,c+22,28]]);
    PG(roof,[[c-48,38],[c,-12],[c+48,38],[c+44,42],[c,-3],[c-44,42]]);baSnow(u,[[c-48,38],[c,-12],[c+48,38]],3);LN(tim,2,[[c-30,44],[c,18]]);LN(tim,2,[[c+30,44],[c,18]]);
    // wings: balconies and windows
    for(const x of[6,20,w-32,w-18]){baWin(u,x,41,11,12,{trim:tim,mull:2});RR(tim,x-2,55,15,1.6,.3);baRail('#4a2e1a',x-1,x+12,51,4.4);baWin(u,x,62,11,10,{trim:tim,mull:2})}
    // entry
    PG(roof,[[c-22,66],[c,55],[c+22,66]]);baSnow(u,[[c-22,66],[c,55],[c+22,66]],1.6);for(const x of[c-18,c+18]){RR(tim,x-1.6,66,3.2,B-66,.4);baStone(x-3,B-8,6,8,'#8a8478',x)}
    RR('#4a2e1a',c-18,66,36,2.4,.3);baDoor(u,c,15,20,'#4a2e1a',{dbl:1,glass:true,trim:tim});
    baSign('THE LODGE',c-22,44.6,44,8.6,'#3a2a1a',{trim:'#c8a040'});for(const x of[c-12,c+12])baLamp(u,x,72);
    baBush(u,c-27,B,4);baBush(u,c+27,B,4);baBush(u,w-6,B,4);baBush(u,6,B,4)},
  // White clapboard church with a bell steeple and stained glass
  stv_church:u=>{const{W:w,B}=u,wh='#f2eee2',roof='#5a3a2a',c=w/2,cs=['#c8402a','#2a6ad8','#e8c030','#3a8a4a','#7a3a9a'];
    PG(wh,[[2,B],[2,34],[c,10],[w-2,34],[w-2,B]]);{const s=[];for(let y=26;y<B-6;y+=2.8){const k=y<34?(34-y)*1.25:0;s.push([2+k,y,w-2-k,y])}baLines('#cfc8b6',.35,s,.8)}
    PG(roof,[[-4,38],[c,7],[w+4,38],[w+1,41],[c,13],[-1,41]]);baSnow(u,[[-4,38],[c,7],[w+4,38]],2.6);
    // steeple
    baClap(c-9,-8,18,30,wh,2.8);RR('#e0dac8',c-10.4,-9.4,20.8,2.4,.3);RR('#e0dac8',c-10.4,5,20.8,2,.3);PG(roof,[[c-11,-9],[c,-27],[c+11,-9]]);baSnow(u,[[c-11,-9],[c,-27],[c+11,-9]],1.8);LN('#e8c040',1,[[c,-27],[c,-32]]);LN('#e8c040',1,[[c-2,-30],[c+2,-30]]);
    RR('#3a3a3a',c-5,-5.6,10,10,.4);E('#3a3a3a',c,-5.6,5,3,0,0);{const s=Math.sin(T*1.4)*(S&&S.time%60<1?.5:.06);E('#c8a040',c+s*3,-1,2.8,3);RR('#c8a040',c+s*3-3.4,1,6.8,1.4,.6);E('#8a6a2a',c+s*4.4,3,.9,.9,0,0)}
    // rose window
    E('#8a8070',c,26,7,7);for(let i=0;i<8;i++){const q=i/8*6.283;PG(cs[i%5],[[c,26],[c+Math.cos(q)*5.8,26+Math.sin(q)*5.8],[c+Math.cos(q+.785)*5.8,26+Math.sin(q+.785)*5.8]],0)}E('#fff2c0',c,26,1.8,1.8,0,0);if(u.night)E('rgba(255,220,140,.28)',c,26,11,11,0,0);
    for(const x of[8,w-16]){E('#8a8070',x+4,44,5,4);RR('#8a8070',x-1,44,10,18,.3);E(cs[0],x+4,44,4,3,0,0);for(let i=0;i<3;i++)for(let j=0;j<2;j++)RR(cs[(i*2+j+x)%5|0],x+j*4,45+i*5.4,3.7,5,.2,0)}
    baSign('CHURCH',c-14,36.4,28,7,'#4a4a4a',{trim:wh});
    baDoor(u,c,15,20,'#7a2a22',{dbl:1,trim:'#e0dac8',arch:1});RR('#b8b0a0',c-13,B-2.4,26,2.4,.3);RR('#a8a090',2,B-5,w-4,1,0,0);
    baBush(u,6,B,3.6);baBush(u,w-6,B,3.6);RR('#f4f0e4',w-13,B-12,0.1,0.1,0,0)},
  // Craftsman bungalow: wide porch, tapered posts, tan and brick red
  stv_bungalow:u=>{const{W:w,B}=u,wall='#c9b28a',wh='#f2ede0';
    baClap(2,22,w-4,B-22,wall);baShingle([[-5,26],[w/2,-3],[w+5,26]],'#7a3f30');baSnow(u,[[-5,26],[w/2,-3],[w+5,26]],2.6);PG(wall,[[14,25],[w/2,11],[w-14,25]]);baWin(u,w/2-7,16,14,7,{mull:3});baChimney(u,w-14,-6,6,16,'#8a4a34');
    baWin(u,6,32,14,13,{mull:3,box:'#5a3a22'});baWin(u,w-19,32,13,13,{mull:2,box:'#5a3a22'});baDoor(u,w/2,10,20,'#3a5a3a',{glass:true});
    RR('#6a3a2a',-3,27,w+6,3.6,.6);baSnow(u,[[-3,27],[w+3,27]],1.4);for(const x of[2,20,44,62]){PG(wh,[[x-1.4,30],[x+1.4,30],[x+2.2,B-12],[x-2.2,B-12]]);baBrick(x-3,B-12,6,12,'#9a5a42',{course:2.6,len:4})}
    baRail(wh,4,18,B-9,6);baRail(wh,46,60,B-9,6);RR('#8a6038',8,B-7,7,1.4,.4);LN('#8a6038',.8,[[8,B-12],[8,B]]);LN('#8a6038',.8,[[15,B-7],[15,B]])},
  // Skinny blue Victorian with gingerbread trim and a round window
  stv_victorian:u=>{const{W:w,B}=u,wall='#7fa0b4',wh='#f6f2e8',plum='#6a3a5a';
    baClap(24,18,w-26,B-18,sh(wall,-.06));baShingle([[22,20],[30,6],[w-4,6],[w+3,20]],'#3a4a5a');baSnow(u,[[30,6],[w-4,6],[w+3,20]],2);
    baClap(4,4,28,B-4,wall);{const g=[[0,8],[18,-22],[36,8]];baShingle(g,'#3a4a5a');baSnow(u,g,2.2)}PG(wall,[[7,7],[18,-12],[29,7]]);E(wh,18,-.6,4,4);E(u.glow,18,-.6,3,3,0,0);baLines(wh,.6,[[15,-.6,21,-.6],[18,-3.6,18,2.4]]);
    for(let i=0;i<9;i++)E(wh,2+i*4,9.6,1.7,1.4,0,0);LN('#c8a040',.7,[[18,-22],[18,-26]]);
    baWin(u,8,15,7,12,{trim:wh,arch:1,shut:0});baWin(u,21,15,7,12,{trim:wh,arch:1});baWin(u,40,22,8,11,{trim:wh,shut:plum});baWin(u,53,22,7,11,{trim:wh});
    for(const x of[6,15,24])baWin(u,x,36,6.4,13,{trim:wh});RR(wh,4,50.6,28,1.6,.2);
    PG('#3a4a5a',[[30,40],[34,35],[w+1,35],[w+4,40]]);baSnow(u,[[34,35],[w+1,35]],1.4);for(let i=0;i<9;i++)E(wh,33+i*4,41,1.8,1.2,0,0);baPosts(wh,34,w,4,40,B,1.5);baDoor(u,40,9,17,plum,{glass:true,trim:wh});baWin(u,51,44,8,9,{trim:wh,box:'#5a3a22'});baRail(wh,47,w,B-6,5);baBush(u,8,B,3.4,'#8a5a8a');baBush(u,15,B,3,'#c86a8a')},
  // Low river cottage: dormer, picket fence, climbing roses
  stv_cottage:u=>{const{W:w,B}=u,wall='#e6d8bc',wh='#fbf8ee',rf='#6a6e70';
    baClap(2,28,w-4,B-28,wall);baShingle([[-4,31],[8,4],[w-8,4],[w+4,31]],rf);baSnow(u,[[-4,31],[8,4],[w-8,4],[w+4,31]],3);for(const x of[14,38]){PG(sh(rf,-.1),[[x-3,16],[x+6,6],[x+15,16]]);RR(wall,x,15,12,11,.4);baWin(u,x+2,16.6,8,8,{trim:wh});baSnow(u,[[x-3,16],[x+6,6],[x+15,16]],1.4)}
    baChimney(u,w-16,-5,6,12,'#9a9488');baWin(u,7,36,13,11,{trim:wh,mull:3,shut:'#b85a4a',box:wh});baWin(u,w-20,36,13,11,{trim:wh,mull:3,shut:'#b85a4a',box:wh});
    E('#8a6a4a',w/2,36.6,9,4);E(wall,w/2,38,7,3.6,0,0);baDoor(u,w/2,10,18,'#b85a4a',{arch:1,trim:wh});if(!u.snow)for(let i=0;i<14;i++)E(i%3?'#4a7a3a':'#d8607a',w/2-9+(i%2)*18+Math.sin(i*3)*1.6,38+i*1.3,1.5,1.3,0,0);
    const s=[];for(let x=0;x<=w;x+=3.2)if(Math.abs(x-w/2)>8)s.push([x,B-8,x,B]);baLines(wh,1.5,s);baLines(wh,.8,[[0,B-6,w/2-8,B-6],[w/2+8,B-6,w,B-6],[0,B-2.6,w/2-8,B-2.6],[w/2+8,B-2.6,w,B-2.6]])},
  // Windsurfer's place: shed roof, bright door, boards and a sail out front
  stv_surfer:u=>{const{W:w,B}=u,wall='#7a9a8a';
    baBatten(2,18,w-4,B-18,wall,4);PG('#4a4a4e',[[-4,20],[-4,15],[w+4,-2],[w+4,4]]);PG(wall,[[2,20],[w-2,6],[w-2,22],[2,22]],0);PG('#4a4a4e',[[-4,20],[-4,15],[w+4,-2],[w+4,4]]);baSnow(u,[[-4,15],[w+4,-2]],2.6);
    baWin(u,36,11,22,8,{trim:'#f2ede0',mull:3});baWin(u,7,28,14,14,{trim:'#f2ede0',mull:2});baWin(u,44,28,13,14,{trim:'#f2ede0',mull:2});baDoor(u,w/2,11,21,'#e8902a',{glass:true});
    // boards on the wall, sail leaning
    E('#e8c030',24.4,40,1.8,11);LN('#c8402a',.6,[[24.4,30],[24.4,50]]);E('#40a0c8',40.2,41,1.7,10);PG('rgba(232,64,90,.9)',[[w-2,B-2],[w-14,B-4],[w-3,10]]);PG('rgba(250,220,80,.9)',[[w-3,22],[w-10,B-10],[w-2.6,B-12]],0);LN('#3a3a3a',.8,[[w-2,B],[w-3,10]]);
    RR('#8a6a4a',0,B-2,w,2,.3);RR('#8a6038',3,B-9,14,1.6,.4);LN('#8a6038',.8,[[4,B-8],[4,B]]);LN('#8a6038',.8,[[16,B-8],[16,B]]);for(let i=0;i<5;i++)PG(['#e8402a','#e8c030','#40a0c8','#5a9a3a','#e87ab0'][i],[[6+i*10,23+Math.sin(T*3+i)*.4],[10+i*10,23+Math.sin(T*3+i)*.4],[8+i*10,27]],0);LN('#5a5a5a',.4,[[2,23],[w-2,23]])}
});

/* ---------- rooms ---------- */
// Furniture painters used by several rooms here
const stvCounter=(top,front)=>(x,y,r,sc)=>{const c=sc.rows[y][x],l=sc.rows[y][x-1]===c,rt=sc.rows[y][x+1]===c;RR(front,l?0:.6,3,16-(l?0:.6)-(rt?0:.6),12.4,l||rt?0:.8,l&&rt?0:.3);RR(top,l?-.1:0,1.6,16.2,4,.5,0);if(!rt&&y===sc.rows.findIndex(q=>q.includes(c))){RR('#3a3a3a',8,-2,6,5,.8);RR('#7ab070',9,-1.2,4,2,.3,0)}};
const stvWood=stvCounter('#b88a52','#7a5430');
const stvShelf=(wood,cols)=>(x,y,r)=>{RR(wood,.3,0,15.4,15,.5);for(let k=0;k<3;k++){RR(sh(wood,-.3),1,1.4+k*4.6,14,3.9,.2,0);for(let i=0;i<4;i++)RR(cols[Math.floor(r()*cols.length)],1.6+i*3.4,2+k*4.6,2.7,3.2,.5,0)}};
const stvRun=(sc,x,y)=>{const c=sc.rows[y][x];return{l:sc.rows[y][x-1]===c,r:sc.rows[y][x+1]===c,u:!!sc.rows[y-1]&&sc.rows[y-1][x]===c,d:!!sc.rows[y+1]&&sc.rows[y+1][x]===c}};
const stvOnce=(x,y,sc,w,h,f)=>{const q=stvRun(sc,x,y);if(q.l||q.u)return;f(w*16,h*16)}; // one painting across a block of the same letter

Object.assign(SCN.gas_stevenson,{
  rows:["################","#yHHHH.#oott..o#","#......#.......#","#.kkk..#..VVV..#","#.........VVV..#","#.mm...........#","#..............#","######EE########"],
  fin:{floor:'check',floorCol:['#f0ece0','#b8322a'],wall:'tile',wallCol:'#e8e4d8',trim:'#b8322a',mat:'#3a3a3a',decor:[['stripe',8,1,7,6,'#9a9a94'],['stain',10,3,3,2],['stain',12,5,2,1],['clock',6,0,1],['tools',10,0,4],['posters',2,0,2,['#c8402a','#2a6ad8','#e8c030']],['neon',8,0,2,'OPEN','#ff6a50']]},
  spots:{H:['Browse the snacks','store'],k:['Pay at the counter','store'],y:['Pour a cup of the old coffee ($1)','gascoffee'],t:['Look over the tools','gastools'],V:['Look at the truck on the lift','gaslift'],m:['Flip through the road maps','gasmap'],o:['Kick the tires','gastire']},
  npc:[{...SCN.gas_stevenson.npc[0],x:3.5,y:2.5},{x:13.4,y:4.8,d:'l',o:{shirt:'#3a5a7a',plaid:null,overalls:'#2a3a5a',cap:'#8a8a8a',beard:'#4a3a2a'},name:'Toby',act:'gasmech'}],
  furn:{k:stvCounter('#e8e4d8','#b8322a'),H:stvShelf('#d8d4c8',['#c8402a','#e8c030','#2a6ad8','#f0f0f0','#5a9a3a']),
    y:(x,y)=>{RR('#8a8a86',1,5,14,10,.6);RR('#2a2a2a',3,-2,9,8,1);E('#5a3a22',7.5,3,2.6,2,0,0);E('#c8402a',11,0,.7,.7,0,0);RR('#f4f0e4',12.4,3,2,2.6,.3)},
    o:(x,y)=>{for(let i=0;i<3;i++){E('#26262a',8,13-i*4,6.4,3);E('#6a6a6e',8,12.6-i*4,2.4,1.1,0,0)}},
    t:(x,y,r)=>{RR('#8a2a24',1,3,14,12,.8);for(let i=0;i<3;i++){RR('#a83a30',2,4+i*3.6,12,3,.3,0);RR('#d8d8d8',6,5+i*3.6,4,.8,.3,0)}RR('#7a7a7a',3,.6,8,2.4,.5)},
    V:(x,y,r,sc)=>stvOnce(x,y,sc,3,2,(w,h)=>{RR('#5a5a5e',21,20,6,12,.6);RR('#8a8a8e',6,19,36,3,.5);RR('#4a7a8a',2,5,44,12,3);RR('#4a7a8a',12,-4,18,11,3);RR('#bfe0ee',14,-2,6.4,7,1,0);RR('#bfe0ee',22,-2,6,7,1,0);E('#1a1a1a',10,18,4.6,4.6);E('#8a8a8a',10,18,2,2,0,0);E('#1a1a1a',38,18,4.6,4.6);E('#8a8a8a',38,18,2,2,0,0);E('#f4f0c8',45,9,1.2,1.6,0,0);E('#8a5030',18,14,4,1.6,0,0)}),
    m:(x,y)=>{RR('#8a8a86',3,0,10,15,.5);for(let i=0;i<6;i++)RR(['#e8c030','#2a6ad8','#c8402a','#5a9a3a'][(i+x)%4],4+(i%2)*4.4,1+Math.floor(i/2)*4.6,3.8,4,.2)}}
});
Object.assign(SCN.hardware,{
  rows:["############","#LLLLLLLLLL#","#..........#","#.NN..NN...#","#.NN..NN.kk#","#........k.#","#qq......k.#","#qq......kk#","#..........#","#.gg.SS..aa#","#..........#","#####EE#####"],
  fin:{floor:'plank',floorCol:['#a87a4a','#9c7042'],wall:'brick',wallCol:'#8a5844',trim:'#4a2e1a',decor:[['rug',4,9,3,2,'#7a3a2a','#c8a060'],['tools',1,0,4],['sign',5,0,3,'SINCE 1908','#2e4a3a'],['clock',8,0,1],['tools',9,0,2]]},
  spots:{L:['Browse the drawer wall','store'],k:['Talk to Norm','store'],N:['Dig through the nail bins','hwnails'],q:['Look at the paint wall','hwpaint'],g:['Browse the seed rack','hwseeds'],S:['Warm up by the stove','fire'],a:['Look over the saws','hwsaws']},
  npc:[{...SCN.hardware.npc[0],x:10.5,y:6.2},{x:7.6,y:9.8,d:'l',o:{shirt:'#6a6a3a',plaid:'#4a4a2a',hat:'cap',cap:'#8a8a8a',beard:'#d8d8d8'},name:'Wes',act:'hwwes'}],
  furn:{k:stvWood,
    L:(x,y,r)=>{RR('#6a4424',0,-3,16.2,18,.2);for(let j=0;j<4;j++)for(let i=0;i<3;i++){RR('#8a5c34',.8+i*5.1,-2+j*4.2,4.5,3.7,.3,0);E('#d8b070',3+i*5.1,j*4.2-.1,.6,.6,0,0)}if(x===4||x===5){const k=x===4?10:-6;baLines('#d8b070',1,[[k,-4,k-2,17],[k+8,-4,k+6,17]]);baLines('#d8b070',.8,[[k,0,k+8,0],[k-.6,5,k+7.4,5],[k-1,10,k+7,10]])}},
    N:(x,y,r)=>{RR('#7a5a3a',0,2,16,13,.5);for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]]){RR('#4a3420',1+i*7.4,3+j*6,6.6,5.2,.4,0);for(let k=0;k<5;k++)LN(['#9a9a9a','#b8862a','#7a7a7a'][Math.floor(r()*3)],.6,[[2+i*7.4+r()*4,4+j*6+r()*3],[3+i*7.4+r()*4,5+j*6+r()*3]])}},
    q:(x,y,r)=>{RR('#5a4a3a',0,0,16,15,.4);for(let j=0;j<2;j++)for(let i=0;i<3;i++){RR('#c8ccd0',1+i*5,1.4+j*7,4.2,5.6,.6);RR(['#c8402a','#e8c030','#2a6ad8','#5a9a3a','#d86a9a','#7a4a9a'][Math.floor(r()*6)],1+i*5,3+j*7,4.2,2.6,0,0)}},
    g:(x,y,r)=>{RR('#3f6a3a',1,0,14,15,.5);for(let j=0;j<3;j++)for(let i=0;i<3;i++){RR('#f4ecd0',2+i*4.2,1+j*4.6,3.6,4,.2);E(['#e8762a','#c8302a','#5a9a3a','#e8c030'][Math.floor(r()*4)],3.8+i*4.2,3+j*4.6,1.1,1.1,0,0)}},
    S:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{E('#2a2a2c',16,9,8,6.4);RR('#2a2a2c',9,2,14,10,3);RR('#ff8a2a',13,7,6,3.4,.8,0);E('#ffd060',16+Math.sin(T*6),9,1.6,1.2,0,0);RR('#3a3a3e',14.6,-14,2.8,17,.4);E('#4a4a4e',16,2,6,1.6);RR('#8a8a8a',12,-1,5,3,1)}),
    a:(x,y)=>{RR('#7a5a3a',0,6,16,9,.5);RR('#e8762a',2,2,7,5,1);RR('#2a2a2a',3,0,5,2,.8);RR('#b8bcc0',9,3.6,6,2,.8);LN('#3a3a3a',.6,[[9,3.4],[15,3.4]])}}
});
Object.assign(SCN.diner,{
  rows:["##################","#GGG.yy.GGGG....j#","#................#","#CCCCCCCCCCCC...j#","#ssssssssssss....#","#................#","#bTb.bTb..bTb.bTb#","#bTb.bTb..bTb.bTb#","########EE########"],
  fin:{floor:'check',floorCol:['#f0ece4','#2a3a5a'],wall:'chrome',wallCol:'#aab4bc',trim:'#c8342a',mat:'#c8342a',decor:[['stripe',1,3,12,1,'rgba(0,0,0,0)'],['neon',5,0,3,'EAT','#ff5a8a'],['sign',9,0,4,'PIE FIRST','#2a4a7a'],['clock',14,0,1],['pic',15,0,2,'#a8d0e4','#5a3a22','boat'],['pic',1,0,2,'#e8dcc0','#8aa0a8','fish']]},
  spots:{y:['Refill your own coffee','dinercoffee'],j:['Admire the pie case','dinerpie']},
  npc:[{...SCN.diner.npc[0],x:6.5,y:2.7},{x:2.5,y:2.5,d:'u',o:{shirt:'#f4f4f4',plaid:null,apron:'#e8e4d8',cap:'#ffffff',beard:'#3a2a1a'},name:'Stan (the cook)',act:'dinercook'},{x:10.5,y:4.75,d:'u',o:{shirt:'#4a5a3a',plaid:'#2a3a2a',cap:'#c8402a',beard:'#6a4a2a'},name:'Trucker Moe',act:'dinermoe'}],
  furn:{C:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#c8342a',0,5,16.2,10,q.l&&q.r?0:1,0);baLines('#e8ecf0',.8,[[0,8,16,8],[0,11,16,11]]);RR('#e8e4dc',-.1,1.4,16.3,4.4,.4,0);LN('#aab4bc',1,[[0,5.8],[16.2,5.8]]);if(x%3===1){RR('#c8302a',4,-1,1.8,3.4,.4);RR('#e8c030',6.6,-1,1.8,3.4,.4);RR('#d8d8d8',9.6,0,3,2.4,.3)}},
    s:(x,y)=>{LN('#c8ccd0',1.4,[[8,9],[8,14.6]]);E('#8a9298',8,14.6,3,1);E('#c8342a',8,8,4.4,2.6);E('#e05a4a',8,7.4,3,1.4,0,0);LN('#e8ecf0',.7,[[3.8,9],[12.2,9]])},
    b:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#2a8a9a',1,q.u?0:1,14,q.d?16:14,q.u||q.d?0:3);RR('#4ab0c0',3,q.u?0:3,10,q.d?16:10,q.u||q.d?0:2,0)},
    T:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#f0ece4',.4,q.u?0:1,15.2,q.d?16:14,q.u||q.d?0:1.4);LN('#aab4bc',.9,[[.6,q.u?0:2],[.6,q.d?16:14]]);LN('#aab4bc',.9,[[15.4,q.u?0:2],[15.4,q.d?16:14]]);if(!q.u){RR('#c8302a',6,3,1.8,3,.4);RR('#e8c030',8.6,3,1.8,3,.4)}else E('#fff',8,7,3,2.2)},
    G:(x,y,r)=>{RR('#8a9298',0,-2,16.2,17,.3);RR('#4a4e52',1,3,14,5,.4,0);if(r()<.7){E('#8a4a2a',5,5,2,1.2,0,0);E('#f4e8c0',11,5.4,2.2,1.4,0,0);E('#e8b030',11,5.2,.9,.7,0,0)}RR('#2a2a2a',1,10,14,3.4,.4,0);E('#c8402a',4,9,.7,.7,0,0);E('#c8402a',8,9,.7,.7,0,0)},
    y:(x,y)=>{RR('#aab4bc',1,4,14,11,.6);RR('#c8ccd0',3,-4,10,9,2);E('#2a2a2a',8,3,2.4,2.6,0,0);E('#c8402a',8,-1,.8,.8,0,0)},
    j:(x,y)=>{RR('#aab4bc',1,-3,14,18,1);RR('#eaf4f8',2,-2,12,15,.6,0);for(let i=0;i<3;i++){E('#d8a860',8,2+i*5,4.6,1.6);E(['#5b3a6a','#c8302a','#e8c030'][i],8,1.4+i*5,3.6,1,0,0)}}}
});
Object.assign(SCN.grocery,{
  rows:["##################","#BBBB.........FFF#","#......MMMMMM...F#","#...............F#","#.PPP..CC..SS...F#","#.PPP..CC..SS...F#","#......CC..SS....#","#.PPP..CC..SS..DD#","#.PPP..........DD#","#................#","#.RRR..RRR.....zz#","#................#","########EE########"],
  fin:{floor:'tile',floorCol:['#e8e2d0','#cfc8b4'],wall:'clap',wallCol:'#7a9a80',trim:'#f2ede0',mat:'#2a5a3a',decor:[['stripe',1,9,16,.2,'rgba(42,90,58,.25)'],['garland',1,0,4,'#5a9a3a','#c8302a'],['sign',7,0,6,'BUTCHER','#8a2a24'],['window',13,0,2,'#f2ede0','street'],['clock',5,0,1]]},
  spots:{z:['Buy a gumball ($1)','grocgum']},
  npc:[{...SCN.grocery.npc[0],x:3.5,y:9.75,d:'d'},{x:9.5,y:1.85,d:'d',o:{shirt:'#f4f4f4',plaid:null,apron:'#c84a3a',cap:'#ffffff',beard:'#2a1a10'},name:'Sal (the butcher)',act:'grocsal'}],
  furn:{P:(x,y,r,sc)=>{const i=Math.floor(x/1)%3,cs=[['#c8302a','#a82a24'],['#e8c030','#d8a020'],['#5b4a9c','#4a3a88']][i];RR('#8a6038',0,1,16.2,14,.4);baLines('#6a4424',.5,[[0,12,16,12]]);for(let k=0;k<9;k++)E(cs[k%2],3+(k%3)*5,3.4+Math.floor(k/3)*3.2,2.2,1.9,0,0);RR('#f4ecd0',5,12.4,6,2.6,.2)},
    M:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#d8dce0',0,2,16.2,13,q.l&&q.r?0:1,0);RR('#f4f8fa',0,3,16.2,6,0,0);for(let i=0;i<3;i++)E(['#c84a4a','#a83a3a','#e8a0a0'][Math.floor(r()*3)],3+i*5,6,2.2,1.6,0,0);RR('#8a2a24',0,10,16.2,2,0,0)},
    B:(x,y,r)=>{RR('#9a6a3a',0,-2,16.2,17,.3);for(let j=0;j<3;j++){RR('#6a4424',.8,-1+j*5.4,14.6,4.6,.2,0);for(let i=0;i<3;i++)E(['#c8904a','#a8703a','#e0b070'][Math.floor(r()*3)],3+i*5,2+j*5.4,2.2,1.3,0,0)}},
    R:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#5a8a6a',0,3,16.2,12,0,0);RR('#2a2a2a',0,2,16.2,4,0,0);if(q.l&&q.r){RR('#4a4a4a',4,-3,8,6,1);RR('#7ab070',5,-2,6,2.4,.3,0)}if(!q.r){RR('#c8a878',4,-1,6,5,.4);RR('#5a9a3a',6,-3,1.4,3,.4)}},
    z:(x,y)=>{E('#e8f4f8',8,2,5,5);for(let i=0;i<8;i++)E(['#c8302a','#e8c030','#2a6ad8','#5a9a3a'][(i+x)%4],5+(i%4)*2,1+Math.floor(i/4)*2.6,1.1,1.1,0,0);RR('#c8302a',4,7,8,7,1);RR('#d8d8d8',6.6,9,2.8,2,.3,0)}}
});
Object.assign(SCN.jail,{
  rows:["################","#|||||||IIII...#","#|....c|..cI.DD#","#|.....|...I...#","#|||||||IIII...#","#..............#","#.ff......gg.y.#","#..............#","#.ee.....pp....#","#..............#","#######EE#######"],
  fin:{floor:'stone',floorCol:['#b0a898','#a49c8c'],wall:'brick',wallCol:'#9a6450',trim:'#5a4a3a',decor:[['rug',6,6,3,3,'#2a3a5a','#c8a040'],['flag',12,0,1,'us'],['flag',14,0,1,'wa'],['sign',8,0,4,'SKAMANIA CO.','#2a3a4a'],['posters',5,0,2,['#8a7a5a','#6a5a4a']]]},
  spots:{I:['Look in the empty cell','jailcell'],g:['Look at the gun rack','jailguns'],e:['Look at the evidence table','jailevid'],p:['Listen to the radio desk','jailradio'],y:['Pour some jail coffee','jailcoffee'],f:['Peek in the file cabinets','jailfiles']},
  npc:[SCN.jail.npc[0],{...SCN.jail.npc[1],x:13.5,y:1.95},{x:10,y:7.85,d:'d',o:{shirt:'#b8a878',plaid:null,pants:'#4a4438',hair:'#3a2418',bun:1},name:'Deputy Kay',act:'jailkay'}],
  furn:{I:(x,y)=>{baLines('#3a3a3a',1,[[3,0,3,16],[8,0,8,16],[13,0,13,16]]);baLines('#4a4a4a',1.4,[[0,1,16.2,1],[0,9,16.2,9]])},
    g:(x,y)=>{RR('#5a3a22',0,-3,16.2,18,.4);for(let i=0;i<3;i++){LN('#3a2414',1.6,[[3+i*5,12],[3+i*5,4]]);LN('#4a4a4e',1,[[3+i*5,4],[3+i*5,-2]])}LN('#8a8a8a',.8,[[0,6],[16,6]])},
    e:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#7a6a52',0,3,16.2,11,.5);if(!q.l){E('#f0ece0',8,7,4.6,3);for(let i=0;i<5;i++)E('#f0ece0',3.6+i*2.2,3.4,1,1,0,0)}else{RR('#e8e0c8',2,5,6,5,.2);RR('#c8402a',9,5,4,2,.2,0);RR('rgba(200,230,240,.7)',9,8,5,4,.4)}},
    p:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#5a4632',0,4,16.2,11,.5);if(!q.l){RR('#2e3436',2,-3,12,8,.8);E('#ff5a3a',5,-.6,.8,.8,0,0);E('#5ae05a',8,-.6,.8,.8,0,0);RR('#8ab0a0',4,1,8,2.4,.3,0)}else{RR('#3a3a3a',3,0,8,5,.6);E('#c8ccd0',7,2,1.6,1.6);RR('#f4f0e4',11,6,4,5,.2)}},
    y:(x,y)=>{RR('#7a5a3a',1,5,14,10,.5);RR('#2a2a2a',4,-2,8,8,1);E('#3a2414',8,3,2.4,2,0,0)},
    D:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#5a3820',0,3,16.2,12,.6);if(!q.l){RR('#2a2a2a',3,-1,7,5,.5);E('#e8c040',12.6,5,1.6,1.6);}else{RR('#f4f0e4',2,5,5,4,.2);RR('#3a5a3a',9,1,2,5,.4);E('rgba(255,230,150,.6)',10,1,3,2,0,0)}}}
});
Object.assign(SCN.museum,{
  rows:["##################","#11..22....33..66#","#................#","#......XXXX......#","#......XXXX......#","#................#","#44..cccccc...55.#","#................#","#.kkk........n...#","#................#","########EE########"],
  fin:{floor:'parquet',floorCol:['#c8a070','#a87e50'],wall:'panel',wallCol:'#3f4a50',trim:'#9a6a44',decor:[['rug',6,2,6,4,'#5a3a2a','#c8a060'],['window',8,0,2,'#9a6a44','river'],['pic',3,0,2,'#e8dcc0','#6a4a2a','face'],['pic',13,0,2,'#d8ccb0','#3a2a1a','squatch'],['lamp',5,0,1],['lamp',12,0,1]]},
  spots:{...SCN.museum.spots,X:['Turn the fish wheel model','musewheel'],c:['Look at the dugout canoe','musecanoe']},
  npc:[{...SCN.museum.npc[0],x:3.5,y:7.6},{x:13.5,y:3.6,d:'u',o:{shirt:'#e8902a',plaid:null,pants:'#3a5a8a',cap:'#2a6ad8',hair:'#8a5a2a',beard:null},name:'Benny',act:'musekid'}],
  furn:{k:stvWood,
    X:(x,y,r,sc)=>stvOnce(x,y,sc,4,2,()=>{RR('#5a4030',2,20,60,12,.8);RR('#3a6a8a',5,20,54,5,.6,0);const cx=32,cy=8,a=(sc.spin||0);LN('#5a3a22',2,[[14,24],[30,8]]);LN('#5a3a22',2,[[50,24],[34,8]]);for(let i=0;i<8;i++){const q=a+i*Math.PI/4;LN('#9a7042',1.6,[[cx,cy],[cx+Math.cos(q)*17,cy+Math.sin(q)*15]]);LN('#c8a878',1.2,[[cx+Math.cos(q)*17,cy+Math.sin(q)*15],[cx+Math.cos(q+.45)*15,cy+Math.sin(q+.45)*13]])}E('#4a2e1a',cx,cy,2.4,2.4);sc.spin=(sc.spin||0)+(sc.push>T?.06:.004)}),
    c:(x,y,r,sc)=>stvOnce(x,y,sc,6,1,()=>{RR('#5a4030',10,10,6,5,.4);RR('#5a4030',80,10,6,5,.4);PG('#7a4a2a',[[0,-1],[8,3],[88,3],[96,-1],[90,11],[6,11]]);PG('#5a3420',[[8,3.6],[88,3.6],[84,6.4],[12,6.4]],0);LN('#c8402a',.9,[[6,8.6],[90,8.6]]);LN('#c8a878',1,[[30,-4],[52,8]])})}
});
Object.assign(SCN.church,{
  rows:["##############","#o...aaaa...x#","#o...........#","#............#","#.wwww..wwww.#","#............#","#.wwww..wwww.#","#............#","#.wwww..wwww.#","#............#","#n.........vv#","#............#","######EE######"],
  fin:{floor:'wide',floorCol:['#b08a58','#a88250'],wall:'plank',wallCol:'#efe9da',trim:'#8a6a42',mat:'#8a2a2a',decor:[['runner',6,2,2,10,'#8a2a2a','#c8a040'],['stained',2,0,2],['stained',5,0,4,['#2a6ad8','#e8c030','#c8402a','#f0f0e0','#3a8a4a']],['stained',10,0,2]]},
  spots:{...SCN.church.spots,o:['Listen to the organ','churchorgan'],v:['Ask about the cots downstairs','cot'],x:['Look at the font','churchfont']},
  npc:[{...SCN.church.npc[0],x:9.8,y:2.5},{x:2.5,y:1.95,d:'l',o:{shirt:'#5a6a9a',plaid:null,hair:'#c8c8c8',bun:1},name:'Ruth (organist)',act:'churchruth'}],
  furn:{a:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#f8f4e8',0,3,16.2,11,0,0);RR('#c8a040',0,9,16.2,1.4,0,0);if(!q.l||!q.r){E('#ffd060',8,.4+Math.sin(T*6+x)*.3,1,1.8,0,0);RR('#f4f0e4',7.2,2,1.6,4,.2)}else{RR('#7a2a22',3,3.6,10,3.4,.3);RR('#f4f0e4',3.6,3,8.8,3,.2,0)}},
    w:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#7a5030',0,5,16.2,7,0,0);RR('#5a3820',0,1.6,16.2,4,0,0);LN('#9a7042',.7,[[0,2],[16,2]]);if(!q.l||!q.r)RR('#5a3820',q.l?13:0,1,3.2,14,.5);else if(r()<.4)RR('#8a2a2a',5,6,4,3,.3)},
    o:(x,y,r,sc)=>{const q=stvRun(sc,x,y);if(!q.u){RR('#5a3820',0,-4,16,20,.4);for(let i=0;i<6;i++)RR('#d8b860',1+i*2.4,-9+Math.abs(2.5-i)*1.6,1.8,14-Math.abs(2.5-i)*1.6,.8)}else{RR('#5a3820',0,0,14,14,.4);RR('#f8f4e8',8,2,5,10,.2,0);baLines('#2a2a2a',.7,[[8,4,11,4],[8,6,11,6],[8,9,11,9]])}},
    x:(x,y)=>{RR('#b8b0a0',6,6,4,9,.4);E('#c8c0b0',8,5,5.6,3);E('#8ac0d8',8,4.4,4,1.8,0,0)},
    v:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#3a2a1c',1,0,30,15,.4);for(let i=0;i<5;i++)RR(sh('#9a7042',-.1*i),2,1.4+i*2.6,28-i*2,2.2,.2,0);RR('#f0e8d0',10,-7,12,5,.4);baText('COTS',16,-4.5,10,3.4,'#8a2a2a')})}
});
Object.assign(SCN.gorge_inn,{
  rows:["################","#WWWW.tt.WWWWWW#","#.....tt.......#","#.SS.....L.kkk.#","#.oo...........#","#..........pp..#","#F.............#","#..............#","#######EE#######"],
  fin:{floor:'carpet',floorCol:['#6a2e34','#a8744a'],wall:'paper',wallCol:'#c8b890',trim:'#4a2e1a',mat:'#2f4262',decor:[['runner',6,3,2,5,'#2f4262','#c8a040'],['rug',1,3,3,2,'#2f4262','#c8a040']]},
  spots:{...SCN.gorge_inn.spots,t:['Climb the grand staircase','innstairs'],p:['Play the parlor piano','innpiano'],o:['Pour some tea','inntea']},
  npc:[{...SCN.gorge_inn.npc[0],x:12.5,y:2.6},{x:4.6,y:4.2,d:'l',o:{shirt:'#8a5a8a',plaid:null,hair:'#e0e0e0',bun:1},name:'Mrs. Ocampo',act:'innguest'}],
  furn:{k:stvCounter('#5a3420','#7a4a2a'),
    t:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{RR('#4a2e1a',-1,-6,34,38,.5);for(let i=0;i<8;i++)RR(i%2?'#8a2a2e':'#7a242a',4,-4+i*4.4,24,4,.2,0);baPosts('#c8a060',1,31,2,-8,30,2.4);E('#c8a060',1,-9,2,2);E('#c8a060',31,-9,2,2)}),
    o:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#6a4424',3,4,26,9,3);E('#f8f4ec',11,6,3.4,2.4);E('#2f4262',11,5.6,1.4,.8,0,0);E('#f8f4ec',19,7,1.8,1.2);E('#f8f4ec',24,6,1.8,1.2)}),
    p:(x,y,r,sc)=>stvOnce(x,y,sc,2,1,()=>{RR('#2e1c10',0,-6,32,21,.8);RR('#f8f4e8',3,4,26,4,.2,0);const s=[];for(let i=1;i<13;i++)s.push([3+i*2,4,3+i*2,6.6]);baLines('#1a1a1a',.9,s);RR('#f4f0e4',11,-3,10,5,.2);RR('#8a6038',9,11,14,4,1)}),
    S:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#2f4262',q.l?-.2:0,2,16.4,12,2);RR('#4a628a',1,5,14,6,1.4,0);E('#c8a040',8,4,.7,.7,0,0)}}
});
Object.assign(SCN.the_lodge,{
  rows:["####################","#WWWWWWW.FFF.WWWWWW#","#..................#","#.SS...S...S...dd..#","#.SS...........dd..#","#..................#","#.kkkk........dd.hh#","#.............dd.hh#","#AAA...............#","#AAA............dd.#","#..................#","#########EE#########"],
  fin:{floor:'plank',floorCol:['#8a5c38','#7e5230'],wall:'log',wallCol:'#7a5030',trim:'#3a2414',mat:'#3a2a1a',decor:[['rug',7,3,5,4,'#7a2a22','#d8b070'],['trophy',8,0,1,'#8a6238'],['trophy',12,0,1,'#6a4a2a'],['stripe',1,8,4,2,'#9a9488']]},
  spots:{...SCN.the_lodge.spots,d:['Sit down to dinner','lodgedine'],h:['Browse the gift shop','lodgegift']},
  npc:[{...SCN.the_lodge.npc[0],x:3.5,y:5.6},{...SCN.the_lodge.npc[1],x:13.4,y:4.6,d:'d'}],
  furn:{k:stvCounter('#c8a070','#5a3820'),
    d:(x,y,r,sc)=>stvOnce(x,y,sc,2,2,()=>{E('#4a2e1a',16,18,14,11);E('#f8f4ec',16,16,14,11);E('#c8302a',16,13,1.6,2);E('#ffd060',16,11+Math.sin(T*6)*.2,.8,1.3,0,0);for(const[a,b2]of[[8,16],[24,16],[16,22]]){E('#e8e4dc',a,b2,3.2,2.2);E('#e8906a',a,b2,1.8,1,0,0)}}),
    h:(x,y,r)=>{RR('#8a6038',0,-3,16.2,18,.4);for(let j=0;j<3;j++){RR('#5a3820',.8,-2+j*5.6,14.6,5,.2,0);for(let i=0;i<3;i++){const q=Math.floor(r()*3);q===0?E('#5a3a22',3.4+i*4.8,1+j*5.6,1.4,2):q===1?RR(['#c8402a','#3a6a44','#2a6ad8'][i],2+i*4.8,-1+j*5.6,3.4,3.6,.4):E('#d8ecf4',3.4+i*4.8,.6+j*5.6,1.6,1.8)}}},
    S:(x,y,r,sc)=>{const q=stvRun(sc,x,y);RR('#6a3a24',q.l?-.2:0,2,16.4,12.6,2.4);RR('#8a5234',1,5,14,7,1.6,0);E('#4a2414',5,8,.5,.5,0,0);E('#4a2414',11,8,.5,.5,0,0)}}
});

/* ---------- what you can do in them ---------- */
const stvTalk=(i,lines)=>()=>{const n=sc_().npc[i];say(n.name,pick(lines))};
Object.assign(INTERIOR_ACTS,{
  gascoffee:()=>{if(S.money<1)return toast('A dollar. You don\'t have a dollar.');if(!onceToday('gascoffee'))return toast('One cup of that a day is the legal limit.');S.money-=1;S.energy=Math.min(100,S.energy+10);sfx.pick();toast('It could float a horseshoe. +10 energy')},
  gastools:()=>say('The tool wall','Every wrench has a painted outline. One outline is empty: a foot-long shape labeled BIG ONE. Toby says Dale borrowed it in 1979.'),
  gaslift:()=>say('The truck on the lift','Up underneath: pine needles, a deer antler wedged in the axle, and a handprint in the dust. A very wide handprint. Toby hasn\'t noticed, or won\'t say.'),
  gasmap:()=>say('Road maps','Washington, Oregon, and a Gifford Pinchot map with coffee rings. Somebody circled the Divide in red and wrote "ROAD ENDS HERE. THEY DON\'T."'),
  gastire:()=>{sfx.thud();toast('Good tread. You nod like you know.')},
  gasmech:()=>{const wash=S.dirt>.05;say('Toby',pick(['She runs rough till she warms up. Same as me.','You been muddin\'? Don\'t lie to me. I can see it from here.','Truck\'s up on the lift \'cause of a moose. We don\'t have moose. That\'s what worries me.']),[...(wash?[['Wash the truck ($5)','wash']]:[]),['Bye','close']],{wash:()=>{if(S.money<5)return toast('Five bucks for a wash.');S.money-=5;S.dirt=0;S.time+=15;addRep('Stevenson',1);closeModal();sfx.goal();toast('Toby hoses her down. Turns out she had paint under there.')}})},
  hwnails:()=>toast(pick(['Eightpenny, tenpenny, sixteenpenny. You find a 1931 wheat penny. You put it back.','You sink your hand in. Very satisfying. Norm looks up.','Galvanized. Bright. Finish. One bin just says "BENT (DALE\'S)".'])),
  hwpaint:()=>say('The paint wall','Columbia Blue, Barn Red, Old Growth, Wet Basalt. One chip is a dark reddish brown, hand labeled SQUATCH. Norm says the county keeps buying it for picnic tables.'),
  hwseeds:()=>say('The seed rack','Radishes, lettuce, carrots, giant pumpkins. A note is taped on: "Plant carrots by the house. Not by the trees. They come out of the trees for carrots. -N."'),
  hwsaws:()=>say('The saws','Orange, loud and expensive. The oldest one on the shelf has a bar four feet long and a tag: NOT FOR SALE, GRANDPA CUT THE COUNTY WITH IT.'),
  hwwes:stvTalk(1,['I come in for one screw. That was in March.','King me. Oh. You ain\'t playin\'. Well, king me anyway.','Norm and me been on this checker game since the floods of \'96. He cheats.','Best traction in the snow is a full load of firewood and a bad attitude.']),
  dinercoffee:()=>{if(!onceToday('dinercoffee'))return toast('Peg moves the pot out of reach. "Other folks like coffee too, hon."');S.energy=Math.min(100,S.energy+8);toast('Self-serve. Peg pretends not to see. +8 energy')},
  dinerpie:()=>say('The pie case','Marionberry, lemon meringue, and one that turns slowly all by itself. A card reads: LAST SLICE IS DALE\'S. It has been there long enough to be load-bearing.'),
  dinercook:stvTalk(1,['Order up! ...Nobody ordered. I just like sayin\' it.','Secret to the gravy? I don\'t tell it secrets. It\'d talk.','I leave the scraps out back by the tracks. Every mornin\' the pan\'s washed. Not licked. Washed.']),
  dinermoe:stvTalk(2,['Highway 14 at three in the mornin\', somethin\' crossed in two steps. TWO. I measured it later. Forty feet.','Wind near blew me into Oregon today. Nice folks over there. No sales tax.','Get the salmon. Trust me. I haul the other kind.']),
  grocsal:stvTalk(1,['You bring elk in, I\'ll tell you what you did wrong cuttin\' it.','Ribeye, flat iron, and a thing I can\'t identify that the county made me throw out.','Fella buys forty pounds of liver every full moon. Pays cash. Wears a big coat. I don\'t ask.']),
  grocgum:()=>{if(S.money<1)return toast('The machine wants a dollar. Inflation.');S.money-=1;sfx.pick();S.energy=Math.min(100,S.energy+1);toast(pick(['Red. It tastes like red.','Blue. Your tongue will be blue all day.','Two came out! Today is your day.']))},
  jailcell:()=>say('The empty cell','A cot, a bucket and a lot of tally marks. Scratched low on the wall, where a man lying down would see it: "I KNOW WHAT I SAW. -D.M."'),
  jailguns:()=>say('The gun rack','Three rifles and a tranquilizer gun, all locked with a chain. The tranquilizer darts are marked ELEPHANT. Somebody has crossed that out and written "JUST IN CASE".'),
  jailevid:()=>{if(onceToday('jailevid'))xp('Tracking',3);say('The evidence table','A plaster cast seventeen inches long, a bag of coarse dark hair and a bent license plate. The tag on the cast says HOAX. The word has been underlined so hard the pen went through.')},
  jailradio:()=>say('The radio desk',pick(['"...unit two, caller reports a large individual in her apple tree. Says he waved."','"...be advised, there is a cow on Highway 14. Cow is refusing to comply."','"...negative, dispatch, that is not a bear. Bears don\'t whistle."'])),
  jailcoffee:()=>{if(!onceToday('jailcoffee'))return toast('Pruitt\'s watching the pot now.');S.energy=Math.min(100,S.energy+6);toast('Punishment, served hot. +6 energy')},
  jailfiles:()=>toast('Locked. The top drawer is labeled 1969 and somebody has welded it shut.'),
  jailkay:stvTalk(2,['I log every call. The Bigfoot ones get their own binder. Binders.','Sheriff says don\'t write it down if it\'s got fur and walks upright. I write it down.','Dale\'s no trouble. Hums a lot. Same tune every night, like he\'s answerin\' somebody.']),
  musewheel:()=>{const sc=sc_();sc.push=T+3;sfx.click();if(onceToday('musewheel'))addRep('Stevenson',1);toast('The little wheel spins. Tiny carved salmon go up, around and down the chute.')},
  musecanoe:()=>say('The dugout canoe','A cedar canoe the length of a truck, carved from a single log. Canoes like this carried people and trade goods along the Columbia for thousands of years, long before there was a town here.'),
  musekid:stvTalk(1,['Did you know the floods were taller than a SKYSCRAPER? Did you know that? I know that.','I\'ve seen exhibit five eleven times. Apes. With ROCKS.','Agnes says if I touch the canoe one more time I have to work here.']),
  churchorgan:()=>{[262,330,392,523,392,330].forEach((f,i)=>tone(f,.5,'sine',.05,0,i*.4));toast('Ruth plays you a verse. One of the pipes wheezes.')},
  churchruth:stvTalk(1,['I\'ve played every Sunday for forty years. The low pipe\'s been wrong for thirty-nine.','Some nights I practice with the doors open, and somethin\' out past the cemetery hums along.','Glenn preaches twelve minutes. I time him. Then I start playin\'.']),
  churchfont:()=>toast('Cool, still water. There\'s a huckleberry floating in it.'),
  innstairs:()=>say('The grand staircase','You climb to the landing. A portrait of a steamboat captain follows you with his eyes. The hall upstairs is guests only, says Mr. Haskell, without looking up.'),
  innpiano:()=>{[392,440,494,587,494,440,392,330].forEach((f,i)=>tone(f,.3,'triangle',.05,0,i*.26));if(onceToday('innpiano')){xp('Charm',4);addRep('Stevenson',1)}toast('You play the one song you know. Mrs. Ocampo claps anyway.')},
  inntea:()=>{if(!onceToday('inntea'))return toast('One pot a day for non-guests.');S.energy=Math.min(100,S.energy+10);toast('Huckleberry tea in a cup too small for your finger. +10 energy')},
  innguest:stvTalk(1,['I come for the eagles, dear. This morning one of them was frightened of something.','My late husband proposed on that veranda, in a sixty-mile wind. I said "What?" He took it as a yes.','Look through the glass at dusk, at the far bank. Tall fellow. Stands very still.']),
  lodgedine:()=>dineMenu(),
  lodgegift:()=>say('The gift shop','Huckleberry everything. A plush Squatch in a tiny bathrobe, $45. A snow globe with a very small man running out of it. A card: "Please do not squeeze the Squatch."')
});
