// Shared pieces for every page.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const IG=`https://www.instagram.com/${WORDS.instagram}/`;
const MAIL=WORDS.email;
const home=()=>'/';
const LOCAL=location.hostname==='localhost'&&!location.search.includes('live'); // on this Mac blanks show; on the real site an unfinished recipe says "Coming soon"
const COLOR={orange:'mango',dragonfruit:'dragon',blueberry:'blueberry',watermelon:'water',kiwi:'kiwi'};
const safe=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pretty=s=>safe(s).replace(/ \+ (\S+)/g,' <span>+ $1</span>').replace(/(\d+%) (\S+)/g,'<span>$1 $2</span>').replace(/(^|(?<=\. ))(\w+ \w+\.)/g,'<span>$2</span>'); // short sentences stay on one line
const tidy=s=>safe(s).replace(/[^\s<>]+-[^\s<>]+/g,'<span style="white-space:nowrap">$&</span>'); // dairy-free never splits over two lines
const shown=r=>LOCAL||r.ready;
RECIPES.forEach(r=>r.color=COLOR[r.fruit]||'mango');
const link=r=>`/recipes/${r.slug}/`;
// The eight parts of the recipe box, in order: name, color and drawing
const CHAPTERS=[['breakfast','Breakfast, smoothies & bowls','mango','egg'],['sandwiches','Sandwiches, pizza & chicken','kiwi','pizza'],['mains','Meat, seafood & noodles','blueberry','fish'],['vegetables','Vegetables, sides & sauces','coconut','corn'],['baking','Breads, muffins, cakes & pies','dragon','muffin'],['cookies','Cookies, dough & protein bites','mango','cookie'],['chocolate','Dates, candy & chocolate','blueberry','chocolate'],['frozen','Ice cream & frozen treats','water','icecream']];
const demo=r=>!r.photo&&window.HC.demo?.has(r.slug); // recipes with an animated drawing, from demos.js
const drawn=(r,n)=>demo(r)?HC.demo.still(r.slug):HC.icon(r.icon||r.fruit,n);
const plate=(r,x='')=>r.photo?`<img class="plate" src="/assets/photos/${r.photo}.webp" alt="${safe(r.alt||r.name)}" style="object-position:${r.spot||'50% 50%'}" ${x}>`:`<span class="plate nophoto${demo(r)?' whole':''}">${drawn(r,100)}</span>`;
// One recipe in a list: the picture, with its name on a block of color right under it
// where people browse, every recipe is a circle; the full photo is only on its own page
const round=r=>r.photo?`<img class="plate round" src="/assets/photos/${r.photo}.webp" alt="${safe(r.alt||r.name)}" style="object-position:${r.spot||'50% 50%'}">`:plate(r).replace('nophoto','nophoto round');
const PICK=['dragon','blueberry','kiwi','mango','water'];
const HUE={dragon:'dragon',blueberry:'blue',kiwi:'kiwi',mango:'mango',water:'water'};
const tile=(r,c)=>`<a class="tile${r.photo?'':' drawn'}" style="--ring:${HC.C[HUE[c]]||HC.C.mango}"${shown(r)?` href="${link(r)}"`:''}><span class="pic">${r.photo?`<img src="/assets/photos/${r.photo}.webp" alt="${safe(r.alt||r.name)}" loading="lazy" style="object-position:${r.spot||'50% 50%'}">`:drawn(r,100)}</span><h3 class="${c}"><span>${tidy(r.name)}${r.ready?'':'<small>Coming soon</small>'}</span></h3></a>`;
const wall=(l,back,x='')=>{const o=PICK.filter(c=>c!==back&&!(back==='coconut'&&c==='blueberry'));return `<div class="wall ${x}">${l.map((r,i)=>tile(r,x==='own'?r.color:o[(i+Math.floor(i/4))%o.length])).join('')}</div>`;}; // neighbors never share a color
const logo=(body,to=home())=>`<a class="logo" href="${to}" aria-label="The Health Clean, home">${HC.crown(54,{words:false,body})}<span><small>The</small>Health<br>Clean</span></a>`;
const queen=c=>`<section class="sec queen ${c}" id="morgan"><div class="in"><div><h2>${tidy(WORDS.aboutTitle)}</h2>${WORDS.aboutFirst?`<p>${tidy(WORDS.aboutFirst)}</p>`:''}${WORDS.about?`<p class="say">${tidy(WORDS.about)}</p>`:''}<div class="two-links"><a class="btn" href="${IG}">${safe(WORDS.aboutButton)}</a><a href="mailto:${MAIL}">${safe(WORDS.partners)}</a></div></div><div class="me"><span class="crest">${HC.crown(100,{words:false,body:c==='mango'?HC.C.coconut:HC.C.mango})}</span><img src="/assets/photos/morgan-cutout.webp" alt="Morgan in a fruit crown, sitting on a watermelon slice and eating chips"><span class="seat">${HC.icon('watermelon',100)}</span></div></div></section>`;
const FOODS=[['egg','water'],['cucumber','blueberry'],['cookie','dragon'],['tomato','mango'],['orange','coconut'],['blueberry','mango']].map((x,i)=>[WORDS.foods[i],...x]).filter(x=>x[0]);
const foods=()=>`<div class="foods">${FOODS.map(([n,f,c])=>`<button aria-pressed="false" data-n="${safe(n)}"><i class="${c}">${HC.icon(f,60)}</i>${safe(n)}</button>`).join('')}</div><div class="answer" aria-live="polite"><p>Tap one.</p></div>`;
const ask=c=>`<section class="sec ask ${c}" id="next"><div class="in"><h2>${tidy(WORDS.nextTitle)}</h2>${foods()}</div></section>`;
const foot=(c,body)=>`<footer class="${c}" id="contact"><div class="in">${logo(body)}<p>${safe(WORDS.partners)}<br><a href="mailto:${MAIL}">${safe(MAIL)}</a></p><a href="${IG}">@${safe(WORDS.instagram)}</a></div></footer>`;
document.addEventListener('click',e=>{const b=e.target.closest('.foods button');if(!b)return;const box=b.closest('.foods');
 $$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
 box.nextElementSibling.innerHTML=`<p>${b.dataset.n==='Surprise me'?'A surprise it is.':safe(b.dataset.n)+' it is.'}</p><a class="btn" href="${IG}">Tell me on Instagram</a>`;});
