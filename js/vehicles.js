// The truck, the snowmobile and the canoe, in the same hand as people and animals
const vInk=o=>({ink:.42,dark:.5,...o});
const vBox=(x,y,w,h,r=.6)=>()=>{const x0=fl?fw-x-w:x;pc.roundRect(bx+x0*p,by+y*p,w*p,h*p,r*p)};
// the player from the waist up: cut is how far above (sx,sy) the body stops
function vRider(sx,sy,drop,cut,d){pc.save();pc.beginPath();pc.rect(sx-30*p,sy-60*p,60*p,60*p-cut*p);pc.clip();const b=[bx,by,fl,fw];drawPerson(sx,sy+drop*p,d,0,lookOpts());[bx,by,fl,fw]=b;pc.restore()}
// mud is flat splats thrown up from the wheels, more of them the dirtier it gets
function vMud(list,dirt){if(dirt<.05)return;const n=Math.ceil(list.length*Math.min(1,dirt*1.1));for(let i=0;i<n;i++){const[x,y,a,b]=list[i];E(i%3?'#5e4128':'#7a5836',x,y,a,b,0,0)}}
function vWheel(x,y,r,ph){psh('#1c1a1a',pEl(x,y,r,r),{ink:.4,dark:0});
  // knobby tread, then a steel wheel with five holes
  for(let i=0;i<10;i++){const a=i*.628+ph;LN('#3c3836',.55,[[x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8],[x+Math.cos(a)*r*.97,y+Math.sin(a)*r*.97]])}
  E('#0f0e0e',x,y,r*.66,r*.66,0,0);E('#b4b8ba',x,y,r*.56,r*.56,0,0);E('#e4e6e6',x-.25,y-.3,r*.36,r*.34,0,0);for(let i=0;i<5;i++){const a=i*1.2566+ph;E('#3a3c3e',x+Math.cos(a)*r*.36,y+Math.sin(a)*r*.36,.3,.3,0,0)}E('#c8402a',x,y,.5,.5,0,0)}
function vCanoeHull(x0,x1,y,col='#2e7a4c'){const w=x1-x0;psh(col,pCv([[x0-.6,y-1.4],[x0+2,y],[x0+w*.3,y+.5],[x0+w*.7,y+.5],[x1-2,y],[x1+.6,y-1.4],[x1-1,y+2.2],[x1-4,y+3.4],[x0+4,y+3.4],[x0+1,y+2.2]]),vInk({dark:.8}));LN(sh(col,.3),.36,[[x0+3,y+1.4],[x1-5,y+1.4]]);LN('#d8b070',.6,[[x0+.8,y-.3],[x0+w*.3,y+.4],[x0+w*.7,y+.4],[x1-.8,y-.3]])}
function drawTruck(sx,sy,h,dirt){
  if(sledOn())return drawSled(sx,sy,h,mode==='truck');
  [sx,sy]=cSnap(sx,sy);dirt=dirt||0;
  const dx=Math.cos(h),dy=Math.sin(h),side=Math.abs(dx)>=Math.abs(dy)*.8,red='#b8402e',dr='#7e261c',lt='#dc6a50',prim='#a39f92',gls='#8fc0d4',gd='#4f7f96',chr='#ccd0d0',lit=dark()>.25,ph=S&&mode==='truck'?cStep((S.truck.x+S.truck.y)*3):0;
  if(side){bx=sx-16*p;by=sy-19*p;fl=dx<0;fw=32;
    SHD(16,18.4,15,1.6);
    RR('#1a1818',4,11.6,25,1.8,.4,0);LN('#6a6a6a',.6,[[9,13.6],[2.6,13.6],[1.2,13]]);
    // bed: a load rail, the tailgate, a spare hung inside
    psh(dr,vBox(1.4,4.8,10.6,4),vInk({dark:0}));E('#1c1a1a',5.6,5.4,2.4,1.5,0,.4);E('#4a4a4a',5.6,5.3,1,.6,0,0);
    // body
    psh(red,pPg([[1,7.4],[12,7.4],[12.2,8],[23,8],[23.4,7],[30.4,7.4],[31.2,9],[31,12.6],[28.8,12.6],[28.2,11],[26.6,9.9],[23,9.9],[21.4,11],[20.8,12.8],[11,12.8],[10.4,11],[8.8,9.9],[5.2,9.9],[3.6,11],[3,12.6],[1,12.6]]),vInk({dark:.7}));
    PG(prim,[[23.2,7.3],[30.2,7.6],[30.9,9],[30.8,9.7],[23,9.2]],0);LN(sh(prim,-.4),.3,[[23.2,9.3],[30.6,9.8]]);LN(INK,.36,[[23.2,7.2],[23,9.8]]);
    LN(lt,.4,[[1.6,8.1],[11.6,8.1]]);LN(lt,.36,[[12.8,8.7],[22,8.7]]);LN('#f0e2c0',.5,[[1.4,10.4],[2.8,10.4]]);LN('#f0e2c0',.5,[[11.2,10.4],[20.4,10.4]]);
    // cab
    psh(red,pCv([[11.2,8.4],[11.9,4],[12.6,.6],[16,.4],[19.4,.5],[21.6,3.4],[23.8,7],[23.6,8.6]]),vInk({dark:.4}));
    psh(gls,pPg([[13.1,6.7],[13.6,2.4],[16.6,2.2],[16.6,6.7]]),{ink:.34,dark:0});psh(gls,pPg([[17.6,6.7],[17.6,2.2],[19.1,2.3],[21.9,6.7]]),{ink:.34,dark:0});PG('#d8eef6',[[14.2,6],[15.2,2.6],[16,2.6],[15,6]],0);PG('#d8eef6',[[18.4,4.8],[18.6,2.8],[19.1,2.8],[19.6,4.2]],0);
    LN(INK,.36,[[17.1,7.4],[17.1,12.4]]);LN(INK,.3,[[12.2,8.2],[12.1,12.4]]);RR(chr,13.1,8.6,1.6,.6,.2,.3);psh(chr,pEl(22,5.6,.9,.8),{ink:.3,dark:0});LN('#2a2a2a',.3,[[24.6,7.2],[25.4,2.2]]);
    // a light bar somebody bolted on
    RR('#2a2a2a',13.2,-.4,5.4,.7,.2,.3);for(const x of[14,16,18])psh(lit?'#fff2b0':'#f0e8cc',pEl(x,-.9,.8,.75),{ink:.3,dark:0});
    // bumpers and lamps
    psh(chr,vBox(29.8,10.4,2.4,1.8,.4),vInk({dark:.3}));psh(chr,vBox(-.2,10.6,2,1.6,.4),vInk({dark:.3}));psh(lit?'#fff2b0':'#f8f0d0',pEl(30.7,8.6,.8,.9),{ink:.34,dark:0});psh('#d8381e',vBox(.8,8.2,1,1.8,.2),{ink:.3,dark:0});RR('#e8902a',29.4,9.9,1,.6,.1,0);E('#4a1a12',9.6,8.9,.5,.5,0,.4);
    if(S&&S.canoeOnTruck){vCanoeHull(-4,24,-2.2);LN('#3a2a1a',.4,[[4,-2],[3.4,7.6]]);LN('#3a2a1a',.4,[[18,-2],[18.8,1]])}
    vMud([[5,12.2,2.6,1],[25,12.2,2.4,1],[9.6,11.8,1.2,.9],[21,11.8,1.2,.9],[2,11.4,1.2,1.4],[28.6,11.6,1,1],[13,12,2.2,.7],[17,12.1,2,.6],[3.6,9.6,1.3,.6],[26.6,9.5,1.2,.5],[10.4,9.8,.6,.5],[20,10.2,.6,.5],[6.6,8.8,.7,.4],[23,9.2,.5,.4],[14.6,10.4,.5,.4],[29.6,10.8,.9,.6],[1.2,9.2,.5,.6],[18.6,9.2,.4,.3]],dirt);
    vWheel(7,14.9,3.9,ph);vWheel(24.8,14.9,3.9,ph);vMud([[6,17.6,1.8,.7],[25.8,17.6,1.8,.7],[8.4,16.8,.8,.6],[23.4,16.6,.8,.6]],dirt);
  }else{bx=sx-10*p;by=sy-26*p;fl=false;fw=20;const down=dy>0;
    SHD(10,25.4,10.4,1.8);
    const tire=(x,y)=>{psh('#1c1a1a',vBox(x,y,3.4,6.6,1),vInk({dark:0}));for(let i=0;i<4;i++)LN('#403c3a',.5,[[x+.4,y+1.1+i*1.5],[x+3,y+1.1+i*1.5]])};for(const x of[-.6,17.2]){tire(x,4.6);tire(x,17.6)}
    const lamp=(x,y,c)=>psh(c,vBox(x,y,2.2,1.2,.4),{ink:.34,dark:0});
    if(down){// nose toward you: bed, cab roof, windshield, hood, grille
      psh(red,pCv([[2,0],[10,-.4],[18,0],[18.6,12],[18.4,24],[17,25],[3,25],[1.6,24],[1.4,12]]),vInk({dark:.7}));
      psh(dr,vBox(3.8,1,12.4,6.6,.6),{ink:.36,dark:0});for(let i=0;i<4;i++)LN('#5c1a12',.4,[[5+i*3.2,1.8],[5+i*3.2,7]]);E('#1c1a1a',7.4,4,2.2,2.2,0,.4);E('#6a6a6a',7.4,4,.9,.9,0,0);
      psh(red,pCv([[3.2,7.6],[10,7],[16.8,7.6],[16.6,13],[10,13.6],[3.4,13]]),vInk({dark:.5}));LN(lt,.5,[[5,8.6],[13,8.6]]);RR('#2a2a2a',4.8,8.2,10.4,.8,.3,.3);for(const x of[6,8.7,11.3,14])psh(lit?'#fff2b0':'#f0e8cc',pEl(x,9.2,.85,.8),{ink:.3,dark:0});
      psh(gls,pPg([[3.8,12.8],[16.2,12.8],[15.4,16.6],[4.6,16.6]]),{ink:.36,dark:0});PG('#d8eef6',[[6,16],[7.4,13.2],[9,13.2],[7.6,16]],0);LN('#2a2a2a',.36,[[7,16.4],[10,15.2]]);for(const x of[2.2,17.8])psh(chr,pEl(x,14.4,.9,.8),{ink:.3,dark:0});
      psh(prim,pCv([[3.4,16.4],[10,16],[16.6,16.4],[17,21.4],[10,21.8],[3,21.4]]),vInk({dark:.5}));LN(sh(prim,.3),.4,[[5,17.6],[5,20.4]]);LN(sh(prim,-.35),.36,[[8.2,17],[8.2,21]]);LN(sh(prim,-.35),.36,[[11.8,17],[11.8,21]]);
      psh('#2a2626',vBox(5,21.6,10,2.4,.3),{ink:.36,dark:0});for(let i=0;i<5;i++)LN(chr,.3,[[6+i*2,22],[6+i*2,23.6]]);for(const x of[2.4,15.4])psh(lit?'#fff2b0':'#f8f0d0',pEl(x+1.1,22.7,1.2,1.1),{ink:.36,dark:0});
      psh(chr,vBox(1.2,24,17.6,1.6,.5),vInk({dark:.3}));RR('#f4ecd8',8.2,24.2,3.6,1.1,.1,.3);LN('#2a4a8a',.3,[[8.8,24.8],[11.2,24.8]]);
      vMud([[3,24,2,1],[17,24,2,1],[10,24.4,3,.7],[2,20,.9,1.6],[18,20,.9,1.6],[5.4,22,1.4,.8],[14.8,22.4,1.2,.8],[8,19.6,.8,.5],[12.4,20.4,.8,.5],[2,11,.8,2],[18,9,.8,2]],dirt)}
    else{// tail toward you: hood, windshield edge, roof, back glass, bed, tailgate
      psh(red,pCv([[2.6,0],[10,-.4],[17.4,0],[18.4,10],[18.6,24],[17,25],[3,25],[1.4,24],[1.6,10]]),vInk({dark:.7}));
      psh(prim,pCv([[3.6,.6],[10,.1],[16.4,.6],[16.6,6],[10,6.4],[3.4,6]]),vInk({dark:.4}));LN(sh(prim,.3),.4,[[5,1.6],[5,5]]);psh(gd,pPg([[4.4,6],[15.6,6],[16.2,7.8],[3.8,7.8]]),{ink:.34,dark:0});
      psh(red,pCv([[3.2,7.4],[10,6.8],[16.8,7.4],[16.8,12.4],[10,13],[3.2,12.4]]),vInk({dark:.5}));LN(lt,.5,[[5,8.6],[13,8.6]]);RR('#2a2a2a',4.8,7.6,10.4,.8,.3,.3);for(const x of[2.2,17.8])psh(chr,pEl(x,9,.9,.8),{ink:.3,dark:0});
      psh(gls,vBox(4.6,12.6,10.8,2.6,.4),{ink:.36,dark:0});PG('#d8eef6',[[6,15],[6.8,12.8],[8,12.8],[7.2,15]],0);LN('#8a5a30',.5,[[5.4,13.6],[14.6,13.6]]);LN('#3a3a3a',.4,[[6.4,14.1],[13.6,14.1]]);
      psh(dr,vBox(3.8,15.2,12.4,6,.5),{ink:.36,dark:0});for(let i=0;i<4;i++)LN('#5c1a12',.4,[[5+i*3.2,16],[5+i*3.2,20.8]]);E('#1c1a1a',12.4,18,2.2,2.2,0,.4);E('#6a6a6a',12.4,18,.9,.9,0,0);RR('#8a5a30',4.8,17,4,2.6,.3,.35);LN('#5a3a1c',.3,[[4.8,18.3],[8.8,18.3]]);
      psh(red,vBox(2.6,21,14.8,3.4,.5),vInk({dark:.4}));LN('#f4e4c0',.5,[[5.4,22.7],[14.6,22.7]]);lamp(1.8,21.6,'#e04428');lamp(16,21.6,'#e04428');psh(chr,vBox(1.4,24.2,17.2,1.4,.4),vInk({dark:.3}));RR('#f4ecd8',8.4,24.3,3.2,1,.1,.3);
      vMud([[3.4,23.6,1.8,1],[16.6,23.6,1.8,1],[10,24.4,3,.6],[2,19,.8,2],[18,19,.8,2],[6.4,24,1,.6],[13.6,24,1,.6],[5,22.2,.7,.4],[14.6,22,.7,.4],[2,9,.7,1.8],[18,9,.7,1.8]],dirt)}
    if(S&&S.canoeOnTruck){const y=down?-4:3;psh('#2e7a4c',pCv([[10,y-1.6],[13,y+3],[13.4,y+11],[13,y+19],[10,y+23.6],[7,y+19],[6.6,y+11],[7,y+3]]),vInk({dark:.6}));LN(sh('#2e7a4c',.3),.4,[[8.8,y+4],[8.8,y+18]]);LN('#1c5434',.4,[[10,y],[10,y+22]]);for(const k of[6,16])LN('#d8b070',.5,[[5,y+k],[15,y+k]])}
  }
  fl=false;
}
function drawSled(sx,sy,h,rider){
  [sx,sy]=cSnap(sx,sy);const dx=Math.cos(h),dy=Math.sin(h),side=Math.abs(dx)>=Math.abs(dy)*.8,red='#c8342a',dkr='#861c18',blk='#221f20',gls='#8fc0d4';
  if(side){bx=sx-13*p;by=sy-16*p;fl=dx<0;fw=26;SHD(13,15.6,12.6,1.3);
    // skis and the track with its cleats
    cLimb('#3c4448',[[.7,[[16.6,15.2],[23.6,15.2],[25.4,13.6]]]]);cLimb('#8a9296',[[.5,[[20.4,11],[21.4,14.8]]]]);
    psh(blk,pCv([[1,12],[3,10.6],[12,10.8],[14.6,12.6],[13.6,15.6],[3,15.6],[1,14.4]]),vInk({dark:0}));for(let i=0;i<6;i++)LN('#5a5456',.45,[[2.6+i*2,15],[2.6+i*2,15.8]]);for(const x of[4,8,12])E('#8a8486',x,13.4,1,1,0,.3);
    psh(blk,pCv([[1.6,9.4],[4,7.8],[10,8],[12,9.6],[11.4,11.2],[2.4,11.2]]),vInk({dark:.3}));LN('#5a5456',.36,[[3,9],[9.6,9]]);
    psh(red,pCv([[9,11.4],[10.6,8.2],[14.6,6],[20,6.2],[23.6,8.6],[24.4,11],[21,12.6],[11,12.6]]),vInk({dark:.7}));PG('#f4e8d0',[[12.6,10.6],[18.6,8],[21.4,8.4],[15,11]],0);LN('#f08070',.4,[[13.4,7.4],[18.6,7]]);psh('#fff2b0',pEl(23,9,.8,.8),{ink:.34,dark:0});for(const x of[17.4,18.6,19.8])LN(dkr,.36,[[x,10.6],[x-.5,12]]);
    if(rider)vRider(sx-3.6*p,sy,2,5.4,fl?'l':'r');
    psh(gls,pPg([[16,6.6],[14.6,2.4],[17,3.6],[19.4,6.4]]),{ink:.36,dark:0});cLimb('#3c4448',[[.5,[[15,6.4],[13.2,4.6]]]]);
  }else{bx=sx-8*p;by=sy-20*p;fl=false;fw=16;const down=dy>0;SHD(8,19.2,8,1.6);
    for(const x of[.6,15.4])cLimb('#3c4448',[[.9,down?[[x,12],[x,20]]:[[x,2],[x,9]]]]);
    if(down){psh(blk,vBox(4.6,0,6.8,10,1.2),vInk({dark:0}));for(let i=0;i<4;i++)LN('#5a5456',.4,[[5.2,1.4+i*1.6],[10.8,1.4+i*1.6]]);if(rider)vRider(sx,sy-7*p,4,3.2,'d');psh(red,pCv([[3,10],[8,8.6],[13,10],[13.6,15],[11,18.6],[5,18.6],[2.4,15]]),vInk({dark:.6}));PG('#f4e8d0',[[7,10],[9,10],[8.6,17.6],[7.4,17.6]],0);psh(gls,pCv([[4.6,10.4],[8,9],[11.4,10.4],[11,12.4],[5,12.4]]),{ink:.36,dark:0});for(const x of[5.4,10.6])psh('#fff2b0',pEl(x,16.6,.9,.8),{ink:.34,dark:0})}
    else{psh(red,pCv([[3.4,4],[8,.4],[12.6,4],[13,9],[8,10.4],[3,9]]),vInk({dark:.6}));psh(gls,pCv([[5,5.4],[8,4],[11,5.4],[10.6,7],[5.4,7]]),{ink:.36,dark:0});psh(blk,vBox(4.4,8,7.2,11.6,1.2),vInk({dark:0}));for(let i=0;i<4;i++)LN('#5a5456',.4,[[5,14.4+i*1.3],[11,14.4+i*1.3]]);psh(blk,pCv([[5.2,8],[10.8,8],[11,13],[5,13]]),vInk({dark:.3}));RR('#e04428',6,13,4,.8,.2,.3);if(rider){const pn=lookOpts().pants||'#3f5c86';vRider(sx,sy-5*p,5,2.2,'u');for(const x of[4,12])psh(pn,pCv([[x-1.4,10.6],[x+1.4,10.6],[x+1.8,13.4],[x+1,16.6],[x-1,16.6],[x-1.8,13.4]]),{ink:.4,dark:.5})}}
  }
  fl=false}
function drawCanoe(sx,sy,dx,dy,rider){
  [sx,sy]=cSnap(sx,sy);const side=Math.abs(dx)>=Math.abs(dy),st=pl.moving&&rider?Math.round(Math.sin(T*6)*2):0,wood='#a8743c',hull='#2e7a4c';
  const paddle=(x0,y0,x1,y1)=>{cLimb(wood,[[.5,[[x0,y0],[x1,y1]]]]);const a=Math.atan2(y1-y0,x1-x0);psh('#c8924e',pEl(x1+Math.cos(a)*1.2,y1+Math.sin(a)*1.2,1.7,.95,a),{ink:.36,dark:.3})};
  const wake=(x,y,w)=>{const a=pc.globalAlpha;pc.globalAlpha=a*.8;LN('#d8eef6',.36,[[x-w,y],[x-w*.3,y+.5]]);LN('#d8eef6',.36,[[x+w*.3,y+.5],[x+w,y]]);pc.globalAlpha=a};
  if(side){bx=sx-13*p;by=sy-6*p;fl=dx<0;fw=26;
    const a=pc.globalAlpha;pc.globalAlpha=a*.4;E('#153c50',13,6.2,13,1.3,0,0);pc.globalAlpha=a;
    LN('#1c5434',1,[[2.4,2.4],[23.6,2.4]]);
    if(rider)vRider(sx-.6*p,sy,5.4,2.6,fl?'l':'r');else{for(const x of[7,18])LN('#d8b070',.7,[[x,2.2],[x+1.6,2.2]])}
    vCanoeHull(0,26,2.6,hull);wake(13,6.4,13);
    if(rider){paddle(11.6-st*.4,-5,9.4+st*1.2,3.6);if(pl.sip>0){RR('#c9d0d8',15.4,pl.sip>1.8?-9:-3,1.6,2.6,.4);RR('#2e5fa8',15.4,pl.sip>1.8?-8.4:-2.4,1.6,.9,.2,0)}}
  }else{bx=sx-6*p;by=sy-14*p;fl=false;fw=12;const up=dy<0,pants=lookOpts().pants||'#3f5c86';
    // a little wider than true so a person fits between the gunwales
    psh(hull,pCv([[6,-2.4],[10,3],[11.6,12],[10,21],[6,28],[2,21],[.4,12],[2,3]]),vInk({dark:.7}));psh('#8a5c30',pCv([[6,1],[8.8,5],[9.9,12],[8.8,19.4],[6,24.4],[3.2,19.4],[2.1,12],[3.2,5]]),{ink:.36,dark:.7});for(const y of[6,10,15,19])LN('#6a4420',.36,[[3,y],[9,y]]);for(const y of[7,17.8])LN('#d8b070',1,[[2.2,y],[9.8,y]]);
    if(rider){const knee=()=>{for(const x of[4.1,7.9])psh(pants,pEl(x,up?13.4:15.6,1.5,1.5),{ink:.4,dark:.4})};
      if(up)knee();vRider(sx,sy,8.6,-1.2,up?'u':'d');if(!up)knee();
      // gunwale back over the hips, so you sit in it
      if(up)psh(hull,pCv([[1,14.6],[6,16.4],[11,14.6],[10.6,17.4],[6,18.8],[1.4,17.4]]),{ink:0,dark:0}),LN('#d8b070',1,[[2,16.4],[10,16.4]]),psh('#8a5c30',pCv([[3,17.4],[9,17.4],[8.4,20],[6,24],[3.6,20]]),{ink:0,dark:.4});
      paddle(-.6,9+st*.6,-2.6,14+st)}
  }
  fl=false;
}
