// Animals: deer, elk, bear, cougar, the hound, the cat, squirrel, turkey, duck.
// Each is built in the painted version's "design units" and placed in its old sprite frame (js/animals.js), side on,
// so the hunting hit zones (js/shot.js) still land on the same parts. Heights are stretched by 1/cos(camera tilt)
// so a side view comes out the same height on screen as the painted one. Baked facing right (r) and left (l).
const FU=1.44/16,CYS=1/Math.cos(CAM.th);
const tallY=fn=>{const o=TF;TF=[o[0],o[1].map(v=>v*CYS),o[2],o[3]];fn();TF=o};
// v: r|l. xo: where design x=0 sits, in 16ths of a tile from the base point. kd: design units -> 16ths. gy: the ground above the base point, in 16ths
function anPlace(v,xo,kd,fn,gy=.25){at(0,0,0,v==='l'?Math.PI:0,()=>tallY(()=>at(xo*FU,gy*FU,0,0,fn,kd*FU)))}
const rot2=(q,c,a)=>{const dx=q[0]-c[0],dy=q[1]-c[1],C=Math.cos(a),S_=Math.sin(a);return[c[0]+dx*C-dy*S_,c[1]+dx*S_+dy*C]};
// a limb through 2D joints at depth z, radius tapering r0 -> r1
const limb=(pts,z,r0,r1,col,id=21,o={})=>{const q=[];pts.forEach((a,i)=>{q.push(a);const b=pts[i+1];if(b)q.push([(a[0]+b[0])/2,(a[1]+b[1])/2])});tube(q.map(v=>[v[0],v[1],z]),t=>lerp(r0,r1,t),typeof col==='function'?col.tc||col:col,[5,id],{n:o.n||9,wob:o.wob||0,cap:1,capc:o.capc})};
// fur colour: a coat mottled by position; a lighter belly below y0 (local), a patch fn(p)->colour or null for markings
const coatC=(c,o={})=>{const P=[mulc(hex(c),.84),hex(c),mixc(hex(c),[1,1,1],.1)];const f=(n,p)=>{const m=o.mark&&o.mark(p,n);if(m)return hex(m);if(o.belly&&p[1]<o.by)return pickc([mulc(hex(o.belly),.92),hex(o.belly)],vn(p[0]*3,p[2]*3));return pickc(P,clamp(.5+(vn(p[0]*1.3+p[2]*.7,p[1]*1.6)-.5)*.9+n[1]*.15))};f.tc=(t,k)=>pickc(P,clamp(.5+(vn(t*5+c.length,k*7)-.5)*.8));return f};

/* ---------- deer and elk ---------- */
const DSPEC={deer:{H:8.2,frame:1,xoff:2.1,len:1,legs:1,depth:1,hump:1,neckL:1,neckW:1,head:1,coat:{summer:'#a26a38',fall:'#8a6240',winter:'#7c6e62'},belly:'#e6d6b6',leg:'#8a5e38',face:'#8e6440',tail:'#22170f'},
  elk:{H:10.7,frame:1.3,xoff:1.25,len:1.18,legs:.93,depth:1.1,hump:1.8,neckL:1.08,neckW:1.25,head:1.22,coat:{summer:'#b88a56',fall:'#ad8452',winter:'#c8aa7c'},belly:'#4a2e1c',leg:'#3e2616',face:'#5e3e24',tail:'#d8bc8a',mane:'#4a2c18',rump:'#eedbb0'}};
const DPOSE={deer:{stand:[52,-28],walk:[42,-32],alert:[72,-12],graze:[-58,-80],bed:[55,-25],dead:[-8,-4]},elk:{stand:[66,-18],walk:[56,-22],alert:[78,-8],graze:[-30,-72],bed:[64,-18],dead:[-8,-4]}};
// o: kind deer|elk, male, pts, young, pose stand|walk|alert|graze|bed|dead, g walk swing -1..1, season
function mDeer(o,v){const elk=o.kind==='elk',s=DSPEC[o.kind],young=!!o.young,yk=young?.62:1,kf=s.H/11*yk,pose=o.pose,dead=pose==='dead',bed=pose==='bed';seed(elk?31:17);
  const coat=s.coat[o.season],L=11.6*s.len*(young?.9:1),D=4.7*s.depth*(young?.85:1),LG=bed?1.7:6.4*s.legs*(young?1.12:1),m=s.hump,top=LG+D,g=o.g||0;
  const body=()=>{const W_=D*.42,legC=coatC(s.leg),C=coatC(coat,{belly:s.belly,by:-D*.22,mark:(p,n)=>elk&&p[0]<-L*.05&&p[1]>-D*.1?s.rump:young&&n[2]>.35&&p[1]>D*.05&&vn(p[0]*2.2,p[1]*3.1)>.68?'#f4ecdc':null});
    // torso: rump, barrel, chest and (elk) the hump over the shoulders
    ell(L*.17,LG+D*.5,0,L*.24,D*.5,W_,C,[5,21],{n:18,k:12});ell(L*.47,LG+D*.47,0,L*.36,D*.49,W_*1.05,C,[5,21],{n:18,k:12});ell(L*.77,LG+D*.52,0,L*.23,D*.54,W_*.95,C,[5,21],{n:18,k:12});
    ell(L*.8,LG+D*.78,0,L*.15,D*.28*m,W_*.7,C,[5,21],{n:12,k:8});
    if(!elk)ell(-L*.03,LG+D*.55,0,.7,1.2,W_*.6,hex('#f4ecdc'),[5,21],{n:10,k:8});
    // legs: hip/shoulder joints, swing about them, lower leg lifts about the hock/knee
    const hind=(ang,lift,z,col)=>{const hp=[L*.15,LG+D*.6],hk=[L*.12,LG*.48];let up=[hp,[L*.27,LG*.8],hk],lo=[hk,[L*.15,.8],[L*.17,.15]];if(lift)lo=lo.map(q=>rot2(q,hk,lift));up=up.map(q=>rot2(q,hp,ang));lo=lo.map(q=>rot2(q,hp,ang));
      limb(up,z,D*.34,.5,C);limb(lo,z,.34,.26,col);ell(lo[2][0]+.1,lo[2][1]-.05,z,.42,.3,.3,hex('#2a1c12'),[0,21.6],{n:8,k:6})};
    const fore=(ang,lift,z,col)=>{const sp=[L*.84,LG+D*.55],kn=[L*.895,LG*.47];let up=[sp,[L*.86,LG*.95],kn],lo=[kn,[L*.9,.8],[L*.935,.15]];if(lift)lo=lo.map(q=>rot2(q,kn,-lift));up=up.map(q=>rot2(q,sp,ang));lo=lo.map(q=>rot2(q,sp,ang));
      limb(up,z,D*.28,.45,C);limb(lo,z,.3,.25,col);ell(lo[2][0]+.1,lo[2][1]-.05,z,.4,.3,.28,hex('#2a1c12'),[0,21.6],{n:8,k:6})};
    if(bed){ell(L*.2,1.3,W_*.55,L*.2,1.2,.9,C,[5,21],{n:12,k:8});limb([[L*.7,.55],[L*.95,.4],[L+1.6,.35]],W_*.6,.5,.35,legC);ell(L+1.7,.3,W_*.6,.4,.28,.3,hex('#2a1c12'),[0,21.6]);limb([[L*.25,.5],[L*.5,.35]],W_*.7,.6,.35,legC)}
    else{hind(g*.22,Math.max(0,-g)*.5,-W_*.55,legC);fore(-g*.24,Math.max(0,g)*.6,-W_*.55,legC);hind(-g*.22,Math.max(0,g)*.5,W_*.55,legC);fore(g*.24,Math.max(0,-g)*.6,W_*.55,legC)}
    // tail
    if(!elk){limb([[.1,top-.6],[-.9,top-1.3],[-1.2,top-2.6]],-.1,.55,.4,hex(s.tail));limb([[0,top-.9],[-.8,top-1.6],[-1.0,top-2.7]],.25,.42,.3,hex('#f4ecdc'),21.3)}
    else limb([[0,top-.8],[-.7,top-1.2],[-.6,top-2]],0,.5,.3,hex(s.tail));
    // neck
    const P_=DPOSE[o.kind][pose==='bed'?'bed':g&&pose==='walk'?'walk':pose]||DPOSE[o.kind].stand,th=P_[0]*Math.PI/180,ph=P_[1]*Math.PI/180;
    const NL=5.3*s.neckL*(young?.92:1)*(pose==='graze'&&elk?.78:1),nw=2.6*s.neckW*(young?.85:1),nb=[L*.86,LG+D*.58],nu=[Math.cos(th),Math.sin(th)],ne=[nb[0]+nu[0]*NL,nb[1]+nu[1]*NL];
    const NC=elk?coatC(s.mane):C;limb([[nb[0]-nu[0]*1.2,nb[1]-nu[1]*1.2],[(nb[0]+ne[0])/2,(nb[1]+ne[1])/2],ne],0,nw*.55,nw*.36,NC);
    if(elk&&!young)for(let i=0;i<4;i++){const t=.2+i*.2;ell(nb[0]+nu[0]*NL*t+nu[1]*nw*.35,nb[1]+nu[1]*NL*t-nu[0]*nw*.35,0,.8,.9,nw*.35,NC,[5,21],{n:9,k:7,lump:.6,fq:3,sd:i})}
    if(!elk)ell(ne[0]+.3,ne[1]-.5,nw*.25,.7,.5,.3,hex('#f4ecdc'),[5,21.3],{n:8,k:6});
    // head
    const HL=4.3*s.head*(young?.82:1)*(pose==='graze'&&elk?.9:1),hu=[Math.cos(ph),Math.sin(ph)],hv=[-hu[1],hu[0]],H=(u,w)=>[ne[0]+hu[0]*u+hv[0]*w,ne[1]+hu[1]*u+hv[1]*w],hw=young?1.15:1,FC=coatC(s.face);
    const hc=H(HL*.38,.1);at(hc[0],hc[1],0,0,()=>{ell(0,0,0,HL*.52,1.02*hw,.82*hw,FC,[5,21],{n:14,k:10})},1,ph);
    const mz=H(HL*.82,-.18);at(mz[0],mz[1],0,0,()=>{ell(0,0,0,HL*.3,.55,.5,FC,[5,21],{n:12,k:8});ell(HL*.26,.08,0,.34,.32,.38,hex('#1a120c'),[0,22.2],{n:8,k:6});if(!elk)ell(-HL*.02,-.38,0,HL*.22,.16,.42,hex('#f2ead8'),[5,21.2],{n:8,k:6})},1,ph);
    if(!elk){const b=H(HL*.5,.72);at(b[0],b[1],0,0,()=>ell(0,0,0,.9,.22,.72,hex('#3e2a1a'),[5,21.2],{n:8,k:6}),1,ph)}
    const ey=H(HL*.34,.32);for(const z of[-1,1]){if(!elk&&!dead)ell(ey[0],ey[1],z*.66*hw,.42,.36,.12,hex('#e8dcc4'),[0,22.1],{n:8,k:6});ell(ey[0],ey[1],z*.72*hw,.3,.27,.1,hex(dead?'#3a2a1e':'#140c08'),[0,22.3],{n:8,k:6});if(!dead)ell(ey[0]-.09,ey[1]+.09,z*.78*hw,.08,.08,.04,hex('#ffffff'),[2,22.4],{n:6,k:5})}
    if(o.mark)mark('eye',[ey[0],ey[1],.7]);
    // ears
    const ea=pose==='alert'?[.1,1]:pose==='graze'?[-.9,.35]:dead?[-1,.15]:[-.8,.7],eL=(elk?2.1:2.9)*(young?1.15:1),an=Math.atan2(hu[1]*ea[0]+hv[1]*ea[1],hu[0]*ea[0]+hv[0]*ea[1])-.2,eb=H(.15,.9);
    for(const z of[-1,1])at(eb[0],eb[1],z*.55,0,()=>{ell(eL*.5,0,0,eL*.5,eL*.2,.12,FC,[5,21],{n:10,k:6});ell(eL*.52,0,z*.07,eL*.36,eL*.12,.06,hex(elk?'#8a6a4a':'#e2cfae'),[5,21.2],{n:8,k:5})},1,an,z*.35);
    // antlers
    if(o.male&&!young){const pd=H(.35,1),aa=dead?1.2:elk?clamp(ph+.35,-.05,.52):ph+.15,au=[Math.cos(aa),Math.sin(aa)],av=[-Math.sin(aa),Math.cos(aa)],ak=elk?.78:1,AC=hex('#eadcb8');
      const A=(f,w)=>[pd[0]+(au[0]*f+av[0]*w)*ak,pd[1]+(au[1]*f+av[1]*w)*ak];
      for(const z of[-.5,.5]){const T_=(arr,w0,w1)=>tube(arr.map((q,i)=>{const a2=A(q[0],q[1]);return[a2[0],a2[1],z*(1+i*.12)]}),t=>lerp(w0,w1,t)*.5,t=>mixc(mulc(AC,.8),AC,t),[0,26],{n:7,cap:1});
        if(!elk){const n=o.pts||1;T_([[0,0],[-.4,1.4],[-.3,2.8],[.5,4],[1.8,4.7]],.7,.35);if(n>1)T_([[.5,4],[.7,5.8],[.4,7.2]],.5,.25);if(n>2)T_([[1.8,4.7],[2.9,5.8]],.4,.2);if(n>3)T_([[.7,5.8],[1.6,7]],.36,.18);if(n>2)T_([[-.3,1.2],[.4,1.9]],.38,.2)}
        else{T_([[0,0],[-.4,1.2],[-1.3,2.8],[-3,4.6],[-5,6.1],[-6.6,7.4],[-7.8,8.4],[-8.4,9.8]],.95,.4);for(const[a1,b1,c1,d1,w]of[[-.5,1.4,2.3,1.9,.55],[-.9,2.1,1.6,3.1,.5],[-2.4,3.9,-1,5.8,.5],[-4.3,5.5,-3.2,8.2,.55],[-6.4,7.2,-5.8,9.3,.45],[-7.8,8.4,-7.1,10.1,.4]])T_([[a1,b1],[c1,d1]],w,w*.4)}}}};
  // lying dead: the standing animal laid on its side, legs toward you
  const xo=(s.xoff-8)*s.frame,gy=.25*s.frame;if(dead)anPlace(v,xo,kf,()=>at(0,D*.42,(LG+D)*.45,0,body,1,0,-Math.PI/2),gy);else anPlace(v,xo,kf,body,gy)}
const AN_POSES=[['stand',0],['wa',1],['wb',0.0001],['wc',-1],['alert',0],['graze',0],['bed',0],['dead',0]];
const anPoseOf=n=>n[0]==='w'?'walk':n;
for(const se of['summer','fall','winter'])for(const v of['r','l'])for(const[pn,g]of AN_POSES){
  const P={pose:anPoseOf(pn),g,season:se};
  for(const[k,o]of[['doe',{kind:'deer'}],['b1',{kind:'deer',male:1,pts:1}],['b2',{kind:'deer',male:1,pts:2}],['b3',{kind:'deer',male:1,pts:3}],['b4',{kind:'deer',male:1,pts:4}],['fawn',{kind:'deer',young:1}],['cow',{kind:'elk'}],['bull',{kind:'elk',male:1}],['calf',{kind:'elk',young:1}]])
    job('ani_'+o.kind,`${k}_${se[0]}_${pn}_${v}`,()=>mDeer({...o,...P},v),{shadow:'anishadow',q:.5})}

/* ---------- the rest, modeled straight in their old sprite frames ---------- */
// frame: x across (ox at the base point), y down with the ground at G; sc the frame's scale. fn gets Y(y) -> height
function fPlace(v,sc,ox,oy,G,fn,ry){at(0,0,0,ry??(v==='l'?Math.PI:0),()=>tallY(()=>at(-ox*sc*FU,(oy-G)*sc*FU,0,0,()=>fn(y=>G-y),sc*FU)))}
// a smooth curve through 2D points (Catmull-Rom), k steps per span
const smooth=(P,k=5)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;o.push([0,1].map(e=>.5*(2*b[e]+(-a[e]+c[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t2+(-a[e]+3*b[e]-3*c[e]+d[e])*t3)))}}o.push(P[P.length-1]);return o};
const fur=(c,id=21,o)=>{const f=coatC(c,o);return f};
// lying dead: the standing model laid on its side, legs toward you. w: half width, h: height of the back
const onSide=(w,h,fn)=>at(0,w,h*.45,0,fn,1,0,-Math.PI/2);
const eyes=(x,y,z,r,col='#140c08',Y)=>{for(const s of[-1,1]){ell(x,Y(y),s*z,r,r*.9,r*.4,hex(col),[0,22.3],{n:8,k:6});if(col!=='#140c08')ell(x+.02,Y(y),s*(z+r*.25),r*.35,r*.8,r*.2,hex('#140c08'),[0,22.35],{n:6,k:5});ell(x-r*.3,Y(y)+r*.3,s*(z+r*.35),r*.3,r*.3,r*.15,hex('#ffffff'),[2,22.4],{n:6,k:5})}};

// black bear: frame 18 wide, ground 12.6, scale 1.25
function mBear(pose,g,v){seed(5);const F=Object.assign(()=>hex('#1e150e'),{tc:()=>hex('#1e150e')}),paw=hex('#0c0a08'),muz=hex('#a87e54');
  const body=Y=>{const E=(x,y,z,a,b,c,col=F,id=21)=>ell(x,Y(y),z,a,b,c,col,[5,id],{n:22,k:16});
    E(7.6,6.7,0,6.2,3.2,2.9);E(3.8,6.6,0,3.1,3.2,2.8);E(11.2,5.7,0,3.3,2.8,2.7);
    const leg=(x,s,z,hind)=>{limb([[x,Y(6.8)],[x+(hind?.4:.1),Y(9.4)],[x+s*.5,Y(12.1)]].map(q=>q),z,hind?1.7:1.45,1.15,F);ell(x+.35+s*.5,Y(12.25),z,1.35,.42,1.05,paw,[5,21.4],{n:10,k:6})};
    leg(5.2,-g,-1.9,1);leg(12.4,g,-1.9,0);leg(4,g,1.9,1);leg(11.6,-g,1.9,0);
    E(15.3,5.6,0,2.4,1.95,1.95);E(17.5,6.2,0,1.35,.95,1.05,muz,21.2);ell(18.6,Y(5.9),0,.48,.38,.42,hex('#140c08'),[0,22.2],{n:8,k:6});
    for(const s of[-1,1])ell(14.1,Y(3.4),s*1.2,.65,.65,.35,F,[5,21],{n:10,k:6});eyes(16.1,4.9,1.15,.3,'#140c08',Y)};
  fPlace(v,1.25,9,13,12.6,Y=>pose==='dead'?onSide(2.9,9.5,()=>body(Y)):body(Y))}
// cougar: frame 18 wide, ground 9.6
function mCougar(pose,g,v){seed(6);const F=fur('#bc9060',{belly:'#efe4cc',by:-1.05}),tip=hex('#2a2018'),wh=hex('#efe4cc');
  const body=Y=>{const E=(x,y,z,a,b,c,col=F,id=21)=>ell(x,Y(y),z,a,b,c,col,[5,id],{n:22,k:16});
    E(8.2,5.85,0,5.0,1.65,1.5);E(4.2,5.6,0,2.2,1.8,1.5);E(12.2,5.8,0,2.1,1.95,1.45);
    const s=g*1.1,leg=(x,s_,z,hind)=>{limb([[x,Y(5.4)],[x+(hind?.5:.1),Y(7.4)],[x+s_*.6,Y(9.3)]],z,hind?1.0:.8,.55,F);ell(x+.25+s_*.6,Y(9.35),z,.75,.28,.6,F,[5,21],{n:8,k:6})};
    leg(4.6,-s,-.85,1);leg(12.2,s,-.85,0);leg(3.8,s,.85,1);leg(11.4,-s,.85,0);
    tube([[3,Y(5.2),0],[1.4,Y(5.5),0],[.1,Y(6.4),0],[-.8,Y(7.6),0],[-1,Y(8.8),0],[-.2,Y(9.3),0]],t=>lerp(.55,.42,t),(t,k)=>t>.78?tip:F.tc(t,k),[5,21],{n:9,cap:1});
    E(15,4,0,1.75,1.35,1.35);E(16.2,4.6,0,.95,.65,.85,wh,21.2);ell(16.95,Y(4.2),0,.3,.24,.3,hex('#c88a7a'),[0,22.2],{n:8,k:6});
    for(const s2 of[-1,1]){ell(14.1,Y(2.5),s2*.75,.42,.6,.2,F,[5,21],{n:8,k:6});ell(14,Y(2.5),s2*.82,.28,.4,.12,hex('#3a2a20'),[5,21.3],{n:6,k:5})}eyes(15.5,3.6,.95,.3,'#d8b840',Y)};
  fPlace(v,1,9,10,9.6,Y=>pose==='dead'?onSide(1.5,6,()=>body(Y)):body(Y))}
// the hound (bluetick): frame 14 wide, ground 8.6
function mDog(g,v){seed(8);const dk='#2a2a2e',F=fur('#6a7a86',{mark:(p,n)=>p[1]>.55&&Math.abs(p[0]+.4)<2.3?dk:vn(p[0]*4.1,p[2]*4+p[1]*3)>.72?dk:null}),tan=hex('#b07a4a');
  fPlace(v,1,7,9,8.6,Y=>{const st=g*.8;ell(6.6,Y(4.7),0,4.3,1.45,1.3,F,[5,21],{n:16,k:12});ell(9.8,Y(4.4),0,1.6,1.5,1.25,F,[5,21],{n:12,k:10});
    const leg=(x,s,z)=>{limb([[x,Y(5)],[x+s*.5,Y(6.8)],[x+s,Y(8.5)]],z,.6,.38,F);ell(x+s+.2,Y(8.5),z,.45,.2,.35,F,[5,21],{n:8,k:6})};
    leg(4,-st,-.75);leg(9.8,st,-.75);leg(3.4,st,.75);leg(9.2,-st,.75);
    tube([[2.6,Y(4.2),0],[1.7,Y(3.3),0],[1.1,Y(2.2),0]],t=>lerp(.36,.14,t),F.tc,[5,21],{n:8,cap:1});
    ell(12.2,Y(2.8),0,1.55,1.05,1.0,F,[5,21],{n:12,k:10});ell(13.3,Y(3.25),0,.85,.5,.6,tan,[5,21.2],{n:10,k:8});ell(13.95,Y(2.95),0,.3,.26,.28,hex('#140c08'),[0,22.2],{n:8,k:6});
    for(const s of[-1,1])at(11.1,Y(3.4),s*.95,0,()=>ell(0,0,0,.42,1.2,.14,hex(dk),[5,21.3],{n:10,k:8}),1,.25);eyes(12.1,2.4,.8,.26,'#140c08',Y)})}
// the cat, sitting, turned three-quarters toward you
function mCat(v){seed(9);const c='#e08a3a',dk='#b0602a',F=fur(c,21,{mark:(p,n)=>n[2]>.55&&p[1]>-.6&&p[1]<1.3?'#f6e6cc':Math.sin(p[1]*5.5+p[0]*1.5)>.55&&n[2]<.4?dk:null});
  fPlace(v,1,8,11,10.6,Y=>{ell(8.2,Y(8.0),0,2.2,2.7,2.0,F,[5,21],{n:16,k:12});ell(7.6,Y(9.7),-.2,2.3,1.1,2.1,F,[5,21],{n:14,k:10});
    for(const s of[-1,1]){limb([[8.6+s*.6,Y(8.0)],[8.7+s*.6,Y(10.4)]],1.35,.42,.36,F);ell(8.7+s*.6,Y(10.45),1.55,.38,.2,.42,hex('#f6e6cc'),[5,21.2],{n:8,k:6})}
    tube([[6.2,Y(10.2),-1.3],[4.0,Y(10.3),-.6],[3.0,Y(10.25),.6],[3.6,Y(10.2),1.5]],t=>lerp(.45,.3,t),F.tc,[5,21],{n:9,cap:1});
    ell(8.9,Y(4.0),.5,1.85,1.65,1.55,F,[5,21],{n:14,k:12});ell(9.0,Y(4.75),1.6,.75,.5,.4,hex('#f6e6cc'),[5,21.2],{n:10,k:8});ell(9.0,Y(4.5),2.0,.2,.15,.1,hex('#d88a8a'),[0,22.2],{n:6,k:5});
    for(const s of[-1,1]){tube([[8.9+s*1.1,Y(2.8),.4],[8.9+s*1.35,Y(1.6),.5]],t=>lerp(.55,.03,t),hex(c),[5,21],{n:8});ell(8.9+s*.62,Y(3.85),1.82,.32,.3,.12,hex('#a8c040'),[0,22.3],{n:8,k:6});ell(8.9+s*.62,Y(3.85),1.92,.1,.27,.06,hex('#140c08'),[0,22.35],{n:6,k:5})}},v==='l'?-.55:.55)}
// squirrel: frame 10 wide, ground 8, scale 1.5. pose sit|run (g: bound phase)|dead
function mSquirrel(pose,g,v){seed(10);const F=fur('#8a8478',{belly:'#d8d0bc',by:-.5}),T_=fur('#b0a894'),dk=hex('#4a4438');
  const body=Y=>{const up=pose==='sit',b=pose==='run'?g*-.5:0;
    const tail=up?[[2.8,6],[1.2,5.4],[.5,3.6],[.9,1.8],[2.2,.8],[3.0,1.1]]:[[2.4,6.2],[1.0,5.6],[.4,4.2],[.8,2.8],[1.6,2.3]];tube(smooth(tail).map(q=>[q[0],Y(q[1]),-.3]),t=>.8+Math.sin(t*3.14)*.45,T_.tc,[5,21],{n:14,wob:.25,sd:3,cap:1});if(up){ell(4.7,Y(5.8),0,1.75,2.25,1.5,F,[5,21],{n:14,k:10});ell(6.6,Y(3.6),0,1.3,1.15,1.05,F,[5,21],{n:12,k:10});ell(7.6,Y(3.85),0,.55,.45,.5,F,[5,21],{n:8,k:6});for(const s of[-1,1]){ell(6.3,Y(2.4),s*.55,.3,.5,.12,F,[5,21],{n:6,k:5});limb([[6.0,Y(5.0)],[6.7,Y(5.4)]],s*.6+.4,.28,.2,F)}limb([[5.6,Y(7.0)],[6.3,Y(8.0)]],.6,.38,.3,F);limb([[4.0,Y(7.2)],[3.4,Y(8.0)]],.6,.4,.3,F);eyes(7.2,3.2,.75,.26,'#140c08',Y)}
    else{ell(4.6,Y(6.2+b),0,2.7,1.5,1.3,F,[5,21],{n:14,k:10});ell(7.4,Y(5.1+b*1.6),0,1.3,1.15,1.05,F,[5,21],{n:12,k:10});ell(8.4,Y(5.35+b*1.6),0,.5,.42,.45,F,[5,21],{n:8,k:6});for(const s of[-1,1])ell(7.1,Y(4.0+b*1.6),s*.55,.3,.5,.12,F,[5,21],{n:6,k:5});eyes(8.0,4.9+b*1.6,.72,.24,'#140c08',Y);
      for(const z of[-.6,.6]){limb([[3.2,Y(6.6)],[3+g*.8,Y(8.0)]],z,.42,.28,F);limb([[6.2,Y(6.6)],[6.4-g*.8,Y(8.0)]],z,.34,.25,F)}}};
  fPlace(v,1.5,5,8.6,8,Y=>pose==='dead'?onSide(1.3,4,()=>body(Y)):body(Y))}
// turkey: frame 18 wide, ground 14, scale 1.15. tom: the gobbler (beard, display fan). pose stand|walk|fan|dead
function mTurkey(pose,g,tom,v){seed(11);const B=tom?['#3a2416','#4a3020','#7a5230']:['#4a3424','#5e4430','#7a6040'],F=coatC(B[1],{mark:(p,n)=>vn(p[0]*2.5,p[1]*3+p[2])>.62?B[2]:vn(p[0]*3+5,p[1]*2)<.3?B[0]:null}),tip='#c8a86a';
  const body=Y=>{ell(8.4,Y(9.2),0,4.4,3.0,2.8,F,[5,21],{n:22,k:16});for(const s of[-1,1])ell(7.2,Y(9.4),s*2.3,2.9,1.6,.7,F,[5,21],{n:12,k:8});
    if(pose==='fan')for(let i=0;i<9;i++){const an=-2.55+i*.3;tube([[3.4,Y(9),-1.4],[3.4+Math.cos(an)*5.2,Y(9+Math.sin(an)*5.2),-1.6],[3.4+Math.cos(an)*6.8,Y(9+Math.sin(an)*6.8),-1.7]],t=>lerp(.25,.75,t),(t,k)=>t>.85?hex(tip):hex(i%2?'#6a4a28':'#7a5a34'),[5,21.5],{n:6})}
    else for(let i=0;i<4;i++)tube([[4.6,Y(9.6),0],[1.0+i*.25,Y(6.6+i*1.4),(i-1.5)*.3]],t=>lerp(.7,.45,t),(t,k)=>t>.85?hex(tip):hex(i%2?'#5a3e22':'#6a4a28'),[5,21],{n:6,cap:1});
    const nk=tom?'#a85a4a':'#8a7a6a',hd=tom?'#6a8ab8':'#8a96a0';tube([[11.2,Y(8.2),0],[12.6,Y(5.4),0],[13.3,Y(3.4),0]],t=>lerp(.9,.55,t),hex(nk),[5,21.6],{n:9});ell(13.6,Y(2.8),0,1.0,.92,.85,hex(hd),[5,21.7],{n:10,k:8});
    if(tom){ell(14.15,Y(4.0),.2,.45,.85,.4,hex('#c8302a'),[5,21.8],{n:8,k:6});tube([[11.7,Y(9.2),.6],[11.9,Y(11.2),.7],[11.7,Y(12.2),.7]],.18,hex('#1a120c'),[5,21.9],{n:5})}
    tube([[14.4,Y(2.9),0],[15.5,Y(3.3),0]],t=>lerp(.32,.04,t),hex('#d8b868'),[0,22.1],{n:6});eyes(13.9,2.55,.75,.24,'#140c08',Y);
    for(const[x,s]of[[8.4,g],[9.8,-g]])for(const z of[-.7,.7]){const lz=x<9?z:-z;limb([[x,Y(11.8)],[x+s*.5,Y(13)],[x+s,Y(14)]],lz,.3,.22,hex('#c8886a'),21.95);tube([[x+s-.4,Y(14),lz],[x+s+.9,Y(14),lz]],.12,hex('#c8886a'),[0,21.95],{n:5})}};
  fPlace(v,1.15,9,14.4,14,Y=>pose==='dead'?onSide(2.6,7,()=>body(Y)):body(Y))}
// duck: frame 16 wide, the water at 10, scale 1.15. drake/hen. pose swim|fly (w: wing stroke 1 up .. -1 down)|dead
function mDuck(pose,w,drake,v){seed(12);const gray=drake?'#8a8a80':'#9a7a54',F=coatC(gray,{mark:(p,n)=>!drake&&vn(p[0]*3.3,p[1]*3+p[2]*2)>.6?'#6a4e30':null}),head=hex(drake?'#1e6a3a':'#8a6a46'),breast=hex(drake?'#7a3a26':'#8e6e48'),beak=hex(drake?'#e8c030':'#d89030');
  const body=Y=>{const fly=pose==='fly';ell(7.4,Y(7.4),0,4.6,2.1,2.0,F,[5,21],fly?{n:16,k:12}:{n:16,k:12,cut:-.45});ell(10.4,Y(6.9),0,2.0,1.6,1.75,breast,[5,21.2],{n:12,k:10,cut:fly?null:-.6});
    tube([[3.2,Y(6.6),0],[1.2,Y(5.2),0]],t=>lerp(.8,.1,t),hex(drake?'#3a3a36':'#6a5236'),[5,21],{n:6});
    for(const s of[-1,1])ell(6.6,Y(6.9),s*1.95,1.9,.75,.2,hex(drake?'#2a4a8a':'#3a5a9a'),[0,21.4],{n:8,k:6});
    tube([[11.5,Y(6.2),0],[12.0,Y(4.6),0]],.72,head,[5,21.6],{n:8});ell(12.5,Y(4),0,1.4,1.22,1.05,head,[5,21.6],{n:12,k:10});if(drake)tube([[11.6,Y(5.6),0],[12.4,Y(5.7),0]],.78,hex('#f4f4ee'),[0,21.65],{n:10});
    at(14.2,Y(4.6),0,0,()=>ell(0,0,0,.95,.28,.55,beak,[0,22.1],{n:10,k:6}),1,-.35);eyes(13.0,3.7,.88,.26,'#140c08',Y);
    if(fly){for(const s of[-1,1])at(8.4,Y(6.3),s*1.5,0,()=>{ell(-1.0,0,s*2.9,1.25,.16,3.2,(n,p)=>hex(Math.abs(p[2])>4.2?(drake?'#5a5a52':'#6a5236'):n[1]<0?'#e8e0cc':gray),[5,21.3],{n:14,k:8})},1,.45*w,-s*w*1.3);tube([[7,Y(9.4),0],[8.6,Y(10.2),0]],.18,hex('#c88030'),[0,22],{n:5})}};
  fPlace(v,1.15,8,10.4,10,Y=>pose==='dead'?at(0,-1.0,0,0,()=>onSide(2,7,()=>body(Y))):body(Y))}

for(const v of['r','l']){
  for(const[pn,g]of[['stand',0],['wa',1],['wb',0],['wc',-1],['dead',0]]){job('ani_big',`bear_${pn}_${v}`,()=>mBear(pn,g,v),{shadow:'anishadow',q:.5});job('ani_big',`cougar_${pn}_${v}`,()=>mCougar(pn,g,v),{shadow:'anishadow',q:.5});if(pn!=='dead')job('ani_big',`dog_${pn}_${v}`,()=>mDog(g,v),{shadow:'anishadow',q:.5})}
  job('ani_big','cat_'+v,()=>mCat(v),{shadow:'anishadow',q:.5});
  for(const[pn,g]of[['sit',0],['run0',1],['run1',-1],['dead',0]])job('ani_small',`squirrel_${pn}_${v}`,()=>mSquirrel(pn.replace(/\d/,''),g,v),{shadow:'anishadow',q:.5});
  for(const tom of[1,0])for(const[pn,g]of[['stand',0],['wa',1],['wc',-1],...(tom?[['fan',0]]:[]),['dead',0]])job('ani_small',`turkey${tom?'t':'h'}_${pn}_${v}`,()=>mTurkey(pn==='wa'||pn==='wc'?'walk':pn,g,tom,v),{shadow:'anishadow',q:.5});
  for(const dr of[1,0])for(const[pn,w]of[['swim',0],['f0',1],['f1',.3],['f2',-1],['f3',-.3],['dead',0]])job('ani_small',`duck${dr?'d':'h'}_${pn}_${v}`,()=>mDuck(pn[0]==='f'?'fly':pn,w,dr,v),{shadow:'anishadow',q:.5})}
