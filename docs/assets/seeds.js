// Dragon fruit background: seeds burst out from behind Morgan, drift, and scoot away from a finger. They never sit behind the words.
addEventListener('load',()=>{const box=$('.queen');if(!box)return;const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');box.prepend(cv);
 const g=cv.getContext('2d'),me=$('.me',box),words=me.previousElementSibling;let S=[],w=0,h=0,burst=false,seen=false,last=0,px=-999,py=-999;
 let q=7;const rnd=()=>(q=(q*16807)%2147483647)/2147483647;
 function plant(){const b=box.getBoundingClientRect(),t=words.getBoundingClientRect(),m=me.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);w=b.width;h=b.height;cv.width=w*d;cv.height=h*d;g.setTransform(d,0,0,d,0,0);
  const gap=w<820?29:36,L=t.left-b.left-26,R=Math.min(w,t.right-b.left+26),T=t.top-b.top-24,B=t.bottom-b.top+24,cx=m.left-b.left+m.width/2,cy=m.top-b.top+m.height*.55,was=S;q=7;S=[];
  for(let i=0,tries=w*h/160;i<tries;i++){const x=rnd()*w,y=rnd()*h,r=rnd(),a=rnd()*6.283;if(x>L&&x<R&&y>T&&y<B)continue;if(S.some(s=>(s.hx-x)**2+(s.hy-y)**2<gap*gap))continue;
   S.push({hx:x,hy:y,x:cx,y:cy,vx:0,vy:0,a,r:(w<820?3.6:4.3)*(.72+r*.6),p:r*6.283});}
  if(burst||calm)S.forEach((s,i)=>{s.x=was[i]?was[i].x:s.hx;s.y=was[i]?was[i].y:s.hy;if(calm){s.x=s.hx;s.y=s.hy;}});draw(0);}
 function draw(t){g.clearRect(0,0,w,h);g.fillStyle=HC.C.blue;for(const s of S){g.save();g.translate(s.x+(calm?0:Math.sin(t*.7+s.p)*3.5),s.y+(calm?0:Math.cos(t*.55+s.p*2)*3.5));g.rotate(s.a+(calm?0:Math.sin(t*.5+s.p)*.35)+s.vx*.03);const r=s.r;g.beginPath();g.moveTo(0,-r*1.75);g.bezierCurveTo(r*.75,-r*.7,r,0,r,r*.35);g.arc(0,r*.35,r,0,Math.PI);g.bezierCurveTo(-r,0,-r*.75,-r*.7,0,-r*1.75);g.fill();g.restore();}}
 function step(){for(const s of S){const dx=s.x-px,dy=s.y-py,l=Math.hypot(dx,dy)||1;if(l<150){const f=(1-l/150)*5;s.vx+=dx/l*f;s.vy+=dy/l*f;}s.vx+=(s.hx-s.x)*.012;s.vy+=(s.hy-s.y)*.012;s.vx*=.88;s.vy*=.88;s.x+=s.vx;s.y+=s.vy;}}
 plant();new ResizeObserver(()=>{const b=box.getBoundingClientRect();if(Math.abs(b.width-w)>1||Math.abs(b.height-h)>1)plant();}).observe(box);document.fonts.ready.then(plant);new ResizeObserver(plant).observe(words);
 if(calm)return;
 new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(e.at(-1).intersectionRatio>.3)burst=true;},{threshold:[0,.31]}).observe(box);
 const at=e=>{const b=box.getBoundingClientRect();px=e.clientX-b.left;py=e.clientY-b.top;},off=()=>{px=py=-999;};
 box.addEventListener('pointermove',at);box.addEventListener('pointerdown',at);box.addEventListener('pointerleave',off);box.addEventListener('pointercancel',off);box.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')setTimeout(off,250);});
 requestAnimationFrame(function go(t){if(seen&&t-last>14){if(burst)step();draw(t/1000);last=t;}requestAnimationFrame(go);});
});
