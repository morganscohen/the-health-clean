// Animated step-by-step pictures for recipes that do not have a photo.
// Every scene is one function: give it a moment from 0 to 1 and it returns that picture, 400 wide and 260 tall.
(()=>{
const C=HC.C,T=Math.PI*2,CH='#5A2F24',CL='#6B3A2B',MW='#fff',MS='#F3DDBD',GOLD='#F0B45E',BROWN='#C8772F';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),io=x=>x*x*(3-2*x),out=x=>1-(1-x)**3,pop=x=>x<=0?0:x>=1?1:1+2.7*(x-1)**3+1.7*(x-1)**2;
const mix=(a,b,k)=>{const h=s=>s[0]==='r'?s.match(/\d+/g).map(Number):(s=s.length===4?'#'+[...s.slice(1)].map(c=>c+c).join(''):s,[1,3,5].map(i=>parseInt(s.slice(i,i+2),16))),x=h(a),y=h(b);return `rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*k)).join()})`;};
const at=(x,y,s,rot,g)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(3)})">${g}</g>`;
const rnd=i=>{const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v);};
const word=(x,y,t,size=30,fill=C.blue,anchor='middle')=>`<text x="${x}" y="${y}" font-family="Shrikhand" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${t}</text>`;
/* ---- kitchen things ---- */
const skillet=(inside,turn=0)=>`<g><g transform="rotate(${turn})"><path d="M80 -13H158Q172 -13 172 0T158 13H80Z" fill="${C.blue}"/><circle cx="156" r="5" fill="${C.coconut}"/></g><circle r="94" fill="${C.blue}"/><circle r="83" fill="#55437F"/>${inside}</g>`;
const marsh=(k,q=.5)=>{const t=k*(.55+q*.6);return `<rect x="-12.5" y="-9" width="25" height="23" rx="8" fill="${mix(MS,'#E2B374',t)}"/><rect x="-12.5" y="-12.5" width="25" height="22" rx="8" fill="${mix(MW,'#FFF0D0',t)}"/>${t>.12?`<rect x="${(-9.5*Math.min(1,t+.2)).toFixed(1)}" y="-10" width="${(19*Math.min(1,t+.2)).toFixed(1)}" height="${(15*Math.min(1,t+.1)).toFixed(1)}" rx="6" fill="${GOLD}" opacity="${Math.min(1,t*1.3).toFixed(2)}"/>`:''}${t>.6?`<ellipse cx="${(q*4-2).toFixed(1)}" cy="-4" rx="${(6*t).toFixed(1)}" ry="${(3.6*t).toFixed(1)}" fill="${BROWN}" opacity="${((t-.6)*2.2).toFixed(2)}"/>`:''}`;};
const berry=choc=>`<path d="M0 34C-22 22 -30 0 -22 -14C-14 -24 14 -24 22 -14C30 0 22 22 0 34Z" fill="${C.water}"/>${[[-10,-6],[8,-8],[-2,4],[12,6],[-12,9],[2,18]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.8" ry="2.8" fill="#FFE08A"/>`).join('')}${choc?`<path d="M0 34C-16 25 -25 12 -26.5 0Q-18 8 -9 2T8 3T26.5 0C25 12 16 25 0 34Z" fill="${CH}" opacity="${choc}"/>`:''}<path d="M0 -14L-20 -20L-9 -25L-7 -36L0 -27L7 -36L9 -25L20 -20Z" fill="#3E9B4F" stroke="#3E9B4F" stroke-width="3" stroke-linejoin="round"/>`;
const biscuit=choc=>`<circle r="25" fill="#C98242"/><circle r="22" fill="#E5A862"/>${[[-9,-8],[8,-10],[0,1],[-11,7],[11,6],[1,13]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#C98242"/>`).join('')}${choc?`<path d="M-25 3Q-14 11 -4 4T25 3A25 25 0 0 1 -25 3Z" fill="${CH}" opacity="${choc}"/>`:''}`;
const appleSlice=`<path d="M-30 -8Q0 34 30 -8Q24 26 0 27Q-24 26 -30 -8Z" fill="#D92F3C" stroke="#D92F3C" stroke-width="3" stroke-linejoin="round"/><path d="M-28 -9Q0 -16 28 -9Q18 19 0 20Q-18 19 -28 -9Z" fill="#FFF6D6"/><ellipse cx="-4" cy="1" rx="2" ry="4" fill="#6B3A22"/><ellipse cx="5" cy="1" rx="2" ry="4" fill="#6B3A22"/>`;
const steam=(p,x,y)=>[-34,0,34].map((d,i)=>{const k=(p*3+i*.33)%1;return `<path d="M${x+d} ${y-k*34}q9 -9 0 -18t0 -18" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round" opacity="${(Math.sin(k*Math.PI)*.45).toFixed(2)}"/>`;}).join('');
const clock=(x,y,k,label)=>{const a=k*T-T/4,r=34,L=k>.5?1:0;return `<g transform="translate(${x} ${y})"><circle r="44" fill="${C.blue}"/><circle r="37" fill="${C.coconut}"/>${k>.002?(k>=.999?`<circle r="${r}" fill="${C.mango}"/>`:`<path d="M0 0V-${r}A${r} ${r} 0 ${L} 1 ${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}Z" fill="${C.mango}"/>`):''}<path d="M0 0L${(27*Math.cos(a)).toFixed(1)} ${(27*Math.sin(a)).toFixed(1)}" stroke="${C.blue}" stroke-width="6" stroke-linecap="round"/><circle r="5.5" fill="${C.blue}"/>${word(0,76,label,24)}</g>`;};
const oven=(inside,heat,read)=>`<rect x="-112" y="-112" width="224" height="226" rx="16" fill="${C.water}"/><rect x="-92" y="114" width="26" height="12" fill="${C.blue}"/><rect x="66" y="114" width="26" height="12" fill="${C.blue}"/><rect x="-50" y="-100" width="100" height="34" rx="8" fill="${C.blue}"/>${word(0,-75,read,23,C.mango)}${[-84,84].map(x=>`<circle cx="${x}" cy="-83" r="13" fill="${C.coconut}"/><path d="M${x} -83v-9" stroke="${C.blue}" stroke-width="5" stroke-linecap="round" transform="rotate(${heat*140} ${x} -83)"/>`).join('')}<rect x="-70" y="-54" width="140" height="10" rx="5" fill="${C.coconut}"/><rect x="-94" y="-34" width="188" height="130" rx="12" fill="${C.blue}"/><rect x="-85" y="-25" width="170" height="112" rx="7" fill="${mix('#55437F',C.mango,heat)}"/>${inside}`;
/* ---- s’mores dip ---- */
const CHIPS=Array.from({length:64},(_,i)=>{const a=i*2.39996,r=9.4*Math.sqrt(i+.3);return [r*Math.cos(a),r*Math.sin(a),rnd(i)];});
const MARS=[];for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++){const x=i*23+(j&1?11.5:0),y=j*21;if(Math.hypot(x,y)<75)MARS.push([x+rnd(i*9+j)*4-2,y+rnd(i+j*7)*4-2,rnd(i*3+j*5)*30-15]);}MARS.sort((a,b)=>a[1]-b[1]);
const chips=k=>`<circle r="${(82*out(seg(k,.25,1))).toFixed(1)}" fill="${CL}"/>`+CHIPS.map(([x,y,q],i)=>{const t=seg(k,i/64*.7,i/64*.7+.3);if(!t)return '';const e=t<1?t*t:1;return at(x+(1-e)*30*(q-.5),y-(1-e)*190,1,q*360,`<path d="M-7 5Q-8 -1 0 -8Q8 -1 7 5Q0 8 -7 5Z" fill="${i%3?CH:'#7A4330'}"/>`);}).join('');
const marshes=(k,gold,gone=[])=>`<circle r="80" fill="${CL}"/>`+MARS.map(([x,y,r],i)=>{let s=pop(seg(k,i/MARS.length*.75,i/MARS.length*.75+.25));for(const [gx,gy,g] of gone)if(Math.hypot(x-gx,y-gy)<25)s*=1-g*.96;return s>.02?at(x,y,s*(1+gold*.12),r,marsh(gold,rnd(i*5+3))):'';}).join('');
const trivet=`<circle r="112" fill="none" stroke="#C98242" stroke-width="15"/>${Array.from({length:12},(_,i)=>`<circle cx="${(112*Math.cos(T*i/12)).toFixed(1)}" cy="${(112*Math.sin(T*i/12)).toFixed(1)}" r="10" fill="#C98242"/>`).join('')}`;
const side=(p,gold)=>{const row=(n,w,y,s)=>Array.from({length:n},(_,i)=>{const x=-w/2+w*i/(n-1);return at(x,y-gold*3,s*(1+gold*.2+Math.sin(p*T*5+i*1.7)*.025*gold),rnd(i+n)*16-8,marsh(gold,rnd(i*7+n)));}).join('');
 return `<g transform="translate(0 42)"><path d="M-84 34H84M-84 44H84" stroke="${C.coconut}" stroke-width="3.5"/>${row(6,82,-16,.86)}${row(7,104,-3,.95)}<path d="M-64 2H64L56 30Q55 34 50 34H-50Q-55 34 -56 30Z" fill="${C.blue}"/><path d="M62 6H84" stroke="${C.blue}" stroke-width="10"/><path d="M-60 2H60" stroke="${CH}" stroke-width="${6+gold*3}" stroke-linecap="round"/>${gold>.2?[-38,6,34].map((x,i)=>`<path d="M${x} 3v${(gold*(8+i*3)).toFixed(1)}" stroke="${CH}" stroke-width="8" stroke-linecap="round"/>`).join(''):''}</g>`;};
// something travels from a to the dip and back out with chocolate on it
const dunk=(p,a,b,home,rot,thing)=>{const go=io(seg(p,a,a+(b-a)*.35)),sink=io(seg(p,a+(b-a)*.35,a+(b-a)*.5)),back=io(seg(p,a+(b-a)*.6,b)),[hx,hy]=home,[tx,ty]=dunk.to,x=hx+(tx-hx)*(go-back),y=hy+(ty-hy)*(go-back)-Math.sin(Math.PI*(go<1?go:1-back))*24+sink*(1-back)*9;return at(x,y,1+Math.sin(Math.PI*(go<1?go:1-back))*.1,rot*(1-go+back),thing(sink>.5?1:0));};
const plateOf=(p,pan,dips,turn)=>`<g transform="translate(192 130)">${trivet}<g transform="scale(${pan})">${skillet(marshes(1,1,dips),turn)}</g></g>`;
const smores={
 hero:{dur:9,still:.02,draw:p=>{const hole=[-34,20,io(seg(p,.2,.3))*(1-io(seg(p,.9,.99)))];dunk.to=[158,122];
  return plateOf(p,.98,[hole])+at(330,52,.92,14,appleSlice)+at(352,216,1,0,biscuit(0))+at(306,232,.9,0,biscuit(0))+at(52,214,.95,-24,berry(0))+dunk(p,.06,.62,[50,62],24,berry)+steam(p,206,58);}},
 steps:[
 {dur:9,still:.86,draw:p=>{const heat=io(seg(p,.02,.16)),slide=io(seg(p,.22,.32)),off=io(seg(p,.965,1));
  return `<g transform="translate(${-420*slide} 0)">${at(200,130,1,0,oven('',heat,Math.round(70+305*heat)+'°F'))}</g><g transform="translate(${420*(1-slide)-420*off} 0)"><g transform="translate(176 134)">${skillet(chips(seg(p,.32,.6))+(p>.6?marshes(seg(p,.62,.86),0).replace(/^<circle[^>]*>/,''):''))}</g></g>`;}},
 {dur:8,still:.9,draw:p=>{const k=seg(p,.12,.84),gold=io(seg(p,.25,.84)),inn=io(seg(p,0,.1));
  return at(140,130,1,0,oven(`<g transform="translate(0 ${(1-inn)*8})" opacity="${inn}">${side(p,gold)}</g>`,1,'375°F'))+clock(326,104,k,'6–9 min');}},
 {dur:10,still:.8,draw:p=>{const land=io(seg(p,0,.08)),rest=seg(p,.1,.32),swap=io(seg(p,.33,.4)),bye=io(seg(p,.95,1)),h1=[-34,18,io(seg(p,.5,.55))*(1-bye)],h2=[34,-8,io(seg(p,.74,.79))*(1-bye)];
  dunk.to=[128,124];const a=dunk(p,.38,.66,[-40,60],20,berry);dunk.to=[196,100];const b=dunk(p,.62,.9,[440,190],-10,biscuit);
  return `<g transform="translate(${-26} 0)">${plateOf(p,1.1-land*.12,[h1,h2],34)}</g>`+steam(p,170,60)+`<g transform="translate(${150*swap} 0)">${clock(344,72,rest,'3 min')}</g>`+a+b;}}]};
const D={'smores-dip':smores};
let find=()=>{},known=()=>false;const get=s=>D[s]||find(s);
const svg=(s,p)=>`<svg viewBox="0 0 400 260" aria-hidden="true">${s.draw(p)}</svg>`;
// Plays each picture only while it is on the screen. Tap to pause.
const live=new Set(),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let last=0,on=false;
const tick=t=>{if(!live.size){on=false;return;}requestAnimationFrame(tick);if(t-last<32)return;const dt=Math.min(100,t-last);last=t;for(const e of live)if(!e.paused){e.clock=(e.clock+dt/1000)%e.scene.dur;e.innerHTML=svg(e.scene,e.clock/e.scene.dur);}};
const play=(root=document)=>{const see=new IntersectionObserver(l=>{for(const {target:e,isIntersecting:v} of l)v?live.add(e):live.delete(e);if(live.size&&!on){on=true;last=performance.now();requestAnimationFrame(tick);}},{threshold:.15});
 root.querySelectorAll('[data-scene]').forEach(e=>{const d=get(e.dataset.of);e.scene=e.dataset.scene==='hero'?d.hero:d.steps[e.dataset.scene];e.clock=0;e.innerHTML=svg(e.scene,calm?e.scene.still:0);if(calm)return;see.observe(e);e.onclick=()=>{e.paused=!e.paused;e.setAttribute('aria-label',e.paused?'Play':'Pause');};});};
// In lists the drawing appears when it comes near the screen, so long pages stay quick
const near=new IntersectionObserver(l=>{for(const {target:e,isIntersecting:v} of l)if(v){near.unobserve(e);const d=get(e.dataset.still);e.innerHTML=d.hero.draw(d.hero.still);}},{rootMargin:'400px'}),look=n=>n.nodeType===1&&(n.matches('[data-still]')?near.observe(n):n.querySelectorAll('[data-still]').forEach(x=>near.observe(x)));
new MutationObserver(l=>l.forEach(m=>m.addedNodes.forEach(look))).observe(document.documentElement,{childList:true,subtree:true});
HC.sm={berry,biscuit,appleSlice,marsh,at};
HC.demo={has:s=>!!D[s]||known(s),steps:s=>get(s).steps.length,play,at:(s,i,p)=>svg(i==='hero'?get(s).hero:get(s).steps[i],p),still:s=>`<svg viewBox="0 0 400 260" aria-hidden="true" data-still="${s}"></svg>`,get,
 more:(f,k)=>{find=f;known=k;},kit:{cl,seg,io,out,pop,mix,at,rnd,word,clock,oven,steam},
 box:(s,i)=>`<button class="scene" data-of="${s}" data-scene="${i}" aria-label="Pause"></button>`};
})();
