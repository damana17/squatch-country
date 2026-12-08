/* ---------- Camp Hollow interiors ----------
   Walk-in rooms in the Cougar Store's style (js/rooms.js): the lodge, the workshop, the guest cabin and the greenhouse.
   The woodshed, smokehouse and garage stay doorway menus. Every piece is painted whole with rmOnce. 16 units per tile. */
const CAMP_WOOD='#7a5230',CAMP_WOODD='#4a2e1a';
const cmShelfBooks=(x,y,w)=>{for(let i=0;i<w;i+=2.6)RR(['#7a2a22','#2f4b30','#c8a868','#3a5a7a','#8a5a3a'][Math.floor(i/2.6)%5],x+i,y-4-((i*3)%3),2.2,4+((i*3)%3),.3,0)};
const CM_FIRE=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,15.4,W_/2+2,1.4);
  RR('#6a665e',0,-26,W_,42,1);for(let j=0;j<7;j++)for(let i=0;i<Math.floor(W_/8);i++){const c=['#8a847a','#9a948a','#767068'][(i+j)%3];RR(c,i*8+(j%2?-4:0)+.5,-25+j*6,7.4,5.4,1.4,.2)}
  RR('#4a463e',W_/2-13,-1,26,17,.6,.25);RR('#16100c',W_/2-11,1,22,15,.4,0);const fk=Math.sin(T*9)*.6;E('#5a3a22',W_/2,13,8,1.3,0,.2);E('#e8501a',W_/2,11.4,6,1.8,0,0);PG('#f08a2a',[[W_/2-5,13],[W_/2-3.2,6+fk],[W_/2-1,9],[W_/2+.6,2.4+fk],[W_/2+2.4,8.4],[W_/2+4,5-fk],[W_/2+5.4,13]],.2);PG('#ffcf5a',[[W_/2-2.6,13],[W_/2-.8,8],[W_/2+.6,5+fk],[W_/2+2.2,9],[W_/2+3,13]],0);
  RR('#5a3a22',W_/2-16,-3.4,32,3.2,.8,.25);RR('#8a6238',W_/2-16,-3.4,32,.8,.4,0);for(const[a,k]of[[-9,1],[0,2],[9,1]])RR(['#c8a868','#7a2a22'][k-1],W_/2+a-1.4,-8.6,2.8,5.2,.5,.1);
  RR('#e8dcb8',W_/2-8,-17,16,2.4,1,.1);for(const s of[-1,1]){LN('#e8dcb8',1.1,[[W_/2+s*3,-16],[W_/2+s*8,-21],[W_/2+s*10,-25]]);LN('#e8dcb8',.8,[[W_/2+s*8,-21],[W_/2+s*12,-22.4]])}});
const CM_KITCHEN=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16.2,W_/2+1,1.5);
  RR('#5a3a22',0,3,W_,13,.6,.25);RR('#7a5230',.8,4,W_-1.6,11,.4,0);for(let i=1;i<Math.floor(W_/16);i++)LN('#3a2414',.5,[[i*16,4],[i*16,15]]);for(let i=0;i<Math.floor(W_/16);i++)E('#d8b070',i*16+12,9.6,.5,.5,0,0);
  RR('#b8905a',-.8,.6,W_+1.6,3.4,.6,.25);RR('#d8b478',-.6,.6,W_+1.2,.9,.3,0);E('#8a9298',20,-.2,6.4,1.7,0,.25);E('#4a5256',20,-.4,5,1,0,0);LN('#8a9298',.8,[[24,-1.4],[24,-6],[27,-6]]);
  RR('#2a2a2c',W_-26,-3,18,3.4,.6,.25);for(const q of[W_-22,W_-14])E('#d85a2a',q,-1.6,2.6,.8,0,0);RR('#6a6a6e',W_-28,-9,10,6,.8,.25);RR('#8a8a8e',W_-28,-9,10,1.2,.4,0);
  LN('#4a4a4c',.5,[[6,-26],[6,-18]]);for(const[a,b]of[[3,-16],[9,-16],[15,-18]]){E('#3a3a3c',a+4,b,2.8,3,0,.25);E('#6a6a6e',a+4,b-1.4,2.2,1,0,0)}RR('#6a4a2a',0,-19,28,1.2,.3,.2)});
const CM_BED=(x,y,r,sc)=>rmOnce(x,y,sc,(W_,H_)=>{rmShadow(W_/2,H_+1,W_/2+2,2);
  RR('#5a3a22',-1,-6,W_+2,H_+6,2,.3);RR('#8a5f3a',0,-5,W_,6,1.4,.2);RR('#3a2414',0,-4,3,H_+2,.8,.2);RR('#3a2414',W_-3,-4,3,H_+2,.8,.2);
  RR('#e8dcc0',4,1,W_-8,H_-8,3,.25);RR('#7a2e1e',4,H_*.3,W_-8,H_*.6,2,.3);for(let i=0;i<3;i++)LN('#5a1e12',.5,[[5,H_*.3+i*5],[W_-5,H_*.3+i*5]]);for(let i=0;i<4;i++)LN('#2a4a3a',.5,[[8+i*7,H_*.3],[8+i*7,H_*.9]],.7);RR('#f4ecd8',6,2,W_/2-8,6,2,.2);RR('#f4ecd8',W_/2+2,2,W_/2-8,6,2,.2);
  RR('#6a4a2a',-1,H_-2,W_+2,3,.6,.2)});
const CM_CHEST=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2+1,1.4);RR('#5a3a22',1,3,W_-2,13,1,.3);RR('#8a5f3a',1.8,4,W_-3.6,6,.8,0);LN('#3a2a1a',.6,[[1.8,10],[W_-1.8,10]]);for(const q of[5,W_-6])RR('#2a2a2c',q,3,1.8,13,.2,.2);RR('#d8b050',W_/2-1.4,8,2.8,3,.4,.2);RR('#6a4a2a',2,-4,W_*.55,7.4,.6,.25);RR('#8a6238',2.4,-3.6,W_*.55-.8,2.4,.4,0);RR('#4a3220',W_*.55+3,-1,W_*.3,4.6,.4,.25)});
const CM_WARD=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2+1,1.4);RR('#5a3a22',1,-14,W_-2,30,1,.3);RR('#8a5f3a',2,-13,W_/2-2.4,28,.6,0);RR('#8a5f3a',W_/2+.4,-13,W_/2-2.4,28,.6,0);LN('#3a2414',.6,[[W_/2,-13],[W_/2,15]]);RR('#d8b050',W_/2-2.2,.4,1,3.4,.3,.15);RR('#d8b050',W_/2+1.2,.4,1,3.4,.3,.15);
  for(let k=0;k<3;k++){RR(['#b4352c','#3a5a8a','#2f6a3a'][k],5+k*3.6,-10,3,7,.4,0);LN('#3a2414',.5,[[5+k*3.6+1.5,-12],[5+k*3.6+1.5,-10]])}RR('#c8a868',W_-9,-12,6,2,.6,.15)});
const CM_DESK=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2,1.4);RR('#5a3a22',1,5,W_-2,11,.6,.3);RR('#7a5230',2,6,W_-4,3.6,.4,0);RR('#b88a52',0,1.6,W_,4,.8,.25);RR('#e8dcc0',3,-2.4,10,5.4,.3,.2);for(let i=0;i<3;i++)LN('#8a6238',.3,[[4,-1+i*1.4],[12,-1+i*1.4]]);E('#2a6a8a',8,-.2,2.2,1.5,0,0);RR('#8a6a3a',W_-9,-7,2,8,.4,.15);E('#ffe6a0',W_-8,-8,3,2.8,0,.2);RR('#f4ecd8',W_-17,.4,4,2.6,.3,.15)});
const CM_TABLE=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16.4,W_/2+2,1.7);RR('#5a3a22',2,6,3,10,.5,.3);RR('#5a3a22',W_-5,6,3,10,.5,.3);RR('#b88a52',-1,1,W_+2,5.6,1,.3);RR('#d8b478',-.6,1,W_+1.2,1,.4,0);
  RR('#e8dcb8',3,-4.4,W_-6,6.6,.5,.2);for(let i=0;i<9;i++){const yy=-3.2+i*.7;LN('rgba(120,90,50,.35)',.3,[[4+Math.sin(i)*3,yy],[W_-4-Math.cos(i)*3,yy]])}RR('rgba(80,140,200,.7)',W_*.3,-2,W_*.28,3.6,1.4,0);for(const[a,b]of[[10,-2.6],[W_-18,-1],[W_-30,-3.2]]){E('#c8302a',a,b,.9,.9,0,0);LN('#3a3a3a',.4,[[a,b],[a,b+1.6]])}});
const CM_CORK=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{RR('#5a3a22',1,-13,W_-2,22,.8,.3);RR('#b88a5c',2.4,-11.6,W_-4.8,19,.4,0);for(const[a,b,c,w,h]of[[5,-9,'#f4f0e0',6,5],[14,-8.4,'#fff6d0',5,6],[22,-9.4,'#e8d8c0',7,4.6],[8,-2.4,'#f0e8d0',5,5],[17,-2,'#e8e4d8',6,5]]){if(a+w>W_-3)continue;RR(c,a,b,w,h,.2,.15);E('#c8302a',a+w/2,b+.4,.5,.5,0,0)}if(W_>=32){RR('#6a6a6a',W_-9,-6.6,5,4,.3,.2);E('#a8703a',W_-6.5,-4.6,1.4,1.4,0,0)}});
const CM_SOFA=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16.2,W_/2+1,1.5);RR('#5a3a22',0,-4,W_,20,2.4,.3);RR('#5a3a24',1,-3,W_-2,11,2,0);RR('#6e3a2a',1.4,6,W_-2.8,9,2,.25);for(let i=0;i<5;i++)E('rgba(60,30,14,.35)',4+i*(W_-8)/4,10+(i%2)*2,1.8,1.1,0,0);RR('#2f4b30',3,6.4,7,6,1.6,.15);RR('#c8a868',W_-10,6.4,6,5,1.4,.15);for(let i=0;i<4;i++)LN('#2a4a3a',.4,[[4+i*1.6,7],[4+i*1.6,12]],.7)});
const CM_BENCH=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16.4,W_/2+1,1.6);RR('#4a2e1a',2,5,3,11,.5,.3);RR('#4a2e1a',W_-5,5,3,11,.5,.3);RR('#8a6a42',-1,.8,W_+2,6.2,.8,.3);RR('#b88a52',-.6,.8,W_+1.2,1.2,.4,0);
  RR('#6a6e74',W_*.08,-4,10,5.6,.8,.25);RR('#3a3a3e',W_*.08+1.4,-6,2.6,2.4,.3,.2);for(const[a,k]of[[.34,0],[.46,1],[.6,2]]){const q=W_*a;RR('#a85a2a',q,-5,6,5.6,.6,.2);RR('#d8a050',q,-5,6,1.2,.3,0);if(k===1)LN('#3a3a3a',.8,[[q+1,-5],[q+5,-9]]);if(k===2){RR('#c8c4b8',q+1,-9,3,4,.3,.1)}}LN('#3a3a3a',.8,[[W_*.74,0],[W_*.74,-9],[W_*.8,-9]]);E('#8a8f98',W_*.8,-9.4,2.4,1,0,.2)});
const CM_VISE=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2,1.4);RR('#4a2e1a',W_/2-5,6,10,10,.6,.3);E('#2a2a2e',W_/2,4,10,2.8,0,.3);RR('#3a3a3e',W_/2-9,-1,18,5,1.2,.3);RR('#5a5e66',W_/2-9,-1,18,1.2,.4,0);PG('#3a3a3e',[[W_/2+8,0],[W_/2+14,1],[W_/2+8,3]],.3)});
const CM_STOVE=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2,1.4);RR('#8a7a62',W_/2-9,13,18,3,.6,.3);E('#1e1e20',W_/2,7,6.8,8.2,0,.3);RR('#2a2a2c',W_/2-6,5,12,10,3,.25);RR('#4a4c52',W_/2-4,6,4,8,1.4,0);const fk=Math.sin(T*8)*.4;E('#e8501a',W_/2,11.6,2.2,1.5,0,0);E('#ffcf5a',W_/2,11.2+fk,1.1,.8,0,0);LN('#1e1e20',2.4,[[W_/2,0],[W_/2,-22]]);RR('#2a2a2c',W_/2-3.4,-1,6.8,2,.3,.2);for(let i=0;i<3;i++){const t=(T*.4+i/3)%1;E(`rgba(210,210,210,${.3*(1-t)})`,W_/2+Math.sin(T+i)*2,-22-t*10,2+t*3,1.4+t*2,0,0)}});
const CM_LUMBER=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2+1,1.4);for(let j=0;j<4;j++)RR(['#b88a52','#9a7242','#c8a068','#a88050'][j],1+(j%2)*2,4+j*3.2,W_-4,2.8,.4,.2);for(let i=0;i<3;i++)RR('#4a2e1a',6+i*(W_-14)/2,2,2.2,13,.3,.15);RR('#8a8f98',W_-9,-.8,6,2.4,.3,.2);LN('#6a4a2a',.8,[[W_-6,1],[W_-6,-6]]);for(let k=0;k<5;k++)LN('#8a8f98',.4,[[W_-8+k*1.1,-.6],[W_-7+k*1.1,1.4]])});
const CM_PLANTER=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2+1,1.5);RR('#4a2e1a',0,5,W_,11,.5,.3);RR('#6a4a2c',.8,5.8,W_-1.6,9,.3,0);RR('#3a2418',.4,3.4,W_-.8,3,.8,.2);
  const n=Math.floor(W_/6);for(let i=0;i<n;i++){const a=3+i*(W_-6)/Math.max(1,n-1),k=i%4;E('#3f8a3a',a,-1,3.4,4.4,0,.2);E('#5aaa4a',a-1,-2,2,3,0,0);LN('#2f6a2a',.7,[[a,3],[a,-6]]);if(k===0)for(const[dx,dy]of[[-1,-1],[1.4,-3]])E('#d84a3a',a+dx,dy+1,1.2,1.2,0,.15);else if(k===1)for(const dy of[-3,0])E('#e8a030',a+.4,dy+1,1.2,1.2,0,.15);else if(k===2){E('#e8d040',a,-4,1.6,1.6,0,.15)}else{E('#f4f0e8',a-.6,-3,1.4,1.4,0,.1)}}});
const CM_POT=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2,1.4);RR('#6a4a2a',0,3,W_,3.4,.6,.3);for(const q of[3,W_-5])RR('#4a2e1a',q,6,2,10,.3,.2);for(let i=0;i<3;i++){const a=4+i*5;E('#b8643a',a,1.6,2.1,1.8,0,.2);RR('#b8643a',a-1.8,-.6,3.6,1.6,.3,.2);E('#3f8a3a',a,-2,1.6,1.8,0,0)}RR('#8a8f98',W_-9,-3,4,6,.5,.2);RR('#4a2e1a',2,7,W_-4,2.4,.3,.15)});
const CM_ROCKER=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,15.4,W_/2,1.2);LN('#4a2e1a',1.1,[[3,15],[8,13],[13,15]]);RR('#8a6238',3.6,5,8.8,2.6,.8,.25);RR('#7a5230',3.4,-4,2.4,12,.8,.25);RR('#7a5230',10.2,-3,2.4,11,.8,.25);for(let i=0;i<4;i++)LN('#9a7242',.5,[[6,-3+i*2.2],[11,-3+i*2.2]]);RR('#a85a3a',4.4,3.6,7.2,2.4,1,.15)});
const CM_GBOOK=(x,y,r,sc)=>rmOnce(x,y,sc,W_=>{rmShadow(W_/2,16,W_/2+1,1.4);RR('#5a3a22',1,5,W_-2,11,.6,.3);RR('#b88a52',-.4,1.6,W_+.8,4,.8,.25);RR('#f4ecd8',W_/2-5,-3.6,10,5.8,.3,.2);LN('#8a6238',.4,[[W_/2,-3.6],[W_/2,2.2]]);for(let i=0;i<3;i++)LN('#3a3a3a',.3,[[W_/2-4,-2+i*1.6],[W_/2-1,-2+i*1.6]]);RR('#7a2a22',W_/2+6,-1,1,5,.2,.1);E('#f4f0e4',W_-6,-1,2.2,2.2,0,.15);E('#d8b050',W_-6,-1.2,1.6,1.6,0,0);LN('#6a4a2a',.6,[[3,-6],[3,2]]);E('#ffe6a0',3,-7,2.4,2.4,0,.2)});
Object.assign(SCN,{
  camp_lodge:{name:'Your lodge',kind:'hall',town:'Cougar',rows:["#################","#FFFFFF..ww.cccc#","#...............#","#.KKKKKK.....DD.#","#...............#","#bb.......TTTTT.#","#bb.............#","#...sss.....CC..#","#...............#","########EE#######"],floor:['#b08456','#a67b4e'],wall:'#8a5c38',
    fin:{floor:'wide',floorCol:['#74583a','#664d32'],wall:'log',wallCol:'#4f3420',trim:'#1f3a3a',mat:'#7a2e1e',decor:[['rug',5,5,7,3,'#7a2e1e','#f0dca0'],['window',6,0,2,'#1f3a3a','trees'],['trophy',9,0,1,'#4a2e1a'],['lamp',12,0,1],['lamp',1,4,1]],dim:.16,glow:[[3,1.6,5,'255,217,122'],[12,3,3.4,'255,217,122'],[2,6,3.2,'255,217,122'],[8,5,4,'255,226,150']]},
    spots:{F:['Warm up by the fire','cmfire'],K:['Cook','cmcook'],b:['Sleep (the day ends)','cmsleep'],T:['Study the camp plan','cmplan'],D:['Decorate the house','cmdeco'],C:['Open the storage chest','cmstore'],w:['Change clothes','cmward'],c:['Look over the corkboard','cmcork'],s:['Sit a spell','cmsit']},
    npc:[],furn:{F:CM_FIRE,K:CM_KITCHEN,b:CM_BED,T:CM_TABLE,D:CM_DESK,C:CM_CHEST,w:CM_WARD,c:CM_CORK,s:CM_SOFA}},
  camp_shop:{name:'Workshop',kind:'hall',town:'Cougar',rows:["##############","#WWWWWW.SS.VV#","#............#","#............#","#LLLL........#","#............#","######EE######"],floor:['#8a7a62','#7e6e58'],wall:'#6a4a2a',
    fin:{floor:'concrete',floorCol:['#8a8478','#7e786c'],wall:'log',wallCol:'#7a5434',trim:'#2a1a0e',mat:'#3a3a3e',decor:[['tools',1,0,5],['window',8,0,2,'#2a1a0e','trees'],['sign',10,0,3,'MEASURE TWICE','#4a2e1a','#f0dca0'],['lamp',6,0,1]],dim:.1,glow:[[3,2,4],[9,2,3.4],[7,3,3]]},
    spots:{W:['Use the workbench','cmbench'],S:['Warm your hands at the stove','cmstove'],V:['Hammer on the anvil','cmanvil'],L:['Look over the lumber','cmlumber']},
    npc:[],furn:{W:CM_BENCH,S:CM_STOVE,V:CM_VISE,L:CM_LUMBER}},
  camp_guest:{name:'Guest cabin',kind:'hall',town:'Cougar',rows:["############","#ww.bb..kk.#","#...bb.....#","#..........#","#.r........#","#.....DD...#","#####EE#####"],floor:['#b08456','#a67b4e'],wall:'#8a5c38',
    fin:{floor:'plank',floorCol:['#b08456','#a67b4e'],wall:'log',wallCol:'#8a5c38',trim:'#3a5a3a',mat:'#3a5a3a',decor:[['rug',3,2,5,3,'#3a5a3a','#d8c080'],['pic',1,0,2,'#a8c8d8','#4a6a3a','boat'],['window',6,0,2,'#3a5a3a','trees'],['trophy',10,0,1,'#8a6238']],dim:.1,glow:[[3,2,3],[9,2,3],[6,4,3.4,'255,226,150']]},
    spots:{w:['Look at the Bigfoot print','cmprint'],b:['Check the bed','cmbed'],k:['Read the guest book','cmgbook'],r:['Rock a while','cmsit'],D:['Decorate the guest cabin','cmdecog']},
    npc:[],furn:{w:CM_WARD,b:CM_BED,k:CM_GBOOK,r:CM_ROCKER,D:CM_DESK}},
  camp_garden:{name:'Greenhouse',kind:'hall',town:'Cougar',rows:["##############","#PPPPPP.PPPPP#","#............#","#............#","#.pppp.......#","#............#","######EE######"],floor:['#a89878','#988868'],wall:'#c8e0e0',
    fin:{floor:'hex',floorCol:['#a89878','#988868'],wall:'plaster',wallCol:'#cfe4e0',trim:'#e8e4d0',mat:'#4a6a54',decor:[['window',2,0,3,'#e8e4d0','trees'],['window',9,0,3,'#e8e4d0','trees'],['lamp',7,0,1]],dim:0,glow:[[7,3,5,'200,255,200']]},
    spots:{P:['Check the plants','cmplants'],p:['Pot a seedling','cmpot']},
    npc:[],furn:{P:CM_PLANTER,p:CM_POT}}
});
Object.assign(INTERIOR_ACTS,{
  cmfire:()=>{if(onceToday('cmfire')){S.energy=Math.min(100,S.energy+6);S.time+=15;toast('You sit with your boots toward the fire till your socks steam. +6 energy.')}else toast(pick(['Still warm. Still good.','The fire pops. Somewhere a log shifts and settles.']))},
  cmcook:()=>{if(typeof cabinHas==='function'&&cabinHas('stove'))cookMenu();else toast('No stove yet. Add a wood stove from the Camp plan and you can cook right here.')},
  cmsleep:()=>sleepAsk(),cmplan:()=>campPlan(),cmdeco:()=>homeMenu('living'),cmdecog:()=>homeMenu('guest'),cmstore:()=>storageMenu(),cmward:()=>creator('wardrobe'),cmcork:()=>corkboard(),
  cmsit:()=>{if(onceToday('cmsit')){S.energy=Math.min(100,S.energy+3);S.time+=10;toast('You sit a spell. Nobody asks for anything. +3 energy.')}else toast('You\'ve already sat plenty today.')},
  cmbench:()=>workbench(),
  cmstove:()=>{if(onceToday('cmstove')){S.energy=Math.min(100,S.energy+3);S.time+=10;toast('The potbelly ticks and glows. Fingers thaw. +3 energy.')}else toast('Still toasty in here.')},
  cmanvil:()=>{xp('Woodcraft',1);S.time+=5;sfx.thud();toast(pick(['CLANG. Nothing in particular is any different.','You bend a nail on purpose, then straighten it. Skill.','Sparks. Mostly for show.']))},
  cmlumber:()=>toast('Seasoned lumber, stacked and stickered. Every board in here has a story, and most of them are "Cletus borrowed it."'),
  cmprint:()=>say('Bigfoot print','A plaster cast of a very large foot hangs over the bed, signed "Dale, \'82." The toes are suspiciously even.'),
  cmbed:()=>say('Guest bed','Clean sheets, a quilt, a mint on the pillow. Tourists pay about $45 a night and leave five-star reviews about the quiet.'),
  cmgbook:()=>{const n=[['"Heard something big in the night. 10/10."','Marcy, Spokane'],['"The rocker is haunted. Loved it."','Theo, Boise'],['"Saw a footprint in the garden. Can\'t prove it."','Dana, Portland'],['"Dale tried to sell me a jar of air."','Ken, Seattle']],e=pick(n);say('Guest book',`${e[0]}\n- ${e[1]}`)},
  cmplants:()=>say('Greenhouse','Warm and wet in here. Tomatoes, peppers, lettuce. It puts 4 garden veggies in your stash every morning.'),
  cmpot:()=>{if(onceToday('cmpot')){xp('Foraging',3);S.time+=10;toast('You pot a tomato seedling and tuck it in. +3 Foraging xp.')}else toast('You\'ve potted enough for one day. The windowsill is full.')}
});
// walking in: the lodge, workshop, guest cabin and greenhouse are rooms now
const _campUse=campUse;
campUse=function(b){if(b.left>0)return _campUse(b);const sc={cabin:'camp_lodge',shop:'camp_shop',guest:'camp_guest',garden:'camp_garden'}[b.k];if(sc&&!(b.k==='cabin'&&!(S.base&&S.base.cabin)))return enterScene(sc);return _campUse(b)};

/* ---------- decorating: what you put up in the Decorate menu shows in the walk-in rooms ---------- */
// slot positions in tiles: wall items hang on the back wall, furn stands on the floor (anchor = its feet), rug is centered
const CAMP_SLOTS={
  camp_lodge:{room:'living',k:30,wall:[[7.1,1.15],[11.1,1.15],[2.2,3.3],[16.2,3.0]],furn:[[9.5,8.6],[15,6.6],[2.2,8.6]],corner:[15.8,8.4],shelf:[13.7,3.05],rug:[8.5,5.6],ceil:[8.5,.15],sx:17.8,sy:22,tw:18,th:9.5},
  camp_guest:{room:'guest',k:30,wall:[[6.8,1.15],[10.6,1.15],[3.3,1.15],[10.9,3.2]],furn:[[9.6,4.8],[2.6,3.4],[10.2,3.0]],corner:[10.4,5.8],shelf:[8.6,2.6],rug:[6,3.6],ceil:[6,.15],sx:26.7,sy:32,tw:12,th:6.5}
};
function campHomeDecor(sc,ox,oy){
  const SL=CAMP_SLOTS[S&&S.scene];if(!SL||!S||!S.home||!S.home.rooms[SL.room]||!roomOpen(SL.room))return;
  const R=S.home.rooms[SL.room],k=ts/SL.k,op=p,opc=pc,obx=bx,oby=by;
  const L=ROOMS[SL.room],put=(item,key,i,base,fn)=>{if(!item)return;const q=posOf(R,L,key,i),d=defPos(L,key,i);let tx,ty;
    if(base&&!(R.pos&&R.pos[key+':'+i])){[tx,ty]=base}else{const b0=base||[d[0]/SL.sx,d[1]/SL.sy];tx=b0[0]+(q[0]-d[0])/SL.sx;ty=b0[1]+(q[1]-d[1])/SL.sy}
    tx=Math.max(.6,Math.min(SL.tw-.6,tx));ty=Math.max(.15,Math.min(SL.th-.2,ty));
    pc.save();pc.translate(ox+tx*ts,oy+ty*ts);pc.scale(k*(q[2]?-1:1),k);try{fn(pc,item)}finally{pc.restore()}};
  put(R.floor,'floor',0,SL.rug,(g,it)=>drawRug(g,it,0,0));
  R.wall.map((it,i)=>[it,i]).sort((a,b)=>posOf(R,L,'wall',a[1])[1]-posOf(R,L,'wall',b[1])[1]).forEach(([it,i])=>put(it,'wall',i,SL.wall[i],(g,q)=>drawHomeItem(g,q,0,0,SL.room)));
  put(R.shelf,'shelf',0,SL.shelf,(g,it)=>drawHomeItem(g,it,0,0,SL.room));
  const st=[];R.furn.forEach((it,i)=>{if(it)st.push(['furn',i,it,SL.furn[i]])});if(R.corner)st.push(['corner',0,R.corner,SL.corner]);
  st.sort((a,b)=>posOf(R,L,a[0],a[1])[1]-posOf(R,L,b[0],b[1])[1]).forEach(([key,i,it,base])=>put(it,key,i,base,(g,q)=>drawHomeItem(g,q,0,0,SL.room)));
  put(R.ceil,'ceil',0,SL.ceil,(g,it)=>drawHomeItem(g,it,0,6,SL.room));
  p=op;pc=opc;bx=obx;by=oby}
const _roomDecor0=roomDecor;
roomDecor=function(sc,ox,oy){_roomDecor0(sc,ox,oy);campHomeDecor(sc,ox,oy)};
