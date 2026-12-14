// 3D buildings for the first-person views (camera, rifle, driving)
/* ---------- how it works ----------
   The building's own art (js/bldg-art.js and the town files) is painted onto
   the front wall. F3_SHAPES says what the rest looks like, in the same units
   as the art (16 per tile, y down, B = the ground line):
     art: [L, R, outline, wall color, roof color, wall material, extras]
   L..R     where the side walls stand
   outline  the roof line from the left eave to the right eave. It is pulled
            straight back to the building's depth, so slopes become roofs.
   extras   d      depth of the main body in units (default: all of it)
            base   y of the bottom of the walls (houses on stilts, buses)
            open   no walls, just the roof (shelters)
            parts  towers, false fronts, wings: {p:[[x,y],...], d0, d, c, r}
                   pulled back from d0 to d units behind the front
   A building with no entry gets a plain gable roof.
*/
const F3_K=6,F3_PAD=14,F3_TOP=40;
const F3_SHAPES={
  stv_gas:[0,80,[[0,22],[80,22]],'#e8e4d8','#cfc8b8','plain',{parts:[{p:[[30,24],[30,-18],[50,-18],[50,24]],d:16,c:'#f0ece0'}]}],
  stv_grocery:[0,96,[[-2,26],[10,17],[24,9],[38,5],[48,4],[58,5],[72,9],[86,17],[98,26]],'#c9a27a','#4a5a6a','brick',{}],
  stv_diner:[-1,81,[[-1,42],[5,37],[75,37],[81,42]],'#c2cad0','#aab4bc','plain',{d:30,parts:[{p:[[8,74],[8,18],[72,18],[72,74]],d0:28,d:64,c:'#a8654a',r:'#5a5a5a'}]}],
  stv_sheriff:[0,128,[[-2,9],[130,9]],'#9a4f3a','#b8b0a0','brick',{parts:[{p:[[36,10],[64,-10],[92,10]],d:40,c:'#a85a42',r:'#c8bfa8'}]}],
  stv_hardware:[0,64,[[-2,-17],[66,-17]],'#7a4a38','#5a5048','brick',{}],
  stv_inn:[0,104,[[-4,21],[2,0],[102,0],[106,21]],'#dfe4e2','#2f4262','clap',{parts:[{p:[[102,74],[102,6],[98,6],[115,-24],[132,6],[128,6],[128,74]],d:28,c:'#d4dad8',r:'#2f4262'}]}],
  stv_museum:[0,112,[[-6,4],[63,20],[118,-4]],'#9a6a44','#4a5258','batten',{}],
  stv_lodge:[0,144,[[-5,36],[8,12],[136,12],[149,36]],'#8a5c38','#33443a','batten',{parts:[{p:[[24,38],[72,-12],[120,38]],d:56,c:'#9a6840',r:'#33443a'},{p:[[18,22],[18,-5],[30,-5],[30,22]],d0:28,d:42,c:'#8a8478',r:'#5a564e'},{p:[[114,22],[114,-5],[126,-5],[126,22]],d0:28,d:42,c:'#8a8478',r:'#5a564e'}]}],
  stv_church:[2,62,[[-4,38],[32,8],[68,38]],'#f2eee2','#5a3a2a','clap',{parts:[{p:[[23,22],[23,-9],[21,-9],[32,-27],[43,-9],[41,-9],[41,22]],d:18,c:'#eae4d6',r:'#5a3a2a'}]}],
  stv_bungalow:[2,62,[[-5,26],[32,-3],[69,26]],'#c9b28a','#7a3f30','clap',{}],
  stv_victorian:[24,62,[[22,20],[30,6],[60,6],[67,20]],'#7696a9','#3a4a5a','clap',{parts:[{p:[[4,58],[4,8],[0,8],[18,-22],[36,8],[32,8],[32,58]],d:30,c:'#7fa0b4',r:'#3a4a5a'}]}],
  stv_cottage:[2,62,[[-4,31],[8,4],[56,4],[68,31]],'#e6d8bc','#6a6e70','clap',{}],
  stv_surfer:[2,62,[[-4,15],[68,-2]],'#7a9a8a','#4a4a4e','batten',{}],
  crs_saloon:[0,80,[[0,10],[80,10]],'#8a5a34','#4a3a2e','batten',{parts:[{p:[[0,10],[0,-10],[12,-10],[18,-18],[32,-18],[40,-23],[48,-18],[62,-18],[68,-10],[80,-10],[80,10]],d:4,c:'#94643c'}]}],
  crs_springs:[0,60,[[-5,18],[8,-6],[52,-6],[64,18]],'#8a6248','#4a3a34','shingle',{parts:[{p:[[60,74],[60,28],[57,28],[79,8],[101,28],[98,28],[98,74]],d:42,c:'#a8a094',r:'#4a3a34'},{p:[[22,-6],[22,-19],[18,-19],[30,-28],[42,-19],[38,-19],[38,-6]],d0:24,d:40,c:'#efe4cc',r:'#4a3a34'}]}],
  crs_store:[0,96,[[0,14],[48,-2],[96,14]],'#a8743a','#5a4a3a','clap',{parts:[{p:[[0,14],[0,-10],[12,-10],[12,-20],[84,-20],[84,-10],[96,-10],[96,14]],d:4,c:'#b4824a'}]}],
  crs_gas:[8,56,[[-5,22],[8,6],[56,6],[69,22]],'#c8b890','#5a3a2a','batten',{}],
  crs_fs:[0,96,[[-6,26],[14,-4],[82,-4],[102,26]],'#5a4230','#3a4a38','clap',{parts:[{p:[[20,28],[48,-5],[76,28]],d:30,c:'#5a4230',r:'#3a4a38'}]}],
  crs_po:[0,96,[[0,20],[48,6],[96,20]],'#eee8d8','#2a4a6a','clap',{parts:[{p:[[6,20],[6,-11],[30,-11],[48,-22],[66,-11],[90,-11],[90,20]],d:5,c:'#e4decc'}]}],
  crs_farm:[8,56,[[2,4],[32,-22],[62,4]],'#efe9da','#7a3a2e','clap',{}],
  crs_aframe:[2,62,[[-4,58],[32,-25],[68,58]],'#a8784a','#4a5a44','plain',{}],
  crs_wood:[3,61,[[-5,25],[10,0],[54,0],[69,25]],'#9a7a54','#5a5046','shingle',{}],
  crs_trailer:[-3,67,[[-4,17],[68,17]],'#e2ddd0','#8a8a86','clap',{base:50}],
  crs_logger:[2,62,[[-4,22],[23,2],[68,22]],'#7a6a52','#6a3028','batten',{}],
  crs_moss:[3,61,[[-5,27],[6,2],[58,6],[69,27]],'#6a5a48','#4a5a3a','clap',{}],
  crs_hatch:[0,96,[[-5,21],[6,2],[90,2],[101,21]],'#d8dccc','#3f6a4a','clap',{parts:[{p:[[39,2],[39,-11],[35,-11],[48,-20],[61,-11],[57,-11],[57,2]],d0:16,d:30,c:'#d8dccc',r:'#3f6a4a'}]}],
  camp_beaver:[-3,51,[[-3,18],[0,11],[6,7],[42,7],[48,11],[51,18]],'#c4ccd2','#d4dade','plain',{base:35}],
  camp_mineral:[0,48,[[-6,17],[4,-4],[44,-4],[54,17]],'#8a8a80','#5a4a38','stone',{}],
  camp_panther:[1,47,[[-4,19],[24,-8],[52,19]],'#e0d4b4','#cfc3a2','plain',{nowin:1}],
  camp_paradise:[1,47,[[-5,15],[4,-2],[44,-2],[53,15]],'#7a5434','#5a7a3a','log',{}],
  camp_homevalley:[-3,51,[[-3,9],[0,7],[38,7],[39,18],[51,19]],'#e0a830','#f0ece0','plain',{base:36}],
  stb_store:[2,62,[[-5,22],[32,-6],[69,22]],'#6a4830','#2f5a3a','log',{}],
  stb_crane:[0,80,[[-3,18],[83,12]],'#b8c0b4','#3a5a48','batten',{}],
  stb_lookout:[8,56,[[0,-3],[32,-22],[64,-3]],'#e0d8c0','#2f5a3a','clap',{base:20,parts:[{p:[[16,58],[16,32],[48,32],[48,58]],d0:6,d:42,c:'#6a4a30',r:'#6a4a30'}]}],
  stb_canoe:[2,62,[[-6,24],[32,-4],[70,24]],'#4a3a2c','#3a5040','log',{}],
  hv_store:[0,96,[[-6,22],[102,8]],'#9fc4ae','#e8e0cc','plain',{}],
  hv_motel:[0,96,[[-5,37],[-2,29],[98,29],[101,37]],'#f6efdc','#5a6a6a','clap',{parts:[{p:[[34,74],[34,18],[66,22],[66,74]],d:40,c:'#c89a7a',r:'#d8786a'}]}],
  hv_shelter:[5,75,[[-7,16],[10,-6],[70,-6],[87,16]],'#7a5434','#5a7a6a','plain',{open:1}],
  ck_hatch:[14,96,[[8,24],[60,-14],[102,16]],'#8a7a68','#9a5a3a','batten',{}],
  ck_burner:[4,60,[[4,58],[16,8],[22,-6],[32,-11],[42,-6],[48,8],[60,58]],'#8a5440','#8a5440','batten',{}],
  ck_depot:[5,59,[[-7,25],[10,4],[54,4],[71,25]],'#d8b868','#6a4438','batten',{}],
  ck_caboose:[5,59,[[1,19],[1,16],[63,16],[63,19]],'#a8342a','#3a3430','batten',{base:46,parts:[{p:[[19,17],[19,0],[45,0],[45,17]],d0:14,d:34,c:'#a8342a',r:'#3a3430'}]}],
  ck_stilts:[3,61,[[-4,18],[32,-8],[68,18]],'#7a8a90','#8a6048','clap',{base:40}],
  uw_hatch:[0,70,[[-5,24],[10,2],[35,-12],[60,2],[75,24]],'#f2eee2','#2f5a6a','batten',{parts:[{p:[[71,58],[71,11],[70,11],[83.5,-4],[97,11],[96,11],[96,58]],d:28,c:'#8a9298',r:'#2f5a6a'}]}],
  uw_farm:[6,56,[[0,10],[16,-10],[46,-10],[62,10]],'#f8f4e8','#5a6a62','clap',{}],
  uw_barn:[3,61,[[-4,20],[9,-5],[32,-20],[55,-5],[68,20]],'#a8382e','#4a4e50','batten',{}],
  uw_tower:[14,50,[[14,14],[50,14]],'#e8e2d0','#8a6a4a','clap',{d:44,parts:[{p:[[10,13],[10,-11],[6,-11],[32,-25],[58,-11],[54,-11],[54,13]],d0:2,d:46,c:'#8a6a4a',r:'#3a7a8a'},{p:[[-2,58],[-2,36],[-5,36],[6,26],[18,36],[15,36],[15,58]],d:30,c:'#d8e0d8',r:'#3a7a8a'}]}],
  cg_tavern:[0,96,[[-6,30],[14,14],[82,14],[102,30]],'#3a3632','#4a4440','stone',{parts:[{p:[[14,15],[34,-16],[60,-16],[82,15]],d0:0,d:56,c:'#4a4440',r:'#4a4440'}]}],
  cg_motel:[2,78,[[-5,29],[6,14],[74,14],[85,29]],'#8a5c38','#3a5a3a','log',{parts:[{p:[[-1,27],[14,4],[29,27]],d:22,c:'#8a5c38',r:'#335033'},{p:[[25,27],[40,-3],[55,27]],d:26,c:'#8a5c38',r:'#335033'},{p:[[51,27],[66,4],[81,27]],d:22,c:'#8a5c38',r:'#335033'}]}],
  cg_store:[0,112,[[-7,27],[56,-10],[119,27]],'#94623a','#4a2618','log',{}],
  cg_ash:[3,45,[[-4,19],[19,-4],[52,19]],'#8a8e8a','#8a8886','clap',{}],
  cg_squatch:[2,46,[[-4,18],[24,-5],[52,18]],'#5a4a34','#3a4a34','log',{}],
  tl_cafe:[2,94,[[-10,36],[48,-20],[106,36]],'#f0e6d0','#4a3a34','plain',{}],
  tl_lodge:[8,72,[[-8,32],[40,-28],[88,32]],'#6a4a30','#2e3a2e','batten',{}],
  tl_dairy:[3,45,[[-6,22],[24,-11],[54,22]],'#f4eee0','#5a3a2a','plain',{}],
  tl_climber:[4,44,[[-6,24],[24,-20],[54,24]],'#8a6038','#3a4a5a','batten',{}]
};

/* ---------- which buildings there are ---------- */
const F3_STORE={key:'cg_store',x:61,y:97,w:7,h:4,B:80,paint:(sx,sy)=>drawStore(sx,sy)};
let f3Static=null;
function f3Solids(){
  if(!f3Static)f3Static=BLDGS.map(b=>({key:b.art||'plain:'+b.kind+b.x+','+b.y,x:b.x,y:b.y,w:b.w,h:b.h,B:b.h*16+10,paint:(sx,sy)=>drawBldg(b,sx,sy)})).concat([F3_STORE]);
  const out=f3Static.slice();
  if(S&&S.camp&&S.camp.b&&act()!==1)for(const b of S.camp.b){const d=cbDef(b.k);if(!d||b.left>0)continue;out.push({key:'camp:'+b.k+(b.k==='cabin'&&cabinHas('bunk')?2:''),x:b.x,y:b.y,w:d[2],h:d[3],B:d[3]*16+10,k:b.k,paint:(sx,sy)=>drawCampB({cb:b},sx,sy)})}
  return out}
function f3Shape(s){
  if(F3_SHAPES[s.key])return F3_SHAPES[s.key];
  const w=s.w*16,B=s.B;
  if(s.k==='cabin'){const top=B-6-24*(cabinHas('bunk')?2:1),r=top-21,cx=w/2,x0=cx,ct=r-13;return[0,w,[[-8,top+4],[cx-26,r],[cx+26,r],[w+8,top+4]],'#6a4529','#2f4a35','log',{parts:cabinHas('tower')?[{p:[[x0-10,r+2],[x0-10,ct],[x0-13,ct+1],[x0-4,ct-8],[x0+4,ct-8],[x0+13,ct+1],[x0+10,ct],[x0+10,r+2]],d0:13,d:35,c:'#6a4529',r:'#2f4a35'}]:[]}]}
  if(s.k==='garage')return[0,w,[[-6,17],[w/2,-1],[w+6,17]],'#6a4529','#2f4a35','log',{}];
  if(s.k==='shop')return[0,w,[[-6,17],[w/2-12,0],[w/2+12,0],[w+6,17]],'#6a4529','#2f4a35','log',{}];
  if(s.k==='garden')return[1,w-1,[[-1,15],[w/2,3],[w+1,15]],'#cfe4e8','#dcecf0','plain',{nowin:1}];
  if(s.k==='smoke')return[6,w-6,[[3,14],[w/2,1],[w-3,14]],'#6a5a48','#2f4a35','batten',{}];
  if(s.k==='chest')return[0,w,[[-4,10],[w+4,10],[w+4,16],[-4,16]],'#4a3020','#2f4a35','batten',{}];
  return[0,w,[[-5,18],[w/2,0],[w+5,18]],'#6a4529','#2f4a35','log',{}]}

/* ---------- painting the walls ---------- */
const f3Tex=new Map();
function f3Canvas(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*F3_K));c.height=Math.max(1,Math.ceil(h*F3_K));return c}
function f3Paint(c,ox,oy,fn){const opc=pc,op=p,obx=bx,oby=by,ofl=fl,ofw=fw;pc=c.getContext('2d');p=F3_K;bx=ox*F3_K;by=oy*F3_K;fl=false;fw=16;try{fn()}finally{pc=opc;p=op;bx=obx;by=oby;fl=ofl;fw=ofw}}
function f3Mat(m,x,y,w,h,col){
  if(m==='brick')baBrick(x,y,w,h,col);else if(m==='clap')baClap(x,y,w,h,col,2.8);else if(m==='batten')baBatten(x,y,w,h,col);else if(m==='stone')baStone(x,y,w,h,col,7);
  else if(m==='log')mtLogs(x,y,w,h,col);else if(m==='shingle')baShingle([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],col);else{RR(col,x,y,w,h,.3);baLines(sh(col,-.1),.4,[[x,y+h*.35,x+w,y+h*.35],[x,y+h*.7,x+w,y+h*.7]],.7)}
}
function f3Bake(s,force){
  const night=dark()>.3,snow=typeof snowOn==='function'&&snowOn(),id=s.key+(night?'n':'')+(snow?'s':'');
  let t=f3Tex.get(id);if(t){f3Tex.delete(id);f3Tex.set(id,t);if(!force)return t}
  const w=s.w*16,B=s.B,[L,R,out,wall,roof,m,o]=f3Shape(s);
  if(!t){t={born:T};f3Tex.set(id,t);while(f3Tex.size>26)f3Tex.delete(f3Tex.keys().next().value);
    const u={W:w,B,night,snow,glow:night?'#ffd97a':'#a8cad8'},trim=sh(wall,-.35),dep=o.d||s.h*16,base=o.base||B;
    const at=x=>{for(let i=0;i<out.length-1;i++){const[x1,y1]=out[i],[x2,y2]=out[i+1];if(x>=x1&&x<=x2&&x2>x1)return y1+(y2-y1)*(x-x1)/(x2-x1)}return out[0][1]};
    t.zl=at(L+.1);t.zr=at(R-.1);
    const side=top=>{const hh=base-top;if(hh<3)return null;const c=f3Canvas(dep,hh),gl=f3Canvas(dep,hh),n=o.nowin?0:Math.floor(dep/24),wins=[];
      for(let i=0;i<n;i++){const x=dep*(i+.5)/n-5;if(hh>50)wins.push([x,hh*.18,10,11]);if(hh>19)wins.push([x,hh-Math.min(26,hh*.72),10,Math.min(12,hh*.45)])}
      f3Paint(c,0,0,()=>{f3Mat(m,0,0,dep,hh,wall);for(const[x,y,a,b2]of wins)baWin(u,x,y,a,b2,{trim,rows:2});pc.fillStyle='rgba(20,24,40,.16)';pc.fillRect(0,0,c.width,c.height)});
      f3Paint(gl,0,0,()=>{for(const[x,y,a,b2]of wins)RR('#ffd97a',x,y,a,b2,.3,0)});return{c,gl,top}};
    t.L=side(t.zl);t.R=t.zr===t.zl?t.L:side(t.zr);
    // back wall: the same outline, plain
    {const x0=out[0][0],x1=out[out.length-1][0],yt=Math.min(...out.map(q=>q[1])),hh=base-yt,c=f3Canvas(x1-x0,hh),gl=f3Canvas(x1-x0,hh),wins=[],n=o.nowin?0:Math.max(1,Math.floor((R-L)/34));
      for(let i=0;i<n;i++)wins.push([L+(R-L)*(i+.5)/n-5,base-Math.min(28,(base-Math.max(t.zl,t.zr))*.8),10,12]);
      f3Paint(c,-x0,-yt,()=>{pc.beginPath();const poly=[[L,base],[L,at(L+.1)],...out.filter(q=>q[0]>L&&q[0]<R),[R,at(R-.1)],[R,base]];poly.forEach(([x,y],i)=>i?pc.lineTo(X(x),Y(y)):pc.moveTo(X(x),Y(y)));pc.closePath();pc.clip();f3Mat(m,L,yt,R-L,hh,wall);for(const[x,y,a,b2]of wins)baWin(u,x,y,a,b2,{trim,rows:2});if(R-L>30&&n<2)RR(trim,L+3,base-21,9,21,.4);pc.fillStyle='rgba(20,24,40,.2)';pc.fillRect(0,0,c.width,c.height)});
      f3Paint(gl,-x0,-yt,()=>{for(const[x,y,a,b2]of wins)RR('#ffd97a',x,y,a,b2,.3,0)});t.back={c,gl,x0,x1,top:yt}}
    t.fw=w+F3_PAD*2;t.fh=B+F3_TOP;t.front=f3Canvas(t.fw,t.fh);t.lines=new Map()}
  // the front: the building's own art
  const fg=t.front.getContext('2d');fg.clearRect(0,0,t.front.width,t.front.height);
  f3Paint(t.front,0,0,()=>s.paint((F3_PAD+w/2)*F3_K,(F3_TOP+B)*F3_K));t.born=T;
  if(night&&!t.glow){t.glow=f3Canvas(t.fw,t.fh);const gg=t.glow.getContext('2d'),d=fg.getImageData(0,0,t.front.width,t.front.height),a=d.data;for(let i=0;i<a.length;i+=4){if(!(a[i]>235&&a[i+1]>195&&a[i+1]<232&&a[i+2]>95&&a[i+2]<150))a[i+3]=0}gg.putImageData(d,0,0)}
  return t}

/* ---------- drawing ---------- */
const f3L=document.createElement('canvas'),f3G=f3L.getContext('2d');
// A flat vertical wall from world point A to B, textured with perspective, one screen column at a time
function f3Wall(g,tex,ax,ay,bx_,by_,zb,zt,v){
  const{f,hz,eye,half,dx,dy,cx,cy}=v;let d1=(ax-cx)*dx+(ay-cy)*dy,l1=-(ax-cx)*dy+(ay-cy)*dx,d2=(bx_-cx)*dx+(by_-cy)*dy,l2=-(bx_-cx)*dy+(by_-cy)*dx,u1=0,u2=tex.width;const N=.12;
  if(d1<N&&d2<N)return;
  if(d1<N){const k=(N-d1)/(d2-d1);d1=N;l1+=(l2-l1)*k;u1+=(u2-u1)*k}else if(d2<N){const k=(N-d2)/(d1-d2);d2=N;l2+=(l1-l2)*k;u2+=(u1-u2)*k}
  let x1=half+l1*f/d1,x2=half+l2*f/d2;if(x1>x2){[x1,x2]=[x2,x1];[d1,d2]=[d2,d1];[u1,u2]=[u2,u1]}
  const i1=1/d1,i2=1/d2,w=x2-x1,th=tex.height,tw=tex.width,zh=zt-zb;if(w<.4||x2<0||x1>RW)return;
  const xs=Math.max(0,Math.ceil(x1-.5)),xe=Math.min(RW-1,Math.floor(x2-.5));
  for(let x=xs;x<=xe;x++){
    const t=(x+.5-x1)/w,iv=i1+(i2-i1)*t,uo=(u1*i1*(1-t)+u2*i2*t)/iv,s=f*iv;
    let yt=hz+(eye-zt)*s,yb=hz+(eye-zb)*s,sy=0,shh=th;const full=yb-yt;
    if(yb<=0||yt>=RH||full<.3)continue;
    if(yt<0){const q=-yt/full*th;sy=q;shh-=q;yt=0}if(yb>RH){shh-=(yb-RH)/full*th;yb=RH}
    const t2=Math.min(1,t+1/w),iv2=i1+(i2-i1)*t2,uo2=(u1*i1*(1-t2)+u2*i2*t2)/iv2,sw=clamp(Math.abs(uo2-uo),.6,24);
    g.drawImage(tex,clamp(uo-sw/2,0,tw-sw),sy,sw,Math.max(.5,shh),x,yt,1,yb-yt)}
}
// A flat polygon given as world [x,y,z] points, clipped at the camera
function f3Poly(g,pts,col,v){
  const{f,hz,eye,half,dx,dy,cx,cy}=v,N=.1,q=pts.map(([x,y,z])=>[(x-cx)*dx+(y-cy)*dy,-(x-cx)*dy+(y-cy)*dx,z]),o=[];
  for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];if(a[0]>=N)o.push(a);if((a[0]<N)!==(b[0]<N)){const k=(N-a[0])/(b[0]-a[0]);o.push([N,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k])}}
  if(o.length<3)return;g.fillStyle=col;g.beginPath();o.forEach(([d,l,z],i)=>{const X_=half+l*f/d,Y_=hz+(eye-z)*f/d;i?g.lineTo(X_,Y_):g.moveTo(X_,Y_)});g.closePath();g.fill()}
function f3Line(g,a,b,col,v){
  const{f,hz,eye,half,dx,dy,cx,cy}=v,N=.1,c=([x,y,z])=>[(x-cx)*dx+(y-cy)*dy,-(x-cx)*dy+(y-cy)*dx,z];let p1=c(a),p2=c(b);if(p1[0]<N&&p2[0]<N)return;
  const cut=(m,n)=>{const k=(N-m[0])/(n[0]-m[0]);return[N,m[1]+(n[1]-m[1])*k,m[2]+(n[2]-m[2])*k]};if(p1[0]<N)p1=cut(p1,p2);else if(p2[0]<N)p2=cut(p2,p1);
  g.strokeStyle=col;g.lineWidth=clamp(f/Math.min(p1[0],p2[0])*.018,.4,3);g.beginPath();g.moveTo(half+p1[1]*f/p1[0],hz+(eye-p1[2])*f/p1[0]);g.lineTo(half+p2[1]*f/p2[0],hz+(eye-p2[2])*f/p2[0]);g.stroke()}
// Pull an outline back from d0 to d1 units behind the front. Slopes are roof, uprights are wall.
function f3Extrude(g,s,pts,d0,d1,wall,roof,v,snow){
  const y1=s.y+s.h,B=s.B,W3=(x,y,d)=>[s.x+x/16,y1-d/16,(B-y)/16],segs=[],hid=[];
  for(let i=0;i<pts.length-1;i++){const[ax,ay]=pts[i],[bx_,by_]=pts[i+1];const wx=s.x+ax/16,wz=(B-ay)/16,ex=(bx_-ax)/16,ez=(ay-by_)/16,vis=(v.cx-wx)*-ez+(v.eye-wz)*ex>0;(vis?segs:hid).push({ax,ay,bx:bx_,by:by_,m:Math.abs((ax+bx_)/2/16+s.x-v.cx)})}
  return{hid:()=>{for(const q of hid)f3Poly(g,[W3(q.ax,q.ay,d0),W3(q.bx,q.by,d0),W3(q.bx,q.by,d1),W3(q.ax,q.ay,d1)],sh(roof,-.5),v)},
    vis:()=>{segs.sort((a,b)=>b.m-a.m);for(const q of segs){const dxu=q.bx-q.ax,dyu=q.by-q.ay,up=Math.abs(dxu)<1.5,left=dyu<0;let c=up?sh(wall,left?-.1:-.2):snow&&Math.abs(dyu)<Math.abs(dxu)*3?(left?'#eef2f6':'#dfe6ee'):sh(roof,left?.06:-.12);
      f3Poly(g,[W3(q.ax,q.ay,d0),W3(q.bx,q.by,d0),W3(q.bx,q.by,d1),W3(q.ax,q.ay,d1)],c,v);
      const len=Math.hypot(dxu,dyu),n=Math.floor(len/(up?5:4.5));if(n>1&&v.near<16&&!(snow&&!up)){const lc=sh(up?wall:roof,-.32);for(let k=1;k<n;k++){const t=k/n,x=q.ax+dxu*t,y=q.ay+dyu*t;f3Line(g,W3(x,y,d0),W3(x,y,d1),lc,v)}}}}}}
function f3Draw(s,v,env,fog,lit){
  const t=f3Bake(s),[L,R,out,wall,roof,,o]=f3Shape(s),B=s.B,w=s.w*16,x0=s.x,y1=s.y+s.h,dep=o.d||s.h*16,yb=y1-dep/16,base=o.base||B,snow=typeof snowOn==='function'&&snowOn(),g=f3G,night=dark()>.3;
  const wx=u=>x0+u/16,wz=y=>(B-y)/16,north=v.cy<y1,bodyZ=wz(base);
  g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,RW,RH);g.imageSmoothingEnabled=false;
  // flip: read left to right when an open shelter is seen from the back
  const plane=(tex,y,flip)=>f3Wall(g,tex,wx(flip?w+F3_PAD:-F3_PAD),y,wx(flip?-F3_PAD:w+F3_PAD),y,0,(B+F3_TOP)/16,v),front=tex=>plane(tex,y1+.02,o.open&&north);
  const main=f3Extrude(g,s,out,o.open?-2:-1.5,dep+1.5,wall,roof,v,snow);
  const parts=(o.parts||[]).map(q=>{const d0=q.d0||0,ex=f3Extrude(g,s,q.p,d0,q.d,q.c||wall,q.r||q.c||roof,v,snow),yf=y1-d0/16,yk=y1-q.d/16,face=y=>f3Poly(g,q.p.map(([x,yy])=>[wx(x),y,wz(yy)]),sh(q.c||wall,y===yf?0:-.24),v);
    return{mid:(yf+yk)/2,draw:()=>{ex.hid();if(v.cy<yk)face(yk);if(d0&&v.cy>yf)face(yf);ex.vis();}}});
  const mid=(y1+yb)/2,farPart=q=>Math.abs(q.mid-v.cy)>Math.abs(mid-v.cy)+.05;
  const body=()=>{
    main.hid();
    if(o.open)plane(t.front,yb,north);
    else{
      if(v.cy<yb)f3Wall(g,t.back.c,wx(t.back.x0),yb,wx(t.back.x1),yb,bodyZ,wz(t.back.top),v);
      if(t.L&&v.cx<wx(L))f3Wall(g,t.L.c,wx(L),yb,wx(L),y1,bodyZ,wz(t.L.top),v);
      if(t.R&&v.cx>wx(R))f3Wall(g,t.R.c,wx(R),y1,wx(R),yb,bodyZ,wz(t.R.top),v)}
    main.vis()};
  if(north){ // from behind: the plain back of anything that stands above the roof
    front(t.front);g.globalCompositeOperation='source-atop';g.fillStyle=o.open?'rgba(16,18,28,.35)':'rgba(44,38,34,.9)';g.fillRect(0,0,RW,RH);g.globalCompositeOperation='source-over'}
  for(const q of parts)if(farPart(q))q.draw();
  body();
  for(const q of parts)if(!farPart(q))q.draw();
  if(!north)front(t.front);
  // weather and dark, then the lit windows on top
  g.globalCompositeOperation='source-atop';
  if(lit<.995){g.fillStyle=`rgba(8,12,28,${clamp((1-lit)*.97,0,1)})`;g.fillRect(0,0,RW,RH)}
  if(fog>.01){g.fillStyle=`rgba(${env.fog[0]|0},${env.fog[1]|0},${env.fog[2]|0},${fog*.92})`;g.fillRect(0,0,RW,RH)}
  if(night&&lit<.9){g.globalAlpha=clamp((1-lit)*1.1,0,.95)*(1-fog*.8);
    if(!north&&t.glow)front(t.glow);
    if(!o.open){if(v.cy<yb)f3Wall(g,t.back.gl,wx(t.back.x0),yb,wx(t.back.x1),yb,bodyZ,wz(t.back.top),v);if(t.L&&v.cx<wx(L))f3Wall(g,t.L.gl,wx(L),yb,wx(L),y1,bodyZ,wz(t.L.top),v);if(t.R&&v.cx>wx(R))f3Wall(g,t.R.gl,wx(R),y1,wx(R),yb,bodyZ,wz(t.R.top),v)}
    g.globalAlpha=1}
  g.globalCompositeOperation='source-over';
  fctx.globalAlpha=clamp((36-v.near)/4,0,1);fctx.drawImage(f3L,0,0);fctx.globalAlpha=1}

/* ---------- what's in view, and in what order ---------- */
let f3View=[];
function f3Collect(ht){
  const dx=Math.cos(cam.h),dy=Math.sin(cam.h),list=[];
  if(f3L.width!==RW||f3L.height!==RH){f3L.width=RW;f3L.height=RH}
  for(const s of f3Solids()){const px_=clamp(cam.x,s.x,s.x+s.w),py_=clamp(cam.y,s.y,s.y+s.h),near=dist(cam.x,cam.y,px_,py_);if(near>36)continue;
    let ahead=false,ln=0,rn=0;for(const[x,y]of[[s.x-1,s.y-.5],[s.x+s.w+1,s.y-.5],[s.x-1,s.y+s.h+.3],[s.x+s.w+1,s.y+s.h+.3]]){const d=(x-cam.x)*dx+(y-cam.y)*dy,l=-(x-cam.x)*dy+(y-cam.y)*dx;if(d>.1)ahead=true;if(l<-Math.max(d,0)*ht)ln++;if(l>Math.max(d,0)*ht)rn++}
    if(!ahead||ln===4||rn===4)continue;
    s.near=near;s.ccx=s.x+s.w/2;s.ccy=s.y+s.h/2;s.px=px_;s.py=py_;list.push(s)}
  // freshen one visible front per frame so flags, wheels and smoke keep moving
  let old=null;for(const s of list)if(s.near<14){const t=f3Bake(s);if(T-t.born>.16&&(!old||t.born<old.t.born))old={s,t}}if(old)f3Bake(old.s,true);
  return f3View=list}
// Is point (x,y) hidden on the far side of building s?
function f3Behind(s,x,y){const c=cam;if(c.x<s.x&&x<=s.x)return false;if(c.x>s.x+s.w&&x>=s.x+s.w)return false;if(c.y<s.y&&y<=s.y)return false;if(c.y>s.y+s.h&&y>=s.y+s.h)return false;return true}
// Does building a stand in front of building b?
function f3Front(a,b){
  if(a.x+a.w<=b.x){if(cam.x<a.x+a.w)return 1;if(cam.x>b.x)return-1}if(b.x+b.w<=a.x){if(cam.x<b.x+b.w)return-1;if(cam.x>a.x)return 1}
  if(a.y+a.h<=b.y){if(cam.y<a.y+a.h)return 1;if(cam.y>b.y)return-1}if(b.y+b.h<=a.y){if(cam.y<b.y+b.h)return-1;if(cam.y>a.y)return 1}
  return 0}
// items come sorted far to near. Slots each building in after everything behind it.
function f3Order(items,sols){
  if(!sols.length)return items;
  const rest=sols.slice(),order=[];
  while(rest.length){let pick=rest.findIndex(a=>!rest.some(b=>b!==a&&f3Front(a,b)===1));if(pick<0){pick=0;for(let i=1;i<rest.length;i++)if(rest[i].near>rest[pick].near)pick=i}order.push(rest.splice(pick,1)[0])}
  let left=items;const out=[];
  for(const s of order){const keep=[];for(const it of left)(f3Behind(s,it.wx,it.wy)?out:keep).push(it);left=keep;out.push({solid:s})}
  return out.concat(left)}
// Is there a building between the camera and the spot D ahead, L to the side?
function f3Blocked(D,L){
  const dx=Math.cos(cam.h),dy=Math.sin(cam.h),tx=cam.x+dx*D-dy*L,ty=cam.y+dy*D+dx*L,vx=tx-cam.x,vy=ty-cam.y;
  for(const s of f3Solids()){const o=f3Shape(s)[6];if(o.open)continue;let a=0,b=1;
    for(const[c,v,lo,hi]of[[cam.x,vx,s.x+.05,s.x+s.w-.05],[cam.y,vy,s.y+.05,s.y+s.h-.05]]){if(Math.abs(v)<1e-6){if(c<lo||c>hi){a=2;break}continue}const t1=(lo-c)/v,t2=(hi-c)/v;a=Math.max(a,Math.min(t1,t2));b=Math.min(b,Math.max(t1,t2))}
    if(a<=b&&a<1)return true}
  return false}
