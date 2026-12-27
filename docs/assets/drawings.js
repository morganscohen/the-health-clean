// The Health Clean drawings: same source as the brand kit.
(()=>{
const C={water:'#F2495C',mango:'#FFB62E',blue:'#3B2A63',kiwi:'#8CC63F',dragon:'#E63E8C',coconut:'#FFF5E4'};
const pt=(r,a)=>[(r*Math.cos(a)).toFixed(2),(r*Math.sin(a)).toFixed(2)];
const T=Math.PI*2;
const wedge=(r0,r1,a0,a1)=>{const [a,b]=pt(r0,(a0+a1)/2),[c,d]=pt(r1,a0),[e,f]=pt(r1,a1);return `M${a} ${b}L${c} ${d}A${r1} ${r1} 0 0 1 ${e} ${f}Z`;};
const ring=(n,r,f,off=0)=>Array.from({length:n},(_,i)=>f(T*i/n+off,i)).join('');
const seed=(r,a,rx,ry,c)=>{const [x,y]=pt(r,a);return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${a*360/T} ${x} ${y})"/>`;};
const F={// every food is a circle, radius 50
  watermelon:`<circle r="50" fill="#3E9B4F"/><circle r="43.5" fill="#E9F5C9"/><circle r="39" fill="${C.water}"/>${ring(8,24,a=>seed(24,a,5,2.7,C.blue),.2)}`,
  orange:`<circle r="50" fill="#FF8A1F"/><circle r="43.5" fill="#FFF0D2"/>${ring(8,0,a=>`<path d="${wedge(7,38,a+.09,a+T/8-.09)}" fill="#FF9F33" stroke="#FF9F33" stroke-width="3.5" stroke-linejoin="round"/>`)}`,
  blueberry:`<circle r="50" fill="#5B62C4"/><path d="${Array.from({length:10},(_,i)=>(i?'L':'M')+pt(i%2?12.5:28,T*i/10-T/4).join(' ')).join('')}Z" fill="${C.blue}" stroke="${C.blue}" stroke-width="7" stroke-linejoin="round"/><path d="M-37 -14A40 40 0 0 1 -14 -37" fill="none" stroke="#A9B0F2" stroke-width="6" stroke-linecap="round"/>`,
  kiwi:`<circle r="50" fill="#8B5A33"/><circle r="45.5" fill="${C.kiwi}"/><circle r="31" fill="#A9D95F"/><circle r="13" fill="${C.coconut}"/>${ring(12,0,a=>seed(23,a,4.6,2.2,C.blue))}`,
  dragonfruit:`<circle r="50" fill="${C.dragon}"/><circle r="41" fill="#fff"/>${[[0,0],[13,-8],[-14,-5],[4,15],[-9,-20],[20,8],[-20,12],[9,-25],[-4,28],[26,-9],[-28,-10],[16,24],[-16,26],[-3,-9]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.7" fill="${C.blue}"/>`).join('')}`,
  tomato:`<circle r="50" fill="#D92F3C"/><circle r="44" fill="#F4604F"/>${ring(5,0,a=>`<path d="${wedge(12,35,a+.2,a+T/5-.2)}" fill="#C92A38" stroke="#C92A38" stroke-width="6" stroke-linejoin="round"/>${seed(26,a+T/10-.2,3.6,2.2,'#FFE08A')}${seed(26,a+T/10+.2,3.6,2.2,'#FFE08A')}`,-T/4)}`,
  egg:`<path d="M-8 -48C14 -54 27 -42 38 -28C52 -12 50 8 42 24C34 42 16 50 -4 48C-24 50 -42 40 -48 20C-54 0 -44 -14 -38 -26C-32 -40 -22 -46 -8 -48Z" fill="#fff"/><circle cx="-2" cy="1" r="23" fill="${C.mango}"/><path d="M-17 -3A16 16 0 0 1 -7 -13" fill="none" stroke="#FFE1A0" stroke-width="5" stroke-linecap="round"/>`,
  cookie:`<circle r="50" fill="#D7924D"/><circle r="45" fill="#E5A862"/>${[[-20,-18,9],[14,-24,7],[24,6,9],[-4,4,7],[-26,14,6.5],[4,28,8.5],[-2,-34,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#5A2F24"/>`).join('')}${[[-34,-4,C.dragon],[5,-10,C.kiwi],[-12,27,C.water],[27,-13,C.blue]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>`).join('')}`,
  cucumber:`<circle r="50" fill="#3E9B4F"/><circle r="44" fill="#DDF0B4"/><circle r="30" fill="#C6E48F"/>${ring(9,0,a=>seed(18,a,6,2.8,'#F7FBE6'))}`
};
const food=(n,x,y,r,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${r/50})">${F[n]}</g>`;
const icon=(n,size,css='')=>`<svg viewBox="-54 -54 108 108" width="${size}" height="${size}" style="display:block;overflow:visible;${css}">${F[n]}</svg>`;
// The crown: same bones as the first one (four points, swooping sides, the name inside; Morgan took the curved line out). Box 640 x 590.
const TIPS=[[58,150,'blueberry',-12],[226,72,'orange',10],[414,72,'kiwi',0],[582,150,'dragonfruit',0]];
const SHAPE='M58 160 C96 356 206 344 226 90 C262 318 378 318 414 90 C434 344 544 356 582 160 L528 536 Q320 574 112 536 Z';
function crown(w,{body=C.mango,ink=C.blue,words=true,mono,css=''}={}){
  if(mono){body=mono;}
  const tips=TIPS.map(([x,y,n,r])=>mono?`<circle cx="${x}" cy="${y}" r="58" fill="${mono}"/>`:food(n,x,y,60,r)).join('');
  const t=words?`<g fill="${ink}" font-family="Shrikhand" text-anchor="middle"><text x="318" y="314" font-size="44">The</text><text x="316" y="410" font-size="116">Health</text><text x="318" y="500" font-size="116">Clean</text></g>`:'';
  return `<svg viewBox="0 0 640 590" width="${w}" style="display:block;overflow:visible;${css}"><path d="${SHAPE}" fill="${body}" stroke="${body}" stroke-width="26" stroke-linejoin="round"/>${t}${tips}</svg>`;
}
window.HC={C,F,food,icon,crown,TIPS};})();
