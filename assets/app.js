
(()=>{const d=document,r=d.documentElement,q=s=>d.querySelector(s),all=s=>d.querySelectorAll(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k,s){try{return (s?sessionStorage:localStorage).getItem(k)}catch{return null}},set(k,v,s){try{(s?sessionStorage:localStorage).setItem(k,v)}catch{}}};
const loader=q('#loader'),seen=store.get('4uweb-seen',1);if(seen)r.classList.add('seen');store.set('4uweb-seen','1',1);
setTimeout(()=>{loader?.classList.add('done');r.classList.add('ready')},calm||seen?60:2700);
loader?.addEventListener('click',()=>{loader.classList.add('done');r.classList.add('ready')});
all('details.q').forEach(x=>{const sm=x.querySelector('summary'),a=x.querySelector('.qa');let an;x.classList.toggle('on-q',x.open);
sm.addEventListener('click',e=>{e.preventDefault();const open=!x.classList.contains('on-q'),from=x.open?a.offsetHeight:0;an?.cancel();x.classList.toggle('on-q',open);if(open)x.open=true;if(calm){x.open=open;return}
an=a.animate({height:[from+'px',(open?a.scrollHeight:0)+'px']},{duration:420,easing:'cubic-bezier(.3,1.25,.4,1)'});an.onfinish=()=>{x.open=open}})});
all('[data-social]').forEach(a=>{const u=(window.SITE||{})[a.dataset.social];if(u)a.href=u;else if(!window.PREVIEW){a.remove()}else a.onclick=e=>e.preventDefault()});
if(!(window.SITE?.instagram||window.SITE?.facebook)&&!window.PREVIEW)all('.socbar,.socs').forEach(e=>e.style.display='none');
const b=q('#burger'),s=q('#sheet'),set=o=>{r.classList.toggle('menu',o);if(o)s.querySelector('.msc').scrollTop=0;s.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!s.classList.contains('open'));addEventListener('resize',()=>{if(innerWidth>=1200)set(false)});s.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
const dds=[...all('.dd')],open=x=>dds.forEach(n=>{n.classList.toggle('open',n===x);n.querySelector('button').setAttribute('aria-expanded',n===x)});
dds.forEach(n=>{let t;n.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(t);open(n)}});n.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')t=setTimeout(()=>{n.classList.remove('open')},180)});
n.querySelector('button').onclick=()=>open(n.classList.contains('open')?null:n);n.addEventListener('focusout',e=>{if(!n.contains(e.relatedTarget))n.classList.remove('open')})});
d.addEventListener('click',e=>{if(!e.target.closest('.dd'))open(null);else if(e.target.closest('.panel a'))open(null)});
addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);open(null)}});
const onScroll=()=>r.classList.toggle('scrolled',scrollY>30);addEventListener('scroll',onScroll,{passive:true});onScroll();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});all('.rv').forEach(e=>io.observe(e));
const ck=q('#ck'),panel=q('#ckset'),btn=n=>ck.querySelector('[data-ck='+n+']');
let saved=null;try{saved=JSON.parse(store.get('4uweb-consent'))}catch{}
const apply=c=>{saved=c;window.consent=c;dispatchEvent(new CustomEvent('consent',{detail:c}))};
const save=(a,m)=>{const c={analytics:a,marketing:m,at:new Date().toISOString()};store.set('4uweb-consent',JSON.stringify(c));ck.classList.add('bye');setTimeout(()=>{ck.hidden=true;ck.classList.remove('bye')},calm?0:550);apply(c)};
const show=()=>{ck.hidden=false;q('#cka').checked=!!saved?.analytics;q('#ckm').checked=!!saved?.marketing};
if(saved)apply(saved);else show();
btn('all').onclick=()=>save(true,true);btn('none').onclick=()=>save(false,false);btn('save').onclick=()=>save(q('#cka').checked,q('#ckm').checked);
btn('set').onclick=()=>{panel.hidden=false;btn('save').hidden=false;btn('set').hidden=true};
all('[data-cookies]').forEach(e=>e.onclick=()=>{show();btn('set').click()});
const f=q('#poptavka');if(f){const bk=f.querySelector('.bk'),box=f.elements.book,date=f.elements.date,st=f.querySelector('.status');
const iso=x=>new Date(x-x.getTimezoneOffset()*6e4).toISOString().slice(0,10),now=Date.now();date.min=iso(new Date(now+864e5));date.max=iso(new Date(now+90*864e5));
const sync=()=>{bk.hidden=!box.checked;date.required=box.checked};box.onchange=sync;sync();if(location.hash==='#termin'){box.checked=true;sync()}
date.oninput=()=>{const d0=new Date(date.value+'T12:00').getDay();date.setCustomValidity(d0===0||d0===6?f.dataset.day:'');date.reportValidity()};
f.onsubmit=async e=>{e.preventDefault();const btn2=f.querySelector('[type=submit]');btn2.disabled=true;st.className='full status';st.textContent=f.dataset.wait;
try{if(window.PREVIEW)throw 0;const res=await fetch(f.getAttribute('action'),{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});const j=await res.json();if(!res.ok||!j.ok)throw 0;dispatchEvent(new Event('lead'));st.textContent=f.dataset.ok;st.classList.add('ok');f.reset();sync()}
catch{const v=new FormData(f),to=v.get('dep')==='faktura'?'4uweb-sluzby@seznam.cz':'4uweb@seznam.cz';
const body=[v.get('n'),v.get('t'),v.get('e'),v.get('y'),box.checked?v.get('kind')+' '+v.get('date')+' '+v.get('time'):'',v.get('m')].filter(Boolean).join('\n');
st.textContent=f.dataset.err+' ';const a=d.createElement('a');a.textContent=to;a.href='mailto:'+to+'?body='+encodeURIComponent(body);st.append(a);st.classList.add('bad')}
btn2.disabled=false}}
if(innerWidth>=1200)all('.fcol').forEach(e=>e.open=true);
const wa=q('.wa'),bw=q('.bigwrap');new IntersectionObserver(es=>wa.classList.toggle('away',es[0].isIntersecting)).observe(bw);
// barvy pod mysi / prstem; bez dotyku se svetlo samo pomalu pohybuje
const zones=[...all('.hero,.pside,.bigwrap')];
zones.forEach(z=>{let last=-1e4,vis=false;new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(z);
const set=(cx,cy)=>{const b0=z.getBoundingClientRect();z.style.setProperty('--px',cx-b0.left+'px');z.style.setProperty('--py',cy-b0.top+'px');
z.querySelectorAll('.spot').forEach(m=>{const k=m.getBoundingClientRect();if(!k.width)return;m.style.setProperty('--sx',(cx-k.left)/k.width*100+'%');m.style.setProperty('--sy',(cy-k.top)/k.height*100+'%')})};
const move=(cx,cy)=>{last=performance.now();set(cx,cy)};
z.addEventListener('pointermove',e=>move(e.clientX,e.clientY));z.addEventListener('pointerdown',e=>move(e.clientX,e.clientY));
['touchstart','touchmove'].forEach(n=>z.addEventListener(n,e=>move(e.touches[0].clientX,e.touches[0].clientY),{passive:true}));
if(!calm){const idle=t=>{if(vis&&t-last>2500){const k=z.getBoundingClientRect();set(k.left+k.width*(.5+.3*Math.sin(t/1700)),k.top+k.height*(.5+.22*Math.sin(t/1100)))}requestAnimationFrame(idle)};requestAnimationFrame(idle)}});
const logo=q('.logo3d');if(logo&&!calm)addEventListener('pointermove',e=>{logo.style.setProperty('--ry',(e.clientX/innerWidth-.5)*22+'deg');logo.style.setProperty('--rx',-(e.clientY/innerHeight-.5)*16+'deg')});
// menu: svetlo sleduje prst, barva se meni podle polozky
const tint=e=>{const k=s.getBoundingClientRect(),p=e.touches?e.touches[0]:e;s.style.setProperty('--mx',p.clientX-k.left+'px');s.style.setProperty('--my',p.clientY-k.top+'px');
const it=e.target.closest&&e.target.closest('.msc>details,.msc>a');if(it)s.style.setProperty('--c',getComputedStyle(it).getPropertyValue('--t'))};
['pointerdown','pointermove'].forEach(n=>s.addEventListener(n,tint));s.addEventListener('touchmove',tint,{passive:true});
all('.msc>details').forEach(x=>x.addEventListener('toggle',()=>{if(x.open){all('.msc>details').forEach(o=>{if(o!==x)o.open=false});s.style.setProperty('--c',getComputedStyle(x).getPropertyValue('--t'))}}));
const rig=q('.rig');if(rig&&!calm){let tx=0,ty=0,x=0,y=0;addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5});
const loop=t=>{x+=(tx-x)*.06;y+=(ty-y)*.06;if(scrollY<innerHeight){rig.style.setProperty('--ry',(x*34+Math.sin(t/1800)*14)+'deg');rig.style.setProperty('--rx',(-y*24+Math.cos(t/2300)*7)+'deg')}requestAnimationFrame(loop)};requestAnimationFrame(loop)}

const fb=q('.fab');if(fb){const bt=fb.querySelector('.fabb');let tm,y0=0;const set=o=>{clearTimeout(tm);fb.classList.toggle('open',o);bt.setAttribute('aria-expanded',o);y0=scrollY;if(!o&&fb.contains(d.activeElement))d.activeElement.blur()};
if(matchMedia('(hover: hover) and (pointer: fine)').matches){fb.addEventListener('pointerenter',()=>set(true));fb.addEventListener('pointerleave',()=>{tm=setTimeout(()=>set(false),350)})}
bt.addEventListener('click',()=>set(!fb.classList.contains('open')));
fb.querySelector('.fabp').addEventListener('click',()=>set(false));
addEventListener('scroll',()=>{if(fb.classList.contains('open')&&Math.abs(scrollY-y0)>60)set(false)},{passive:true});
d.addEventListener('click',e=>{if(!fb.contains(e.target))set(false)});d.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})}

all('.brandc').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
all('.tabs').forEach(t=>{const bs=[...t.querySelectorAll('[role=tab]')],ps=t.querySelectorAll('.pane');const go=i=>bs.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1;ps[j].hidden=i!==j});bs.forEach((b,i)=>{b.tabIndex=i?-1:0;b.onclick=()=>go(i);b.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){const n=(i+k+bs.length)%bs.length;go(n);bs[n].focus()}}})});
const waB=q('.wa');if(waB){d.addEventListener('focusin',e=>{if(e.target.matches('input,select,textarea'))waB.classList.add('hide')});d.addEventListener('focusout',()=>waB.classList.remove('hide'))}
if('IntersectionObserver' in window){const io2=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('idle',!e.isIntersecting)));all('.hero,.marq,.stage,.bigwrap,.seg').forEach(e=>io2.observe(e))}
let gaOn=false;const track=(n,p)=>{if(gaOn&&window.consent?.analytics)window.gtag('event',n,p||{})};
const startGA=c=>{const id=window.SITE?.ga;if(!id||window.PREVIEW||!c?.analytics||gaOn)return;gaOn=true;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',id);const s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);d.head.appendChild(s)};
addEventListener('consent',e=>{startGA(e.detail);if(window.gtag)gtag('consent','update',{analytics_storage:e.detail.analytics?'granted':'denied'})});startGA(window.consent);
d.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';if(h.startsWith('tel:'))track('contact_phone');else if(h.startsWith('mailto:'))track('contact_email');else if(h.includes('wa.me'))track('contact_whatsapp');else if(a.classList.contains('ext'))track('project_visit',{url:a.href})});
addEventListener('lead',()=>track('generate_lead'));
})();
