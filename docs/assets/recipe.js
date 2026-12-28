// Draws a recipe page from recipes.js. The address decides which recipe.
(()=>{
const slug=location.pathname.split('/').filter(Boolean).pop(),R=RECIPES.find(r=>r.slug===slug);
const all=RECIPES.filter(r=>r!==R&&!r.hide&&shown(r)),pics=all.filter(r=>r.photo),others=pics.length?pics:all,k=RECIPES.indexOf(R);
const after=l=>l.find(r=>RECIPES.indexOf(r)>k)||l[0],next=after(others.filter(r=>r.chapter===R.chapter))||after(others); // the next one with a photo, from the same part of the box if there is one
const LOCALB=LOCAL&&!R.ready; // dashed blanks only show while a recipe is unfinished
const blank=(t,c='')=>`<span class="blank ${c}">${t}</span>`;
let last=R.color;const used=n=>last=[...n].find(c=>c!==last); // two of the same color never touch
const fr=['blueberry','orange','kiwi','dragonfruit','watermelon','tomato'];
const share=`<div class="share"><a class="btn" href="#recipe">Jump to the recipe</a><button id="share"><u>Send to a friend</u></button></div>`;
const head=`<section class="rhero ${R.color}"><div class="in bar">${logo({blueberry:HC.C.mango,dragon:HC.C.mango}[R.color]||HC.C.coconut)}<nav><a href="/recipes/">All recipes</a></nav></div><div class="in show"><h1>${safe(R.name)}</h1>${R.line?`<p class="line">${pretty(R.line)}</p>`:''}${plate(R)}`;
let page='';
if(!shown(R))page=head+`<p class="soon">Recipe coming soon.</p><p><a class="btn" href="${IG}">Follow along on Instagram</a></p></div></section>`;
else{
 const list=R.ingredients.length?R.ingredients.map(tidy):LOCALB?Array.from({length:/(\d+) ingredient/.exec(R.line)?.[1]||6},(_,i)=>blank(`Ingredient ${i+1}, and how much`)):[];
 const steps=R.steps.length?R.steps.map(tidy):LOCALB?[1,2,3].map(i=>blank(`Step ${i} goes here`)):[];
 const fact=(v,t)=>v?`<div>${safe(v)}</div>`:LOCALB?blank(t):'',facts=fact(R.time,'How long it takes')+fact(R.makes,'How many it makes');
 const intro=R.intro?`<p>${safe(R.intro).replace(/\n/g,'<br>')}</p>`:LOCALB?blank('A sentence or two from Morgan: why you love it'):'';
 page=head+(facts?`<div class="facts">${facts}</div>`:'')+share+`</div></section>
<section class="sec ${used(['coconut'])}" id="recipe"><div class="in">${intro?`<div class="intro">${intro}</div>`:''}<h2>What’s in it</h2><ul class="ings">${list.map((t,i)=>`<li><label><input type="checkbox"><i>${HC.icon(fr[i%fr.length],42)}</i><span>${t}</span></label></li>`).join('')}</ul><p class="labels">Check your labels, and pick the gluten and dairy-free kind.</p></div></section>
<section class="sec ${used(R.color==='kiwi'||R.color==='blueberry'?['mango']:['kiwi'])}"><div class="in"><h2>How to make it</h2><ol class="steps">${steps.map((t,i)=>`<li><b>${i+1}</b><span>${t}</span></li>`).join('')}</ol>${R.shop?.length?`<div class="shop"><h3>Where to shop</h3>${R.shop.map(s=>{const [a,...b]=s.split(' · ');return `<p>${b.length?`<b>${safe(a)}</b>${tidy(b.join(' · '))}`:tidy(a)}</p>`;}).join('')}</div>`:''}</div></section>`;
 if(R.video||LOCALB)page+=`<section class="sec watch ${used(R.color==='blueberry'?['water']:next?.color==='blueberry'?['mango','water']:['blueberry'])}"><div class="in"><h2>Watch me make it</h2>${R.video?`<video class="film" src="/assets/videos/${R.video}#t=0.1" controls playsinline preload="metadata"></video>`:blank('Your video goes here','film')}</div></section>`;
}
if(next){const c=used([next.color,'kiwi','mango']);page+=`<section class="sec more ${c}"><div class="in"><div><h2>Make this next</h2><p style="font-weight:600;margin:6px 0 14px">${safe(next.name)}</p><a class="btn" href="${link(next)}">Get the recipe</a></div>${plate(next)}</div></section>`;}
const f=used(['mango','coconut']);
document.body.insertAdjacentHTML('afterbegin',`<main>${page}</main>${foot(f,f==='mango'?HC.C.coconut:HC.C.water)}`);
const sh=$('#share');if(sh)sh.onclick=async()=>{const url=location.origin+location.pathname;try{if(navigator.share)await navigator.share({title:R.name,url});else{await navigator.clipboard.writeText(url);sh.textContent='Link copied';}}catch{}};
})();
