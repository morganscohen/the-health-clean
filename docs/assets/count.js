// Adds one to a daily total. No cookies, no names. Skips this Mac, Morgan's own devices (?me) and anyone who asks not to be tracked.
(()=>{
const q=new URLSearchParams(location.search);
if(q.has('me')){const off=localStorage.getItem('hc-me');off?localStorage.removeItem('hc-me'):localStorage.setItem('hc-me','1');alert(off?'Your visits on this device count again.':'Your visits on this device won’t be counted.');history.replaceState(null,'',location.pathname);}
if(!/(^|\.)thehealthclean\.com$/.test(location.hostname)||localStorage.getItem('hc-me')||navigator.globalPrivacyControl||['1','yes'].includes(navigator.doNotTrack))return;
const page=/^\/recipes\/([a-z0-9-]+)\//.exec(location.pathname)?.[1]||(location.pathname.startsWith('/recipes')?'recipes':'home');
const add=(event,label)=>fetch('https://mosocreativestudio.com/api/health-clean/count',{method:'POST',mode:'no-cors',keepalive:true,credentials:'omit',body:JSON.stringify({event,label})}).catch(()=>{});
const from=()=>{const f=q.get('from');if(f==='bio')return 'instagram-bio';if(['instagram','facebook','tiktok','pinterest','youtube','threads'].includes(f))return f;
 let h='';try{h=new URL(document.referrer).hostname.toLowerCase();}catch{}
 if(!h)return /Instagram/.test(navigator.userAgent)?'instagram':/FBAN|FBAV/.test(navigator.userAgent)?'facebook':'direct'; // their apps often hide where a visit came from
 const is=d=>h===d||h.endsWith('.'+d);if(is('linktr.ee'))return 'linktree';if(is('mosocreativestudio.com'))return 'moso';if(is('youtu.be'))return 'youtube';if(/(^|\.)google\.[a-z.]+$/.test(h))return 'google';
 return ['instagram','facebook','tiktok','pinterest','youtube','threads','bing'].find(n=>is(n+'.com')||is(n+'.net'))||'other';};
if(!sessionStorage.getItem('hc-here')){sessionStorage.setItem('hc-here','1');add('arrive',from());add('device',matchMedia('(pointer:coarse)').matches?'phone':'computer');}
add('page',page);
const once=new Set,first=(e,l)=>{if(!once.has(e+l)){once.add(e+l);add(e,l);}};
document.addEventListener('click',e=>{if(!e.isTrusted)return;const t=e.target.closest('a,button');if(!t)return;const h=t.getAttribute('href')||'';
 if(t.hasAttribute('download'))add('download',page);else if(h.startsWith('mailto:'))add('partners',page);else if(/^https:\/\/www\.instagram\.com\//.test(h))add('instagram',page);
 else if(h==='#recipe')first('cook',page);else if(t.id==='share')add('share',page);else if(t.dataset.n)first('next',t.dataset.n);},true);
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO')first('video',page);},true);
})();
