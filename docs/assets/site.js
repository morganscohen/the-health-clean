// Shared pieces for every page.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const IG='https://www.instagram.com/thehealthclean/';
const MAIL='Morgan@thehealthclean.com';
const home=()=>'/';
const LOCAL=location.hostname==='localhost'&&!location.search.includes('live'); // on this Mac blanks show; on the real site an unfinished recipe says "Coming soon"
const COLOR={orange:'mango',dragonfruit:'dragon',blueberry:'blueberry',watermelon:'water',kiwi:'kiwi'};
const safe=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pretty=s=>safe(s).replace(/ \+ (\S+)/g,' <span>+ $1</span>').replace(/(\d+%) (\S+)/g,'<span>$1 $2</span>');
const shown=r=>LOCAL||r.ready;
RECIPES.forEach(r=>r.color=COLOR[r.fruit]||'mango');
const link=r=>`/recipes/${r.slug}/`;
const plate=(r,x='')=>r.photo?`<img class="plate" src="/assets/photos/${r.photo}.webp" alt="${safe(r.alt||r.name)}" style="object-position:${r.spot||'50% 50%'}" ${x}>`:`<span class="plate nophoto">${HC.icon(r.fruit,100)}</span>`;
const logo=(body,to=home())=>`<a class="logo" href="${to}" aria-label="The Health Clean, home">${HC.crown(54,{words:false,body})}<span><small>The</small>Health<br>Clean</span></a>`;
const queen=c=>`<section class="sec queen ${c}" id="morgan"><div class="in"><div><h2>Hi, I’m the Queen of Clean.</h2><p>My name is Morgan, and I’m your gluten and <span style="white-space:nowrap">dairy-free</span> snack girl.</p><p class="say" data-hint="Tap here and write anything you want."></p><div class="two-links"><a class="btn" href="${IG}">See what I’m eating</a><a href="mailto:${MAIL}">Contact me for partnerships</a></div></div><div class="me"><span class="crest">${HC.crown(100,{words:false,body:c==='mango'?HC.C.coconut:HC.C.mango})}</span><img src="/assets/photos/morgan-cutout.webp" alt="Morgan in a fruit crown, sitting on a watermelon slice and eating chips"><span class="seat">${HC.icon('watermelon',100)}</span></div></div></section>`;
// Preview only: Morgan types on the page and it is kept in morgan-words.json. A published site just shows the words.
addEventListener('load',()=>{const p=$('.say');if(!p)return;const local=LOCAL;
 fetch('/morgan-words.json').then(r=>r.ok?r.json():{}).catch(()=>({})).then(w=>{p.textContent=w.about||'';if(!local){if(!w.about)p.remove();return;}p.contentEditable='plaintext-only';p.setAttribute('role','textbox');p.setAttribute('aria-label','Write about yourself');
 p.onblur=()=>{if(!p.textContent.trim())p.textContent='';fetch('/words',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({about:p.innerText.trim()})});};});});
const FOODS=[['Breakfast','egg','water'],['Snacks','cucumber','blueberry'],['Sweets','cookie','dragon'],['Dinner','tomato','mango'],['Smoothies','orange','coconut'],['Surprise me','blueberry','mango']];
const foods=()=>`<div class="foods">${FOODS.map(([n,f,c])=>`<button aria-pressed="false" data-n="${n}"><i class="${c}">${HC.icon(f,60)}</i>${n}</button>`).join('')}</div><div class="answer" aria-live="polite"><p>Tap one.</p></div>`;
const ask=c=>`<section class="sec ask ${c}" id="next"><div class="in"><h2>What should I make next?</h2>${foods()}</div></section>`;
const foot=(c,body)=>`<footer class="${c}" id="contact"><div class="in">${logo(body)}<p>Contact me for partnerships<br><a href="mailto:${MAIL}">${MAIL}</a></p><a href="${IG}">@thehealthclean</a></div></footer>`;
document.addEventListener('click',e=>{const b=e.target.closest('.foods button');if(!b)return;const box=b.closest('.foods');
 $$('button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
 box.nextElementSibling.innerHTML=`<p>${b.dataset.n==='Surprise me'?'A surprise it is.':b.dataset.n+' it is.'}</p><a class="btn" href="${IG}">Tell me on Instagram</a>`;});
