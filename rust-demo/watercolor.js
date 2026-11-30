// Node port of phWatercolor() from ../js/photography.js (same algorithm as src/main.rs).
const fs=require('fs');
function hash(x,y){let h=(x*374761393+y*668265263)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,s=t=>t*t*(3-2*t);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1),u=s(xf),v=s(yf);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function blur(src,w,h,k){
  const tw=Math.max(1,Math.round(w/k)),th=Math.max(1,Math.round(h/k));
  const weights=(n,t)=>{const r=n/t,o=[];for(let i=0;i<t;i++){const a=i*r,b=(i+1)*r,v=[];let tot=0;for(let p=Math.floor(a);p<Math.min(n,Math.ceil(b));p++){const ov=Math.max(0,Math.min(b,p+1)-Math.max(a,p));if(ov>0){v.push([p,ov]);tot+=ov}}v.forEach(e=>e[1]/=tot);o.push(v)}return o};
  const wx=weights(w,tw),wy=weights(h,th),tmp=new Float64Array(tw*h*4),small=new Float64Array(tw*th*4);
  for(let y=0;y<h;y++)for(let x=0;x<tw;x++)for(let c=0;c<4;c++){let s=0;for(const[p,q]of wx[x])s+=src[(y*w+p)*4+c]*q;tmp[(y*tw+x)*4+c]=s}
  for(let y=0;y<th;y++)for(let x=0;x<tw;x++)for(let c=0;c<4;c++){let s=0;for(const[p,q]of wy[y])s+=tmp[(p*tw+x)*4+c]*q;small[(y*tw+x)*4+c]=s}
  const out=new Uint8ClampedArray(w*h*4);
  for(let y=0;y<h;y++){const fy=Math.max(0,(y+.5)*th/h-.5),y0=Math.min(th-1,Math.floor(fy)),y1=Math.min(th-1,y0+1),ty=fy-y0;
    for(let x=0;x<w;x++){const fx=Math.max(0,(x+.5)*tw/w-.5),x0=Math.min(tw-1,Math.floor(fx)),x1=Math.min(tw-1,x0+1),tx=fx-x0;
      for(let c=0;c<4;c++){const g=(xx,yy)=>small[(yy*tw+xx)*4+c];out[(y*w+x)*4+c]=(g(x0,y0)*(1-tx)+g(x1,y0)*tx)*(1-ty)+(g(x0,y1)*(1-tx)+g(x1,y1)*tx)*ty}}}
  return out}
function watercolor(s,W,H,w){
  const b=blur(s,W,H,2.5),d=new Uint8ClampedArray(W*H*4),paper=[251,247,238],lum=new Float32Array(W*H);
  for(let i=0;i<W*H;i++)lum[i]=(b[i*4]*.3+b[i*4+1]*.59+b[i*4+2]*.11)/255;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const dx=Math.round((vnoise(x/22,y/22)-.5)*3*w),dy=Math.round((vnoise(x/22+50,y/22)-.5)*3*w);
    const sx=clamp(x+dx,1,W-2),sy=clamp(y+dy,1,H-2),j=(sy*W+sx)*4,i=(y*W+x)*4,q=sy*W+sx;
    const gx=lum[q+1]-lum[q-1],gy=lum[q+W]-lum[q-W],edge=clamp(Math.hypot(gx,gy)*3.2,0,.6);
    const L=lum[q],gran=(hash(x*7,y*13)*.5+vnoise(x/2.5,y/2.5)*.5)*clamp(1-L,0,1)*.12,pap=.965+hash(x,y*3)*.035;
    const avg=(b[j]+b[j+1]+b[j+2])/3;
    for(let k=0;k<3;k++){let v=b[j+k]*.65+s[j+k]*.35;v=avg+(v-avg)*1.18;v=v*.7+Math.round(v/28)*28*.3;v+=(255-v)*.1;v*=1-edge*.45-gran;d[i+k]=clamp(v*pap,0,255)}
    const m=Math.min(x,y,W-1-x,H-1-y),edgeN=6+vnoise(x/8,y/8)*12+hash(x,y)*3,a=clamp((edgeN-m)/7,0,1);
    for(let k=0;k<3;k++)d[i+k]=d[i+k]*(1-a)+paper[k]*a;
    d[i+3]=255}
  return d}
const raw=fs.readFileSync(process.argv[2]),W=raw.readUInt32LE(0),H=raw.readUInt32LE(4),px=new Uint8ClampedArray(raw.buffer,raw.byteOffset+8,W*H*4);
const times=[];let out;for(let n=0;n<5;n++){const t=performance.now();out=watercolor(px,W,H,1);times.push(performance.now()-t)}
console.log(`js    ${W}x${H}: first ${times[0].toFixed(1)} ms, best ${Math.min(...times).toFixed(1)} ms`);
fs.writeFileSync(process.argv[3],Buffer.concat([raw.subarray(0,8),Buffer.from(out.buffer)]));
