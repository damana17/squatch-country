const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);
 if(q.method==='POST'){const b=[];q.on('data',d=>b.push(d));q.on('end',()=>{const n=path.basename(u);if(n==='log')fs.appendFileSync('log.txt',Buffer.concat(b)+'\n');else fs.writeFileSync(n,Buffer.concat(b));r.end('ok')});return}
 fs.readFile('.'+u,(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',u.endsWith('.js')?'text/javascript':'text/html');r.setHeader('cache-control','no-store');r.end(d)})}).listen(8798);
