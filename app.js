{const $=(s,r=document)=>[...r.querySelectorAll(s)],store=(s,k,v)=>{try{return v===undefined?s.getItem(k):s.setItem(k,v)}catch{return null}};
const qs=new URLSearchParams(location.search);
// ?ref=job-name tags the visit with the proposal it came from. ?me=1 stops alerts on your own device, ?me=0 restarts them.
const ref=(qs.get('ref')||'').replace(/[^\w-]/g,'').slice(0,40);if(ref)store(sessionStorage,'ref',ref);
if(qs.has('me'))store(localStorage,'me',qs.get('me')==='0'?'':'1');
const page=document.body.dataset.project;
const alertUrl='';if(alertUrl&&page&&!store(localStorage,'me')&&!navigator.webdriver&&!store(sessionStorage,'s-'+page)){store(sessionStorage,'s-'+page,'1');
 const from=store(sessionStorage,'ref')||'general link';
 setTimeout(()=>fetch(alertUrl,{method:'POST',keepalive:true,headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({'form-name':'visit',project:page,proposal:from,device:/Mobi|Android/i.test(navigator.userAgent)?'phone':'computer',subject:`Someone opened "${page}" (${from})`,'bot-field':''}).toString()}).catch(()=>{}),2500)}
const v=document.querySelector('.stage video');
$('.vers button').forEach(b=>b.onclick=()=>{$('.vers button').forEach(x=>x.setAttribute('aria-pressed',x===b));v.poster=b.dataset.p;v.width=b.dataset.w;v.height=b.dataset.h;v.src=b.dataset.v;v.play().catch(()=>{})});
const q=document.getElementById('q');if(q){let cat=new URLSearchParams(location.search).get('type')||'all';const chips=$('.chips button'),cards=$('.card');
 const run=()=>{const t=q.value.trim().toLowerCase();let n=0;cards.forEach(c=>{const ok=(cat==='all'||c.dataset.c.split(' ').includes(cat))&&(!t||c.dataset.t.includes(t));c.hidden=!ok;n+=ok});chips.forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cat));document.querySelector('.none').hidden=n>0};
 if(!chips.some(b=>b.dataset.c===cat))cat='all';
 chips.forEach(b=>b.onclick=()=>{cat=b.dataset.c;const u=new URL(location);cat==='all'?u.searchParams.delete('type'):u.searchParams.set('type',cat);history.replaceState(null,'',u);run()});q.oninput=run;run();
 if(cat!=='all')document.querySelector('.tools').scrollIntoView()}}
