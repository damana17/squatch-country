// Town buildings: a kit of walls, roofs, windows, doors, porches and signs, then one spec per building (its art id in js/town-maps.js).
// 1 map tile = 1.44 units. The front wall sits at z=0 and the base point is the middle of the front, on the ground.
// Only fronts and tops show from this camera, so the detail goes there. Sign lettering is drawn in the game (SIGNS2 -> meta.signs).
const SG=[],SIGNS2={},HOLES=[],WQ=[];   // openings (windows, doors) the wall surface goes around; wall surfaces wait in WQ until the openings are known
// the stretches of x0..x1 at heights y0..y1 that aren't in an opening on the plane z
const openSegs=(x0,x1,y0,y1,z)=>{let S_=[[x0,x1]];for(const[a,b,c,d,hz]of HOLES){if(Math.abs(hz-z)>.35||d<=y0||c>=y1)continue;S_=S_.flatMap(([u,v])=>b<=u||a>=v?[[u,v]]:[[u,a],[b,v]].filter(([p_,q])=>q-p_>.04))}return S_};
const inHole=(x,y,z,m=.04)=>HOLES.some(([a,b,c,d,hz])=>Math.abs(hz-z)<.35&&x>a-m&&x<b+m&&y>c-m&&y<d+m);   // signs in the current model: [text, x, y(bottom), z, w, h, ink, font]
const TU=1.44;
const hx=h=>Array.isArray(h)?h.map(hex):hex(h);
const pal3=c=>Array.isArray(c)?c.map(hex):[mulc(hex(c),.86),hex(c),mixc(hex(c),[1,1,1],.12)];
const roofPal=(c,moss)=>{G.shingle=Array.isArray(c)?c:[c,c,c];G.moss=moss||(Array.isArray(c)?c[2]:c)};
// a flat-fronted wall from x0..x1, y0..y1 at z. tri: a gable fill (peak at the top middle); shape(y)->half width for anything else
function wall(x0,x1,y0,y1,z,st,col,o={}){const W_=x1-x0,cx=(x0+x1)/2,c=pal3(col),id=o.id||13,hw=o.tri?y=>W_/2*clamp(1-(y-y0)/(y1-y0)):o.shape||(()=>W_/2);
  const span=(y,h)=>{const a=Math.min(hw(y),hw(Math.min(y1,y+h)));return a};
  // backing, then the surface
  if(o.tri||o.shape){const N=24;for(let i=0;i<N;i++){const ya=y0+(y1-y0)*i/N,yb=y0+(y1-y0)*(i+1)/N,a=hw(ya),b=hw(yb);Q([cx-a,ya,z-.04],[cx+a,ya,z-.04],[cx+b,yb,z-.04],[cx-b,yb,z-.04],st==='stone'||st==='brick'?hex(o.mortar||'#4a4440'):c[1],[0,id])}}
  else box(cx,y0,z-.08,W_,y1-y0,.08,st==='stone'||st==='brick'?hex(o.mortar||'#4a4440'):c[1],[st==='plain'?5:0,id]);
  WQ.push(()=>{
  if(st==='clap'||st==='shingle'){const s=o.step||(st==='shingle'?.17:.2);let k=0;for(let y=y0;y<y1-.02;y+=s,k++){const h=Math.min(s,y1-y),a=span(y,h);if(a<.05)continue;
    if(st==='clap'){const cc=pickc(c,.4+R()*.25);for(const[xa,xb]of openSegs(cx-a,cx+a,y,y+h,z))Q([xa,y,z+.04],[xb,y,z+.04],[xb,y+h,z],[xa,y+h,z],cc,[3,id])}
    else{let x=cx-a+(k%2?.1:0)-.1;while(x<cx+a){const w=rr(.16,.3),xa=Math.max(cx-a,x),xb=Math.min(cx+a,x+w-.015);if(xb-xa>.03&&!inHole((xa+xb)/2,y+h/2,z,0))Q([xa,y,z+.04],[xb,y,z+.04],[xb,y+h,z],[xa,y+h,z],pickc(c,R()),[4,id]);x+=w}}}}
  else if(st==='board'){for(let x=x0+.16;x<x1-.05;x+=o.step||.34){let yt=y1;while(yt>y0&&hw(yt)<Math.abs(x-cx))yt-=.05;let ya=y0;for(let y=y0;y<=yt+.001;y+=.05){const h_=inHole(x,y,z,.05)||y>=yt-.001;if(h_){if(y-ya>.08)box(x,ya,z+.02,.07,y-ya,.05,c[0],[4,id]);ya=y+.05}}}if(o.tone!==false){/* knots of light and dark so it isn't flat */}}
  else if(st==='log'){const lc=pal3(o.logs||col),cut=hex(o.cut||'#e0b87a');for(let y=y0+.14;y<y1-.05;y+=.27){const a=span(y,.01);if(a<.1)continue;const c0=pickc(lc,R());for(const[xa,xb]of openSegs(cx-a,cx+a,y-.13,y+.13,z))tube([[xa-(o.ends&&xa<=cx-a+.01?.14:0),y,z],[xb+(o.ends&&xb>=cx+a-.01?.14:0),y,z]],.14,u=>mixc(c0,lc[0],.3*vn(u*14,c0[0]*300)),[3,id],{n:10,capc:cut})}}
  else if(st==='stone'){const sc=pal3(o.stones||col);for(let y=y0+.11,k=0;y<y1-.04;y+=.22,k++){const a=span(y,.01);for(let x=cx-a+(k%2?.15:.02);x<cx+a-.06;x+=rr(.24,.34))if(!inHole(x+.06,y,z,.1))ell(x+.06,y,z+.02,rr(.1,.15),rr(.08,.11),.06,pickc(sc,R()),[0,id+.2],{n:8,k:6,lump:.5,fq:2,sd:x*9+y*7})}}
  else if(st==='brick'){const bc=pal3(o.bricks||col);for(let y=y0+.01,k=0;y<y1-.05;y+=.11,k++){const a=span(y,.1);for(let x=cx-a+(k%2?.07:0);x<cx+a-.02;x+=.25){const xa=Math.max(cx-a,x),xb=Math.min(cx+a,x+.23);if(xb-xa>.03&&!inHole((xa+xb)/2,y+.05,z,0))box((xa+xb)/2,y,z+.01,xb-xa,.09,.025,pickc(bc,R()),[0,id])}}}
  else if(st==='metal'){for(let y=y0+.08;y<y1-.03;y+=.16)for(const[xa,xb]of openSegs(x0,x1,y,y+.04,z))box((xa+xb)/2,y,z+.01,xb-xa,.04,.03,mixc(c[2],[1,1,1],.25),[0,id])}
  });
  if(o.body!==false&&!o.tri&&!o.shape)box(cx,y0,z-(o.depth||3)/2-.08,W_-.02,y1-y0-.02,(o.depth||3),c[0],[0,id])}
// gable/roof trim board along a line
const trimLine=(a,b,col,r=.06)=>tube([a,b],r,hex(col),[0,11.8],{n:6});
// side-gable roof: ridge runs left-right, the long slope faces you. mat: shingle | metal | shake
function roofGX(x0,x1,zf,zb,ye,yr,o={}){const ov=o.ov??.35,zm=o.zr??(zf+zb)/2,L=x1-x0+ov*2,sd=o.sd||3;
  if(o.mat==='metal'){metalSlope([x0-ov,ye,zf+ov],[x0-ov,yr,zm],[1,0,0],L,o.col||'#4a6a5a',o.id||8.4);if(o.back!==false)metalSlope([x0-ov,ye,zb-ov],[x0-ov,yr,zm],[1,0,0],L,o.col||'#4a6a5a',o.id||8.4)}
  else{slopeG(x0-ov,ye-.02,zf+ov,x0-ov,yr+.05,zm,L,o.rows||Math.round((yr-ye)*4+2),sd,o.id||8.4,[1,0,0]);if(o.back!==false)slopeG(x0-ov,ye-.02,zb-ov,x0-ov,yr+.05,zm,L,o.rows||Math.round((yr-ye)*4+2),sd+1,o.id||8.4,[1,0,0])}
  if(o.fascia!==false)box((x0+x1)/2,ye-.12,zf+ov-.02,L,.14,.06,hex(o.trim||'#3a2a1e'),[0,11.8]);
  tube([[x0-ov,yr+.08,zm],[x1+ov,yr+.08,zm]],.07,hex(o.ridge||o.trim||'#3a2a1e'),[0,11.9],{n:6})}
// front-gable roof: ridge runs back from you; the gable end faces you
function roofGZ(x0,x1,zf,zb,ye,yr,o={}){const ov=o.ov??.3,cx=(x0+x1)/2,L=zf-zb+ov+(o.ovb??.2);
  for(const s of[-1,1]){const xe=s<0?x0-ov:x1+ov,ye2=ye-ov*(yr-ye)/((x1-x0)/2);if(o.mat==='metal')metalSlope([xe,ye2,zb-(o.ovb??.2)],[cx,yr,zb-(o.ovb??.2)],[0,0,1],L,o.col||'#4a6a5a',o.id||8.4);else slopeG(xe,ye2,zb-(o.ovb??.2),cx,yr+.05,zb-(o.ovb??.2),L,o.rows||Math.round(Math.hypot(xe-cx,yr-ye2)*4.5),(o.sd||3)+s,o.id||8.4,[0,0,1])}
  if(o.barge!==false){const ye2=ye-ov*(yr-ye)/((x1-x0)/2);for(const s of[-1,1])trimLine([cx+s*((x1-x0)/2+ov),ye2,zf+ov+.03],[cx,yr+.1,zf+ov+.03],o.trim||'#3a2a1e',o.bw||.07)}}
// a mono slope: from the low edge a to the high edge b, len along u
function slopeAny(a,b,u,len,o={}){if(o.mat==='metal')metalSlope(a,b,u,len,o.col||'#4a6a5a',o.id||8.4);else slopeG(a[0],a[1],a[2],b[0],b[1],b[2],len,o.rows||Math.round(V.len(V.sub(b,a))*4.5),o.sd||5,o.id||8.4,u)}
// standing-seam metal roof
function metalSlope(a,b,u,len,col,id){const d=V.sub(b,a),Ld=V.len(d),dn=V.mul(d,1/Ld);let n=V.nrm(V.cross(u,dn));if(n[1]<0)n=V.mul(n,-1);const c=hx(col),P=(s,t,h)=>V.add(V.add(V.add(a,V.mul(u,s)),V.mul(dn,t)),V.mul(n,h));
  const A=P(0,0,.03),B=P(len,0,.03),C=P(len,Ld,.03),D=P(0,Ld,.03);const fl=V.dot(V.cross(V.sub(B,A),V.sub(C,A)),n)<0;fl?Q(D,C,B,A,c,[0,id]):Q(A,B,C,D,c,[0,id]);
  for(let s=.15;s<len;s+=.34)tube([P(s,0,.05),P(s,Ld,.05)],.022,mixc(c,[1,1,1],.2),[0,id],{n:5})}
// a four-sided point (cupolas, towers, steeples, the volcano). Optionally cut flat at top t (0..1)
function pyr(cx,cz,w,d,y0,h,col,o={}){const c=hx(col),t=o.top||0,T_=(x,z)=>[cx+x*(1-t),y0+h*t,cz+z*(1-t)],tip=[cx,y0+h,cz],id=o.id||8.4,m=[o.mat||0,id];
  const B4=[[-w/2,d/2],[w/2,d/2],[w/2,-d/2],[-w/2,-d/2]].map(([x,z])=>[cx+x,y0,cz+z]);
  for(let i=0;i<4;i++){const a=B4[i],b=B4[(i+1)%4];const cc=typeof c==='function'?c:c;if(t){const ta=[cx+(a[0]-cx)*(1-t),y0+h*t,cz+(a[2]-cz)*(1-t)],tb=[cx+(b[0]-cx)*(1-t),y0+h*t,cz+(b[2]-cz)*(1-t)];Q(a,b,tb,ta,cc,m)}else T3(a,b,tip,cc,m)}
  if(t){const q=B4.map(a=>[cx+(a[0]-cx)*(1-t),y0+h*t,cz+(a[2]-cz)*(1-t)]);Q(q[3],q[2],q[1],q[0],hx(o.topc||'#2a2422'),[0,id+.3])}}
// a window: y is the bottom. o: trim, glass, mull (panes across), rows, shut (shutter color), box (flowers), awn (stripe colors), arch, sill
function win(x,y,w,h,z,o={}){const t=hex(o.trim||'#f2ede0');CW.push([x,y,w,h,z+.07]);HOLES.push([x-w/2-.08,x+w/2+.08,y-.07,y+h+.07+(o.arch?w/2+.08:0),z]);
  box(x,y-.07,z,w+.16,h+.14,.06,t,[0,11]);box(x,y,z+.035,w,h,.03,hex(o.glass||'#4e6870'),[0,10.5]);
  const m=o.mull??2,rw=o.rows??1;for(let i=1;i<m;i++)box(x-w/2+w*i/m,y,z+.06,.045,h,.02,t,[0,11]);for(let i=1;i<rw;i++)box(x,y+h*i/rw,z+.06,w,.045,.02,t,[0,11]);
  if(o.arch){const r=w/2+.08,N=10;for(let i=0;i<N;i++){const a0=i/N*Math.PI,a1=(i+1)/N*Math.PI;T3([x,y+h,z+.01],[x+Math.cos(a0)*r,y+h+Math.sin(a0)*r,z+.01],[x+Math.cos(a1)*r,y+h+Math.sin(a1)*r,z+.01],t,[0,11]);T3([x,y+h,z+.04],[x+Math.cos(a0)*(r-.08),y+h+Math.sin(a0)*(r-.08),z+.04],[x+Math.cos(a1)*(r-.08),y+h+Math.sin(a1)*(r-.08),z+.04],hex(o.glass||'#4e6870'),[0,10.5])}CW.push([x,y+h,w*.8,w*.4,z+.07])}
  if(o.sill!==false)box(x,y-.13,z+.05,w+.26,.06,.14,t,[0,11.1]);
  if(FAC&&z<.3&&!o.arch){if(o.shut===undefined&&FAC.shut&&w<=1.35){o=Object.assign({},o,{shut:FAC.shut});for(const s of[-1,1]){box(x+s*(w/2+.17),y+h*.78,z+.07,.14,.03,.02,hex('#14120e'),[0,19]);box(x+s*(w/2+.17),y+h*.22,z+.07,.14,.03,.02,hex('#14120e'),[0,19])}}if(o.box===undefined&&FAC.box&&y<1.6&&w<=1.4)o=Object.assign({},o,{box:FAC.box});if(FAC.lintel){box(x,y+h+.1,z+.06,w+.36,.15,.1,hex(FAC.lintel===1?'#cfc4a8':FAC.lintel),[0,11.2]);box(x,y+h+.2,z+.07,.2,.1,.1,hex(FAC.lintel===1?'#b8ac90':FAC.lintel),[0,11.3])}}
  if(o.shut)for(const s of[-1,1])box(x+s*(w/2+.17),y,z+.03,.22,h,.05,hex(o.shut),[4,11.3]);
  if(o.box){box(x,y-.36,z+.14,w+.1,.2,.2,hex(o.box===1?'#6a4426':o.box),[3,17]);for(let i=0;i<6;i++)ell(x-w/2+.08+i*(w-.16)/5,y-.12,z+.17,.09,.08,.08,hex(['#d84a3a','#e8c030','#f0ece0','#d86a9a','#e07a2a','#b04a8a'][i]),[0,14+i*.1],{n:8,k:6})}
  if(o.awn){const cs=o.awn.map(hex),n=Math.max(4,Math.round(w/.22));for(let i=0;i<n;i++){const xa=x-w/2-.1+(w+.2)*i/n,xb=x-w/2-.1+(w+.2)*(i+1)/n;Q([xa,y+h+.12,z+.02],[xb,y+h+.12,z+.02],[xb,y+h-.18,z+.5],[xa,y+h-.18,z+.5],cs[i%cs.length],[0,14.6])}}}
// a door with its frame; y0 the sill. o: glass, port (round window), knob, double, step
function door(x,w,h,z,col,o={}){const t=hex(o.trim||'#e8dcc0'),y0=o.y0||0;HOLES.push([x-w/2-.1,x+w/2+.1,y0-.05,y0+h+.1,z]);box(x,y0,z,w+.2,h+.1,.06,t,[0,11]);
  if(o.double){for(const s of[-1,1])box(x+s*w/4,y0+.02,z+.04,w/2-.02,h-.02,.05,hex(col),[4,11.2])}else box(x,y0+.02,z+.04,w,h-.02,.05,hex(col),[4,11.2]);
  if(o.glass)box(x,y0+h*.52,z+.095,w*.62,h*.36,.02,hex('#8fb4bc'),[0,10.5]);if(o.port)ell(x,y0+h*.68,z+.1,w*.2,w*.2,.02,hex('#8fb4bc'),[0,10.5],{n:12,k:6});
  if(o.knob!==false)ell(x+w*.36,y0+h*.48,z+.11,.04,.04,.04,hex('#d8b050'),[0,19]);
  if(o.step!==false)box(x,y0-.02,z+.25,w+.5,.1,.5,hex(o.stepc||'#8a8478'),[0,9]);
  if(FAC&&z<.3){if(FAC.lamp)for(const s of[-1,1]){const lx=x+s*(w/2+.55),ly=y0+h*.82;box(lx,ly+.26,z+.06,.1,.05,.1,hex('#2a2a2c'),[0,19]);box(lx,ly,z+.09,.17,.26,.15,hex('#2a2a2c'),[0,19]);box(lx,ly+.03,z+.1,.11,.19,.12,hex('#f6d890'),[0,14.9]);box(lx,ly+.27,z+.09,.22,.04,.19,hex('#2a2a2c'),[0,19]);CW.push([lx,ly+.03,.11,.19,z+.17])}if(FAC.mat)box(x,.0,z+.55,w+.1,.03,.4,hex('#5a4a38'),[3,17])}}
// a board sign. txt is lettered in the game; the board is modeled. o: bg, ink, trim, font ('slab'|'script'|'block')
function sign(txt,x,y,w,h,z,o={}){if(o.hole!==false)HOLES.push([x-w/2-.06,x+w/2+.06,y-.05,y+h+.05,z]);const bg=hex(o.bg||'#2a1a0e'),tr=hex(o.trim||'#e8c878');
  if(o.trim!==null)box(x,y-.05,z,w+.12,h+.1,.06,tr,[0,11.6]);box(x,y,z+.04,w,h,.06,bg,[0,11.5]);
  SG.push([txt,x,y,z+.1,w-.12,h,o.ink||'#f3dc8f',o.font||'slab'])}
// porch: deck from z0 to z1 across x0..x1, roof at height ph (shed slope back to the wall)
function porch(x0,x1,z0,z1,ph,o={}){const W_=x1-x0,dc=pal3(o.deck||'#8a6040'),n=Math.round((z1-z0)/.16);for(let i=0;i<n;i++)box((x0+x1)/2,.06,z0+(i+.5)*(z1-z0)/n,W_,.12,(z1-z0)/n-.012,pickc(dc,R()),[3,17]);
  const pc_=hex(o.post||'#e8dcc0');for(const x of o.posts||[x0+.1,x1-.1])box(x,.18,z1-.12,.12,ph-.18,.12,pc_,[0,11.4]);
  if(o.rail){const rc=hex(o.rail===1?o.post||'#e8dcc0':o.rail);box((x0+x1)/2,.75,z1-.12,W_,.06,.06,rc,[0,11.4]);for(let x=x0+.2;x<x1-.1;x+=.16){if(o.gap&&Math.abs(x-o.gap)<.5)continue;box(x,.18,z1-.12,.03,.57,.03,rc,[0,11.4])}}
  if(o.roof!==false)slopeAny([x0-.12,ph,z1+.15],[x0-.12,ph+(o.pitch||.45),z0],[1,0,0],W_+.24,{mat:o.mat,col:o.col,rows:3,id:8.5});
  if(o.roof!==false)box((x0+x1)/2,ph-.1,z1+.1,W_+.24,.14,.08,hex(o.fascia||'#e8dcc0'),[0,11.8])}
function chimney(x,z,y0,y1,o={}){const w=o.w||.55,d=w*.85,n=o.stone?Math.round((y1-y0)/.26):Math.round((y1-y0)/.12),st=(y1-y0)/n,sc=hex('#241e1a');
  box(x,y0-.04,z,w+.16,.12,d+.16,hex('#3a3a3e'),[0,19]); // lead flashing where it meets the roof
  const c=o.stone?null:pal3(o.col||'#8a3a2a');
  for(let k=0;k<n;k++){const t=k/n,b=o.stone?mulc(pickc(Cc('stone'),R()),.95):pickc(c,R());box(x,y0+k*st,z,w,st-.01,d,mixc(b,sc,Math.max(0,t-.55)*.7),[0,o.stone?9+k*.05:9.3],o.stone?{b:.03}:undefined)}
  box(x,y1-.02,z,w+.08,.07,d+.08,hex('#5a5450'),[0,9]);box(x,y1+.05,z,w+.2,.1,d+.2,hex('#4a4440'),[0,9]);box(x,y1+.15,z,w+.1,.05,d+.1,hex('#6a645e'),[0,9]); // corbelled cap
  if(o.pipe!==false){tube([[x,y1+.2,z],[x,y1+.46,z]],.1,hex('#8a5a3a'),[0,17],{n:8});tube([[x,y1+.46,z],[x,y1+.5,z]],.125,hex('#6a4430'),[0,17],{n:8});ell(x,y1+.52,z,.1,.03,.1,hex('#14100e'),[0,19],{n:8,k:5})}}
// small things for the yard
const barrel=(x,z,s=1)=>{tube([[x,0,z],[x,.3*s,z],[x,.6*s,z]],[.2*s,.24*s,.2*s],hex('#7a4e2c'),[4,17],{n:12,capc:hex('#5a3a20')});for(const y of[.12,.48])tube([[x,y*s,z],[x,y*s+.04,z]],.235*s,hex('#3a3a3a'),[0,19],{n:12})};
const bush=(x,z,s=1,c='#3f6a30')=>{for(let i=0;i<4;i++)ell(x+rr(-.15,.15)*s,.18*s+rr(0,.1)*s,z+rr(-.1,.1),.22*s,.2*s,.2*s,pickc(pal3(c),R()),[1,16],{n:9,k:7,lump:.5,fq:3,sd:i+x})};
const bench=(x,z,w=1)=>{box(x,.38,z,w,.06,.32,hex('#8a5a34'),[3,17]);box(x,.44,z-.15,w,.3,.05,hex('#8a5a34'),[3,17]);for(const s of[-1,1])box(x+s*(w/2-.08),0,z,.06,.38,.3,hex('#4a3020'),[0,17.4])};
const flag=(x,z,h=3.2)=>{tube([[x,0,z],[x,h,z]],.03,hex('#c8c8c4'),[0,19.4],{n:6});const st=hex('#b8322a'),wh=hex('#f4f0e8'),bl=hex('#1e3a6a');for(let i=0;i<7;i++)box(x+.38,h-.12-i*.07,z,.7,.07,.01,i%2?wh:st,[0,14.3]);box(x+.17,h-.33,z+.006,.3,.25,.01,bl,[0,14.35])};
const sqCarve=(x,z,s,ry=0)=>at(x,0,z,ry,()=>{const sv=G;at(0,0,0,0,()=>mSquatchCarved(),s)});
// a chainsaw Bigfoot: the real model in cedar
function mSquatchCarved(){const o=SQF.slice();SQF.splice(0,3,'#6a4428','#8a5a34','#a8743e');mSquatch(0,'f');SQF.splice(0,3,...o)}

// a plain house or shop shell: walls, gable (z: faces you, x: runs across), roof, chimney. Returns its numbers.
function house(o){const HW=o.HW,D=o.D||3,EH=o.EH||2.4,RH=o.RH||EH+1.6;roofPal(o.roof||['#5c5450','#776a60','#443f40'],o.moss);
  if(o.base)wall(-HW,HW,0,o.base,.02,'stone',o.basec||'#8a857f',{stones:o.stones||['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',body:false});
  wall(-HW,HW,o.base||0,EH,0,o.st||'clap',o.col||'#e8e0cc',{depth:D,logs:o.logs,ends:o.ends,step:o.step,bricks:o.bricks,stones:o.stones2});
  const rm={mat:o.mat,col:o.roofc,trim:o.trim||'#3a2a1e',ov:o.ov,ridge:o.ridge};
  if(o.gable==='z'){wall(-HW,HW,EH,RH,0,o.gst||o.st||'clap',o.gcol||o.col||'#e8e0cc',{tri:1,logs:o.logs,step:o.step});roofGZ(-HW,HW,0,-D,EH,RH,rm)}else roofGX(-HW,HW,0,-D,EH,RH,rm);
  if(o.chim)chimney(o.chim[0],o.chim[1]??-D*.6,EH,RH+.5,{stone:o.chimStone,col:o.chimCol});return{HW,D,EH,RH}}
/* ---------- the buildings ---------- */
const BLD=[];   // [art id, tiles wide, tiles deep, model]
let FAC=null;
// facade style per building: shutters (color), window boxes, lintels over windows, wall lanterns at the door, doormat
const FACS={crs_aframe:{lamp:1,mat:1},crs_saloon:{lamp:1,lintel:'#4a2e1a'},crs_springs:{shut:'#2e5a3a',box:1,lamp:1,mat:1},crs_store:{lintel:'#5a3a22',lamp:1},crs_fs:{shut:'#2e5a3a',lamp:1,lintel:1,mat:1},crs_po:{shut:'#2a4a8a',lamp:1,mat:1},crs_farm:{shut:'#2e5a3a',box:1,lamp:1,mat:1},crs_wood:{shut:'#3a5a3a',box:1,lamp:1},crs_logger:{shut:'#5a2a1e',lamp:1},crs_moss:{shut:'#3a5a2a',box:1,lamp:1},crs_hatch:{shut:'#2e5a3a',lamp:1,lintel:1,mat:1},
 stb_store:{lamp:1,lintel:'#4a3020'},stb_crane:{lamp:1},stb_canoe:{shut:'#a8342a',box:1,lamp:1},
 hv_store:{lamp:1,lintel:1,mat:1},hv_motel:{shut:'#2e6a8a',box:1,lamp:1},
 ck_hatch:{shut:'#5a2a1e',lamp:1,mat:1},ck_depot:{shut:'#3a2a1e',lamp:1,lintel:1},ck_stilts:{shut:'#3a5a3a',lamp:1},
 cg_tavern:{lintel:'#4a4440',lamp:1,mat:1},cg_motel:{shut:'#2c4a34',box:1,lamp:1,mat:1},cg_squatch:{lamp:1,mat:1},cg_ash:{shut:'#4a4a4e',box:1,lamp:1,mat:1},
 tl_lodge:{shut:'#1c3424',box:1,lamp:1,mat:1},tl_cafe:{shut:'#6a3a2a',box:1,lintel:1,lamp:1,mat:1},tl_dairy:{shut:'#a8342a',box:1,lamp:1,mat:1},tl_climber:{shut:'#2a3a5a',lamp:1,mat:1},
 camp_mineral:{lamp:1,mat:1},camp_paradise:{shut:'#3a5a2a',lamp:1,mat:1},crs_gas:{lamp:1},
 stv_gas:{lamp:1,mat:1},stv_grocery:{lintel:'#2a5a3a',lamp:1,mat:1},stv_diner:{lamp:1,mat:1},stv_sheriff:{lintel:'#efe8d6',lamp:1,mat:1},stv_hardware:{lintel:'#efe4cc',lamp:1,mat:1},
 stv_inn:{shut:'#2f4262',box:1,lamp:1,mat:1},stv_museum:{lamp:1,mat:1},stv_lodge:{shut:'#2e3a2e',lamp:1,mat:1},stv_church:{shut:'#3a5a3a',lamp:1,mat:1},
 stv_bungalow:{shut:'#5a3a2a',box:1,lamp:1,mat:1},stv_victorian:{shut:'#6a3a5a',box:1,lamp:1,mat:1},stv_cottage:{shut:'#3a5a3a',box:1,lamp:1,mat:1},stv_surfer:{shut:'#d8782a',lamp:1,mat:1},
 uw_hatch:{shut:'#2e5a3a',lamp:1,mat:1},uw_farm:{shut:'#2a4a8a',box:1,lamp:1,mat:1},uw_barn:{lamp:1},uw_tower:{lamp:1}};
const bld=(id,w,h,fn)=>BLD.push([id,w,h,function(){FAC=FACS[id]||null;try{return fn.apply(this,arguments)}finally{FAC=null}}]);
const SHEET=id=>'b_'+id.split('_')[0];
// Trout Lake detail kit: alpine gables, huckleberries, dairy farm, climbers. Tables, hay, berry bushes, rope, snow guards.
const tlTable=(x,z,c='#5b4a9c')=>{tube([[x,0,z],[x,.55,z]],.04,hex('#3a2a1e'),[3,17],{n:6});ell(x,.6,z,.36,.04,.36,hex('#8a5a34'),[3,17],{n:12,k:5});tube([[x,.6,z],[x,1.25,z]],.025,hex('#3a2a1e'),[0,19],{n:5});for(let i=0;i<8;i++){const a=i/8*6.283,b=(i+1)/8*6.283;T3([x,1.4,z],[x+Math.cos(a)*.6,1.1,z+Math.sin(a)*.6],[x+Math.cos(b)*.6,1.1,z+Math.sin(b)*.6],hex(i%2?c:'#f0ece0'),[0,14.3])}};
const tlBerry=(x,z,s=1)=>{bush(x,z,s,'#3a5a30');for(let i=0;i<7;i++)ell(x+rr(-.25,.25)*s,.22*s+rr(0,.2)*s,z+.12,.05*s,.05*s,.05*s,hex(['#3a2a6a','#5b4a9c'][i%2]),[0,14.6],{n:6,k:5})};
const tlHay=(x,z,n=1)=>{for(let i=0;i<n;i++){box(x+i*.02,i*.34,z,.7,.32,.4,hex('#d8b858'),[3,17]);for(const y of[.1,.22])box(x+i*.02,i*.34+y,z+.205,.7,.025,.01,hex('#a88838'),[0,17])}};
const tlRope=(x,z)=>{for(let i=0;i<4;i++)ell(x,.05+i*.05,z,.22-i*.015,.03,.22-i*.015,hex(i%2?'#d84a3a':'#e8c030'),[0,14.5],{n:12,k:5})};
const tlGuards=(x0,x1,y,z)=>{for(let x=x0;x<=x1;x+=.35)box(x,y,z,.05,.1,.06,hex('#3a3a3e'),[0,19])};
const tlSnowShovel=(x,z)=>{tube([[x,0,z],[x+.05,1.2,z]],.025,hex('#8a5a34'),[3,17],{n:5});box(x,.02,z+.02,.3,.3,.02,hex('#3a6ab8'),[0,14.4])};

// Cougar detail kit: basalt, logs and the mountain's ash. Firewood, torches, antlers, boulders, ash drifts.
const cgWood=(x,z,rows=3,cols=4,len=.55)=>{for(let q=0;q<rows;q++)for(let i=0;i<cols-(q>1?1:0);i++)tube([[x+i*.26+(q>1?.13:0),.13+q*.23,z],[x+i*.26+(q>1?.13:0),.13+q*.23,z+len]],.12,hex(['#5a4030','#6b4e38','#7a5a3a'][(i+q)%3]),[6,17+i*.1],{n:9,capc:hex('#e0b87a')})};
const cgTorch=(x,z,h=1.7)=>{tube([[x,0,z],[x,h,z]],.05,hex('#4a3222'),[4,17],{n:6});ell(x,h+.08,z,.1,.14,.1,hex('#ff8a2a'),[2,23],{n:8,k:6});ell(x,h+.14,z,.06,.12,.06,hex('#ffd060'),[2,23.5],{n:8,k:6});CW.push([x,h-.1,.4,.5,z+.1])};
const cgBoulder=(x,z,r,c='#4a4440')=>ell(x,r*.55,z,r,r*.7,r*.8,hex(c),[5,9.1],{n:10,k:7,lump:.4,fq:2,sd:x*7+z});
const cgAntlers=(x,y,z,s=1)=>{for(const d of[-1,1]){tube([[x,y,z],[x+d*.3*s,y+.2*s,z],[x+d*.5*s,y+.55*s,z],[x+d*.45*s,y+.85*s,z]],.035*s,hex('#e8dcc0'),[0,11.5],{n:5});tube([[x+d*.3*s,y+.2*s,z],[x+d*.4*s,y+.45*s,z]],.025*s,hex('#e8dcc0'),[0,11.5],{n:5})}ell(x,y-.02*s,z,.1*s,.08*s,.05*s,hex('#e8dcc0'),[0,11.5],{n:8,k:5})};
const cgRocker=(x,z)=>{box(x,.0,z,.5,.04,.4,hex('#8a5a34'),[3,17]);box(x,.25,z,.45,.05,.36,hex('#8a5a34'),[3,17]);box(x,.35,z-.18,.45,.4,.04,hex('#8a5a34'),[3,17]);for(const d of[-1,1])box(x+d*.2,0,z,.04,.3,.4,hex('#6a4428'),[3,17])};
const cgAsh=(x,z,w,d,y=.06)=>ell(x,y,z,w,.08,d,hex('#9a968e'),[5,9.1],{n:10,k:4});

// Stevenson detail kit: the brick-and-trim river town. Deeper eaves, cornices, corner quoins, lamps, crates, pickets, dormers.
const stvCornice=(x0,x1,y,z,col='#efe8d6',n)=>{box((x0+x1)/2,y,z+.06,x1-x0+.3,.16,.3,hex(col),[0,11.7]);const m=n||Math.round((x1-x0)/.42);for(let i=0;i<=m;i++)box(x0+(x1-x0)*i/m,y-.2,z+.1,.12,.2,.2,hex(col),[0,11.6])};
const stvQuoins=(x,y0,y1,z,col='#e8dcc0',s=1)=>{for(let y=y0;y<y1-.05;y+=.34){const w=(Math.round((y-y0)/.34)%2?.42:.3);box(x+s*(w-.3)/2*-1,y,z+.04,w,.3,.06,hex(col),[0,11.4])}};
const stvLamp=(x,z,h=1.9)=>{tube([[x,0,z],[x,h,z]],.04,hex('#2a2a2e'),[0,19],{n:6});box(x,0,z,.16,.12,.16,hex('#2a2a2e'),[0,19]);box(x,h,z,.2,.26,.2,hex('#2a2a2e'),[0,19]);box(x,h+.04,z+.001,.14,.18,.14,hex('#f6d890'),[0,14.9]);box(x,h+.28,z,.28,.06,.28,hex('#2a2a2e'),[0,19]);CW.push([x,h+.04,.14,.18,z+.1])};
const stvCrate=(x,z,n=1,c='#9a6a3a')=>{for(let i=0;i<n;i++)box(x,i*.3,z,.42,.28,.42,hex(c),[3,17]);};
const stvPlanter=(x,z,w=.9)=>{box(x,0,z,w,.32,.3,hex('#6a4426'),[3,17]);for(let i=0;i<5;i++)ell(x-w/2+.1+i*(w-.2)/4,.4,z,.12,.12,.12,hex(['#d84a3a','#e8c030','#f0ece0','#d86a9a','#8a4ab8'][i]),[0,14+i*.1],{n:8,k:6});for(let i=0;i<4;i++)ell(x-w/2+.15+i*(w-.3)/3,.34,z+.05,.14,.1,.1,hex('#3f6a30'),[1,16],{n:8,k:6})};
const stvPicket=(x0,x1,z,col='#f8f6f0',h=.55)=>{for(let x=x0;x<=x1+.001;x+=.17){box(x,0,z,.09,h,.03,hex(col),[0,11.3]);T3([x-.045,h,z],[x+.045,h,z],[x,h+.08,z],hex(col),[0,11.3])}box((x0+x1)/2,.14,z-.03,x1-x0,.05,.03,hex(col),[0,11.3]);box((x0+x1)/2,.38,z-.03,x1-x0,.05,.03,hex(col),[0,11.3])};
const stvMailbox=(x,z,c='#2a4a9a')=>{tube([[x,0,z],[x,.8,z]],.03,hex('#5a3a20'),[3,17],{n:5});box(x,.8,z,.3,.22,.2,hex(c),[0,19]);box(x+.16,.9,z,.03,.16,.02,hex('#c8302a'),[0,14.9])};
const stvDormer=(x,y,z,w,col,trim,roofc)=>{wall(x-w/2,x+w/2,y,y+.9,z,'clap',col,{body:false});wall(x-w/2,x+w/2,y+.9,y+1.55,z,'clap',col,{tri:1});roofGZ(x-w/2,x+w/2,z,z-1.0,y+.9,y+1.6,{ov:.14,trim,mat:'shingle'});win(x,y+.12,w*.55,.62,z+.01,{trim:'#f8f6f0',mull:2})};
const stvFinial=(x,y,z,h=.5,c='#e8b830')=>{tube([[x,y,z],[x,y+h,z]],.035,hex(c),[0,19],{n:6});ell(x,y+h+.04,z,.06,.06,.06,hex(c),[0,19.4],{n:8,k:6})};
// Carson / river-valley yard kit: hitch rails, troughs, hanging lanterns, rain barrels, sawhorses, log piles, tires, drums, clotheslines
const crsHitch=(x0,x1,z)=>{for(const x of[x0,(x0+x1)/2,x1])tube([[x,0,z],[x,.95,z]],.06,hex('#5a3a20'),[4,17],{n:6});box((x0+x1)/2,.76,z,x1-x0,.09,.09,hex('#6a4426'),[4,17]);for(const x of[x0+.3,x1-.3])tube([[x,.62,z+.03],[x,.7,z+.03]],.035,hex('#3a3a3e'),[0,19],{n:6})};
const crsTrough=(x,z,w=1.3)=>{box(x,0,z,w,.42,.46,hex('#7a5232'),[4,17]);box(x,.38,z,w-.12,.05,.34,hex('#5a9ab0'),[0,10.5]);for(const d of[-1,1])box(x+d*(w/2-.08),0,z,.1,.5,.5,hex('#5a3a20'),[4,17])};
const crsLantern=(x,y,z)=>{tube([[x,y+.4,z],[x,y+.22,z]],.012,hex('#2a2a2c'),[0,19],{n:4});box(x,y,z,.18,.24,.18,hex('#2a2a2c'),[0,19]);box(x,y+.03,z+.001,.12,.17,.12,hex('#f6d890'),[0,14.9]);box(x,y+.24,z,.24,.04,.24,hex('#2a2a2c'),[0,19]);CW.push([x,y+.03,.12,.17,z+.1])};
const crsRainBarrel=(x,z)=>{barrel(x,z,1.15);tube([[x+.1,1.05,z-.3],[x+.1,.85,z-.12]],.03,hex('#3a3a3e'),[0,19],{n:5});box(x,.55,z+.26,.1,.08,.1,hex('#2a2a2c'),[0,19]);ell(x,.69,z,.2,.03,.2,hex('#5a9ab0'),[0,10.5],{n:10,k:4})};
const crsSawhorse=(x,z)=>{for(const dx of[-.35,.35])for(const dz of[-.12,.12])tube([[x+dx,0,z+dz],[x+dx*.3,.7,z]],.035,hex('#6a4426'),[4,17],{n:5});tube([[x-.5,.72,z],[x+.5,.72,z]],.06,hex('#7a5232'),[4,17],{n:6});tube([[x-.42,.84,z],[x+.42,.84,z]],.09,hex('#a8743e'),[4,17],{n:8,capc:hex('#d8b070')})};
const crsLogs=(x,z,n=4,len=1.5)=>{for(let i=0;i<n;i++){const up=i>1?1:0,zz=z+(up?0:(i?.17:-.17)),yy=.14+up*.24;tube([[x-len/2,yy,zz],[x+len/2,yy,zz]],.14,hex(['#6a4a32','#7a5a3a','#5e4430'][i%3]),[6,17+i*.1],{n:9,capc:hex('#c8a060')})}};
const crsTires=(x,z,n=3)=>{for(let i=0;i<n;i++)tube([[x,i*.17,z],[x,i*.17+.13,z]],.28,hex('#1e1c1c'),[0,19],{n:12,capc:hex('#2a2828')})};
const crsDrum=(x,z,c='#3a5a8a')=>{tube([[x,0,z],[x,.75,z]],.26,hex(c),[0,19],{n:12});for(const y of[.12,.4,.62])tube([[x,y,z],[x,y+.03,z]],.27,hex('#2a2a2e'),[0,19],{n:12})};
const crsLine=(x0,x1,y,z)=>{for(const x of[x0,x1])tube([[x,0,z],[x,y+.1,z]],.04,hex('#6a4426'),[4,17],{n:5});tube([[x0,y,z],[(x0+x1)/2,y-.1,z],[x1,y,z]],.012,hex('#c8c0b0'),[0,11],{n:3});[['#d84a3a',.2],['#f0ece0',.45],['#3a6ab8',.7]].forEach(([c,t])=>box(x0+(x1-x0)*t,y-.5,z,.32,.5,.02,hex(c),[0,11.2]))};
const crsStep=(x,z)=>ell(x,.03,z,.24,.04,.17,hex('#8a857f'),[5,9],{n:8,k:4});


// Cougar: the Lava Rock Tavern. Basalt walls, a roof built up like a cone with lava running down it
bld('cg_tavern',6,4,()=>{const HW=4.0,D=4.4;roofPal(['#3a3634','#4a4440','#2c2826'],'#3a3634');
  wall(-HW,HW,0,3.3,0,'stone','#3a3632',{stones:['#2e2a28','#4a4440','#5e5650'],mortar:'#24201e',depth:D});
  // the roof is a volcano: a broad flared cone in stacked tiers (steeper toward the top), a snowy crater rim with a glowing lava lake, gullies and lava running down the face
  const VW=HW*2+.9,VD=D+.9,vz=-D/2+.2,VY=[3.25,4.45,5.65,6.85,8.05,9.0],VS=[1,.72,.52,.4,.33,.3],VC=['#3d4a38','#4a5240','#6a6258','#8a8680','#e4eaee'];
  for(let k=0;k<5;k++){const w0=VW*VS[k],d0=VD*VS[k],t=1-VS[k+1]/VS[k],h=(VY[k+1]-VY[k])/t;pyr(0,vz,w0,d0,VY[k],h,VC[k],{top:t,id:8.6+k*.05,mat:5,topc:k===4?'#2a2220':VC[k+1]})}
  ell(0,VY[5]-.02,vz,VW*VS[5]*.46,.16,VD*VS[5]*.46,hex('#d8dee2'),[5,9],{n:16,k:4});ell(0,VY[5]+.04,vz,VW*VS[5]*.38,.1,VD*VS[5]*.38,hex('#2a2220'),[5,9],{n:16,k:4});ell(0,VY[5]+.1,vz,VW*VS[5]*.3,.05,VD*VS[5]*.3,hex('#ff7a1a'),[2,23.5],{n:16,k:4});
  for(let i=0;i<5;i++)ell(Math.sin(i*1.9)*.25+i*.05,VY[5]+.45+i*.42,vz+i*.04,.46+i*.1,.38+i*.04,.44+i*.08,hex(['#5e585a','#7a7476','#928c8e','#a8a4a6','#bcb8ba'][i]),[5,24+i*.1],{n:12,k:9,lump:.5,fq:2,sd:i});
  for(const[tx,tz]of[[-3.6,.25],[-2.9,.05],[-1.5,.15],[1.2,.1],[2.6,.2],[3.5,.05],[-.2,.3]]){const ty=3.35+(.5-tz)*.2;tube([[tx,ty,vz+VD/2*.93+tz*.1],[tx,ty+.45,vz+VD/2*.93+tz*.1]],[.16,.01],hex('#22402a'),[1,16],{n:6});tube([[tx,ty+.3,vz+VD/2*.93+tz*.1],[tx,ty+.85,vz+VD/2*.93+tz*.1]],[.12,.01],hex('#2c5232'),[1,16],{n:6})}
  for(const xs of[-3.3,-2.0,-.8,.8,2.0,3.3]){const pts=[];for(let k=0;k<5;k++)pts.push([xs*VS[k]*(1-k*.07),VY[k]+.03,vz+VD/2*VS[k]+.04]);tube(pts,.07,hex('#2e2826'),[5,9.2],{n:5})}
  for(const[xs,sd]of[[-2.6,1],[-.3,2],[1.5,3],[3.0,4]]){const pts=[];for(let k=0;k<5;k++)pts.push([xs*VS[k]*(1-k*.04)+Math.sin(k*1.7+sd)*.12,VY[k]+.05,vz+VD/2*VS[k]+.07]);tube(pts,[.13,.11,.09,.07,.05],hex('#ff6a1a'),[2,23],{n:6});tube(pts.map(p=>[p[0],p[1],p[2]+.03]),.035,hex('#ffc050'),[2,23.5],{n:5})}
  sign('LAVA ROCK TAVERN',0,2.35,5.6,.62,.05,{bg:'#8a2018',ink:'#f3dc8f',trim:'#f0b050'});
  win(-2.3,.95,1.5,1.05,0,{trim:'#5a3a24',glass:'#2c2228'});tube([[-2.8,1.15,.08],[-2.55,1.75,.08],[-2.3,1.2,.08],[-2.05,1.75,.08],[-1.8,1.15,.08]],.04,hex('#ff7a2a'),[2,23.5],{n:5});
  win(2.3,.95,1.5,1.05,0,{trim:'#5a3a24',glass:'#2c2834'});sign('COLD BEER',2.3,1.3,1.2,.3,.08,{bg:'#e8f0f4',ink:'#2a5aa8',trim:null,font:'block'});
  door(0,1.0,2.1,0,'#7a3a22',{port:1,trim:'#5a3a24'});barrel(-3.7,.45,.9);sqCarve(3.7,.4,.62,-.3);
  for(const s of[-1,1]){cgTorch(s*1.3,.8);box(s*(HW-.1),0,.05,.45,3.4,.5,hex('#2a2624'),[5,9.1]);for(let i=0;i<6;i++)ell(s*(HW-.1),.3+i*.55,.35,.26,.16,.1,hex(['#4a4440','#3a3632','#5e5650'][i%3]),[5,9.2],{n:8,k:6})}
  for(const x of[-2.3,2.3])box(x,.62,.14,1.62,.08,.12,hex('#3a2418'),[3,17]);cgWood(-3.2,.9,3,4,.5);cgBoulder(3.2,.9,.3);cgBoulder(3.6,1.0,.18,'#3a3632');cgBoulder(-3.9,1.1,.22);
  box(0,0,.7,2.2,.12,.8,hex('#6a645e'),[5,9]);box(0,.12,.95,1.6,.12,.4,hex('#7a746e'),[5,9]);ell(0,3.0,-D/2+3.6,.01,.01,.01,hex("#e0641e"),[2,23],{n:10,k:6});for(let i=0;i<5;i++)ell(-.8+i*.4,3.3+(i%2)*.1,.4,.1,.12,.08,hex('#ffb040'),[2,23.5],{n:6,k:5});CW.push([0,3.05,1.6,.5,.45])});

// Cougar Motel: two rooms under one long log roof, the carved Bigfoot holding VACANCY
bld('cg_motel',5,3,()=>{const HW=3.4,D=3.2;roofPal(['#2c4a34','#3e5a40','#22382a']);
  wall(-HW,HW,0,2.5,0,'log','#7a5030',{logs:['#8a5a34','#a8743e','#6a4428'],ends:1,depth:D});
  roofGX(-HW,HW,0,-D,2.45,3.9,{ov:.4});
  for(const x of[-1.15,0,1.15])wall(x-.55,x+.55,2.45,3.55,.35,'board','#7a5030',{tri:1});
  for(const x of[-1.15,0,1.15])roofGZ(x-.55,x+.55,.35,-.5,2.45,3.6,{ov:.15});
  sign('COUGAR MOTEL',0,2.55,3.4,.5,.45,{bg:'#2a3a24'});
  for(const[x,n]of[[-1.7,'1'],[1.7,'2']]){door(x+.6,.8,1.9,0,'#2e5a46',{glass:1});win(x-.45,.95,1.05,.85,0,{shut:'#2e4a30',box:1});SG.push([n,x+.6,2.05,.1,.3,.3,'#f3dc8f','slab'])}
  porch(-HW,HW,0,.9,2.1,{posts:[-HW+.1,0,HW-.1],deck:'#7a5638',post:'#8a5a34',fascia:'#6a4428'});
  bench(-.0,.55,.9);sqCarve(-HW+.2,.75,.5,.3);sign('VACANCY',-HW+.15,.95,.7,.24,1.15,{bg:'#f4ecd8',ink:'#b02a22',trim:'#6a4428',font:'block'});
  chimney(2.4,-2.2,2.45,4.6,{stone:1,w:.7});chimney(-2.6,-2.2,2.45,4.4,{stone:1,w:.6});for(const x of[-1.15,0,1.15])cgAntlers(x,2.85,.38,.8);
  for(const x of[-2.5,-.9,.9,2.5])stvLamp(x,.95,1.3);cgRocker(-2.6,.6);cgRocker(1.6,.55);cgWood(2.5,.7,3,4,.5);cgBoulder(-HW-.1,.9,.3);cgBoulder(HW+.2,.8,.25);
  for(let i=0;i<4;i++)box(-1.1+i*.7,0,1.15,.1,.5,.06,hex('#6a4428'),[3,17]);box(-.4,.42,1.15,2.2,.06,.06,hex('#6a4428'),[3,17]);for(const s of[-1,1])stvPlanter(s*3.0,1.15,.7);
  tube([[HW+.55,0,1.3],[HW+.55,3.4,1.3]],.07,hex('#5a3a20'),[4,17],{n:7});sign('TV  WIFI  ICE',HW+.55,2.5,.9,.42,1.45,{bg:'#2a3a24',trim:'#e8c878',font:'block'})});

// Stevenson: the county sheriff. Brick, two stories, a pediment with a star, flag out front
bld('stv_sheriff',8,5,()=>{const HW=5.6,D=6;roofPal(['#4a4440','#5c5450','#3a3634']);
  wall(-HW,HW,.5,4.4,0,'brick','#a8402c',{bricks:['#8a3020','#a8402c','#b85a3a'],mortar:'#d8c8b0',depth:D});wall(-HW,HW,0,.5,.05,'stone','#9a948a',{stones:['#8a857f','#a8a29a','#7a7570'],mortar:'#5c5a56',body:false});
  box(0,4.4,.02,HW*2+.3,.3,.3,hex('#e8e0cc'),[0,11.7]);roofGX(-HW,HW,0,-D,4.4,6.1,{trim:'#efe8d6',ov:.5,mat:'shingle'});for(const s of[-1,1]){wall(s*HW,s*HW,4.4,6.1,-D/2,'plain','#a8402c',{body:false});chimney(s*3.6,-D*.55,4.9,7.3,{col:'#a8402c',w:.7})}box(0,5.3,-D*.55,1.3,1.0,1.0,hex('#efe8d6'),[0,13.5]);pyr(0,-D*.55,1.6,1.3,6.3,1.1,'#2c3a5a',{id:8.5});stvFinial(0,7.4,-D*.55,.6);ell(0,5.8,-D*.55+.52,.3,.3,.04,hex('#f8f4e8'),[0,14.8],{n:14,k:6});CW.push([0,5.55,.5,.5,-D*.55+.55]);
  stvCornice(-HW,HW,4.4,.02);for(const s of[-1,1]){stvQuoins(s*HW,.5,4.4,.02,'#efe8d6',s);stvLamp(s*1.9,.9)}for(const s of[-1,1])for(const x of[2.3,3.3,4.4])box(s*x,2.35,.16,.9,.1,.1,hex('#efe8d6'),[0,11.5]);for(const s of[-1,1])for(const x of[2.6,4.0])for(let b=-2;b<=2;b++)box(s*x+b*.18,.34,.04,.04,.3,.03,hex('#2a2a2e'),[0,19]);
  wall(-1.9,1.9,4.4,5.7,.15,'clap','#efe8d6',{tri:1});trimLine([-2.1,4.38,.25],[0,5.85,.25],'#efe8d6',.09);trimLine([2.1,4.38,.25],[0,5.85,.25],'#efe8d6',.09);ell(0,4.95,.22,.22,.22,.04,hex('#e8b830'),[0,14.8],{n:10,k:6});
  box(0,4.4,-D/2,HW*2-.1,.05,D-.2,hex('#4a4644'),[0,8.4]);for(const s2 of[-1,1])box(s2*4,4.7,-D*.6,.5,.6,.45,hex('#8a8a86'),[0,19]);
  for(const s of[-1,1]){box(s*1.15,.5,.25,.32,3.1,.32,hex('#efe8d6'),[0,11.6]);for(const x of[2.3,3.3,4.4])win(s*x,2.65,.75,1.15,0,{arch:1,mull:2,rows:2,trim:'#efe8d6'});for(const x of[2.6,4.0])win(s*x,.95,1.0,1.05,0,{rows:2,trim:'#efe8d6'})}
  box(0,3.55,.2,2.6,.5,.06,hex('#1e2a4a'),[0,11.5]);SG.push(['SHERIFF',0,3.55,.28,2.4,.5,'#f3dc8f','slab']);
  win(0,2.65,1.2,.75,0,{trim:'#efe8d6',arch:1});door(0,1.4,2.2,0,'#5a3a24',{double:1,trim:'#efe8d6',y0:.3});box(0,0,.55,2.2,.3,.9,hex('#a8a29a'),[0,9]);
  for(const s of[-1,1])ell(s*.95,2.15,.1,.1,.13,.08,hex('#2a4a9a'),[0,14.1],{n:8,k:6});flag(-HW-.4,.4,4.6)});

// Stevenson: Gorge Grocery. Brick and glass, a curved roof, a striped awning over the fruit bins
bld('stv_grocery',6,4,()=>{const HW=4.2,D=4.6;
  wall(-HW,HW,0,2.7,0,'brick','#c8a070',{bricks:['#b08860','#c8a070','#d8b488'],mortar:'#efe4cc',depth:D});
  for(let i=0;i<14;i++){const a0=i/14*Math.PI,a1=(i+1)/14*Math.PI,R0=HW+.15,yb=2.7;Q([-Math.cos(a0)*R0,yb+Math.sin(a0)*.9,.12],[-Math.cos(a1)*R0,yb+Math.sin(a1)*.9,.12],[-Math.cos(a1)*R0,yb+Math.sin(a1)*.9,-D-.1],[-Math.cos(a0)*R0,yb+Math.sin(a0)*.9,-D-.1],hex(i%2?'#4a5a7a':'#56688a'),[0,8.4])}
  wall(-HW,HW,2.7,3.55,.02,'plain','#4a5a7a',{shape:y=>HW*Math.sqrt(Math.max(0,1-Math.pow((y-2.7)/.88,2))),id:13.4});
  sign('GORGE GROCERY',0,2.85,4.4,.6,.12,{bg:'#2a5a3a',trim:'#e8d8a8'});for(const s of[-1,1])ell(s*2.45,3.15,.2,.2,.2,.15,hex('#d83a2a'),[0,14.2],{n:10,k:8});
  for(const s of[-1,1]){win(s*2.4,.75,2.4,1.45,0,{mull:3,trim:'#e8e0cc',glass:'#5a7a84',awn:['#2e6a3e','#f4f0e4']});
    for(let i=0;i<2;i++){const bx_=s*(1.8+i*1.2);box(bx_,0,.45,1.0,.45,.55,hex('#8a5a34'),[3,17]);for(let k=0;k<9;k++)ell(bx_-.35+(k%3)*.35,.5,.3+Math.floor(k/3)*.16,.12,.11,.11,hex(i?['#d83a2a','#e8c030','#d86a2a'][k%3]:['#6aa83a','#e8c030','#d83a2a'][k%3]),[0,14+k*.05],{n:8,k:6})}
    sign(s<0?'RIBEYE  PIE $10':'APPLES  ICE COLD',s*2.4,1.75,2.0,.3,.08,{bg:'#f4ecd8',ink:'#b02a22',trim:null,font:'block'})}
  door(0,1.3,2.1,0,'#8fb4bc',{double:1,trim:'#e8e0cc',glass:1});stvCornice(-HW,HW,2.7,0,'#efe4cc');for(const s of[-1,1]){tube([[s*1.2,4.0,-2.2],[s*1.2,4.6,-2.2]],.14,hex('#8a8a86'),[0,19],{n:8});ell(s*1.2,4.7,-2.2,.2,.1,.2,hex('#8a8a86'),[0,19],{n:8,k:5})}stvCrate(-3.7,.7,2,'#c8a060');stvCrate(3.1,.75,1);stvLamp(-HW-.2,.6,2.3);box(HW-.25,0,.35,0,.35,.6,.9,.5,hex('#dde8ee'),[0,14.5]);SG.push(['ICE',HW-.25,.55,.62,.5,.2,'#2a5aa8','block'])});

// Stevenson: the Riverside Diner. A chrome railcar with a red stripe, the big sign on a brick base behind
bld('stv_diner',5,4,()=>{const HW=3.4,D=3.6;
  box(0,0,-D-.6,2.4,3.2,1.4,hex('#a8402c'),[0,13.6]);wall(-1.2,1.2,1.5,3.2,-D+.12,'brick','#a8402c',{bricks:['#8a3020','#a8402c','#b85a3a'],mortar:'#d8c8b0',body:false});
  for(const x of[-.35,.35])box(x,3.2,-D-.1,.15,.7,.15,hex('#5a5a5e'),[0,19]);box(0,3.75,-D,3.9,1.05,.12,hex('#e8e4dc'),[0,11.6]);box(0,3.83,-D+.07,3.7,.9,.06,hex('#1e3a6a'),[0,11.5]);SG.push(['RIVERSIDE DINER',0,3.85,-D+.15,3.4,.85,'#f3dc8f','slab']);
  T3([2.05,3.95,-D+.1],[2.05,4.6,-D+.1],[2.6,4.27,-D+.1],hex('#d83a2a'),[0,14.7]);
  for(let i=0;i<16;i++){const a0=i/16*Math.PI,a1=(i+1)/16*Math.PI,r=1.25;Q([-HW,1.45+Math.sin(a0)*r*.55-.3,-Math.cos(a0)*r-D/2+.5],[HW,1.45+Math.sin(a0)*r*.55-.3,-Math.cos(a0)*r-D/2+.5],[HW,1.45+Math.sin(a1)*r*.55-.3,-Math.cos(a1)*r-D/2+.5],[-HW,1.45+Math.sin(a1)*r*.55-.3,-Math.cos(a1)*r-D/2+.5],hex(i%3?'#c8ccd0':'#b4b8bc'),[0,8.2])}
  wall(-HW,HW,.25,1.95,.25,'metal','#c4c8cc',{depth:2.4});box(0,.25,.32,HW*2,.12,.04,hex('#c8302a'),[0,14.9]);box(0,1.0,.32,HW*2,.06,.04,hex('#c8302a'),[0,14.9]);box(0,1.9,.32,HW*2,.06,.04,hex('#2a4a8a'),[0,14.95]);
  for(const x of[-2.7,-1.8,1.8,2.7])win(x,1.1,.7,.6,.25,{trim:'#e8ecee',mull:1,sill:false,glass:'#6a8a94'});door(0,.85,1.65,.25,'#c8302a',{glass:1,trim:'#e8ecee',y0:.25});
  box(0,0,.25,HW*2-.2,.25,.2,hex('#3a3a3e'),[0,19.8]);for(const x of[-2.2,-.8,.8,2.2]){tube([[x,1.75,-D/2+.5],[x,2.15,-D/2+.5]],.1,hex('#8a8c90'),[0,19],{n:8});ell(x,2.2,-D/2+.5,.18,.07,.18,hex('#a8acb0'),[0,19.2],{n:8,k:5})}stvPlanter(-HW+.5,.7,.9);stvPlanter(HW-.5,.7,.9);stvLamp(-1.2,.7,2.0);stvLamp(1.2,.7,2.0);box(0,.25,.6,1.4,.08,.7,hex('#8a8478'),[0,9])});

// Carson: an A-frame. Roof to the ground, a deck with a rail, a window up in the peak
bld('crs_aframe',4,3,()=>{const HW=2.6,D=3.6;roofPal(['#2c4a30','#3e5e3a','#22382a']);
  wall(-HW+.15,HW-.15,0,4.4,-.2,'board','#a8703c',{tri:1,step:.3});
  roofGZ(-HW+.15,HW-.15,-.2,-D,0,4.4,{ov:.35,trim:'#5a3a22',bw:.09});
  win(0,2.5,1.1,1.0,-.12,{rows:2,trim:'#e8dcc0'});T3([-.6,3.55,-.12],[.6,3.55,-.12],[0,4.05,-.12],hex('#4e6870'),[0,10.5]);
  box(0,2.25,.25,2.6,.08,.75,hex('#7a5030'),[3,17]);box(0,2.6,.6,2.6,.05,.05,hex('#5a3a22'),[0,11.4]);for(let x=-1.2;x<=1.25;x+=.2)box(x,2.33,.6,.03,.27,.03,hex('#5a3a22'),[0,11.4]);
  win(-.85,.85,.75,.85,-.12,{trim:'#e8dcc0'});win(.85,.85,.75,.85,-.12,{trim:'#e8dcc0'});door(0,.75,1.8,-.12,'#e07a2a',{trim:'#e8dcc0'});cgWood(-3.5,.3,3,3,.5);cgTorch(1.9,1.1);cgTorch(-1.9,1.1);stvPlanter(-1.2,1.0,.8);stvPlanter(1.2,1.0,.8);cgBoulder(3.0,.7,.4);cgRocker(2.2,.8);crsStep(0,1.1);crsStep(.1,1.5)});

// Cougar: the Bigfoot believer's cabin. Dark logs, a footprint on the gable, a dish and a telescope
bld('cg_squatch',3,2,()=>{const{HW,D}=house({HW:2.0,D:2.4,EH:2.1,RH:3.3,st:'log',col:'#5a3e28',logs:['#4a3220','#5e4230','#3e2a1a'],ends:1,gable:'z',gst:'board',gcol:'#4a3220',roof:['#22382a','#2c4a34','#1c2e22']});
  ell(0,2.65,.06,.22,.3,.03,hex('#f0e6c8'),[0,14.5],{n:12,k:6});for(let k=0;k<5;k++)ell(-.16+k*.08,2.98+Math.abs(k-2)*-.02,.06,.04,.05,.03,hex('#f0e6c8'),[0,14.5],{n:6,k:5});
  win(-1.15,.9,.75,.75,.05,{trim:'#e8dcc0'});win(1.15,.9,.75,.75,.05,{trim:'#e8dcc0'});door(0,.75,1.7,.05,'#3a5a3a',{trim:'#e8dcc0'});
  sign('I BELIEVE',1.15,.45,.7,.24,.18,{bg:'#f4ecd8',ink:'#2a1a10',trim:'#4a3220',font:'block'});
  tube([[-HW-.2,0,-.3],[-HW-.2,3.6,-.3]],.04,hex('#8a8c8e'),[0,19.4],{n:6});at(-HW-.2,3.7,-.3,.5,()=>{ell(0,0,0,.38,.38,.08,hex('#d8dcdc'),[0,19.2],{n:14,k:6,cut:0});tube([[0,0,.05],[0,0,.3]],.02,hex('#5a5a5a'),[0,19],{n:5})},1,0,-.6);
  for(const s of[-1,0,1])tube([[-HW-.6,0,.6],[-HW-.6+s*.25,.0,.6+(s?0:.3)]].map((q,i)=>i?[q[0],0,q[2]]:[-HW-.6,.95,.6]),.02,hex('#3a3a3a'),[0,19],{n:5});tube([[-HW-.75,1.0,.5],[-HW-.35,1.3,.75]],.09,hex('#3a3a40'),[0,19.1],{n:8});
  chimney(1.0,-1.5,2.1,4.3,{stone:1,w:.6});
  for(let i=0;i<3;i++)ell(HW+.55+i*.0,.03,.7+i*.45,.12,.02,.2,hex('#3a2a1e'),[5,9.1],{n:8,k:4});stvLamp(-.75,.5,1.6);cgWood(HW+.2,-.4,3,3,.5);cgBoulder(-1.6,.8,.22);
  box(1.8,.0,.9,.9,.1,.5,hex('#8a5a34'),[3,17]);stvMailbox(-HW+.1,1.3,'#3a3a40');for(const x of[-1.3,1.3]){tube([[x,2.4,.05],[x,2.7,.05]],.03,hex('#2a2a2a'),[0,19],{n:5});}
  box(HW+.6,.95,1.0,.6,.45,.06,hex('#f4ecd8'),[0,11.5]);tube([[HW+.6,0,1.0],[HW+.6,.95,1.0]],.04,hex('#5a3a20'),[4,17],{n:6});SG.push(['SQUATCH XING',HW+.6,.98,1.06,.54,.36,'#2a1a10','block']);});

// Cougar: the ash house. Gray with the mountain's ash on it still, and the date on a post
bld('cg_ash',3,2,()=>{house({HW:1.9,D:2.4,EH:1.9,RH:3.0,st:'clap',col:['#7a7874','#8e8c88','#a09e9a'],roof:['#6a6866','#7e7c78','#5a5856'],chim:[1.0,-1.2],chimCol:'#6a6866'});
  win(-1.05,.85,.7,.7,0,{trim:'#c8c4bc'});win(1.05,.85,.7,.7,0,{trim:'#c8c4bc'});door(0,.7,1.6,0,'#a85a2a',{trim:'#c8c4bc'});
  for(let i=0;i<9;i++)ell(rr(-2.2,2.2),.0,rr(.2,1.3),rr(.3,.6),.02,rr(.2,.4),hex('#8e8a84'),[5,9.1],{n:10,k:4});
  tube([[-2.4,0,.7],[-2.4,1.0,.7]],.05,hex('#5a4a3a'),[4,17],{n:6});sign('5.18.80',-2.4,.95,.9,.3,.75,{bg:'#f4ecd8',ink:'#2a2420',trim:'#5a4a3a',font:'block'});
  for(const x of[-1.05,1.05]){box(x-.45,.85,.07,.22,.7,.04,hex('#6a6866'),[4,11.3]);box(x+.45,.85,.07,.22,.7,.04,hex('#6a6866'),[4,11.3])}
  box(0,0,.5,1.8,.12,.8,hex('#8a8680'),[5,9]);for(const s of[-1,1])box(s*.9,.12,.55,.08,.7,.08,hex('#7a7874'),[0,11.4]);
  stvFinial(0,3.05,-.2,.4,'#8a8680');chimney(-.9,-1.0,1.9,3.5,{col:'#6a6866',w:.5});for(let i=0;i<4;i++)ell(-.9+i*.04,3.7+i*.34,-1.0,.22+i*.06,.17+i*.04,.2,hex('#9a968e'),[5,24+i*.1],{n:8,k:6});
  cgAsh(-1.2,.9,.9,.4);cgAsh(1.4,1.0,.7,.3);cgAsh(0,.15,1.6,.15,.12);cgAsh(.3,-.2,1.2,.5,2.0);
  tube([[2.1,0,.5],[2.1,.45,.5]],.2,hex('#6a645e'),[4,17],{n:10,capc:hex('#4a4440')});box(2.5,0,.4,.04,1.0,.04,hex('#5a4a3a'),[4,17]);box(2.5,.98,.4,.22,.2,.04,hex('#5a5a5e'),[0,19]);
  stvLamp(1.6,1.0,1.5);cgBoulder(-1.9,1.0,.2,'#6a6866');for(const x of[-1.4,.2])ell(x,.2,1.1,.22,.2,.2,hex('#8a8a78'),[1,16],{n:8,k:6});
  box(1.45,0,.9,.22,.5,.2,hex('#e8dcc0'),[0,13.4]);SG.push(['ASH',1.45,.12,1.02,.18,.2,'#2a2420','block'])});

// Trout Lake: the Mt. Adams Lodge. A tall steep gable, logs over fieldstone, a balcony, crossed skis
bld('tl_lodge',5,3,()=>{const HW=3.1,D=3.6;roofPal(['#1c3424','#2a4a32','#142a1c']);
  wall(-HW,HW,0,1.5,.02,'stone','#8a857f',{stones:['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',depth:D});wall(-HW,HW,1.5,2.3,0,'log','#6a4428',{logs:['#5e3c22','#7a5030','#4a2e1a'],ends:1,body:false});
  wall(-HW,HW,2.3,5.6,0,'board','#5e3c22',{tri:1});roofGZ(-HW,HW,0,-D,2.3,5.6,{ov:.5,trim:'#2a1a10',bw:.1});
  box(0,2.95,.35,2.6,.08,.7,hex('#5e3c22'),[3,17]);box(0,3.3,.68,2.6,.05,.05,hex('#3a2414'),[0,11.4]);for(let x=-1.2;x<=1.25;x+=.16)box(x,3.03,.68,.03,.27,.03,hex('#3a2414'),[0,11.4]);
  win(0,3.35,.9,.7,0,{trim:'#e8dcc0'});for(const s of[-1,1])tube([[s*.5,4.25,.08],[-s*.5,5.0,.08]],.035,hex(s<0?'#e8e8e8':'#d0d0d0'),[0,19.1],{n:5});
  sign('MT. ADAMS LODGE',0,2.42,3.4,.48,.06,{bg:'#3a2414'});
  win(-1.9,.6,1.0,1.0,0,{trim:'#e8dcc0',shut:'#8a2a22'});win(1.9,.6,1.0,1.0,0,{trim:'#e8dcc0',shut:'#8a2a22'});door(0,.85,1.75,0,'#b03a2a',{trim:'#e8dcc0',arch:1});
  for(let i=0;i<5;i++){const x=-2.95+i*.12;tube([[x,0,.35],[x+.12,1.9,.25]],.035,hex(['#d84a3a','#e8c030','#3a6ab8','#d84a3a','#2a8a5a'][i]),[0,14+i*.1],{n:5})}
  const fc=['#3a6ab8','#f0f0f0','#d84a3a','#2a8a3a','#e8c030'];for(let i=0;i<8;i++)box(1.1+i*.22,1.55-Math.sin(i/7*3.14)*.15,.12,.18,.2,.01,hex(fc[i%5]),[0,14.2+i*.05]);
  for(const x of[2.4,2.75])tube([[x,.2,.4],[x+.001,.2,.75]],.18,hex('#7a5030'),[6,17],{n:10,capc:hex('#e0b87a')});
  chimney(2.2,-2.0,3.0,6.2,{stone:1,w:.8});chimney(-2.4,-2.6,2.8,5.4,{stone:1,w:.6});
  for(const s of[-1,1]){stvLamp(s*.95,.7,1.9);tlGuards(s*.4,s*(HW+.3),2.2,.75);box(s*2.6,.2,.9,1.2,.1,.5,hex('#7a5030'),[3,17]);box(s*2.6,.5,1.12,1.2,.4,.06,hex('#7a5030'),[3,17])}
  box(0,0,.7,2.0,.12,.6,hex('#8a8478'),[0,9]);box(0,.12,.95,1.5,.12,.3,hex('#9a948a'),[0,9]);cgWood(-3.4,.5,3,4,.5);tlSnowShovel(1.5,.5);tlBerry(-3.3,1.3,.9);tlBerry(3.4,1.4,.9);
  for(let i=0;i<4;i++)tube([[-1.1+i*.2,.0,.6],[-1.05+i*.2,1.55,.5]],.03,hex(['#d84a3a','#3a6ab8','#e8c030','#2a8a5a'][i]),[0,14+i*.1],{n:5});stvFinial(0,5.65,-.3,.7,'#8a2a22');cgAntlers(0,4.6,.1,.9)});

// Trout Lake: the Huckleberry Cafe. A steep gable with a huckleberry on top, cream and purple, lights along the eave
bld('tl_cafe',6,4,()=>{const HW=4.0,D=4.2;
  house({HW,D,EH:2.5,RH:5.4,base:.9,st:'clap',col:'#efe6d2',gable:'z',gst:'board',gcol:'#7a4a2a',roof:['#4a2e1c','#5e3c24','#3a2414'],trim:'#3a2414'});
  ell(0,5.75,.0,.42,.4,.42,hex('#3a2a6a'),[0,14.6],{n:14,k:10});ell(-.1,5.95,.3,.08,.06,.06,hex('#8a7ab8'),[0,14.65],{n:8,k:6});for(const s of[-1,1])ell(s*.45,5.95,0,.32,.08,.14,hex('#3a8a3a'),[1,14.7],{n:10,k:6});
  sign('HUCKLEBERRY CAFE',0,2.6,4.6,.55,.1,{bg:'#5b4a9c',trim:'#f3dc8f'});win(0,3.6,1.0,.8,0,{trim:'#efe6d2',shut:'#5b4a9c'});
  for(let i=0;i<17;i++)ell(-3.9+i*.49,2.45-Math.sin(i/16*3.14)*.12,.3,.06,.06,.06,hex(['#ffe08a','#d86a9a','#f0f0f0','#8a7ab8'][i%4]),[2,23.1],{n:6,k:5});
  win(-2.5,1.0,1.6,1.1,0,{trim:'#5b4a9c',mull:3});win(2.5,1.0,1.6,1.1,0,{trim:'#5b4a9c',mull:3});door(0,1.0,2.0,0,'#5b4a9c',{glass:1});
  at(3.4,0,.7,0,()=>{for(const s of[-1,1])Q([-.35,0,s*.18],[.35,0,s*.18],[.3,.9,0],[-.3,.9,0],hex('#2a2422'),[0,11.5])});SG.push(['PIE $5',3.4,.35,.85,.55,.42,'#f4ecd8','block']);
  chimney(2.6,-2.4,2.5,6.0,{col:'#8a3a2a',w:.7});tlGuards(-HW-.2,HW+.2,2.35,.9);stvFinial(-3.2,3.4,.2,.0);
  for(const x of[-3.6,3.9])tlTable(x,1.2);for(const s of[-1,1]){tlBerry(s*1.7,.8,1.0);stvLamp(s*1.3,.8,1.7);stvPlanter(s*3.1,.85,.8)}
  for(const x of[-2.5,2.5])box(x,.68,.14,1.7,.1,.14,hex('#3a2414'),[3,17]);box(0,0,.7,2.0,.12,.8,hex('#8a8478'),[0,9]);bench(-.0,1.4,1.2);cgWood(-HW+.1,-.2,2,3,.4);
  for(let i=0;i<5;i++)ell(-1.0+i*.5,3.0+(i%2)*.1,.35,.1,.1,.1,hex(['#5b4a9c','#3a2a6a'][i%2]),[0,14.5],{n:8,k:6})});

// Trout Lake: the dairy farmhouse. A cow-spotted gable, milk cans by the door
bld('tl_dairy',3,2,()=>{house({HW:2.0,D:2.4,EH:1.9,RH:3.4,st:'clap',col:'#f0ebe0',gable:'z',gst:'plain',gcol:'#f4f0e8',roof:['#5a3420','#6e4228','#4a2a18'],trim:'#4a2a18'});
  for(const[x,y,a,b]of[[-.45,2.45,.32,.22],[.3,2.6,.22,.18],[.1,2.15,.18,.13],[-.05,2.95,.15,.1]])ell(x,y,.03,a,b,.02,hex('#1e1a18'),[0,14.3],{n:10,k:5});
  win(-1.15,.85,.7,.7,0,{trim:'#a83a2a',box:1});win(1.15,.85,.7,.7,0,{trim:'#a83a2a',box:1});door(0,.7,1.6,0,'#a83a2a');
  for(const x of[-.75,-.55])tube([[x,0,.6],[x,.4,.6],[x,.48,.6]],[.12,.12,.06],hex('#c8ccd0'),[0,19.2],{n:10});
  chimney(1.0,-1.6,1.9,3.6,{col:'#8a3a2a',w:.5});stvFinial(0,3.45,.0,.5,'#3a3a3e');ell(.12,4.0,0,.22,.14,.04,hex('#c8302a'),[0,14.8],{n:8,k:6});
  stvMailbox(-2.4,1.5,'#a83a2a');stvLamp(-.55,.7,1.6);
  for(const x of[-1.15,1.15])stvPlanter(x,.9,.7);box(0,0,.5,1.4,.1,.5,hex('#8a8478'),[0,9]);ell(-1.6,.06,1.4,.4,.04,.3,hex('#9aa860'),[1,16],{n:8,k:4});
  box(.0,1.2,-2.0,.0,.0,.0,hex('#f4f0e8'),[0,11.2])});

// Trout Lake: the climber's cabin. Holds bolted on the wall, ice axes, prayer flags on the eaves
bld('tl_climber',3,2,()=>{house({HW:1.9,D:2.4,EH:1.4,RH:3.9,st:'stone',col:'#8a857f',stones2:['#7d7a78','#99938c','#5c5a5e'],gable:'z',gst:'board',gcol:'#7a5030',roof:['#2a3a5a','#3a4a6a','#202a44'],trim:'#2a3a5a'});
  win(0,2.4,.8,.55,0,{trim:'#e8dcc0'});box(0,2.1,.25,1.6,.06,.5,hex('#5a3a22'),[3,17]);
  win(-.95,.65,.65,.65,0,{trim:'#e8dcc0'});door(.55,.7,1.6,0,'#2e6a8a');
  for(let i=0;i<11;i++)ell(rr(1.1,1.8),rr(.3,2.0),.1,.06,.05,.04,hex(['#d84a3a','#e8c030','#3a8ad8','#2aa85a','#d86a9a'][i%5]),[0,14.4+i*.03],{n:6,k:5});
  const fc=['#3a6ab8','#f0f0f0','#d84a3a','#2a8a3a','#e8c030'];for(let i=0;i<9;i++)box(-1.8+i*.45,1.45-Math.sin(i/8*3.14)*.12,.28,.3,.26,.01,hex(fc[i%5]),[0,14.2+i*.05]);
  for(const x of[-1.75,-1.6])tube([[x,0,.4],[x+.05,.9,.35]],.025,hex('#d84a3a'),[0,19],{n:5});
  chimney(-1.0,-1.2,1.4,4.3,{stone:1,w:.5});tlRope(-1.4,.8);tlRope(-1.2,.95);cgBoulder(2.2,.9,.4,'#6a645e');cgBoulder(2.6,1.0,.25);
  for(let i=0;i<6;i++)ell(2.05+rr(-.2,.2),.2+rr(0,.5),1.15,.045,.035,.03,hex(['#d84a3a','#e8c030','#3a8ad8'][i%3]),[0,14.4],{n:6,k:5});
  box(-.4,.0,1.1,1.0,.16,.7,hex('#2e6a8a'),[3,17]);box(-.4,.16,1.1,1.02,.03,.72,hex('#e8c030'),[0,14.5]);stvLamp(.1,.6,1.6);stvMailbox(1.7,1.5,'#2e6a8a');tlSnowShovel(1.3,.55);cgWood(1.55,-.3,2,3,.4);
  for(let i=0;i<3;i++)tube([[.95+i*.07,.55,.2],[1.0+i*.07,1.3,.15]],.02,hex('#c8ccd0'),[0,19],{n:5})});

// Camp hosts: each campground's host lives a little differently
bld('camp_beaver',3,2,()=>{// a silver travel trailer with a striped awning
  const L=3.2;for(let i=0;i<18;i++){const a0=i/18*Math.PI,a1=(i+1)/18*Math.PI,r=.9;Q([-L/2,.4+Math.sin(a0)*r*1.0,-1.1-Math.cos(a0)*r],[L/2,.4+Math.sin(a0)*r*1.0,-1.1-Math.cos(a0)*r],[L/2,.4+Math.sin(a1)*r,-1.1-Math.cos(a1)*r],[-L/2,.4+Math.sin(a1)*r,-1.1-Math.cos(a1)*r],hex(i%2?'#c8ccd0':'#b8bcc0'),[0,8.2])}
  wall(-L/2,L/2,.4,1.25,-.2,'metal','#c4c8cc',{depth:1.6});for(const s of[-1,1])ell(s*L/2,.95,-1.1,.6,.6,.9,hex('#c4c8cc'),[0,13.3],{n:12,k:8});
  win(-.8,.8,.7,.4,-.18,{trim:'#e8ecee',sill:false});door(.4,.6,1.15,-.18,'#c8ccd0',{y0:.3,trim:'#e8ecee'});for(const x of[-.9,.9])wheel(x,.3,.0,.3,.25);
  for(let i=0;i<8;i++){const xa=-1.5+i*.375;Q([xa,1.55,-.15],[xa+.375,1.55,-.15],[xa+.375,1.3,.7],[xa,1.3,.7],hex(i%2?'#f4f0e4':'#2e6a3e'),[0,14.6])}
  for(const s of[-1,1])tube([[s*1.6,1.6,-.5],[s*1.6,2.3,-.5]],.04,hex('#5a4a3a'),[4,17],{n:6});sign('CAMP HOST',0,2.15,2.4,.45,-.48,{bg:'#2a3a24'})});
bld('camp_mineral',3,2,()=>{house({HW:1.9,D:2.4,EH:1.7,RH:2.7,st:'stone',col:'#8a857f',stones2:['#7d7a78','#99938c','#5c5a5e'],roof:['#5a4a34','#4a5a34','#3e3a28'],moss:'#5a7a34',chim:[1.2,-1.1],chimStone:1});
  sign('CAMP HOST',0,1.85,2.1,.42,.48,{bg:'#3a2414'});win(-1.05,.75,.7,.65,0,{trim:'#e8dcc0'});win(1.05,.75,.7,.65,0,{trim:'#e8dcc0'});door(0,.7,1.55,0,'#2e5a3a')});
bld('camp_panther',3,2,()=>{// a canvas wall tent with bunting and a stovepipe
  const HW=1.7,D=2.6,cv=['#d8ccb0','#e8dcc0','#c8bca0'];wall(-HW,HW,0,1.3,0,'plain',cv,{depth:D,id:13.5});wall(-HW,HW,1.3,2.5,0,'plain',cv,{tri:1,id:13.5});
  for(const s of[-1,1])Q([s*(HW+.15),1.2,.1],[s*(HW+.15),1.2,-D],[0,2.55,-D],[0,2.55,.1],hex(cv[1]),[5,8.3]);
  Q([-.45,0,.03],[.45,0,.03],[.2,1.5,.03],[-.2,1.5,.03],hex('#5a4a34'),[0,13.6]);Q([-.45,0,.05],[0,0,.05],[0,1.5,.05],[-.2,1.5,.05],hex('#efe4c8'),[0,13.7]);
  for(let i=0;i<9;i++)T3([-1.7+i*.38,1.35,.12],[-1.52+i*.38,1.35,.12],[-1.61+i*.38,1.1,.12],hex(['#d84a3a','#e8c030','#3a6ab8','#2a8a3a'][i%4]),[0,14.2+i*.03]);
  tube([[.9,1.6,-1.0],[.9,2.9,-1.0]],.07,hex('#3a3a3a'),[0,19],{n:8});sign('CAMP HOST',0,2.55,1.8,.38,.15,{bg:'#3a2414'});tube([[0,2.5,.1],[0,3.0,.1]],.03,hex('#5a4a34'),[4,17],{n:5});
  ell(-1.1,.25,.5,.22,.25,.2,hex('#2a6a3a'),[0,14.1]);ell(1.2,.25,.5,.22,.25,.2,hex('#d86a2a'),[0,14.15])});
bld('camp_paradise',3,2,()=>{house({HW:1.9,D:2.4,EH:1.8,RH:2.9,st:'log',col:'#6a4428',logs:['#5e3c22','#7a5030','#4a2e1a'],ends:1,roof:['#3a5a2a','#4a6a34','#2e4a22'],moss:'#6a8a3a'});
  for(let i=0;i<12;i++)ell(rr(-2,2),rr(2.0,2.7),rr(-1.6,.2),rr(.15,.3),.06,rr(.12,.25),hex(['#6a9a3a','#4a7a2a'][i%2]),[1,8.6],{n:8,k:5});
  tube([[.9,2.2,-.8],[.9,3.3,-.8]],.07,hex('#3a3a3a'),[0,19],{n:8});sign('CAMP HOST',0,1.9,2.1,.42,.45,{bg:'#3a2414'});
  for(const s of[-1,1]){tube([[0,2.55,.5],[s*.25,2.7,.5],[s*.45,2.85,.5]],.03,hex('#e8dcc0'),[0,14.5],{n:5});tube([[s*.25,2.7,.5],[s*.32,2.95,.5]],.025,hex('#e8dcc0'),[0,14.5],{n:5})}
  win(-1.05,.8,.7,.65,0,{trim:'#e8dcc0'});win(1.05,.8,.7,.65,0,{trim:'#e8dcc0'});door(0,.7,1.6,0,'#4a2e1a');cStack(-1.9,.3,2,3,.5)});
bld('camp_homevalley',3,2,()=>{// a school bus with a stovepipe, painted over and lived in
  const yl=hex('#e8a820'),L=3.4;rbox(0,1.05,-.6,L,1.3,1.4,.2,yl,[0,13.2]);rbox(0,1.72,-.6,L-.1,.12,1.3,.1,hex('#f0f0e8'),[0,8.3]);
  rbox(L/2+.25,.75,-.6,.6,.7,1.3,.12,yl,[0,13.2]);box(L/2+.58,.5,-.6,.06,.2,1.3,hex('#2a2a2a'),[0,19]);box(0,.38,.12,L,.08,.02,hex('#2a2a2a'),[0,19.8]);
  for(let i=0;i<5;i++)win(-1.35+i*.55,1.15,.42,.4,.1,{trim:'#2a2a2a',sill:false,mull:1});door(1.35,.5,1.0,.1,'#e8a820',{y0:.4,glass:1,trim:'#2a2a2a'});
  for(const x of[-1.1,1.2])wheel(x,.35,.12,.35,.25);tube([[-1.0,1.8,-.8],[-1.0,2.5,-.8]],.06,hex('#3a3a3a'),[0,19],{n:8});
  for(const s of[-1,1])tube([[s*1.4,1.75,-.3],[s*1.4,2.25,-.3]],.04,hex('#5a4a3a'),[4,17],{n:6});sign('CAMP HOST',0,2.15,2.4,.42,-.28,{bg:'#3a2414'});ell(-2,.25,.6,.22,.25,.2,hex('#d86a2a'),[0,14.15])});


// Stevenson: the gas station. A tall GAS tower with a fish on top, red stripes, a garage bay with the truck in it
bld('stv_gas',5,4,()=>{const HW=3.4,D=3.6;wall(-HW,HW,0,2.3,0,'plain','#f2ede0',{depth:D});box(0,2.3,-D/2,HW*2+.2,.08,D+.1,hex('#8a8a86'),[0,8.4]);
  for(let i=0;i<3;i++)box(0,2.3+i*.16,.05,HW*2+.3,.1,.12,hex(i%2?'#f4f0e8':'#c8302a'),[0,11.7+i*.01]);
  box(-.9,2.3,-.4,1.0,3.1,1.0,hex('#f2ede0'),[0,13.8]);for(let i=0;i<3;i++)box(-.9,2.6+i*.16,.12,1.02,.08,.02,hex('#c8302a'),[0,14.8]);SG.push(['G',-.9,4.2,.13,.7,.55,'#c8302a','slab']);SG.push(['A',-.9,3.62,.13,.7,.55,'#c8302a','slab']);SG.push(['S',-.9,3.04,.13,.7,.55,'#c8302a','slab']);
  at(-.9,5.6,-.4,0,()=>{ell(0,0,0,.5,.15,.12,hex('#7a9aa8'),[0,14.9],{n:12,k:8});T3([-.5,0,0],[-.8,.2,0],[-.8,-.2,0],hex('#5a7a88'),[0,14.95])});tube([[-.9,5.2,-.4],[-.9,5.5,-.4]],.03,hex('#5a5a5a'),[0,19],{n:5});
  sign('COFFEE  BAIT  ICE',-1.9,1.72,2.4,.3,.06,{bg:'#f4f0e8',ink:'#b02a22',trim:null,font:'block'});win(-2.0,.65,2.0,1.0,0,{trim:'#c8302a',mull:3});door(-.4,.8,1.8,0,'#c8302a',{glass:1,trim:'#c8302a'});
  box(2.0,0,.0,2.2,2.0,.06,hex('#4a4a4e'),[0,19.7]);for(let i=0;i<8;i++)box(2.0,.15+i*.24,.04,2.1,.04,.02,hex('#6a6a6e'),[0,19.6]);HOLES.push([.9,3.1,0,2,0]);
  for(let i=0;i<3;i++)tube([[-3.4,.12+i*.2,.5],[-3.4,.12+i*.2+.18,.5]],.22,hex('#1e1c1c'),[5,19],{n:10});
  box(.6,2.55,1.2,3.4,.18,1.6,hex('#f4f0e8'),[0,11.7]);box(.6,2.6,2.02,3.4,.1,.06,hex('#c8302a'),[0,14.9]);for(const x of[-.9,2.1]){box(x,0,2.0,.14,2.55,.14,hex('#c8302a'),[0,14.8]);box(x,0,2.0,.4,.12,.4,hex('#8a8a86'),[0,9])}
  for(const x of[-.1,1.3]){box(x,0,1.4,.5,1.15,.35,hex('#c8302a'),[0,14.8]);box(x,.7,1.6,.36,.3,.03,hex('#f4f0e8'),[0,14.9]);box(x,1.15,1.4,.5,.08,.35,hex('#2a2a2e'),[0,19])}
  tube([[2.9,0,.8],[2.9,.5,.8]],.26,hex('#2e5aa8'),[0,14.7],{n:10});tube([[3.0,0,1.2],[3.0,.5,1.2]],.26,hex('#c8302a'),[0,14.7],{n:10});stvLamp(-HW+.1,1.0,2.4);box(0,2.3,-D/2,HW*2-.3,.5,D-.2,hex('#d8d4cc'),[0,8.4]);for(const x of[-2.4,2.4]){tube([[x,2.8,-2.0],[x,3.3,-2.0]],.12,hex('#8a8a86'),[0,19],{n:8})}});

// Stevenson: the hardware store. Two-story brick, ROPE NAILS TOOLS painted up top, a green storefront, tools out front
bld('stv_hardware',4,4,()=>{const HW=2.8,D=4.4;wall(-HW,HW,0,4.6,0,'brick','#8a3a2a',{bricks:['#7a3020','#8a3a2a','#9a4a34'],mortar:'#c8b8a0',depth:D});
  box(0,4.6,.0,HW*2+.2,.2,.25,hex('#5a3a2a'),[0,11.7]);for(let i=0;i<12;i++)box(-HW+.2+i*.49,4.8,.05,.22,.12,.12,hex('#5a3a2a'),[0,11.7]);roofGX(-HW,HW,0,-D,4.8,6.0,{trim:'#5a3a2a',ov:.3,mat:'metal',col:'#5a6a74'});chimney(-1.6,-3,4.6,6.4,{col:'#7a3020',w:.6});chimney(1.5,-3.4,4.6,6.2,{col:'#7a3020',w:.5});stvFinial(1.8,5.2,.1,.5,'#3a3a3e');
  sign('ROPE  NAILS  TOOLS',0,3.85,4.0,.32,.05,{bg:'#efe4c8',ink:'#5a2a1e',trim:'#5a3a2a',font:'block'});SG.push(['SINCE 1908',0,3.55,.11,2.0,.26,'#5a2a1e','block']);HOLES.push([-2,2,3.5,3.85,0]);
  for(const x of[-1.9,-.65,.65,1.9])win(x,2.4,.75,.9,0,{arch:1,trim:'#e8dcc0',rows:2});
  wall(-HW,HW,0,2.2,.06,'board','#2e5a3e',{body:false,step:.5});sign('HARDWARE',0,1.85,4.6,.5,.12,{bg:'#2e5a3e',trim:'#e8c878'});
  win(-1.4,.65,1.6,1.05,.12,{trim:'#e8dcc0',glass:'#6a8a94'});win(1.6,.65,1.2,1.05,.12,{trim:'#e8dcc0',glass:'#6a8a94'});door(.2,.8,1.75,.12,'#a83a2a',{glass:1});
  for(const[x,c]of[[-2.2,'#d84a3a'],[-2.0,'#e8c030'],[-1.8,'#3a6ab8']])box(x,.0,.55,.15,.6,.15,hex(c),[0,14+x]);barrel(-2.6,.6,.8);stvCrate(2.2,.75,2);stvCrate(2.7,.7,1,'#7a5a3a');stvLamp(-2.95,.5,2.2);box(HW+.04,1.2,-1.4,.1,3.3,.08,hex('#9a7a4a'),[3,17]);for(let i=0;i<9;i++)box(HW+.04,1.3+i*.34,-1.4,.12,.05,.5,hex('#9a7a4a'),[3,17]);
  at(HW+.15,1.5,.3,0,()=>{for(let i=0;i<24;i++){const a=i/24*6.283;T3([0,0,.0],[Math.cos(a)*.42,Math.sin(a)*.42,0],[Math.cos(a+.26)*.42,Math.sin(a+.26)*.42,0],hex('#a8acb0'),[0,9.5])}})});

// Stevenson: the Columbia Gorge Inn. Long, white, two porches stacked, dormers, a turret on the corner
bld('stv_inn',8,4,()=>{const HW=5.6,D=4.4;roofPal(['#22304a','#2e3e5c','#1a2438']);
  wall(-HW,HW-1.4,0,3.6,0,'clap','#f0ece4',{depth:D});roofGX(-HW,HW-1.4,0,-D,3.55,5.0,{trim:'#22304a'});
  for(let i=0;i<5;i++){const x=-4.8+i*1.05;wall(x-.4,x+.4,3.6,4.5,.25,'clap','#f0ece4',{body:false});roofGZ(x-.4,x+.4,.25,-.6,4.4,4.9,{ov:.1,trim:'#22304a'});win(x,3.7,.45,.55,.27,{trim:'#f8f6f0',sill:false})}
  for(let i=0;i<3;i++)chimney(-4.3+i*2.6,-2.6,3.6,5.6,{col:'#8a3a2a'});
  wall(HW-1.4,HW,0,5.0,.25,'clap','#d8dce4',{depth:1.6});for(let i=0;i<8;i++){const a0=i/8*6.283,a1=(i+1)/8*6.283;}pyr(HW-.7,-.5,1.7,1.7,5.0,2.0,'#22304a',{id:8.5});tube([[HW-.7,7.0,-.5],[HW-.7,7.35,-.5]],.03,hex('#e8b830'),[0,19],{n:5});
  for(const y of[.6,2.3,3.9])win(HW-.7,y,.75,.95,.25,{arch:y>3,trim:'#f8f6f0',rows:2});
  for(const ph of[0,1.75])porch(-HW,HW-1.4,0,.95,ph+1.65,{posts:[-HW+.1,-3,-1,1,HW-1.5],rail:'#f8f6f0',gap:-.0,post:'#f8f6f0',fascia:'#f8f6f0',roof:ph>0,deck:ph?'#d8d4cc':'#8a6040'});
  box(-.7,1.7,.45,HW*2-1.4,.12,1.0,hex('#d8d4cc'),[3,17]);
  for(const x of[-4.6,-3.6,-2.6,-1.6,.6,1.6,2.6,3.6])win(x,2.3,.6,.85,0,{trim:'#f8f6f0',shut:'#22304a'});for(const x of[-4.5,-2.0,1.0,3.0])win(x,.6,.7,.95,0,{trim:'#f8f6f0',shut:'#22304a'});
  sign('COLUMBIA GORGE INN',-.7,1.25,3.6,.4,1.0,{bg:'#22304a',trim:'#e8c878'});door(-.7,.75,1.65,0,'#8a2a22',{glass:1});barrel(-3.3,.7,.7);barrel(1.9,.7,.7);
  sign('VACANCY',HW-.7,.15,.9,.25,.5,{bg:'#f4ecd8',ink:'#b02a22',trim:'#22304a',font:'block'});
  for(let i=0;i<5;i++)stvFinial(-4.8+i*1.05,4.95,-.2,.35,'#f8f6f0');stvFinial(HW-.7,7.0,-.5,.5);for(const x of[-4.0,-2.6,-1.2,1.1,2.5,3.9])stvLamp(x,.85,1.2);for(const x of[-4.6,-2.6,1.6,3.6])win(x,2.3,.6,.85,0,{trim:'#f8f6f0',shut:'#22304a',box:'#6a4426',sill:false});
  for(const s of[-1,1])stvPlanter(s*5.0-.2,.9,.9);box(-.7,0,1.3,2.4,.16,.9,hex('#8a8478'),[0,9]);box(-.7,.16,1.55,1.8,.16,.5,hex('#9a948a'),[0,9])});

// Stevenson: the Gorge Museum. Stone and cedar, a butterfly roof, a big wall of glass, an old waterwheel
bld('stv_museum',7,4,()=>{const HW=4.9,D=4.4;
  wall(-HW,-2.8,0,2.6,0,'stone','#8a857f',{stones:['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',depth:D});wall(2.8,HW,0,2.6,0,'stone','#8a857f',{stones:['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',depth:D});
  wall(-2.8,2.8,0,2.6,0,'board','#8a5a34',{depth:D,step:.4});wall(-HW,HW,2.6,3.2,0,'board','#7a4a2a',{body:false,step:.4});
  for(const s of[-1,1]){slopeAny([s*(HW+.4),3.1+1.0,.4],[0,3.15,.4],[0,0,-1],D+.8,{mat:'metal',col:'#5a6670',id:8.4});wall(s<0?-HW:0,s<0?0:HW,3.2,4.1,0,'plain','#9ab8c4',{shape:y=>HW/2*(s<0?1:1),body:false,id:10.5})}
  for(const s of[-1,1])for(let i=0;i<5;i++)box(s*(.5+i*.9),3.2,.04,.06,.9*(.2+i*.2),.04,hex('#5a6670'),[0,19]);
  sign('GORGE MUSEUM',-.8,2.7,3.2,.45,.06,{bg:'#3a2414'});win(1.2,.3,2.2,2.0,0,{trim:'#3a2a1e',mull:3,rows:2,glass:'#6a8a94'});door(-.6,1.0,2.0,0,'#3a2a1e',{double:1,glass:1,trim:'#3a2a1e'});
  at(-3.9,1.15,.35,0,()=>{for(let i=0;i<12;i++){const a=i/12*6.283;tube([[0,0,0],[Math.cos(a)*.75,Math.sin(a)*.75,0]],.04,hex('#6a4428'),[3,17],{n:5})}for(let i=0;i<24;i++){const a=i/24*6.283,b=(i+1)/24*6.283;tube([[Math.cos(a)*.75,Math.sin(a)*.75,0],[Math.cos(b)*.75,Math.sin(b)*.75,0]],.06,hex('#5a3a20'),[3,17],{n:5})}ell(0,0,.05,.12,.12,.08,hex('#3a3a3a'),[0,19])});
  bush(-HW+.3,.5);bush(HW-.3,.5);
  for(const[x,r]of[[3.2,.45],[4.0,.3],[-4.7,.35]])ell(x,.25,.9,r,r*.7,r*.6,hex('#7d7a78'),[0,9],{n:10,k:7,lump:.4,fq:2,sd:x*7});for(const s of[-1,1])for(let i=0;i<3;i++)box(s*(1.4+i*1.5),3.9,-2.3,1.0,.12,.9,hex('#9ab8c4'),[0,10.5]);stvLamp(1.9,.9,1.8);stvPlanter(-1.7,.8,.8);box(0,0,.9,2.4,.12,.9,hex('#8a8478'),[0,9]);tube([[-.9,2.6,.3],[-.9,3.5,.3]],.05,hex('#3a2a1e'),[0,11],{n:6});for(let i=0;i<6;i++)box(-3.2+i*.36,3.2,.3,.05,.55,.04,hex('#8a5a34'),[3,17])});

// Stevenson: The Lodge. Big timber-frame gable full of glass, stone base, twin stone chimneys
bld('stv_lodge',9,5,()=>{const HW=6.3,D=5.6;roofPal(['#22382a','#2c4a34','#1c2e22']);
  wall(-HW,HW,0,1.1,.02,'stone','#8a857f',{stones:['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',body:false});wall(-HW,HW,1.1,3.3,0,'board','#7a4a2a',{depth:D});
  roofGX(-HW,HW,0,-D,3.25,5.0,{trim:'#2a1a10'});for(const s of[-1,1])chimney(s*4.6,-3.2,3.3,6.4,{stone:1,w:.8});
  wall(-2.2,2.2,1.1,3.3,.6,'board','#6a3e22',{body:false});wall(-2.2,2.2,3.3,6.2,.6,'plain','#5a7a88',{tri:1,id:10.5});roofGZ(-2.2,2.2,.6,-2.8,3.3,6.2,{ov:.45,trim:'#2a1a10',bw:.12});
  for(const[a,b]of[[[-2.0,3.3,.65],[0,5.9,.65]],[[2.0,3.3,.65],[0,5.9,.65]],[[0,3.3,.65],[0,5.9,.65]],[[-1.4,4.1,.65],[1.4,4.1,.65]],[[-1.4,4.1,.65],[0,3.3,.65]],[[1.4,4.1,.65],[0,3.3,.65]]])trimLine(a,b,'#5a3a20',.08);CW.push([0,3.3,2.8,2.0,.66]);
  sign('THE LODGE',0,2.85,2.4,.45,.68,{bg:'#3a2414'});box(0,1.1,.9,4.4,.1,.6,hex('#7a5638'),[3,17]);
  for(const s of[-1,1]){for(const x of[3.2,5.0]){win(s*x,1.5,.8,.9,0,{trim:'#e8dcc0',rows:2})}for(const x of[3.2,5.0])win(s*x,2.45,.8,.55,0,{trim:'#e8dcc0'})}
  porch(-1.3,1.3,.6,1.6,2.4,{posts:[-1.2,1.2],post:'#6a4428',fascia:'#5a3a20'});door(0,1.2,2.1,.62,'#5a3a24',{double:1,glass:1,trim:'#e8dcc0'});for(const s of[-1,1])bush(s*5.6,.5);
  for(const s of[-1,1]){stvDormer(s*4.0,3.55,.0,1.2,'#7a4a2a','#2a1a10','shingle');stvLamp(s*1.6,1.7,1.6);box(s*3.9,0,.8,1.0,.5,.35,hex('#8a857f'),[0,9]);for(let i=0;i<3;i++)tube([[s*(5.3+i*.28)-.0,.14,.5],[s*(5.3+i*.28),.14,1.1]],.13,hex('#6b4e38'),[6,17],{n:8,capc:hex('#e0b87a')})}
  box(0,0,1.9,3.4,.14,1.0,hex('#8a8478'),[0,9]);box(0,.14,2.0,2.6,.14,.6,hex('#9a948a'),[0,9]);stvFinial(0,6.15,.6,.6,'#c8a050');for(let i=0;i<6;i++)box(-2.6+i*.9,.2,-.2,.06,.14,.5,hex('#5a3a20'),[3,17]);stvPlanter(-2.4,1.1,.9);stvPlanter(2.4,1.1,.9)});

// Stevenson: the white church. Bell tower with a cross, stained glass, a rose window
bld('stv_church',4,4,()=>{const{HW,D}=house({HW:2.6,D:4.4,EH:2.6,RH:4.4,st:'clap',col:'#f4f0e8',gable:'z',roof:['#5a3420','#6e4228','#4a2a18'],trim:'#f4f0e8'});
  box(0,4.0,.15,1.1,1.5,1.0,hex('#f4f0e8'),[0,13.7]);box(0,4.6,.66,.6,.7,.02,hex('#3a2a1e'),[0,13.75]);ell(0,5.0,.67,.18,.2,.1,hex('#d8a830'),[0,19]);pyr(0,.15,1.4,1.2,5.5,1.2,'#5a3420',{id:8.5});tube([[0,6.6,.15],[0,7.2,.15]],.04,hex('#e8b830'),[0,19],{n:5});tube([[-.18,7.0,.15],[.18,7.0,.15]],.04,hex('#e8b830'),[0,19],{n:5});
  ell(0,3.15,.06,.4,.4,.04,hex('#f4f0e8'),[0,11],{n:14,k:6});for(let i=0;i<6;i++){const a=i/6*6.283;ell(Math.cos(a)*.2,3.15+Math.sin(a)*.2,.1,.13,.13,.02,hex(['#d84a3a','#3a6ab8','#e8c030','#2a8a3a','#8a4ab8','#e07a2a'][i]),[2,14+i*.1],{n:8,k:5})}CW.push([0,2.8,.6,.6,.1]);
  sign('CHURCH',0,2.25,1.6,.38,.06,{bg:'#5a3420'});
  for(const s of[-1,1]){win(s*1.6,.75,.6,1.1,0,{arch:1,mull:1,trim:'#f4f0e8',glass:'#7a4a8a'});for(let k=0;k<6;k++)box(s*1.6+(k%2?.12:-.12),.85+Math.floor(k/2)*.33,.08,.18,.28,.01,hex(['#d84a3a','#3a6ab8','#e8c030','#2a8a3a','#e07a2a','#8a4ab8'][k]),[2,14.5+k*.05])}
  door(0,1.0,1.9,0,'#8a2a22',{double:1,trim:'#f4f0e8'});
  for(const s of[-1,1]){box(s*(HW+.12),0,.0,.28,2.3,.5,hex('#e8e2d4'),[0,11.4]);T3([s*(HW-.02),2.3,.25],[s*(HW+.26),2.3,.25],[s*(HW+.12),2.55,.2],hex('#e8e2d4'),[0,11.4]);stvLamp(s*.95,.7,1.7)}
  box(0,0,.9,2.0,.12,.9,hex('#9a948a'),[0,9]);box(0,.12,1.15,1.6,.12,.5,hex('#a8a29a'),[0,9]);for(let i=0;i<3;i++)box(0,.0+i*.09,.9+(2-i)*.0,1.8-i*.0,.0,.0,hex('#9a948a'),[0,9]);
  for(let i=0;i<14;i++)box(-1.15+i*.18,2.55,.4,.1,.5,.06,hex('#f4f0e8'),[0,11.2]);stvPlanter(-1.6,.8,.7);stvPlanter(1.6,.8,.7);box(1.8,0,-.4,.35,.5,.2,hex('#8a8a86'),[0,9]);stvFinial(0,7.2,.15,.3,'#e8b830')});

// Stevenson houses
bld('stv_bungalow',4,3,()=>{house({HW:2.6,D:3.2,EH:2.0,RH:3.6,st:'shingle',col:['#c8b490','#d8c4a0','#b8a480'],roof:['#7a3a2a','#8e4a34','#6a3020'],trim:'#5a2a1e',chim:[1.6,-1.4]});
  wall(-.7,.7,2.0,2.9,.45,'shingle','#d8c4a0',{tri:1});roofGZ(-.7,.7,.45,-.8,2.0,2.95,{ov:.15,trim:'#5a2a1e'});win(0,2.15,.6,.4,.46,{trim:'#f2ede0'});
  porch(-2.6,2.6,0,1.0,1.95,{posts:[-2.3,-.6,.6,2.3],post:'#f2ede0',rail:'#f2ede0',gap:0});for(const s of[-1,1])box(s*2.3,0,.88,.3,.5,.3,hex('#8a3a2a'),[0,9.2]);
  win(-1.5,.8,1.0,.85,0,{trim:'#f2ede0',box:1,rows:2,shut:'#3a6a4a'});win(1.5,.8,1.0,.85,0,{trim:'#f2ede0',box:1,rows:2,shut:'#3a6a4a'});door(0,.75,1.7,0,'#3a6a4a',{glass:1});bench(-1.6,.6,.8);
  stvPicket(-3.4,-2.5,1.3);stvPicket(2.5,3.4,1.3);stvMailbox(3.3,1.6);stvLamp(.0,1.2,1.6);for(const s of[-1,1])stvPlanter(s*2.1,1.15,.7);stvFinial(0,3.0,.3,.4,'#5a2a1e');stvCornice(-2.6,2.6,2.0,.0,'#5a2a1e',9)});
bld('stv_victorian',4,3,()=>{const HW=2.6,D=3.2;roofPal(['#2e3a52','#3a4a66','#222c40']);wall(-HW,HW,0,3.6,0,'clap','#7a9ab8',{depth:D,step:.17});roofGX(-HW,HW,0,-D,3.55,4.6,{trim:'#f2ede0'});
  wall(-HW,-.4,3.6,5.2,.1,'shingle','#7a9ab8',{tri:1});roofGZ(-HW,-.4,.1,-1.4,3.6,5.2,{ov:.2,trim:'#f2ede0'});win(-1.5,3.9,.5,.5,.12,{trim:'#f2ede0',arch:1,mull:1});
  for(let i=0;i<12;i++)ell(-2.6+i*.2,3.55,.15,.08,.05,.05,hex('#f2ede0'),[0,11.2],{n:6,k:5});
  win(-1.5,2.2,.55,.9,0,{trim:'#f2ede0',shut:'#5a2a3a'});win(-.6,2.2,.55,.9,0,{trim:'#f2ede0',shut:'#5a2a3a'});win(1.5,2.2,.55,.9,0,{trim:'#f2ede0'});
  win(-1.5,.6,.9,1.1,0,{trim:'#f2ede0',rows:2,mull:3});porch(.0,HW,0,1.0,1.9,{posts:[.15,1.3,HW-.1],post:'#f2ede0',rail:'#f2ede0',gap:1.0,mat:'metal',col:'#3a4a66'});door(1.0,.75,1.7,0,'#8a3a5a',{glass:1});
  for(const[x,c]of[[-2.0,'#8a5aa8'],[-1.6,'#d86a9a']])ell(x,.2,.5,.2,.2,.2,hex(c),[0,14.6],{n:8,k:6});
  chimney(1.6,-1.8,3.6,5.6,{col:'#8a3a2a',w:.55});stvFinial(-1.5,5.2,.1,.5,'#f2ede0');stvPicket(-3.3,-1.0,1.3,'#f2ede0');stvPicket(.2,2.9,1.3,'#f2ede0');stvMailbox(3.2,1.5,'#8a3a5a');stvLamp(1.0,1.15,1.7);box(-1.2,0,1.15,.5,.2,.3,hex('#8a8478'),[0,9]);for(let i=0;i<3;i++)box(-2.5+i*.22,.0,.9,.18,.18+i*.05,.18,hex(['#d86a9a','#8a5aa8','#e8c030'][i]),[0,14.2])});
bld('stv_cottage',4,3,()=>{house({HW:2.4,D:3.2,EH:1.9,RH:3.5,st:'clap',col:'#f0ebe0',roof:['#5a5856','#6e6a66','#4a4846'],trim:'#3a3a3a',chim:[1.4,-1.5]});
  for(const x of[-1.1,1.1]){wall(x-.4,x+.4,1.95,2.85,.4,'clap','#f0ebe0',{tri:1});roofGZ(x-.4,x+.4,.4,-.8,1.95,2.9,{ov:.12,trim:'#3a3a3a'});win(x,2.05,.4,.4,.41,{trim:'#f8f6f0'})}
  win(-1.5,.7,.9,.85,0,{trim:'#f8f6f0',shut:'#a83a3a',box:1});win(1.5,.7,.9,.85,0,{trim:'#f8f6f0',shut:'#a83a3a',box:1});door(0,.75,1.6,0,'#a83a3a',{glass:1});
  for(let i=0;i<8;i++)ell(-.4+i*.11,1.85+Math.sin(i/7*3.14)*.3,.1,.08,.07,.06,hex(i%2?'#d84a6a':'#3a7a3a'),[1,14.2],{n:6,k:5});
  for(const s of[-1,1]){for(let x=s*.7;Math.abs(x)<2.6;x+=s*.18)box(x,0,.8,.08,.55,.04,hex('#f8f6f0'),[0,11.3]);box(s*1.65,.42,.8,1.9,.05,.03,hex('#f8f6f0'),[0,11.3])}});
bld('stv_surfer',4,3,()=>{const HW=2.6,D=3.2;wall(-HW,HW,0,2.3,0,'board','#6a9a8a',{depth:D,step:.38});wall(-HW,HW,2.3,3.4,0,'board','#6a9a8a',{shape:y=>HW,body:false});
  slopeAny([-HW-.3,2.3,.3],[HW+.3,3.4,.3],[0,0,-1],D+.6,{mat:'metal',col:'#3a4a4a'});win(1.0,2.45,1.8,.6,0,{trim:'#f2ede0',mull:3});
  for(let i=0;i<9;i++)T3([-2.4+i*.55,2.2,.08],[-2.05+i*.55,2.2,.08],[-2.22+i*.55,1.95,.08],hex(['#d84a3a','#e8c030','#3a6ab8','#2a8a3a'][i%4]),[0,14.2+i*.03]);
  win(-1.4,.7,1.0,1.0,0,{trim:'#f2ede0'});win(1.6,.7,.9,1.0,0,{trim:'#f2ede0'});door(.2,.75,1.7,0,'#e8902a');
  for(const[x,c]of[[-.55,'#e8c030'],[-.3,'#3a8ad8']])at(x,0,.3,0,()=>ell(0,.9,0,.12,.9,.05,hex(c),[0,14.7],{n:10,k:8}));
  T3([2.4,0,.3],[2.9,0,.3],[2.9,2.0,.3],hex('#d84a6a'),[1,14.75]);T3([2.4,0,.31],[2.9,2.0,.31],[2.4,1.2,.31],hex('#e8c030'),[1,14.76]);bench(-1.6,.6,.8)});

// Carson: the Wind River Saloon. Two stories of board and batten, a curvy false front, a balcony over the boardwalk, batwing doors
bld('crs_saloon',5,3,()=>{const HW=3.4,D=3.2,wd=['#7a4e2c','#8a5a34','#9a6a40'];
  wall(-HW,HW,0,4.2,0,'board',wd,{depth:D,step:.36});box(0,4.2,-D/2,HW*2,.08,D-.1,hex('#4a4440'),[0,8.4]);
  wall(-HW,HW,4.2,5.0,.02,'board',wd,{body:false,step:.36});wall(-1.7,1.7,5.0,5.7,.02,'board',wd,{shape:y=>1.7*Math.sqrt(Math.max(0,1-Math.pow((y-5.0)/.72,2))),body:false,step:.36});box(0,4.98,.05,HW*2+.2,.1,.14,hex('#efe4c8'),[0,11.7]);
  sign('WIND RIVER',0,5.05,2.6,.4,.06,{bg:'#efe4c8',ink:'#7a2420',trim:null});sign('SALOON',0,4.35,4.4,.55,.06,{bg:'#efe4c8',ink:'#7a2420',trim:'#5a3a22'});
  for(const x of[-2.4,-.9,.9,2.4])win(x,2.75,.7,.95,0,{trim:'#efe4c8',rows:2});
  box(0,2.2,.45,HW*2,.1,.95,hex('#6a4428'),[3,17]);box(0,2.82,.88,HW*2,.06,.06,hex('#4a2e1a'),[0,11.4]);for(let x=-HW+.15;x<HW;x+=.18)box(x,2.3,.88,.035,.52,.035,hex('#4a2e1a'),[0,11.4]);
  for(const x of[-HW+.1,-1.2,1.2,HW-.1])box(x,.12,.85,.12,2.1,.12,hex('#5a3a22'),[0,11.4]);porch(-HW,HW,0,.95,2.2,{roof:false,posts:[],deck:'#7a5638'});
  door(0,1.1,2.0,0,'#3a2414',{trim:'#efe4c8',knob:false});for(const s of[-1,1])box(s*.28,.55,.08,.52,.95,.05,hex('#7a2420'),[4,11.25]);
  win(-2.2,.75,1.3,1.0,0,{trim:'#efe4c8',mull:1});SG.push(['BEER',-2.2,1.0,.08,.9,.32,'#d83a2a','block']);win(2.2,.75,1.3,1.0,0,{trim:'#efe4c8',mull:1});tube([[1.75,1.0,.08],[2.0,1.45,.08],[2.25,1.1,.08],[2.6,1.5,.08]],.035,hex('#e8c030'),[2,23.4],{n:5});
  barrel(HW-.35,.55,.75);bench(-2.2,.6,1.0);crsHitch(-3.4,-1.4,1.5);crsTrough(2.8,1.5);stvLamp(-HW+.5,1.2,1.7);stvLamp(HW-.5,1.2,1.7);stvCrate(3.5,.9,2);crsRainBarrel(-3.8,.7)});

// Carson: the Hot Springs Resort. Old shingled hotel with a cupola and a veranda, a stone bathhouse steaming next door, cedar tubs out front
bld('crs_springs',6,4,()=>{const D=4.4;roofPal(['#3e2c22','#4e382c','#30221a']);
  wall(-4.2,1.4,0,3.6,0,'shingle',['#7a5640','#8a6248','#9a7058'],{depth:D});roofGX(-4.2,1.4,0,-D,3.55,5.0,{trim:'#2a1a10'});
  box(-1.4,4.9,-1.6,1.1,.9,1.0,hex('#efe4cc'),[0,13.7]);win(-1.4,5.0,.55,.6,-1.08,{trim:'#efe4cc',mull:2,arch:1,sill:false});pyr(-1.4,-1.6,1.4,1.3,5.8,.8,'#3e2c22',{id:8.5});
  for(const x of[-3.6,-2.6,-1.6,-.6,.4])win(x,2.3,.55,.85,0,{trim:'#efe4cc',shut:'#2e4a34'});
  porch(-4.2,1.4,0,1.0,1.9,{posts:[-4.1,-2.3,-.5,1.3],post:'#efe4cc',rail:'#efe4cc',gap:-1.4,fascia:'#efe4cc'});sign('HOT SPRINGS RESORT',-1.4,1.95,3.6,.36,1.12,{bg:'#5a2a1a',trim:'#e8c878'});
  win(-3.2,.6,.9,1.0,0,{trim:'#efe4cc',box:1,rows:2});win(.4,.6,.9,1.0,0,{trim:'#efe4cc',rows:2});door(-1.4,.85,1.7,0,'#2e5a5a',{glass:1,trim:'#efe4cc'});
  roofPal(['#3e2c22','#4e382c','#30221a']);wall(1.5,4.2,0,2.4,-.6,'stone','#8a857f',{stones:['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',depth:3.6});wall(1.5,4.2,2.4,3.9,-.6,'clap','#efe4cc',{tri:1});roofGZ(1.5,4.2,-.6,-4.2,2.4,3.9,{ov:.25,trim:'#2a1a10'});
  for(let i=0;i<4;i++)box(2.85,2.85+i*.14,-.55,.7,.08,.04,hex('#8a8478'),[0,11]);sign('BATHHOUSE',2.85,2.0,2.4,.34,-.52,{bg:'#3a2414'});
  for(const x of[2.05,2.85,3.65])win(x,.8,.45,.8,-.6,{arch:1,mull:1,trim:'#efe4cc',glass:'#7a9aa4'});
  for(let i=0;i<6;i++)ell(2.6+Math.sin(i*1.7)*.3,4.2+i*.42,-2.3,.28+i*.07,.22+i*.05,.28,hex('#e8ecee'),[5,24+i*.1],{n:10,k:8,lump:.4,fq:2});
  for(const x of[2.2,3.55]){tube([[x,0,.6],[x,.55,.6]],.48,hex('#8a5a34'),[4,17],{n:16});for(const y of[.12,.42])tube([[x,y,.6],[x,y+.04,.6]],.495,hex('#3a3a3a'),[0,19],{n:16});ell(x,.56,.6,.42,.02,.42,hex('#6ab4c4'),[0,10.4],{n:14,k:4});for(let k=0;k<2;k++)ell(x+.1,.85+k*.35,.6,.18+k*.06,.14,.18,hex('#eef2f4'),[5,24.6+k*.1],{n:8,k:6})};stvLamp(-3.8,1.2,1.7);stvLamp(1.0,1.2,1.7);stvPlanter(-2.6,1.0,1.2);stvPlanter(-.4,1.0,1.0);cgRocker(-1.7,.5);crsRainBarrel(-4.4,.6);cgBoulder(3.0,.8,.35)});

// Carson: the general store. A stepped false front, elk antlers on top, a deep porch, pop signs and a bench
bld('crs_store',6,4,()=>{const HW=4.1,D=4.4,wd=['#98663a','#a8743a','#b8844a'];
  wall(-HW,HW,0,4.3,0,'clap',wd,{depth:D});box(0,4.3,-D/2,HW*2,.08,D-.1,hex('#4a4440'),[0,8.4]);
  wall(-HW+.4,HW-.4,4.3,4.9,.02,'clap',wd,{body:false});wall(-HW+1.2,HW-1.2,4.9,5.3,.02,'clap',wd,{body:false});for(const[y,w]of[[4.3,HW*2+.15],[4.9,HW*2-.65],[5.3,HW*2-2.25]])box(0,y-.02,.05,w,.1,.14,hex('#efe4c8'),[0,11.7]);
  at(0,5.35,.0,0,()=>{ell(0,.1,0,.16,.14,.12,hex('#e8dcc0'),[0,14.1],{n:8,k:6});for(const s of[-1,1]){tube([[s*.1,.15,0],[s*.45,.5,0],[s*.8,.75,0],[s*1.0,1.05,0]],.045,hex('#e8dcc0'),[0,14.1],{n:5});for(const[t,h]of[[.45,.35],[.8,.3]])tube([[s*t,.45+(t-.45)*.8,0],[s*(t-.08),.45+(t-.45)*.8+h,0]],.035,hex('#e8dcc0'),[0,14.1],{n:5})}});
  sign('CARSON STORE',0,3.55,4.6,.62,.05,{bg:'#8a2e22',ink:'#f3dc8f',trim:'#efe4c8'});SG.push(['DRY GOODS  GROCERIES  BAIT',0,3.15,.11,4.6,.3,'#f3dc8f','block']);HOLES.push([-2.4,2.4,3.1,3.5,0]);
  for(const x of[-3.1,-2.2,2.2,3.1])win(x,2.25,.6,.7,0,{trim:'#efe4c8'});
  porch(-HW,HW,0,1.3,2.05,{posts:[-HW+.1,-1.4,1.4,HW-.1],post:'#7a5030',fascia:'#6a4428',mat:'metal',col:'#5a4a3e'});
  win(-2.4,.6,1.9,1.15,0,{trim:'#efe4c8',mull:3,glass:'#6a8a94'});win(2.4,.6,1.9,1.15,0,{trim:'#efe4c8',mull:3,glass:'#6a8a94'});door(0,.9,1.8,0,'#8a2e22',{glass:1,trim:'#efe4c8'});
  ell(-1.05,1.55,.12,.2,.2,.03,hex('#d83a2a'),[0,14.3],{n:12,k:6});SG.push(['POP',-1.05,1.47,.16,.34,.16,'#f4f0e8','block']);box(1.1,1.35,.08,.35,.45,.03,hex('#2e6a3e'),[0,14.35]);
  for(let i=0;i<4;i++)box(-3.0+i*.3,.0,.5,.22,.3,.22,hex(['#d84a3a','#e8c030','#3a6ab8','#2a8a3a'][i]),[0,14+i*.1]);barrel(-HW+.35,.75,.7);barrel(-HW+.9,.75,.7);bench(2.6,.75,1.1);crsHitch(-3.8,-1.8,1.6);crsTrough(3.4,1.6,1.4);tlHay(4.5,.9,3);crsRainBarrel(-4.6,.6);stvCrate(-4.4,1.1,3);crsLantern(-3.0,2.5,.9);crsLantern(3.0,2.5,.9)});

// Carson: the honor-system gas shack. One pump under a hip-roof canopy, a cat in the window
bld('crs_gas',4,3,()=>{const HW=1.6,D=2.4;roofPal(['#4a3424','#5a4030','#3a2a1c']);
  wall(-HW,HW,0,2.0,-.6,'clap',['#b8a880','#c8b890','#d8c8a0'],{depth:D});pyr(0,-1.2,5.2,4.0,2.4,1.1,'#5a4030',{top:.45,topc:'#4a3424'});box(0,2.32,.82,5.2,.12,.06,hex('#3a2a1c'),[0,11.8]);
  for(const s of[-1,1])box(s*2.35,0,.55,.18,2.4,.18,hex('#8a8a86'),[0,19.4]);
  for(const s of[-1,1])box(s*.8,3.3,-1.2,.08,.7,.08,hex('#5a5a5a'),[0,19]);box(0,3.95,-1.15,2.2,.7,.08,hex('#f4f0e8'),[0,11.6]);box(0,4.0,-1.1,2.05,.6,.04,hex('#f4f0e8'),[0,11.5]);SG.push(['GAS',0,4.02,-1.05,1.9,.56,'#b8322a','slab']);
  win(.8,.8,.75,.7,-.6,{trim:'#2e5a4a'});ell(.95,.92,-.5,.12,.1,.08,hex('#e8902a'),[5,14.2],{n:8,k:6});ell(.98,1.05,-.48,.07,.07,.06,hex('#e8902a'),[5,14.25],{n:8,k:6});for(const s of[-1,1])T3([.98+s*.05,1.1,-.44],[.98+s*.02,1.18,-.44],[.98+s*.08,1.14,-.44],hex('#c8701a'),[0,14.3]);
  door(-.55,.7,1.6,-.6,'#2e5a4a',{trim:'#e8dcc0'});sign('HONOR SYSTEM',-.4,1.95,1.6,.24,-.5,{bg:'#f4ecd8',ink:'#b02a22',trim:'#2e5a4a',font:'block'});
  box(-1.4,0,.6,.4,1.2,.35,hex('#b8322a'),[0,14.5]);box(-1.4,.8,.79,.28,.24,.02,hex('#f4f0e8'),[0,14.55]);tube([[-1.25,.6,.78],[-1.0,.4,.9],[-1.0,.1,.95]],.03,hex('#1e1c1c'),[0,19],{n:5});
  for(let i=0;i<3;i++)tube([[1.4,.12+i*.2,.7],[1.4,.12+i*.2+.18,.7]],.22,hex('#1e1c1c'),[5,19],{n:10});tube([[2.0,.3,.5],[2.0,.3,.75]],.3,hex('#8a5a34'),[6,17],{n:12,capc:hex('#e0b87a')});crsDrum(2.0,.9);crsDrum(2.5,.8,'#a83a2a');crsTires(-2.1,.9,4);cgBoulder(-2.6,.5,.3);stvCrate(2.3,.2,2)});

// Carson: the ranger station. Brown boards on a stone base, a green roof, the shield, the fire danger dial out front
bld('crs_fs',6,4,()=>{const HW=4.1,D=4.4;
  const{EH}=house({HW,D,EH:2.6,RH:4.0,base:.8,st:'board',col:['#4a3424','#5a4230','#6a5038'],roof:['#22382a','#2c4a34','#1c2e22'],trim:'#1c2e22'});
  wall(-1.5,1.5,.8,EH,.5,'board','#5a4230',{depth:1,body:false});wall(-1.5,1.5,EH,4.2,.5,'board','#5a4230',{tri:1});roofGZ(-1.5,1.5,.5,-1.2,EH,4.2,{ov:.25,trim:'#1c2e22'});wall(-1.5,1.5,0,.8,.52,'stone','#8a857f',{stones:['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',body:false});
  at(0,3.1,.56,0,()=>{Q([-.38,.4,0],[.38,.4,0],[.38,-.1,0],[-.38,-.1,0],hex('#e8d8a8'),[0,14.1]);T3([-.38,-.1,0],[.38,-.1,0],[0,-.45,0],hex('#e8d8a8'),[0,14.1]);T3([-.18,-.2,.02],[.18,-.2,.02],[0,.3,.02],hex('#2e5a3a'),[0,14.2]);box(0,-.3,.02,.06,.12,.01,hex('#5a3a22'),[0,14.3])});
  sign('FOREST SERVICE',0,2.1,2.8,.42,.56,{bg:'#3a2414'});door(0,.85,1.85,.52,'#2e5a3a',{trim:'#e0d4b0',glass:1,y0:.0});
  for(const x of[-3.2,-2.2,2.2,3.2])win(x,1.25,.7,.85,0,{trim:'#e0d4b0',rows:2});
  at(-2.9,0,.9,0,()=>{for(const s of[-1,1])box(s*.55,0,0,.08,1.4,.08,hex('#4a3020'),[4,17]);box(0,.8,.02,1.3,.75,.06,hex('#3a2414'),[0,11.5]);const C=['#2a8a3a','#3a6ab8','#e8c030','#e07a2a','#c8302a'];for(let i=0;i<5;i++)for(let k=0;k<3;k++){const a0=Math.PI*(1-i/5),a1=Math.PI*(1-(i+1)/5),r0=.12+k*.13,r1=r0+.13;Q([Math.cos(a0)*r0,.9+Math.sin(a0)*r0,.07],[Math.cos(a1)*r0,.9+Math.sin(a1)*r0,.07],[Math.cos(a1)*r1,.9+Math.sin(a1)*r1,.07],[Math.cos(a0)*r1,.9+Math.sin(a0)*r1,.07],hex(C[i]),[0,14.4+i*.05])}tube([[0,.9,.1],[-.15,1.2,.1]],.025,hex('#1e1c1c'),[0,19],{n:5})});
  SG.push(['FIRE DANGER',-2.9,.83,.98,1.2,.14,'#f3dc8f','block']);flag(HW+.3,.5,3.8);for(const s of[-1,1])bush(s*1.0,.8,.7);stvLamp(-2.4,1.4,1.7);stvLamp(2.4,1.4,1.7);stvPlanter(-1.4,.8,.9);stvPlanter(1.4,.8,.9);cgWood(4.6,.3,2,3,.5);cgBoulder(-4.7,.9,.4);stvPicket(-4.3,-3.3,1.3)});

// Carson: the post office. White false front with a pediment and a clock, blue awnings, a flag and a blue mailbox
bld('crs_po',6,4,()=>{const HW=4.0,D=4.4,wh=['#e2dccc','#eee8d8','#f6f2e6'];
  wall(-HW,HW,0,3.4,0,'clap',wh,{depth:D});box(0,3.4,-D/2,HW*2,.08,D-.1,hex('#4a4a4e'),[0,8.4]);wall(-HW+.5,HW-.5,3.4,4.6,.02,'clap',wh,{body:false});wall(-1.4,1.4,4.6,5.3,.03,'plain','#f6f2e6',{tri:1});
  trimLine([-1.6,4.6,.1],[0,5.4,.1],'#2a4a6a',.07);trimLine([1.6,4.6,.1],[0,5.4,.1],'#2a4a6a',.07);box(0,4.58,.06,HW*2-.8,.12,.14,hex('#2a4a6a'),[0,11.7]);box(0,3.36,.06,HW*2+.15,.12,.14,hex('#2a4a6a'),[0,11.7]);
  ell(0,4.05,.08,.4,.4,.05,hex('#2a4a6a'),[0,11.6],{n:16,k:6});ell(0,4.05,.13,.33,.33,.03,hex('#f8f6f0'),[0,14.1],{n:16,k:6});tube([[0,4.05,.17],[0,4.3,.17]],.025,hex('#1e1c1c'),[0,19],{n:4});tube([[0,4.05,.17],[.15,4.0,.17]],.025,hex('#1e1c1c'),[0,19],{n:4});
  sign('POST OFFICE',0,2.75,4.4,.55,.05,{bg:'#2a4a6a',trim:'#e8c878'});SG.push(['CARSON, WASHINGTON',0,2.42,.11,3.6,.26,'#2a4a6a','block']);HOLES.push([-1.9,1.9,2.4,2.7,0]);
  for(const s of[-1,1])win(s*2.6,.7,1.5,1.4,0,{trim:'#f8f6f0',mull:3,rows:2,awn:['#2a4a6a','#f4f0e8']});door(0,1.2,2.0,0,'#8fb4bc',{double:1,glass:1,trim:'#2a4a6a'});
  at(-3.2,0,.75,0,()=>{rbox(0,.25,0,.5,.65,.45,.12,hex('#2a4a9a'),[0,14.6]);box(0,0,0,.08,.3,.08,hex('#2a2a2a'),[0,19]);box(0,.75,.2,.3,.05,.06,hex('#c8ccd0'),[0,19.2])});
  box(3.3,.45,.1,.4,.25,.05,hex('#e8d8a8'),[0,14.7]);flag(HW+.3,.5,3.6);stvLamp(-2.8,1.4,1.7);stvLamp(2.8,1.4,1.7);stvPlanter(-1.2,.7,.9);stvPlanter(1.2,.7,.9);stvMailbox(3.6,1.2);stvPicket(-4.5,-3.5,1.2)});

// Carson: the tall white farmhouse. Red door, a porch with brackets, a wagon wheel leaned on the steps
bld('crs_farm',4,3,()=>{const{HW,D}=house({HW:2.1,D:3.0,EH:3.4,RH:5.0,st:'clap',col:'#efe9da',gable:'z',roof:['#7a2a22','#8e3a2a','#6a2018'],trim:'#efe9da',chim:[1.0,-1.6]});
  win(0,3.85,.6,.55,0,{trim:'#f8f6f0',rows:2});for(const x of[-1.1,0,1.1])win(x,2.2,.55,.8,0,{trim:'#f8f6f0',rows:2});
  porch(-HW,HW,0,.9,1.75,{posts:[-HW+.1,HW-.1],post:'#f8f6f0',fascia:'#f8f6f0'});for(const s of[-1,1])T3([s*(HW-.1),1.75,.83],[s*(HW-.5),1.75,.83],[s*(HW-.1),1.35,.83],hex('#f8f6f0'),[0,11.4]);
  win(-1.1,.6,.75,1.0,0,{trim:'#f8f6f0',rows:2});win(1.1,.6,.75,1.0,0,{trim:'#f8f6f0',rows:2});door(0,.75,1.6,0,'#a83a2a',{glass:1});
  at(-1.75,.48,1.05,0,()=>{for(let i=0;i<10;i++){const a=i/10*6.283;tube([[0,0,0],[Math.cos(a)*.46,Math.sin(a)*.46,0]],.03,hex('#6a4428'),[3,17],{n:5})}for(let i=0;i<20;i++){const a=i/20*6.283,b=(i+1)/20*6.283;tube([[Math.cos(a)*.47,Math.sin(a)*.47,0],[Math.cos(b)*.47,Math.sin(b)*.47,0]],.05,hex('#4a3020'),[3,17],{n:5})}ell(0,0,.03,.08,.08,.06,hex('#3a3a3a'),[0,19])})});

// Carson: the woodcutter's cabin. Shake siding, half buried in firewood, an axe in the chopping block
bld('crs_wood',4,3,()=>{const{HW,D}=house({HW:2.2,D:3.0,EH:2.0,RH:3.4,st:'shingle',col:['#8a6a44','#9a7a54','#aa8a64'],roof:['#3e3834','#4e4640','#302a26'],trim:'#2a2420',chim:[-1.3,-1.6],chimStone:1});
  wall(-.6,.6,2.0,2.8,.15,'shingle','#9a7a54',{tri:1});roofGZ(-.6,.6,.15,-.8,2.0,2.85,{ov:.15,trim:'#2a2420'});
  door(.0,.75,1.7,0,'#2e4a34',{trim:'#e0d4b0'});win(1.3,.8,.8,.8,0,{trim:'#e0d4b0',box:1});
  cStack(-2.35,.05,5,5,.55);cStack(-2.35,.62,3,4,.5);
  tube([[1.7,0,.9],[1.7,.42,.9]],.24,hex('#7a5030'),[6,17],{n:12,capc:hex('#e0b87a')});tube([[1.75,.42,.9],[1.95,.95,.85]],.03,hex('#8a5a34'),[4,17],{n:5});box(1.72,.36,.9,.2,.14,.03,hex('#8a8c8e'),[0,19.3]);cgWood(-3.3,.2,4,5,.6);crsSawhorse(2.9,.9);crsLogs(3.0,.3,4,1.6);crsRainBarrel(-2.7,.8)});

// Carson: the double-wide. A satellite dish, a little deck, and far too many gnomes
bld('crs_trailer',4,3,()=>{const HW=2.7,D=2.6;
  wall(-HW,HW,.3,1.9,0,'metal','#e8e8e2',{depth:D});box(0,1.9,-D/2,HW*2+.15,.12,D+.1,hex('#b8bcbc'),[0,8.4]);box(0,.95,.05,HW*2,.16,.04,hex('#2e7a8a'),[0,14.9]);box(0,.0,-.04,HW*2-.1,.3,.06,hex('#8a8a86'),[0,19.7]);
  win(-1.6,1.1,1.1,.6,0,{trim:'#2e7a8a',mull:2});win(1.6,1.1,1.1,.6,0,{trim:'#2e7a8a',mull:2});door(.2,.65,1.4,0,'#e8e8e2',{y0:.3,glass:1,trim:'#2e7a8a',step:false});
  box(.2,.0,.35,1.6,.3,.7,hex('#8a6040'),[3,17]);box(.2,0,.75,.9,.15,.2,hex('#8a6040'),[3,17]);
  tube([[1.9,1.95,-.6],[1.9,2.5,-.6]],.035,hex('#8a8c8e'),[0,19.4],{n:6});at(1.9,2.65,-.6,.4,()=>ell(0,0,0,.32,.32,.07,hex('#d8dcdc'),[0,19.2],{n:14,k:6,cut:0}),1,0,-.5);
  for(const[x,z,c]of[[-2.3,.5,'#d83a2a'],[-2.0,.7,'#3a6ab8'],[-1.1,.6,'#d83a2a'],[1.3,.6,'#2a8a3a'],[1.6,.75,'#e8c030'],[2.3,.5,'#d83a2a']])at(x,0,z,0,()=>{ell(0,.12,0,.09,.12,.08,hex(c==='#d83a2a'?'#3a6ab8':'#5a4a8a'),[0,14.1],{n:8,k:6});ell(0,.28,.0,.06,.06,.06,hex('#f0c8a0'),[0,14.2],{n:8,k:6});ell(0,.26,.04,.05,.05,.03,hex('#f4f0e8'),[0,14.25],{n:6,k:5});tube([[0,.32,0],[0,.5,0]],[.07,.005],hex(c),[0,14.3],{n:8})});crsLine(-3.8,-1.8,1.7,1.6);crsTires(3.5,.8,2);stvPlanter(-.9,.7,.8);cgRocker(1.4,1.0);cgRocker(2.0,.9);crsDrum(-3.2,.5,'#5a7a4a')});

// Carson: the retired logger's place. A saw blade on the gable, a spar pole with its guy lines, a chainsaw bear by the door
bld('crs_logger',4,3,()=>{const{HW,D}=house({HW:2.2,D:3.0,EH:2.0,RH:3.3,st:'board',col:['#6a5a42','#7a6a52','#8a7a62'],gable:'z',roof:['#7a2a22','#8e3a2a','#6a2018'],trim:'#4a1a14'});
  at(0,2.55,.06,0,()=>{for(let i=0;i<16;i++){const a=i/16*6.283;T3([0,0,0],[Math.cos(a)*.38,Math.sin(a)*.38,0],[Math.cos(a+.39)*.3,Math.sin(a+.39)*.3,0],hex('#b8bcc0'),[0,9.5])}ell(0,0,.02,.08,.08,.02,hex('#5a5a5a'),[0,19])});
  win(-1.2,.75,.8,.8,0,{trim:'#e0d4b0'});win(1.2,.75,.8,.8,0,{trim:'#e0d4b0'});door(0,.75,1.7,0,'#a83a2a',{trim:'#e0d4b0'});
  tube([[2.6,0,-.4],[2.6,4.6,-.4]],.09,hex('#8a6a44'),[4,17],{n:8});tube([[2.6,4.4,-.4],[.4,3.3,-1.5]],.015,hex('#3a3a3a'),[0,19],{n:4});tube([[2.6,4.4,-.4],[3.2,0,.6]],.015,hex('#3a3a3a'),[0,19],{n:4});ell(2.6,4.4,-.3,.09,.09,.06,hex('#3a3a3a'),[0,19]);
  at(.75,0,.5,0,()=>{ell(0,.3,0,.24,.3,.2,hex('#6a4428'),[6,17.6],{n:10,k:8,lump:.3,fq:3});ell(0,.72,.02,.17,.16,.15,hex('#6a4428'),[6,17.6],{n:10,k:8});ell(0,.68,.16,.07,.06,.05,hex('#8a6040'),[0,17.7]);for(const s of[-1,1])ell(s*.13,.86,0,.05,.05,.04,hex('#5a3a20'),[0,17.6])});
  for(const s of[-1,1])box(-1.6+s*.35,0,.8,.06,.5,.4,hex('#6a4428'),[4,17]);tube([[-2.1,.5,.8],[-1.1,.5,.8]],.1,hex('#8a6a44'),[3,17],{n:8,capc:hex('#e0b87a')});crsSawhorse(-2.9,.9);crsLogs(3.0,.8,4,1.8);cgWood(-3.3,.1,3,4,.5);crsRainBarrel(-2.0,.5)});

// Carson: the mossy river cabin, going back to the forest. Moss and two young firs on the roof, mushrooms at the door
bld('crs_moss',4,3,()=>{const{HW,D}=house({HW:2.1,D:3.0,EH:1.9,RH:3.3,st:'board',col:['#5a4a38','#6a5a48','#7a6a58'],roof:['#3e5a2a','#4a6a30','#34502a'],moss:'#5a8a34',trim:'#2a3a1e'});
  for(let i=0;i<16;i++)ell(rr(-2.2,2.2),rr(2.0,3.1),rr(-1.4,.3),rr(.18,.34),.07,rr(.14,.28),hex(['#6a9a3a','#5a8a30','#7aaa44'][i%3]),[1,8.6],{n:8,k:5});
  for(const[x,s]of[[-1.0,.8],[.9,.65]])at(x,2.9,-.9,0,()=>{tube([[0,0,0],[0,.3,0]],.04,hex('#5a3a22'),[4,17],{n:5});for(let k=0;k<3;k++)tube([[0,.25+k*.3,0],[0,.6+k*.3,0]],[.32-k*.08,.02],hex(['#2a4a2a','#335a30','#2e5230'][k]),[1,5.5],{n:10})},s);
  win(-1.2,.75,.75,.75,0,{trim:'#c8c0a0',mull:2});win(1.2,.75,.75,.75,0,{trim:'#c8c0a0'});door(0,.75,1.6,0,'#2e5a5a',{trim:'#c8c0a0',arch:1});
  for(const[x,z]of[[-.75,.4],[-.6,.55],[.7,.45],[1.7,.3]]){tube([[x,0,z],[x,.12,z]],.025,hex('#f0e8d8'),[0,14.1],{n:5});ell(x,.14,z,.09,.05,.09,hex('#c8302a'),[0,14.2],{n:8,k:5});ell(x+.03,.18,z+.03,.015,.01,.015,hex('#f4f0e8'),[0,14.3])};crsStep(0,1.1);crsStep(.2,1.5);crsStep(-.1,1.9);cgBoulder(-2.3,.7,.35,'#5a6a4a');bush(2.0,.9,1.1,'#2f5a2a');bush(-1.7,.8,.9,'#2f5a2a');crsRainBarrel(2.4,.3)});

// Carson National Fish Hatchery: a long CCC building, white with green trim, a salmon mural, a center gable
bld('crs_hatch',6,3,()=>{const HW=4.3,D=3.2;
  house({HW,D,EH:2.3,RH:3.5,st:'clap',col:['#ccd0c0','#d8dccc','#e4e8d8'],roof:['#2e5238','#3f6a4a','#24402c'],trim:'#24402c'});
  wall(-.9,.9,2.3,3.9,.4,'clap','#d8dccc',{tri:1});wall(-.9,.9,0,2.3,.4,'clap','#d8dccc',{depth:.8,body:false});roofGZ(-.9,.9,.4,-1.2,2.3,3.9,{ov:.2,trim:'#24402c'});
  sign('CARSON FISH HATCHERY',0,2.35,2.4,.32,.42,{bg:'#3f6a4a',trim:'#e8c878',font:'block'});door(0,.9,1.8,.4,'#3f6a4a',{glass:1,double:1});
  box(-2.55,.4,.02,2.6,1.4,.04,hex('#6a9ab4'),[0,13.9]);at(-2.55,1.1,.06,0,()=>{ell(0,0,0,.85,.28,.03,hex('#b8bcc0'),[0,14.1],{n:16,k:6});ell(0,-.04,.02,.7,.1,.02,hex('#d86a6a'),[0,14.2],{n:12,k:5});T3([.8,0,.01],[1.15,.28,.01],[1.15,-.28,.01],hex('#8a9098'),[0,14.1]);ell(-.6,.06,.04,.05,.05,.02,hex('#1e1c1c'),[0,14.3])});
  for(let i=0;i<9;i++)box(-3.7+i*.15,.45+Math.sin(i)*.06,.05,.1,.05,.01,hex('#4a7aa0'),[0,14.05]);
  for(const x of[2.0,3.3])win(x,.8,.85,.9,0,{trim:'#f2f0e6',rows:2,mull:2});win(-2.55,1.95,1.0,.25,0,{trim:'#f2f0e6',mull:4,sill:false});bush(-HW+.3,.5,.8);bush(HW-.3,.5,.8);stvLamp(-3.2,1.4,1.7);stvLamp(3.2,1.4,1.7);stvPlanter(-1.4,.7,.9);stvPlanter(1.4,.7,.9);crsTrough(4.9,.9,1.5);stvPicket(-4.9,-3.9,1.3);cgRocker(1.9,.6)});

// a gambrel (barn) roof with its ridge running back from you: steep lower slopes, shallow upper ones
function gambrel(x0,x1,zf,zb,ye,o={}){const cx=(x0+x1)/2,hw=(x1-x0)/2,ov=o.ov??.25,zb2=zb-(o.ovb??.2),L=zf-zb2+ov,yk=ye+(o.h1??hw*.85),yr=yk+(o.h2??hw*.45),xk=hw*.55,r=o.rows;
  for(const s of[-1,1]){slopeAny([cx+s*(hw+ov),ye-.15,zb2],[cx+s*xk,yk,zb2],[0,0,1],L,{sd:4+s,rows:r});slopeAny([cx+s*(xk+.02),yk-.05,zb2],[cx,yr+.05,zb2],[0,0,1],L,{sd:6+s,rows:r&&r-1})}
  const sh=y=>y<yk?hw-(hw-xk)*(y-ye)/(yk-ye):xk*(1-(y-yk)/(yr-yk));if(o.wall!==false)wall(x0,x1,ye,yr,zf-ov+.01,o.st||'board',o.col||'#a8382e',{shape:sh,body:false,step:o.step});
  const tc=o.trim||'#f4efe2',zt=zf+.03;for(const s of[-1,1]){trimLine([cx+s*(hw+ov),ye-.15,zt],[cx+s*xk,yk,zt],tc,.08);trimLine([cx+s*xk,yk,zt],[cx,yr+.05,zt],tc,.08)}return{yk,yr,sh}}

// Home Valley: the roadside store and cafe. Mint green over red brick, EAT and BAIT in the windows, a giant fiberglass steelhead on the roof
bld('hv_store',6,4,()=>{const HW=4.1,D=4.4;
  wall(-HW,HW,0,.8,.02,'brick','#b8483a',{bricks:['#a83a2e','#b8483a','#c8584a'],mortar:'#e8dcc8',body:false});wall(-HW,HW,.8,3.0,0,'plain','#9fc4ae',{depth:D});box(0,3.0,-D/2,HW*2,.08,D-.1,hex('#5a5a56'),[0,8.4]);
  Q([-HW-.3,3.0,.4],[HW+.3,3.0,.4],[HW+.3,3.55,-.3],[-HW-.3,3.55,-.3],hex('#f4ecd8'),[0,11.8]);box(0,3.0,.38,HW*2+.6,.12,.05,hex('#c8483a'),[0,14.9]);Q([-HW-.3,3.55,-.3],[HW+.3,3.55,-.3],[HW+.3,3.55,-D],[-HW-.3,3.55,-D],hex('#5a5a56'),[0,8.4]);
  for(const x of[-.7,.7])box(x,3.5,-1.4,.12,.9,.12,hex('#5a5a5e'),[0,19]);
  at(0,4.7,-1.4,.0,()=>{ell(0,0,0,2.0,.45,.38,hex('#8a9aa0'),[0,14.1],{n:20,k:10});ell(0,-.12,.22,1.7,.1,.12,hex('#e88a8a'),[0,14.2],{n:16,k:6});ell(0,-.3,.1,1.6,.18,.25,hex('#e8ece8'),[0,14.15],{n:16,k:6});
    for(let i=0;i<14;i++)ell(-1.2+i*.18,.18,.3,.03,.03,.02,hex('#3a4a4e'),[0,14.25]);T3([1.85,0,0],[2.55,.65,0],[2.55,-.55,0],hex('#7a8a90'),[0,14.1]);T3([-.1,.4,0],[.5,.4,0],[.0,.85,0],hex('#7a8a90'),[0,14.1]);ell(-1.6,.1,.3,.08,.08,.04,hex('#f4f0e8'),[0,14.3]);ell(-1.6,.1,.34,.04,.04,.02,hex('#1e1c1c'),[0,14.35])});
  sign('HOME VALLEY STORE',0,2.3,4.2,.48,.05,{bg:'#2a3a5a',trim:'#e8c878'});
  for(const s of[-1,1]){win(s*2.45,.95,2.2,1.15,0,{trim:'#f4ecd8',mull:1,glass:'#7a9aa4'});SG.push([s<0?'EAT':'BAIT',s*2.45,1.2,.1,1.6,.6,s<0?'#c8483a':'#2a5aa8','slab'])}
  door(0,.95,1.8,0,'#c8483a',{glass:1,trim:'#f4ecd8'});for(let i=0;i<6;i++)Q([-.75+i*.25,2.15,.04],[-.5+i*.25,2.15,.04],[-.5+i*.25,1.9,.45],[-.75+i*.25,1.9,.45],hex(i%2?'#f4f0e4':'#c8483a'),[0,14.6]);
  box(HW-.4,0,.35,.6,.85,.5,hex('#dde8ee'),[0,14.5]);SG.push(['ICE',HW-.4,.5,.62,.5,.2,'#2a5aa8','block']);
  at(-3.1,0,.75,0,()=>{for(let i=0;i<10;i++){const t=i/9,w_=.35*Math.sin(Math.min(1,t*1.15)*Math.PI)+.15;box(-1+t*2,.35,0,.22,.3,w_*2,hex(i%2?'#4a7aa0':'#5a8ab0'),[0,14.7])}box(0,.62,0,2.1,.06,.06,hex('#c8ccd0'),[0,19.2]);wheel(.0,.2,0,.2,.5)});crsRainBarrel(-4.5,.6);stvCrate(4.5,1.0,3);stvLamp(-3.0,1.4,1.7);stvLamp(3.0,1.4,1.7);stvPlanter(-1.2,.8,1.0);stvPlanter(1.4,.8,1.0);tlHay(-4.3,1.4,2);crsStep(0,1.3)});

// Home Valley: the motor court. Cream rooms with coral doors in a row, the office poking up in the middle, a big arrow sign with bulbs
bld('hv_motel',6,4,()=>{const HW=4.2,D=3.4;roofPal(['#3a5a5a','#4a6a6a','#2e4a4a']);
  wall(-HW,HW,0,2.1,0,'clap','#f6efdc',{depth:D});roofGX(-HW,HW,0,-D,2.05,2.8,{ov:.45,trim:'#2e4a4a'});
  wall(-.85,.85,0,2.9,.25,'brick','#c87a5a',{bricks:['#b86a4a','#c87a5a','#d88a6a'],mortar:'#f0e4d0',depth:1.2});pyr(0,-.35,2.2,1.6,2.85,.55,'#d8705a',{top:.55,topc:'#c8604a'});
  sign('VACANCY',0,2.35,1.3,.28,.3,{bg:'#f4ecd8',ink:'#c8302a',trim:'#5a3a2a',font:'block'});SG.push(['OFFICE',0,1.95,.33,1.0,.22,'#f4ecd8','block']);HOLES.push([-.6,.6,1.9,2.2,.25]);door(0,.75,1.7,.25,'#2e5a3e',{glass:1,trim:'#f4ecd8'});
  for(const[x,n]of[[-3.5,'1'],[-1.9,'2'],[1.9,'3'],[3.5,'4']]){door(x-.25,.62,1.65,0,'#e87a6a',{trim:'#f4ecd8'});SG.push([n,x-.25,1.25,.1,.3,.3,'#f4ecd8','slab']);win(x+.45,.85,.5,.75,0,{trim:'#6fb0b0',mull:1})}
  for(const x of[-2.9,2.6])at(x,0,.6,0,()=>{for(let i=0;i<4;i++)box(0,.35+i*.1,-.1-i*.04,.5,.06,.04,hex('#f4f0e8'),[0,14.6]);box(0,.3,.1,.5,.05,.4,hex('#f4f0e8'),[0,14.6]);for(const s of[-1,1])tube([[s*.24,0,.3],[s*.24,.3,.1],[s*.24,.75,-.25]],.025,hex('#c8ccd0'),[0,19],{n:4})});
  for(const x of[3.3,3.9])box(x,0,-1.0,.12,4.6,.12,hex('#6a6a6e'),[0,19.4]);box(3.6,4.5,-.95,1.6,.85,.1,hex('#6fb0b0'),[0,11.6]);box(3.6,4.58,-.88,1.45,.7,.04,hex('#f4ecd8'),[0,11.5]);SG.push(['MOTEL',3.6,4.6,-.82,1.3,.62,'#c8302a','slab']);
  box(2.95,3.85,-.92,1.9,.32,.08,hex('#e8b830'),[0,14.8]);T3([2.0,3.6,-.9],[2.0,4.42,-.9],[1.5,4.01,-.9],hex('#e8b830'),[0,14.8]);for(let i=0;i<9;i++)ell(2.2+i*.2,4.01,-.84,.045,.045,.03,hex('#fff4c0'),[2,23.2]);
  ell(-HW+.2,.4,.5,.15,.15,.15,hex('#e87aa0'),[0,14.4]);tube([[-HW+.2,0,.5],[-HW+.2,.3,.5]],.015,hex('#3a3a3a'),[0,19],{n:4});stvLamp(-3.4,1.4,1.7);stvLamp(3.4,1.4,1.7);stvPlanter(-2.0,.8,1.0);stvPlanter(2.0,.8,1.0);crsRainBarrel(-4.6,.5);crsDrum(4.7,.7,'#6a7a8a');cgRocker(-.9,.6);stvPicket(-4.8,-3.9,1.5)});

// Home Valley: the picnic shelter. Open timber frame, green metal roof, string lights, two tables, a horseshoe pit
bld('hv_shelter',5,2,()=>{const HW=3.2,D=2.2;
  for(const x of[-HW+.2,0,HW-.2])for(const z of[-.2,-D+.2])box(x,0,z,.22,2.2,.22,hex('#7a5434'),[4,17]);box(0,2.1,-.2,HW*2,.22,.18,hex('#6a4428'),[3,17]);box(0,2.1,-D+.2,HW*2,.22,.18,hex('#6a4428'),[3,17]);
  roofGX(-HW,HW,-.2,-D+.2,2.3,3.3,{mat:'metal',col:'#4a7a6a',ov:.55,trim:'#2e4a40'});sign('PICNIC SHELTER',0,2.4,2.6,.38,.38,{bg:'#3a2414',trim:'#e8c878'});
  for(let i=0;i<15;i++){const x=-HW+.25+i*(HW*2-.5)/14;ell(x,2.0-Math.sin((i%7)/7*3.14)*.12,-.05,.05,.06,.05,hex(['#fff4c0','#f4f0e8'][i%2]),[2,23.1],{n:6,k:5})}
  for(const x of[-1.5,1.5]){box(x,.68,-1.1,1.3,.07,.6,hex('#8a5a34'),[3,17]);for(const z of[-1.55,-.65])box(x,.4,z,1.3,.05,.22,hex('#8a5a34'),[3,17]);for(const s of[-1,1])box(x+s*.5,0,-1.1,.06,.68,.5,hex('#5a3a22'),[0,17.4])}
  box(-1.5,.75,-1.1,.5,.02,.4,hex('#c8302a'),[0,14.3]);for(const x of[-3.0,-1.8])tube([[x,0,.6],[x,.35,.6]],.025,hex('#6a6a6a'),[0,19],{n:4});box(-2.4,0,.6,1.6,.03,.5,hex('#b89a6a'),[5,9.2]);at(-2.8,.05,.6,0,()=>{for(let i=0;i<10;i++){const a=Math.PI*(.15+.7*i/9),b=Math.PI*(.15+.7*(i+1)/9);tube([[Math.cos(a)*.12,0,Math.sin(a)*.12],[Math.cos(b)*.12,0,Math.sin(b)*.12]],.02,hex('#8a8c8e'),[0,19],{n:4})}});
  for(const s of[-1,1])ell(s*(HW+.3),.25,-.3,.3,.25,.25,hex('#8a857f'),[0,9.6],{n:9,k:7,lump:.4,fq:2});crsRainBarrel(-3.6,.4);cgWood(3.5,.3,3,3,.5);stvCrate(-3.4,1.0,2);cgBoulder(3.9,.9,.35)});

// Cook: the hatchery in the old sawmill. Weathered boards, a rusted roof, a flume and a water wheel
bld('ck_hatch',6,4,()=>{const HW=3.0,D=4.0;roofPal(['#a8582e','#b86a3a','#8a4a26'],'#7a4a2a');
  house({HW,D,EH:2.8,RH:4.8,st:'board',col:['#7a6a58','#8a7a68','#9a8a78'],gable:'z',gst:'board',gcol:'#8a7a68',roof:['#a8582e','#b86a3a','#8a4a26'],trim:'#5a3a22',chim:[1.6,-2.2],chimCol:'#7a3a2a'});
  for(let i=0;i<5;i++)ell(rr(-2.6,2.6),rr(3.2,4.2),rr(-2,-.6),rr(.2,.4),.04,rr(.15,.3),hex('#c88a4a'),[0,8.6],{n:8,k:5});
  win(0,3.3,.8,.7,0,{trim:'#e8dcc0',rows:2});sign('FISH HATCHERY',0,2.35,3.4,.48,.06,{bg:'#3a5a3a',trim:'#e8c878'});
  win(1.0,.8,.7,.9,0,{trim:'#e8dcc0',rows:2});win(2.1,.8,.7,.9,0,{trim:'#e8dcc0',rows:2});door(-.6,1.0,1.8,0,'#7a2a22',{double:1,trim:'#e8dcc0'});
  for(const x of[-3.6,-4.3])box(x,0,-.5,.1,2.6,.1,hex('#5a3a22'),[4,17]);box(-3.4,2.55,-.5,2.2,.12,.4,hex('#6a4428'),[3,17]);box(-3.4,2.62,-.5,2.15,.04,.3,hex('#6ab4c4'),[0,10.4]);
  at(-3.6,1.25,.2,0,()=>{for(let i=0;i<16;i++){const a=i/16*6.283;tube([[0,0,0],[Math.cos(a)*1.15,Math.sin(a)*1.15,0]],.05,hex('#3a5a7a'),[3,17],{n:5});box(Math.cos(a)*1.1,Math.sin(a)*1.1-.12,0,.24,.24,.3,hex('#6a4428'),[3,17])}for(let i=0;i<32;i++){const a=i/32*6.283,b=(i+1)/32*6.283;tube([[Math.cos(a)*1.2,Math.sin(a)*1.2,0],[Math.cos(b)*1.2,Math.sin(b)*1.2,0]],.07,hex('#5a3a20'),[3,17],{n:5})}ell(0,0,.1,.18,.18,.1,hex('#2a2a2a'),[0,19])});
  ell(-3.6,.02,.6,1.3,.02,.45,hex('#6ab4c4'),[0,10.4],{n:14,k:4});for(let i=0;i<3;i++)tube([[2.0+i*.3,.18+(i==2?.3:0),.6-(i==2?.15:0)],[2.0+i*.3,.18+(i==2?.3:0),1.1-(i==2?.15:0)]].map((p,k)=>i==2?[2.3,.48,.45+k*.5]:p),.17,hex('#8a6a44'),[6,17],{n:10,capc:hex('#e0b87a')});stvLamp(-3.4,1.4,1.7);stvLamp(3.4,1.4,1.7);stvPlanter(-1.6,.8,1.0);stvPlanter(1.6,.8,1.0);crsRainBarrel(-4.0,.4);crsTrough(4.2,1.0,1.4);cgBoulder(4.8,1.2,.4)});

// Cook: the round house in the old sawdust burner. Rusted steel cone, the screen dome on top, arched windows cut in
bld('ck_burner',4,3,()=>{const cz=-1.3,R0=1.9,R1=1.0,H=3.6,r=y=>R0+(R1-R0)*y/H,rs=y=>z=>cz+r(y);
  for(let i=0;i<24;i++){const a0=i/24*6.283,a1=(i+1)/24*6.283,c=hex(['#8a4a34','#9a5440','#7a4030'][i%3]);Q([Math.cos(a0)*R0,0,cz+Math.sin(a0)*R0],[Math.cos(a1)*R0,0,cz+Math.sin(a1)*R0],[Math.cos(a1)*R1,H,cz+Math.sin(a1)*R1],[Math.cos(a0)*R1,H,cz+Math.sin(a0)*R1],c,[4,13.2])}
  for(let k=1;k<6;k++){const y=k*H/6;for(let i=0;i<24;i++){const a0=i/24*6.283,a1=(i+1)/24*6.283;if(Math.sin(a0)<0&&Math.sin(a1)<0)continue;tube([[Math.cos(a0)*r(y),y,cz+Math.sin(a0)*r(y)],[Math.cos(a1)*r(y),y,cz+Math.sin(a1)*r(y)]],.025,hex('#6a3424'),[0,13.25],{n:4})}}
  ell(0,H,cz,R1+.05,.9,R1+.05,hex('#8a8c8e'),[0,8.2],{n:16,k:8,cut:0});for(let i=0;i<8;i++){const a=i/8*3.1416;tube([[Math.cos(a)*(R1+.05),H,cz+Math.sin(a)*(R1+.05)],[0,H+.9,cz]],.02,hex('#5a5a5e'),[0,19],{n:4})}tube([[0,H+.85,cz],[0,H+1.25,cz]],.07,hex('#3a3a3a'),[0,19],{n:6});
  const zf=y=>cz+r(y)+.02;win(0,2.45,.45,.45,zf(2.7),{trim:'#efe4cc',mull:2,rows:2,sill:false});win(-.95,.75,.45,.65,zf(1.1)-.2,{arch:1,trim:'#efe4cc',mull:1});win(.95,.75,.45,.65,zf(1.1)-.2,{arch:1,trim:'#efe4cc',mull:1});
  door(0,.7,1.55,zf(.8),'#2e5a6a',{trim:'#efe4cc'});for(const s of[-1,1])bush(s*1.7,.6,.6);crsDrum(2.6,.8,'#8a8f98');crsDrum(3.1,.6,'#a83a2a');cgWood(-3.0,.3,3,4,.5);cgBoulder(-2.6,1.2,.4);crsTires(2.9,1.4,3)});

// Cook: the little train depot. Yellow boards, wide brown eaves, a clock in the gable, a semaphore on its mast
bld('ck_depot',4,3,()=>{const HW=2.2,D=2.6;roofPal(['#4a2e1c','#5a3a24','#3a2414']);
  wall(-HW,HW,0,2.1,0,'board',['#c8a858','#d8b868','#e8c878'],{depth:D,step:.3});roofGX(-HW,HW,0,-D,2.05,3.1,{ov:.75,trim:'#2e4a3a'});
  wall(-.7,.7,2.1,2.95,.5,'board','#d8b868',{tri:1});roofGZ(-.7,.7,.5,-.6,2.1,3.0,{ov:.2,trim:'#2e4a3a'});ell(0,2.42,.53,.18,.18,.03,hex('#f8f6f0'),[0,14.1],{n:12,k:6});tube([[0,2.42,.57],[0,2.55,.57]],.02,hex('#1e1c1c'),[0,19],{n:4});tube([[0,2.42,.57],[.08,2.4,.57]],.02,hex('#1e1c1c'),[0,19],{n:4});
  for(const s of[-1,1])box(s*(HW+.1),1.5,.5,.06,.06,.9,hex('#2e4a3a'),[0,11.4]);sign('COOK',0,1.85,.9,.26,.03,{bg:'#f4ecd8',ink:'#2a1a10',trim:'#2e4a3a',font:'block'});
  win(-1.3,.7,.8,.8,0,{trim:'#2e4a3a',rows:2});win(1.3,.7,.8,.8,0,{trim:'#2e4a3a',rows:2});door(0,.75,1.65,0,'#2e4a3a',{glass:1});
  box(0,0,.5,HW*2+.6,.14,1.0,hex('#8a6a44'),[3,17]);box(-1.6,.14,.7,.5,.45,.45,hex('#8a5a34'),[3,17]);box(-1.6,.6,.7,.4,.35,.4,hex('#7a4a2a'),[3,17]);
  tube([[HW+.6,0,.4],[HW+.6,3.6,.4]],.05,hex('#e8e4dc'),[0,19.4],{n:6});Q([HW+.62,3.35,.47],[HW+1.35,3.55,.47],[HW+1.35,3.7,.47],[HW+.62,3.5,.47],hex('#c8302a'),[0,14.8]);ell(HW+.6,3.4,.48,.07,.07,.03,hex('#2a8a3a'),[2,23.3]);crsHitch(-1.8,-.4,1.5);stvLamp(1.9,1.4,1.7);stvCrate(2.4,.8,3);crsRainBarrel(-2.6,.5);stvPlanter(.9,.7,.8);crsStep(0,1.2)});

// Cook: the retired caboose on its own bit of track. Red, a cupola, yellow rails on the platforms
bld('ck_caboose',4,3,()=>{const L=3.6,rd=hex('#a8342a');
  for(let i=0;i<9;i++)box(-2.4+i*.6,0,-.6,.2,.08,1.4,hex('#5a4030'),[3,17]);for(const z of[-.1,-1.1])box(0,.08,z,5.2,.08,.08,hex('#8a8c8e'),[0,19.3]);
  for(const x of[-1.2,1.2]){box(x,.25,-.6,1.0,.3,1.0,hex('#2a2a2a'),[0,19]);for(const s of[-.35,.35])wheel(x+s,.3,-.05,.22,.1)}
  box(0,.55,-.6,L+1.0,.15,1.2,hex('#2a2a2a'),[0,19]);wall(-L/2,L/2,.7,2.5,0,'board',['#983026','#a8342a','#b8443a'],{depth:1.2,step:.25});box(0,2.5,-.6,L+.2,.12,1.4,hex('#2a2a2a'),[0,8.4]);
  box(0,2.62,-.6,1.4,.75,1.0,rd,[0,13.4]);box(0,3.37,-.6,1.6,.1,1.2,hex('#2a2a2a'),[0,8.4]);for(const x of[-.35,.35])win(x,2.75,.45,.45,-.08,{trim:'#e8dcc0',sill:false,mull:1});
  for(const x of[-1.2,1.2])win(x,1.3,.6,.6,0,{trim:'#e8dcc0',box:1});door(0,.6,1.6,0,'#e8b830',{y0:.7,step:false,trim:'#e8dcc0'});SG.push(['SP&S',0,2.28,.08,1.0,.2,'#e8c878','block']);
  for(const s of[-1,1]){box(s*(L/2+.3),1.4,-.6,.05,.05,1.1,hex('#e8b830'),[0,14.7]);for(const z of[-.05,-1.15])box(s*(L/2+.3),.7,z,.05,.75,.05,hex('#e8b830'),[0,14.7])}tube([[-1.3,2.6,-.9],[-1.3,3.1,-.9]],.06,hex('#2a2a2a'),[0,19],{n:6});
  for(let i=0;i<3;i++)box(0,.5-i*.17,.15+i*.15,.7,.05,.15,hex('#7a5a3a'),[3,17]);stvLamp(-2.2,1.3,1.7);stvCrate(2.4,1.0,2);crsRainBarrel(2.9,.8);crsStep(-.2,1.2);cgBoulder(-2.6,1.0,.3)});

// Cook: the house on pilings, nets hung to dry, floats, a skiff under the deck
bld('ck_stilts',4,3,()=>{const HW=2.2,D=2.6,y0=1.4;roofPal(['#5a3a2a','#6e4a36','#4a2e20']);
  for(const x of[-HW+.15,0,HW-.15])for(const z of[.75,-D+.3])tube([[x,0,z],[x,y0,z]],.1,hex('#5a4a3a'),[4,17],{n:8});
  wall(-HW,HW,y0,y0+1.8,0,'board',['#6a7a80','#7a8a90','#8a9aa0'],{depth:D,step:.3});box(0,y0-.2,.4,HW*2+.4,.18,.9,hex('#7a5a3a'),[3,17]);roofGX(-HW,HW,0,-D,y0+1.75,y0+2.9,{trim:'#3a2a1e'});
  box(0,y0+.5,.82,HW*2+.4,.05,.05,hex('#5a3a22'),[0,11.4]);for(let x=-HW;x<=HW+.1;x+=.2)if(Math.abs(x)>.5)box(x,y0,.82,.03,.5,.03,hex('#5a3a22'),[0,11.4]);
  win(-1.3,y0+.6,.75,.7,0,{trim:'#e8dcc0'});win(1.3,y0+.6,.75,.7,0,{trim:'#e8dcc0'});door(0,.7,1.55,0,'#d86a2a',{y0:y0,step:false,trim:'#e8dcc0'});
  for(let i=0;i<7;i++)box(0,y0-.32-i*.2,1.0+i*.16,.8,.06,.18,hex('#7a5a3a'),[3,17]);
  for(const x of[-1.5,1.5]){for(let k=0;k<7;k++)tube([[x-.5+k*.16,y0-.15,.88],[x-.45+k*.15,.4,.95]],.008,hex('#c8c0a8'),[0,14.1],{n:3});for(let k=0;k<4;k++)tube([[x-.5,y0-.25-k*.25,.9],[x+.5,y0-.25-k*.25,.9]],.008,hex('#c8c0a8'),[0,14.1],{n:3});for(let k=0;k<3;k++)ell(x-.3+k*.3,.45,.97,.07,.07,.06,hex(['#e8782a','#f4f0e8','#e8c030'][k]),[0,14.3])}
  at(-1.0,0,-.6,0,()=>{for(let i=0;i<8;i++){const t=i/7,w_=.3*Math.sin(t*Math.PI)+.08;box(-.9+t*1.8,0,0,.24,.25,w_*2,hex('#e8e4dc'),[0,14.6])}});cgWood(-2.9,.3,3,4,.5);crsRainBarrel(2.7,.5);crsStep(0,1.1);crsStep(.2,1.5);cgBoulder(-3.3,1.0,.35);cgTorch(1.8,1.1)});

// Underwood: the Spring Creek hatchery in a white gambrel barn, a round tank tower beside it
bld('uw_hatch',6,3,()=>{const HW=2.8,D=3.4,cx=-.8;roofPal(['#22485a','#2f5a6a','#1a3a4a']);
  at(cx,0,0,0,()=>{wall(-HW,HW,0,2.2,0,'board',['#e4e0d4','#f2eee2','#faf8f0'],{depth:D,step:.3});gambrel(-HW,HW,0,-D,2.2,{col:'#f2eee2',trim:'#2f5a6a',h1:1.3,h2:.8});
    win(0,2.75,.65,.65,.27,{trim:'#2f5a6a',rows:2});sign('SPRING CREEK HATCHERY',0,2.0,3.5,.38,.27,{bg:'#2f5a6a',trim:'#e8c878',font:'block'});
    win(-1.9,.7,.8,.8,0,{trim:'#2f5a6a',rows:2});win(1.9,.7,.8,.8,0,{trim:'#2f5a6a',rows:2});door(0,1.2,1.75,0,'#2f5a6a',{double:1,glass:1,trim:'#f2eee2'});
    box(-2.5,0,.02,.6,.6,.04,hex('#c8302a'),[0,14.5]);for(const s of[-1,1])tube([[-2.75,.05,.06],[-2.25,.55,.06]].map(p=>s<0?p:[p[0]===-2.75?-2.25:-2.75,p[1],p[2]]),.03,hex('#f4f0e8'),[0,14.6],{n:4});
    tube([[0,4.3,-.5],[0,4.8,-.5]],.025,hex('#3a3a3a'),[0,19],{n:4});Q([-.05,4.7,-.5],[.45,4.7,-.5],[.45,4.85,-.5],[-.05,4.85,-.5],hex('#c8302a'),[0,14.8])});
  const tx=3.2,tz=-1.6,tr=.95;tube([[tx,0,tz],[tx,3.4,tz]],tr,u=>mixc(hex('#8a929a'),hex('#a0a8b0'),vn(u*12,4)),[0,13.6],{n:18});for(let k=1;k<6;k++)tube([[tx,k*.6,tz],[tx,k*.6+.04,tz]],tr+.02,hex('#6a727a'),[0,13.65],{n:18});
  pyr(tx,tz,2.2,2.2,3.4,1.1,'#2f5a6a',{id:8.5});ell(tx,1.6,tz+tr+.02,.36,.36,.05,hex('#3a7a9a'),[0,14.3],{n:14,k:6});ell(tx,1.6,tz+tr+.06,.22,.08,.02,hex('#e86a5a'),[0,14.4],{n:10,k:5});stvLamp(-3.2,1.4,1.7);stvLamp(2.4,1.4,1.7);stvPlanter(-1.8,.8,1.0);stvPlanter(.9,.8,1.0);crsTrough(3.7,.9,1.4);crsRainBarrel(-3.8,.4);stvPicket(-4.6,-3.8,1.3)});

// Underwood: the orchard farmhouse. White, gray roof, red trim, a porch, a pear tree and crates of fruit
bld('uw_farm',4,3,()=>{const{HW,D}=house({HW:2.1,D:3.0,EH:3.2,RH:4.5,st:'clap',col:'#f8f4e8',roof:['#4a5a5a','#5a6a6a','#3e4a4a'],trim:'#2e3a3a'});
  wall(-.8,.8,3.2,4.6,.1,'clap','#f8f4e8',{tri:1});roofGZ(-.8,.8,.1,-1.0,3.2,4.65,{ov:.18,trim:'#2e3a3a'});win(0,3.4,.45,.6,.12,{trim:'#a83a2e',rows:2});
  for(const x of[-1.3,0,1.3])win(x,2.0,.55,.8,0,{trim:'#a83a2e',rows:2});porch(-HW,HW,0,.9,1.6,{posts:[-HW+.1,0,HW-.1],post:'#f8f4e8',rail:'#f8f4e8',gap:.0,mat:'metal',col:'#4a5a5a'});
  win(-1.25,.55,.75,.85,0,{trim:'#a83a2e',rows:2});win(1.25,.55,.75,.85,0,{trim:'#a83a2e',rows:2});door(0,.7,1.5,0,'#a83a2e',{glass:1});
  at(HW+.65,0,.3,0,()=>{tube([[0,0,0],[0,1.2,0]],.08,hex('#5a3a22'),[4,17],{n:6});ell(0,1.6,0,.6,.6,.5,hex('#4a8a3a'),[1,6],{n:12,k:10,lump:.4,fq:3});for(let i=0;i<6;i++)ell(rr(-.45,.45),rr(1.2,2.0),.45,.07,.09,.06,hex('#d8c84a'),[0,14.2])});
  for(const x of[-1.5,-1.0]){box(x,0,1.15,.45,.32,.35,hex('#b8844a'),[3,17]);for(let k=0;k<4;k++)ell(x-.12+(k%2)*.24,.36,1.08+Math.floor(k/2)*.16,.08,.09,.08,hex('#d8c84a'),[0,14.1])};stvPicket(-2.6,-1.2,1.5);stvPicket(1.2,2.6,1.5);crsRainBarrel(2.4,.5);tlHay(-2.6,.6,2);stvPlanter(-.9,.7,.7);cgRocker(1.3,.6);crsStep(0,1.2)});

// Underwood: the red gambrel barn made into a house. White trim, a peaked window up top, a weathervane, hay
bld('uw_barn',4,3,()=>{const HW=2.3,D=3.2;roofPal(['#3a3a3e','#4a4a4e','#2e2e32']);
  wall(-HW,HW,0,2.2,0,'board',['#983026','#a8382e','#b8483a'],{depth:D,step:.24});const{yr}=gambrel(-HW,HW,0,-D,2.2,{col:'#a8382e',trim:'#f4efe2',h1:1.3,h2:.8});
  win(0,2.65,.75,.75,.26,{trim:'#f4efe2',mull:2,rows:1});T3([-.45,3.52,.3],[.45,3.52,.3],[0,3.85,.3],hex('#f4efe2'),[0,11]);
  win(-1.4,.8,.8,.8,0,{trim:'#f4efe2',box:1});win(1.4,.8,.8,.8,0,{trim:'#f4efe2',box:1});door(0,.85,1.8,0,'#5a2a22',{glass:1,trim:'#f4efe2'});trimLine([-.6,1.95,.08],[0,2.2,.08],'#f4efe2',.05);trimLine([.6,1.95,.08],[0,2.2,.08],'#f4efe2',.05);
  tube([[0,yr,-.4],[0,yr+.6,-.4]],.025,hex('#3a3a3a'),[0,19],{n:4});tube([[-.3,yr+.45,-.4],[.3,yr+.45,-.4]],.02,hex('#3a3a3a'),[0,19],{n:4});ell(0,yr+.65,-.4,.12,.06,.04,hex('#3a3a3a'),[0,19]);
  tube([[-2.1,.3,.7],[-2.1,.3,.85]],.32,hex('#d8b860'),[5,14.9],{n:14,capc:hex('#c8a850')});box(2.1,0,.7,.7,.4,.4,hex('#d8b860'),[5,14.9]);tlHay(-3.0,.9,3);tlHay(-2.3,.9,2);crsTrough(2.9,1.1,1.4);crsHitch(2.3,3.7,1.7);crsRainBarrel(-3.6,.4);stvCrate(3.4,.3,2)});

// Underwood: the water tower house. A tapering cream base, the old tank room on top with a balcony, a wind sock and kites for the bluff
bld('uw_tower',4,3,()=>{const tl='#3a7a8a';roofPal(['#2e6a7a','#3a7a8a','#2a5a6a']);
  wall(-1.3,1.3,0,3.0,0,'board',['#d8d2c0','#e8e2d0','#f0ead8'],{shape:y=>1.3-y*.12,step:.3});box(0,0,-1.2,2.1,3.0,2.3,hex('#e8e2d0'),[0,13]);
  box(0,3.0,-1.1,3.0,.12,2.9,hex('#6a4a30'),[3,17]);wall(-1.2,1.2,3.1,4.4,-.15,'board',['#7a5a3a','#8a6a4a','#9a7a5a'],{depth:2.0,step:.24});pyr(0,-1.15,3.0,2.8,4.35,1.0,tl,{id:8.5});
  box(0,3.6,.35,3.0,.05,.05,hex('#5a3a22'),[0,11.4]);for(let x=-1.45;x<=1.5;x+=.18)box(x,3.1,.35,.03,.5,.03,hex('#5a3a22'),[0,11.4]);win(0,3.5,1.0,.55,-.15,{trim:'#e8dcc0',mull:2});
  win(0,1.8,.9,.7,0,{trim:'#2a5a6a',mull:2});door(0,.75,1.55,0,'#e8902a',{trim:'#2a5a6a'});
  wall(-2.6,-1.4,0,1.3,-.3,'clap','#e8e8e0',{depth:1.2});wall(-2.6,-1.4,1.3,1.9,-.3,'clap','#e8e8e0',{tri:1});roofGZ(-2.6,-1.4,-.3,-1.5,1.3,1.95,{ov:.15,trim:'#2a5a6a'});win(-2.0,.55,.45,.5,-.3,{trim:'#2a5a6a'});
  tube([[2.2,0,.2],[2.2,3.8,.2]],.03,hex('#8a8c8e'),[0,19.4],{n:5});for(let i=0;i<4;i++)tube([[2.25+i*.18,3.7,.2],[2.43+i*.18,3.68,.2]],.1-i*.012,hex(i%2?'#f4f0e8':'#e8582a'),[0,14.8],{n:8});
  at(-1.7,4.4,.1,.6,()=>{Q([0,.3,0],[.22,0,0],[0,-.3,0],[-.22,0,0],hex('#e8c030'),[0,14.6]);T3([0,.3,.01],[.22,0,.01],[0,0,.01],hex('#c8302a'),[0,14.65]);T3([0,-.3,.01],[-.22,0,.01],[0,0,.01],hex('#c8302a'),[0,14.65])});tube([[-1.7,4.1,.1],[-1.6,3.5,.1],[-1.75,3.2,.1]],.01,hex('#c8302a'),[0,14.6],{n:3});
  for(const[x,c]of[[1.6,'#e8c030'],[1.85,'#3a8ad8']])at(x,0,.4,0,()=>ell(0,.85,0,.11,.85,.05,hex(c),[0,14.7],{n:10,k:8}));cgWood(-1.2,.2,3,4,.5);crsRainBarrel(1.8,.4);crsStep(0,1.1);crsLantern(1.1,1.9,.3);cgBoulder(-2.2,.8,.35)});

// Stabler: the log store with a giant ice cream cone. Stone base, a green hip roof, the sign up on the roof
bld('stb_store',4,3,()=>{const HW=2.5,D=3.0;roofPal(['#22382a','#2c4a34','#1c2e22']);
  wall(-HW,HW,0,.5,.03,'stone','#8a857f',{stones:['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',body:false});wall(-HW,HW,.5,2.2,0,'log','#6a4830',{logs:['#5e3c22','#6a4830','#7a5638'],ends:1,depth:D});
  pyr(0,-D/2,HW*2+.8,D+.8,2.15,1.7,'#2c4a34',{id:8.4});box(0,2.05,.36,HW*2+.8,.14,.06,hex('#1c2e22'),[0,11.8]);
  for(const s of[-1,1])box(s*.95,2.3,.3,.06,.6,.06,hex('#3a2414'),[4,17]);sign('STABLER STORE',0,2.6,2.6,.5,.34,{bg:'#3a2414',trim:'#e8c878',hole:false});
  porch(-HW,HW,0,.6,2.0,{roof:false,posts:[],deck:'#7a5638'});win(-1.4,.9,.9,.8,0,{trim:'#e8dcc0',mull:2});win(.95,.9,.7,.8,0,{trim:'#e8dcc0'});door(-.15,.75,1.6,0,'#2e5a3a',{glass:1});bench(-1.4,.45,.9);
  at(1.95,0,.55,0,()=>{tube([[0,0,0],[0,1.1,0]],[.04,.32],u=>mixc(hex('#c8904a'),hex('#a8743a'),(Math.floor(u*8)%2)*.6),[0,14.1],{n:12});ell(0,1.25,0,.36,.3,.34,hex('#f4ecd8'),[0,14.2],{n:12,k:8,lump:.2,fq:3});ell(0,1.6,0,.3,.26,.3,hex('#7a4a9a'),[0,14.3],{n:12,k:8,lump:.2,fq:3});ell(0,1.9,0,.22,.2,.22,hex('#e88aa8'),[0,14.4],{n:12,k:8,lump:.2,fq:3});ell(0,2.13,0,.08,.08,.08,hex('#c8302a'),[0,14.5])});crsRainBarrel(-3.0,.6);stvCrate(3.0,.9,3);cgBoulder(-3.1,1.1,.4);stvPlanter(-.8,.8,.9);stvLamp(2.7,1.3,1.7);cgRocker(1.9,.5);crsStep(0,1.3)});

// Stabler: the Canopy Crane field lab. A steel building with a shed roof, and the yellow tower crane standing up out of the trees behind
bld('stb_crane',5,3,()=>{const HW=3.1,D=2.8,yl=hex('#e8b830');
  wall(-HW,HW,.4,2.4,0,'metal','#b8c0b4',{depth:D});wall(-HW,HW,0,.4,.03,'stone','#8a857f',{stones:['#7d7a78','#99938c','#5c5a5e'],mortar:'#4a4844',body:false});
  slopeAny([-HW-.3,2.4,.3],[HW+.3,2.95,.3],[0,0,-1],D+.6,{mat:'metal',col:'#3a5a48'});wall(-HW,HW,2.4,2.95,0,'metal','#b8c0b4',{shape:y=>HW,body:false});
  sign('CANOPY CRANE',0,1.85,3.6,.42,.05,{bg:'#2e4a3a',trim:'#e8b830'});
  win(-2.0,.75,1.2,.8,0,{trim:'#2e4a3a',mull:2});win(2.0,.75,1.2,.8,0,{trim:'#2e4a3a',mull:2});door(0,.8,1.65,0,'#2e4a3a',{glass:1,trim:'#e8b830',y0:.0});
  const tx=.9,tz=-2.4,TH=8.6,w=.45;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])tube([[tx+a*w,0,tz+b*w],[tx+a*w,TH,tz+b*w]],.04,yl,[0,14.8],{n:5});
  for(let y=0;y<TH;y+=.5)for(const[a,b,c,d]of[[-1,1,1,1],[1,1,1,-1]]){tube([[tx+a*w,y,tz+b*w],[tx+c*w,y+.5,tz+d*w]],.02,yl,[0,14.8],{n:4});tube([[tx+a*w,y,tz+b*w],[tx+c*w,y,tz+d*w]],.02,yl,[0,14.8],{n:4})}
  for(const s of[-1,1])tube([[tx-4.2,TH-.2+(s>0?.4:0),tz+.2],[tx+2.0,TH-.2+(s>0?.4:0),tz+.2]],.04,yl,[0,14.8],{n:5});for(let x=-4.2;x<2;x+=.4)tube([[tx+x,TH-.2,tz+.2],[tx+x+.4,TH+.2,tz+.2]],.02,yl,[0,14.8],{n:4});
  box(tx+2.1,TH-.45,tz+.2,.55,.55,.5,hex('#5a5a5e'),[0,19]);tube([[tx+w,TH+.2,tz],[tx,TH+1.1,tz],[tx-3.4,TH+.25,tz+.2]],.015,hex('#3a3a3a'),[0,19],{n:3});
  tube([[tx-2.6,TH-.2,tz+.2],[tx-2.6,TH-1.6,tz+.2]],.012,hex('#3a3a3a'),[0,19],{n:3});box(tx-2.6,TH-2.1,tz+.2,.5,.5,.5,hex('#e8b830'),[0,14.85]);box(tx-2.6,TH-1.95,tz+.46,.36,.22,.02,hex('#7ab0c8'),[0,10.5]);
  for(const[x,c]of[[-2.7,'#c8302a'],[-2.4,'#3a6ab8'],[-2.1,'#e8b830']])ell(x,.14,.45,.14,.14,.14,hex(c),[0,14.2+x*.01],{n:10,k:8});sign('BAND DATA',2.4,.3,.6,.3,.45,{bg:'#f4ecd8',ink:'#b02a22',trim:'#2e4a3a',font:'block'});crsDrum(3.6,.8,'#8a8f98');crsDrum(4.1,.7,'#e8b830');stvCrate(-3.7,.8,3,'#7a8a9a');stvLamp(-2.7,1.3,1.7);stvLamp(2.7,1.3,1.7);cgBoulder(4.2,1.2,.35)});

// Stabler: an old fire lookout turned house, up on timber legs. Glass all round the cab, a catwalk, a ladder
bld('stb_lookout',4,3,()=>{const y0=2.5,W=2.4;roofPal(['#22382a','#2c4a34','#1c2e22']);
  for(const s of[-1,1])for(const z of[.2,-2.4]){tube([[s*1.5,0,z+(z>0?.2:-.2)],[s*1.0,y0,z]],.08,hex('#6a4a30'),[4,17],{n:6})}for(const s of[-1,1])tube([[s*1.45,.3,.35],[-s*1.05,y0-.2,.2]],.04,hex('#6a4a30'),[4,17],{n:5});
  wall(-1.0,1.0,0,1.8,-.3,'board',['#5a3a24','#6a4a30','#7a5a3a'],{depth:1.6,step:.24});door(.2,.6,1.45,-.3,'#2e5a3a',{trim:'#e8dcc0'});
  box(0,y0,-1.1,W+1.0,.14,W+1.0,hex('#6a4a30'),[3,17]);box(0,y0+.12,-1.1,W,.4,W,hex('#e8e0cc'),[0,13]);wall(-W/2,W/2,y0+.52,y0+1.4,.1,'plain','#3e5a64',{depth:W,id:10.5});
  for(let i=0;i<=5;i++)box(-W/2+i*W/5,y0+.5,.12,.06,.95,.04,hex('#e8e0cc'),[0,11]);box(0,y0+.9,.13,W,.04,.03,hex('#e8e0cc'),[0,11]);CW.push([0,y0+.52,W,.88,.13]);
  pyr(0,-1.1,W+1.0,W+1.0,y0+1.4,.9,'#2c4a34',{id:8.4});tube([[0,y0+2.3,-1.1],[0,y0+2.8,-1.1]],.02,hex('#3a3a3a'),[0,19],{n:4});
  box(0,y0+.75,.38,W+1.0,.05,.05,hex('#5a3a22'),[0,11.4]);for(let x=-1.65;x<=1.7;x+=.2)box(x,y0+.14,.38,.03,.6,.03,hex('#5a3a22'),[0,11.4]);
  for(const s of[0,1])tube([[1.4+s*.4,0,.6],[1.2+s*.4,y0+.1,.3]],.03,hex('#7a5a3a'),[4,17],{n:4});for(let k=0;k<9;k++){const t=k/8;tube([[1.4-t*.2,t*y0,.6-t*.3],[1.8-t*.2,t*y0,.6-t*.3]],.02,hex('#7a5a3a'),[4,17],{n:4})}
  for(const s of[-1,1])bush(s*1.7,.6,.6);cgWood(-1.2,.2,3,4,.5);crsRainBarrel(1.7,.4);crsStep(0,1.1);cgTorch(1.7,1.1);cgBoulder(-2.1,.8,.35)});

// Stabler: the squared-log cabin with a red canoe under the eaves, a paddle by the door
bld('stb_canoe',4,3,()=>{const{HW,D}=house({HW:2.2,D:3.0,EH:2.2,RH:3.6,st:'log',col:'#4a3a2c',logs:['#3e3024','#4a3a2c','#5a4a38'],gable:'z',gst:'board',gcol:'#4a3a2c',roof:['#22382a','#2c4a34','#1c2e22'],moss:'#5a7a34'});
  for(let y=.27;y<2.2;y+=.27)box(0,y,.02,HW*2,.04,.04,hex('#e8dcc0'),[0,13.05]);
  win(0,2.55,.55,.5,0,{trim:'#e8dcc0',mull:1});
  at(0,2.0,.35,0,()=>{for(let i=0;i<16;i++){const t=i/15,w_=.2*Math.sin(t*Math.PI)+.03,h_=.1+Math.pow(Math.abs(t-.5)*2,3)*.12;box(-1.9+t*3.8,-h_/2,0,.25,h_+.08,w_*2,hex('#c8302a'),[0,14.6])}box(0,.05,0,3.7,.03,.03,hex('#8a5a34'),[0,17])});
  win(-1.25,.75,.75,.75,0,{trim:'#e8dcc0',box:1});win(1.25,.75,.75,.75,0,{trim:'#e8dcc0',box:1});door(0,.75,1.6,0,'#a83a2a',{trim:'#e8dcc0'});
  tube([[1.95,0,.4],[1.9,1.4,.35]],.025,hex('#c8904a'),[4,17],{n:5});ell(1.95,.2,.4,.07,.22,.03,hex('#c8904a'),[4,17]);crsSawhorse(2.9,.9);crsRainBarrel(-2.9,.5);cgWood(-3.4,.2,3,4,.5);crsLantern(1.0,1.9,.3);stvPlanter(-1.0,.7,.8);crsLogs(3.0,.2,3,1.4)});

for(const[id,w,h,fn]of BLD)job(SHEET(id),id,()=>{SG.length=0;HOLES.length=0;WQ.length=0;fn();for(const f of WQ)f();SIGNS2[id]=SG.slice()},{snow:SHEET(id)+'snow',shadow:SHEET(id)+'shadow'});
