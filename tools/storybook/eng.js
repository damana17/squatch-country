// little mesh builder + light-accumulating renderer
let _s=7;const seed=n=>{_s=n>>>0};const R=()=>{_s=(_s+0x6D2B79F5)>>>0;let t=_s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+(b-a)*R();
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);const a=hash(i,j),b=hash(i+1,j),c=hash(i,j+1),d=hash(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y,o=4)=>{let s=0,a=.5,n=0;for(let k=0;k<o;k++){s+=a*vn(x,y);n+=a;x=x*2.03+17;y=y*2.03+9;a*=.5}return s/n};
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const hex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16)/255,(n>>8&255)/255,(n&255)/255].map(c=>Math.pow(c,2.2))};
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),mulc=(a,k)=>a.map(v=>v*k);
const V={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(...a),nrm:a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]}};
class Mesh{constructor(){this.a=new Float32Array(1<<20);this.n=0}
 v(p,n,c,m){if(this.n+11>this.a.length){const b=new Float32Array(this.a.length*2);b.set(this.a);this.a=b}const a=this.a,i=this.n;a[i]=p[0];a[i+1]=p[1];a[i+2]=p[2];a[i+3]=n[0];a[i+4]=n[1];a[i+5]=n[2];a[i+6]=c[0];a[i+7]=c[1];a[i+8]=c[2];a[i+9]=m[0];a[i+10]=m[1];this.n+=11}
 tri(a,b,c,col,m,na,nb,nc,c2,c3){const n=na||V.nrm(V.cross(V.sub(b,a),V.sub(c,a)));this.v(a,n,col,m);this.v(b,nb||n,c2||col,m);this.v(c,nc||n,c3||col,m)}
 quad(a,b,c,d,col,m){this.tri(a,b,c,col,m);this.tri(a,c,d,col,m)}}
let M=new Mesh();// m=[material,id]
// transform stack
let TF=[[1,0,0],[0,1,0],[0,0,1],[0,0,0]];
const tp=p=>[TF[0][0]*p[0]+TF[1][0]*p[1]+TF[2][0]*p[2]+TF[3][0],TF[0][1]*p[0]+TF[1][1]*p[1]+TF[2][1]*p[2]+TF[3][1],TF[0][2]*p[0]+TF[1][2]*p[1]+TF[2][2]*p[2]+TF[3][2]];
const td=p=>[TF[0][0]*p[0]+TF[1][0]*p[1]+TF[2][0]*p[2],TF[0][1]*p[0]+TF[1][1]*p[1]+TF[2][1]*p[2],TF[0][2]*p[0]+TF[1][2]*p[1]+TF[2][2]*p[2]];
const at=(x,y,z,ry,fn,s=1,rz=0,rx=0)=>{const o=TF;const c=Math.cos(ry||0),k=Math.sin(ry||0),cz=Math.cos(rz),sz=Math.sin(rz),cx=Math.cos(rx),sx=Math.sin(rx);
 const rot=p=>{let[a,b,d]=p;[b,d]=[b*cx-d*sx,b*sx+d*cx];[a,b]=[a*cz-b*sz,a*sz+b*cz];[a,d]=[a*c+d*k,-a*k+d*c];return[a*s,b*s,d*s]};
 const n=[td(rot([1,0,0])),td(rot([0,1,0])),td(rot([0,0,1])),tp([x,y,z])];TF=n;fn();TF=o};
const T3=(a,b,c,col,m,na,nb,nc,c2,c3)=>{const n=na?V.nrm(td(na)):null;M.tri(tp(a),tp(b),tp(c),col,m,n,nb&&V.nrm(td(nb)),nc&&V.nrm(td(nc)),c2,c3)};
const Q=(a,b,c,d,col,m,n)=>{T3(a,b,c,col,m,n,n,n);T3(a,c,d,col,m,n,n,n)};
const box=(x,y,z,w,h,d,col,m,o={})=>{const b=o.b||0;// centre x,z ; y bottom ; bevel
 const f=(ax,bx)=>bx;const X=[x-w/2,x+w/2],Y=[y,y+h],Z=[z-d/2,z+d/2];const P=(i,j,k)=>[X[i],Y[j],Z[k]];const c=col,ct=o.top||col;
 if(!b){Q(P(0,0,1),P(1,0,1),P(1,1,1),P(0,1,1),c,m);Q(P(1,0,0),P(0,0,0),P(0,1,0),P(1,1,0),c,m);Q(P(0,0,0),P(0,0,1),P(0,1,1),P(0,1,0),c,m);Q(P(1,0,1),P(1,0,0),P(1,1,0),P(1,1,1),c,m);Q(P(0,1,1),P(1,1,1),P(1,1,0),P(0,1,0),ct,m);Q(P(0,0,0),P(1,0,0),P(1,0,1),P(0,0,1),c,m);return}
 rbox(x,y+h/2,z,w,h,d,b,c,m)};
// rounded box: subdivided cube pushed out
const rbox=(x,y,z,w,h,d,b,col,m,seg=3)=>{b=Math.min(b,w/2,h/2,d/2);const hw=[w/2-b,h/2-b,d/2-b];
 const grid=[];for(let i=0;i<=seg;i++)grid.push([-1,i/seg*2-1]);const ts=[];for(let i=0;i<=seg;i++)ts.push({s:-1,a:-1+i/seg});for(let i=0;i<=seg;i++)ts.push({s:1,a:i/seg});
 const face=(ax,sg)=>{const u=(ax+1)%3,v=(ax+2)%3;const pt=(i,j)=>{const n=[0,0,0];n[ax]=sg;n[u]=ts[i].a;n[v]=ts[j].a;const nn=V.nrm(n);const p=[0,0,0];p[ax]=sg*hw[ax]+nn[ax]*b;p[u]=ts[i].s*hw[u]+nn[u]*b;p[v]=ts[j].s*hw[v]+nn[v]*b;return[[p[0]+x,p[1]+y,p[2]+z],nn]};
  for(let i=0;i<ts.length-1;i++)for(let j=0;j<ts.length-1;j++){const A=pt(i,j),B=pt(i+1,j),C=pt(i+1,j+1),D=pt(i,j+1);T3(A[0],B[0],C[0],col,m,A[1],B[1],C[1]);T3(A[0],C[0],D[0],col,m,A[1],C[1],D[1])}};
 for(let a=0;a<3;a++){face(a,1);face(a,-1)}};
// tube along points with radii
const tube=(pts,rad,col,m,o={})=>{const n=o.n||10;let up=[0,1,0];const rings=pts.map((p,i)=>{const t=V.nrm(V.sub(pts[Math.min(i+1,pts.length-1)],pts[Math.max(0,i-1)]));let s=V.cross(Math.abs(t[1])>.95?[1,0,0]:up,t);s=V.nrm(s);const u=V.cross(t,s);const r=typeof rad==='function'?rad(i/(pts.length-1)):Array.isArray(rad)?rad[i]:rad;const ring=[];for(let k=0;k<=n;k++){const a=k/n*6.28318;const d=V.add(V.mul(s,Math.cos(a)),V.mul(u,Math.sin(a)));const w=o.wob?1+o.wob*(vn(k%n*1.7+(o.sd||0),i*.9)-.5):1;ring.push([V.add(p,V.mul(d,r*w)),d,k/n])}return ring});
 for(let i=0;i<rings.length-1;i++)for(let k=0;k<n;k++){const A=rings[i][k],B=rings[i][k+1],C=rings[i+1][k+1],D=rings[i+1][k];const c=typeof col==='function'?col(i/(rings.length-1),k/n):col;T3(A[0],B[0],C[0],c,m,A[1],B[1],C[1]);T3(A[0],C[0],D[0],c,m,A[1],C[1],D[1])}
 if(o.cap!==0)for(const[e,q]of[[0,-1],[rings.length-1,1]]){const t=V.mul(V.nrm(e?V.sub(pts[e],pts[e-1]):V.sub(pts[1],pts[0])),q);for(let k=0;k<n;k++)T3(pts[e],rings[e][k][0],rings[e][k+1][0],o.capc||(typeof col==='function'?col(e?1:0,0):col),m,t,t,t)}};
// ellipsoid with optional lumpiness
const ell=(x,y,z,a,b,c,col,m,o={})=>{const N=o.n||14,K=o.k||10;const P=(i,j)=>{const t=i/N*6.28318,f=j/K*3.14159;let d=[Math.cos(t)*Math.sin(f),Math.cos(f),Math.sin(t)*Math.sin(f)];const w=o.lump?1+o.lump*(fbm(d[0]*o.fq+50+(o.sd||0),d[1]*o.fq+d[2]*o.fq*1.3+50,3)-.5):1;if(o.cut!=null&&d[1]<o.cut)d=[d[0],o.cut,d[2]];return[[x+d[0]*a*w,y+d[1]*b*w,z+d[2]*c*w],V.nrm([d[0]/a,d[1]/b,d[2]/c])]};
 for(let j=0;j<K;j++)for(let i=0;i<N;i++){const A=P(i,j),B=P(i+1,j),C=P(i+1,j+1),D=P(i,j+1);const cc=typeof col==='function'?col(A[1],A[0]):col;if(o.flat){T3(A[0],B[0],C[0],cc,m);T3(A[0],C[0],D[0],cc,m)}else{T3(A[0],B[0],C[0],cc,m,A[1],B[1],C[1]);T3(A[0],C[0],D[0],cc,m,A[1],C[1],D[1])}}};
const W=1200,H=1000;
const CAM={th:.52,w:16,cx:0,cy:4.8};
const proj=p=>{const c=Math.cos(CAM.th),s=Math.sin(CAM.th);const ys=p[1]*c-p[2]*s;return[(p[0]-CAM.cx)/CAM.w*W+W/2,H/2-(ys-CAM.cy)/CAM.w*W]};
// render(): returns float buffers. o: sun dir, sunCol, skyFn(dir)->col, N samples
function render(o){const cv=document.createElement('canvas');cv.width=W;cv.height=H;const gl=cv.getContext('webgl2',{antialias:false});if(!gl)throw'no webgl2';if(!gl.getExtension('EXT_color_buffer_float'))throw'nofloat';gl.getExtension('EXT_float_blend');
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
 const pg=(a,b)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,a));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,b));['p','n','c','m'].forEach((k,i)=>gl.bindAttribLocation(p,i,k));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);return p};
 const LV=`vec3 lp(vec3 p,vec3 L){vec3 s=normalize(cross(abs(L.y)>.97?vec3(1,0,0):vec3(0,1,0),L)),u=cross(L,s);p-=vec3(0,3.,0);return vec3(dot(p,s)/13.,dot(p,u)/13.,-dot(p,L)/24.);}`;
 const ps=pg(`#version 300 es
in vec3 p;uniform vec3 L;${LV} void main(){gl_Position=vec4(lp(p,L),1.);}`,`#version 300 es
precision highp float;void main(){}`);
 const pm=pg(`#version 300 es
in vec3 p,n,c;in vec2 m;uniform vec2 jit;uniform vec4 cam;out vec3 P,N,C;flat out vec2 Mt;void main(){P=p;N=n;C=c;Mt=m;float cs=cos(cam.x),s=sin(cam.x);float ys=p.y*cs-p.z*s,d=p.y*s+p.z*cs;gl_Position=vec4((p.x-cam.z)/cam.y*2.+jit.x,(ys-cam.w)/cam.y*2.*${(W/H).toFixed(4)}+jit.y,-d/40.,1.);}`,`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 P,N,C;flat in vec2 Mt;uniform vec3 Ls,Lk,sunC,skyC;uniform float cth;uniform sampler2DShadow Ss,Sk;uniform vec4 pl[4];uniform vec3 plc;
layout(location=0)out vec4 o0;layout(location=1)out vec4 o1;layout(location=2)out vec4 o2;layout(location=3)out vec4 o3;
${LV}
float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sd(sampler2DShadow S,vec3 L,vec3 n){vec3 q=lp(P+n*.02,L)*.5+.5;return texture(S,vec3(q.xy,q.z-.0008));}
void main(){vec3 V=vec3(0.,sin(cth),cos(cth));vec3 n=normalize(N);if(dot(n,V)<0.&&!(Mt.x>.5&&Mt.x<1.5))n=-n;
 vec3 col=C;float mt=Mt.x;
 if(mt>2.5&&mt<3.5){float g=vn(P*vec3(5.,60.,60.))*.6+vn(P*vec3(14.,150.,150.))*.4;col*=.72+.5*g;}// grain along x
 if(mt>3.5&&mt<4.5){float g=vn(P*vec3(60.,5.,60.))*.6+vn(P*vec3(150.,14.,150.))*.4;col*=.72+.5*g;}// grain along y
 if(mt>4.5&&mt<5.5){float g=vn(P*40.)*.5+vn(P*95.)*.5;col*=.75+.45*g;}// felt / rough
 if(mt>5.5&&mt<6.5){float g=vn(P*vec3(60.,60.,5.))*.6+vn(P*vec3(150.,150.,14.))*.4;col*=.72+.5*g;}// grain along z
 float a=0.,b=0.;float fol=(mt>.5&&mt<1.5)?1.:0.;
 float ds=dot(n,Ls),dk=dot(n,Lk);
 if(fol>.5){ds=.35+.65*abs(ds);dk=.35+.65*abs(dk);}
 if(ds>0.)a=ds*sd(Ss,Ls,n);if(dk>0.)b=dk*sd(Sk,Lk,n);
 vec3 lit=col*(sunC*a+skyC*b*2.);
 float pt=0.;for(int i=0;i<4;i++){if(pl[i].w<=0.)continue;vec3 d=pl[i].xyz-P;float r=length(d);float nd=fol>.5?.6:max(0.,dot(n,d/r)*.7+.3);pt+=pl[i].w*nd/(.35+r*r);}
 lit+=col*plc*pt;
 if(mt>1.5&&mt<2.5){lit=col*1.25;a=1.;b=1.;}
 o0=vec4(lit,1.);o1=vec4(a,b,P.y*sin(cth)+P.z*cos(cth),Mt.y);o2=vec4(col,pt);o3=vec4(n,mt);}`);
 const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,M.a.subarray(0,M.n),gl.STATIC_DRAW);const cnt=M.n/11;
 [[0,3,0],[1,3,12],[2,3,24],[3,2,36]].forEach(([i,n,f])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,44,f)});
 const SM=o.sm||2048;const mk=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,t,0);gl.drawBuffers([gl.NONE]);return[t,f]};
 const A=mk(),B=mk();
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);const ts=[];for(let i=0;i<4;i++){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,W,H);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0);ts.push(t)}
 const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,W,H);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);gl.drawBuffers([0,1,2,3].map(i=>gl.COLOR_ATTACHMENT0+i));
 const N=o.N||128,acc=[0,1,2,3].map(()=>new Float32Array(W*H*4)),g0=[],tmp=new Float32Array(W*H*4);
 const U=n=>gl.getUniformLocation(pm,n);const sunD=V.nrm(o.sun);
 // blending of accumulated float targets: additive, depth cleared each pass: needs a scratch pass, so sum on the CPU every pass would be slow -> depth prepass then EQUAL-less additive
 gl.enable(gl.DEPTH_TEST);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);for(let i=0;i<4;i++)gl.clearBufferfv(gl.COLOR,i,[0,0,0,0]);
 gl.useProgram(pm);gl.uniform1i(U('Ss'),0);gl.uniform1i(U('Sk'),1);gl.uniform1f(U('cth'),CAM.th);gl.uniform4f(U('cam'),CAM.th,CAM.w,CAM.cx,CAM.cy);
 const pl=new Float32Array(16);(o.points||[]).forEach((q,i)=>pl.set(q,i*4));gl.uniform4fv(U('pl'),pl);gl.uniform3fv(U('plc'),o.pointC||[1,.6,.25]);
 for(let k=0;k<=N;k++){const last=k===N;// final pass: unjittered ids
  const u=(k+.5)/N,g=(k*.61803398875)%1,g2=(k*.7548776662)%1,g3=(k*.5698402909)%1;
  const sr=(o.soft||.05)*Math.sqrt(u),sa=g*6.28318;let s1=V.nrm(V.cross([0,1,0],sunD)),s2=V.cross(sunD,s1);const Ls=V.nrm(V.add(sunD,V.add(V.mul(s1,sr*Math.cos(sa)),V.mul(s2,sr*Math.sin(sa)))));
  const cy=1-g2*.92,sy=Math.sqrt(1-cy*cy),ph=((k*.38196601125)%1)*6.28318;const Lk=[sy*Math.cos(ph),cy,sy*Math.sin(ph)];
  gl.useProgram(ps);gl.disable(gl.BLEND);gl.viewport(0,0,SM,SM);gl.colorMask(false,false,false,false);
  for(const[f,L]of[[A,Ls],[B,Lk]]){gl.bindFramebuffer(gl.FRAMEBUFFER,f[1]);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);gl.uniform3fv(gl.getUniformLocation(ps,'L'),L);gl.drawArrays(gl.TRIANGLES,0,cnt)}
  gl.disable(gl.POLYGON_OFFSET_FILL);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,W,H);gl.useProgram(pm);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A[0]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,B[0]);
  if(last){for(let i=0;i<4;i++){gl.readBuffer(gl.COLOR_ATTACHMENT0+i);gl.readPixels(0,0,W,H,gl.RGBA,gl.FLOAT,acc[i]);}gl.colorMask(true,true,true,true);for(let i=0;i<4;i++)gl.clearBufferfv(gl.COLOR,i,[0,0,0,0])}
  gl.uniform2f(U('jit'),last?0:(g-.5)*2/W*1.1,last?0:(g3-.5)*2/H*1.1);gl.uniform3fv(U('Ls'),Ls);gl.uniform3fv(U('Lk'),Lk);gl.uniform3fv(U('sunC'),o.sunC);gl.uniform3fv(U('skyC'),o.skyF(Lk));
  gl.clear(gl.DEPTH_BUFFER_BIT);gl.colorMask(false,false,false,false);gl.depthFunc(gl.LESS);gl.depthMask(true);gl.drawArrays(gl.TRIANGLES,0,cnt);
  gl.colorMask(true,true,true,true);gl.depthFunc(gl.EQUAL);gl.depthMask(false);if(last)gl.disable(gl.BLEND);else{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE)}gl.drawArrays(gl.TRIANGLES,0,cnt);gl.depthMask(true);gl.depthFunc(gl.LESS)}
 const id=[];for(const i of[1,3]){const t=new Float32Array(W*H*4);gl.readBuffer(gl.COLOR_ATTACHMENT0+i);gl.readPixels(0,0,W,H,gl.RGBA,gl.FLOAT,t);id.push(t)}
 const flip=a=>{const r=W*4,t=new Float32Array(r);for(let y=0;y<H/2;y++){const i=y*r,j=(H-1-y)*r;t.set(a.subarray(i,i+r));a.copyWithin(i,j,j+r);a.set(t,j)}return a};
 gl.getExtension('WEBGL_lose_context').loseContext();const inv=1/N;for(const a of acc){flip(a);for(let i=0;i<a.length;i++)a[i]*=inv}id.forEach(flip);
 return{lit:acc[0],shade:acc[1],alb:acc[2],nor:acc[3],gid:id[0],gn:id[1],tris:cnt/3}}
const toneCv=(F,ex=1)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),I=g.createImageData(W,H);for(let i=0;i<W*H;i++){for(let k=0;k<3;k++){const x=F[i*4+k]*ex;I.data[i*4+k]=255*Math.pow(clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14)),1/2.2)}I.data[i*4+3]=255}g.putImageData(I,0,0);return c};
