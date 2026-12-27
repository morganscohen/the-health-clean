// Serves the docs folder. Only needed on a host like Railway; GitHub Pages serves docs by itself.
const http=require('http'),fs=require('fs'),path=require('path'),D=path.join(__dirname,'docs');
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.xml':'application/xml','.txt':'text/plain','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.mp4':'video/mp4'};
http.createServer((q,r)=>{if(q.method!=='GET'&&q.method!=='HEAD'){r.writeHead(405);return r.end();}
 let p;try{p=decodeURIComponent(q.url.split('?')[0]);}catch{p='/404';}let f=path.join(D,p),code=200;
 if(p.includes('\0')||(f!==D&&!f.startsWith(D+path.sep)))f=D+'/404';
 let s=fs.statSync(f,{throwIfNoEntry:false});if(s?.isDirectory()){if(!p.endsWith('/')){r.writeHead(301,{location:p.replace(/^\/+/,'/')+'/'});return r.end();}f=path.join(f,'index.html');s=fs.statSync(f,{throwIfNoEntry:false});}
 if(!s?.isFile()){code=404;f=D+'/404.html';s=fs.statSync(f);}
 const h={'content-type':T[path.extname(f)]||'application/octet-stream','x-content-type-options':'nosniff','accept-ranges':'bytes','cache-control':/\.(webp|jpg|png|mp4)$/.test(f)?'public, max-age=86400':'no-cache'},m=code===200&&/^bytes=(\d+)-(\d*)$/.exec(q.headers.range||'');let a=0,b=s.size-1;
 if(m&&+m[1]<s.size){a=+m[1];b=Math.min(m[2]?+m[2]:b,b);code=206;h['content-range']=`bytes ${a}-${b}/${s.size}`;}
 r.writeHead(code,{...h,'content-length':b-a+1});if(q.method==='HEAD')return r.end();fs.createReadStream(f,{start:a,end:b}).pipe(r);}).listen(process.env.PORT||3000);
