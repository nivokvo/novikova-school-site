(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
if(location.search.indexOf('dev')>-1)root.classList.add('dev');
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const G=window.gsap,ST=window.ScrollTrigger,L=window.Lenis;
/* Яндекс Метрика: на боевом домене вписать номер счётчика (у novikova.store это 98127261), цели берутся из data-goal */
const YM=0;
if(YM){(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');ym(YM,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true})}
const goal=g=>{try{YM&&window.ym&&ym(YM,'reachGoal',g)}catch(e){}};
document.addEventListener('click',e=>{const g=e.target.closest('[data-goal]');g&&goal(g.dataset.goal)},true);
/* smooth scroll (только мышь/тачпад) */
let lenis=null;
// ленты в prevent не держим: на компе они не скроллятся, и колесо над ними уходило в обычный скролл мимо Lenis — страница дёргалась.
// Отдаём ленте только горизонтальный жест и только если ей есть куда листать
const hx=t=>{const e=t&&t.closest&&t.closest('.film,.strip,.rq-list');return!!e&&e.scrollWidth>e.clientWidth+1};
if(L&&!rm&&fine)lenis=new L({lerp:.1,smoothWheel:true,prevent:n=>!!(n.closest&&n.closest('#lb,.mnav,.pd')),virtualScroll:({deltaX,deltaY,event})=>!(Math.abs(deltaX)>Math.abs(deltaY)&&hx(event.target))});
if(G&&ST){G.registerPlugin(ST);if(lenis){lenis.on('scroll',ST.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0)}}
else if(lenis){const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
const hd=$('#hd'),bar=$('#hd .bar');
const go=el=>{if(typeof el==='string')el=$(el);if(!el)return;const off=-(bar.offsetHeight+16);if(lenis)lenis.scrollTo(el,{offset:off,duration:1.2});else scrollTo({top:el.getBoundingClientRect().top+scrollY+off,behavior:rm?'auto':'smooth'})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h.length<2)return;const el=$(h);if(!el)return;e.preventDefault();if(a.dataset.pick)pick(a.dataset.pick,a.dataset.m);closeM();if(h==='#pay'){openPay();return}go(el);if(h==='#main')el.focus({preventScroll:true})});
/* header: стекло, тёмный режим над тёмными секциями, прячется при скролле вниз на телефоне */
const ft=$('footer'),darkS=$$('.tr,footer,.strip');const capb=$('#capb');let lastY=scrollY,tk=0,lastEdge=null;
const onS=()=>{tk=0;const y=scrollY,vh=innerHeight,hb=bar.offsetHeight;
 hd.classList.toggle('solid',y>12);
 const dy=y-lastY;if(innerWidth<1000&&!mn.classList.contains('on')){if(dy>6&&y>vh*.7)hd.classList.add('up');else if(dy<-6||y<vh*.3)hd.classList.remove('up')}else hd.classList.remove('up');lastY=y;if(y+vh>=root.scrollHeight-220)hd.classList.remove('up');
 const rs=[...darkS].map(s=>s.getBoundingClientRect()),at=py=>rs.some(r=>r.top<=py&&r.bottom>py);
 hd.classList.toggle('dark',at(hd.classList.contains('up')&&!hd.classList.contains('pin')?3:hb));
 // Safari 26 красит панели цветом фиксированной полосы у края, иначе фоном страницы: держим оба. Конец страницы всегда тёмный (футер)
 const edge=y+vh>=root.scrollHeight-80||at(vh-2)||at(vh-70)?'#16130f':'';
 if(edge!==lastEdge){root.style.backgroundColor=document.body.style.backgroundColor=edge;capb.style.backgroundColor=edge||'#f1ece3';lastEdge=edge}};
addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(onS))},{passive:true});
// панель Safari сворачивается без события scroll: пересчитываем и на resize
const kick=()=>{tk||(tk=requestAnimationFrame(onS))};['resize','scrollend','pageshow'].forEach(e=>addEventListener(e,kick));window.visualViewport&&visualViewport.addEventListener('resize',kick);
// футер на экране: шапка закреплена, резкий свайп её не спрячет
new IntersectionObserver(e=>{hd.classList.toggle('pin',e[0].isIntersecting);kick()}).observe($('footer'));
/* menu */
const mn=$('#mn'),bgb=$('#bg'),mainEl=$('main');mn.inert=true;let fPrev=null;
function openM(){fPrev=document.activeElement;mn.inert=false;[mainEl,ft,hd].forEach(x=>x.inert=true);mn.classList.add('on');bgb.setAttribute('aria-expanded','true');root.style.overflow='hidden';lenis&&lenis.stop();setTimeout(()=>mn.focus({preventScroll:true}),60)}
function closeM(){if(!mn.classList.contains('on'))return;mn.classList.remove('on');mn.inert=true;[mainEl,ft,hd].forEach(x=>x.inert=false);bgb.setAttribute('aria-expanded','false');root.style.overflow='';lenis&&lenis.start();(fPrev&&fPrev!==document.body?fPrev:bgb).focus({preventScroll:true})}
bgb.onclick=openM;$('#mx').onclick=closeM;addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
onS();
/* accordion: соседний модуль закрывается плавно одновременно с открытием, страницу не двигаем; ушёл нажатый под шапку — плавно доводим к нему */
const EASE='cubic-bezier(.16,1,.3,1)';
const rf=()=>{clearTimeout(rf.t);rf.t=setTimeout(()=>ST&&ST.refresh(),150)};
// сосед выше схлопывается, а нажатая строка s стоит на месте: высоту и скролл меняем в одном кадре до отрисовки (раньше поправка шла кадром позже — строка дрожала)
function shutHold(d,s){const ac=d.querySelector('.ac');d.classList.add('closing');let y0=s.getBoundingClientRect().top,on=true;const off=()=>{on=false};['wheel','touchstart'].forEach(e=>addEventListener(e,off,{once:true,passive:true}));
 const fix=()=>{const y=s.getBoundingClientRect().top,dy=y-y0;if(on&&Math.abs(dy)>.1){if(lenis)lenis.scrollTo(lenis.scroll+dy,{immediate:true,force:true});else scrollTo(0,scrollY+dy)}y0=s.getBoundingClientRect().top};
 G.fromTo(ac,{height:ac.offsetHeight,opacity:1},{height:0,opacity:0,duration:.46,ease:'power2.inOut',onUpdate:fix,onComplete:()=>{d.open=false;fix();G.set(ac,{clearProps:'height,opacity'});d.classList.remove('closing');rf()}})}
function shut(d){const ac=d.querySelector('.ac'),h=ac.offsetHeight;d.classList.add('closing');ac.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:rm?1:460,easing:'cubic-bezier(.65,0,.35,1)'}).onfinish=()=>{d.open=false;d.classList.remove('closing');rf()}}
function tog(d){if(d.classList.contains('closing'))return;if(d.open){shut(d);return}
 const s=d.querySelector('summary');
 if(d.dataset.g!=='faq')$$('details.row[data-g="'+d.dataset.g+'"][open]').forEach(o=>{if(o!==d&&!o.classList.contains('closing')){if(!rm&&G&&(o.compareDocumentPosition(d)&4))shutHold(o,s);else shut(o)}});
 d.open=true;const ac=d.querySelector('.ac');ac.animate([{height:'0px',opacity:0},{height:ac.scrollHeight+'px',opacity:1}],{duration:rm?1:520,easing:EASE}).onfinish=()=>{rf();if(s.getBoundingClientRect().top<bar.offsetHeight)go(s)}}
$$('details.row').forEach(d=>{const s=d.querySelector('summary'),ac=document.createElement('div');ac.className='ac';[...d.children].filter(x=>x!==s).forEach(x=>ac.append(x));d.append(ac);s.addEventListener('click',e=>{e.preventDefault();tog(d)})});
// фото модулей грузим заранее, пока программа подъезжает: иначе картинка декодируется прямо во время раскрытия и анимация лагает
const prg=$('#program');if(prg){const pio=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;pio.disconnect();$$('.mp img',prg).forEach(im=>{im.loading='eager';im.decode&&im.decode().catch(()=>{})})},{rootMargin:'800px 0px'});pio.observe(prg)}
/* тарифы + форма записи (заглушка оплаты) */
const pf=$('#pf'),pmn=$('#pmn'),pok=$('#pok');
const MN={card:'Оплата картой Visa, Mastercard или Белкарт на защищённой странице bePaid.',erip:'Счёт ЕРИП придёт на почту, оплатить можно в интернет-банке.',bank:'Для граждан РБ: до 4 месяцев без первого взноса, процентов и переплат.'};
function upd(){const t=$('[name=tariff]:checked',pf),m=$('[name=method]:checked',pf);
 pmn.textContent=MN[m.value];
 $$('.tf').forEach(c=>{const on=c.dataset.t===t.value;c.classList.toggle('sel',on);const k=$('.pk',c);k&&k.setAttribute('aria-pressed',on)})}
function pick(t,m){const r=$('[name=tariff][value="'+t+'"]',pf);if(r)r.checked=true;if(m){const x=$('[name=method][value="'+m+'"]',pf);x&&(x.checked=true)}upd()}
pf.addEventListener('change',upd);upd();
$$('.tf').forEach(c=>c.addEventListener('click',e=>{if(!e.target.closest('a'))pick(c.dataset.t)}));
const V={name:v=>v.trim().length>1,phone:v=>v.replace(/\D/g,'').length>=9,email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())};
const chk=i=>{const ok=i.type==='checkbox'?i.checked:(V[i.name]?V[i.name](i.value):!!i.value.trim());i.setAttribute('aria-invalid',ok?'false':'true');return ok};
pf.addEventListener('input',e=>{if(pf.classList.contains('tried')&&e.target.required)chk(e.target)});
pf.addEventListener('submit',e=>{e.preventDefault();pf.classList.add('tried');const bad=$$('[required]',pf).filter(i=>!chk(i));if(bad.length){bad[0].focus();return}
 const F=n=>pf.elements.namedItem(n).value.trim(),t=$('[name=tariff]:checked',pf),m=$('[name=method]:checked',pf);
 const rows=[['Тариф',t.dataset.name],['Оплата',m.dataset.name],['Имя',F('name')],['Телефон',F('phone')],['Почта',F('email')]];if(F('tg'))rows.push(['Telegram',F('tg')]);
 const txt='Заявка на курс «Профессиональное обучение фотографии на камеру»\n'+rows.map(r=>r[0]+': '+r[1]).join('\n');
 const dl=$('#poks');dl.textContent='';rows.forEach(([k,v])=>{const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;dl.append(a,b)});
 $('#pml').href='mailto:tinovikovaschool@gmail.com?subject='+encodeURIComponent('Заявка на курс: '+t.dataset.name)+'&body='+encodeURIComponent(txt);
 $('#ptg').onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(txt).then(()=>{$('#pcp').textContent='Текст заявки скопирован: вставьте его в чат.'}).catch(()=>{})};
 pf.hidden=true;pok.hidden=false;pok.focus({preventScroll:true});pd.scrollTo({top:0,behavior:rm?'auto':'smooth'});goal('lead_form')});
$('#pback').onclick=()=>{pok.hidden=true;pf.hidden=false;$('#pcp').textContent='';pd.scrollTo({top:0})};
/* окно записи */
const pd=$('#pay');let pdPrev=null;
function openPay(){if(pd.open)return;pdPrev=document.activeElement;pd.showModal();pd.scrollTop=0;root.style.overflow='hidden';lenis&&lenis.stop();goal('pay_open')}
function closePay(){if(!pd.open||pd.classList.contains('out'))return;const end=()=>{pd.classList.remove('out');pd.close()};if(rm){end();return}pd.classList.add('out');const f=e=>{if(e.target!==pd)return;pd.removeEventListener('animationend',f);end()};pd.addEventListener('animationend',f)}
pd.addEventListener('close',()=>{root.style.overflow='';lenis&&lenis.start();pdPrev&&pdPrev.focus&&pdPrev.focus({preventScroll:true})});
pd.addEventListener('cancel',e=>{e.preventDefault();closePay()});
pd.addEventListener('click',e=>{if(e.target===pd)closePay()});
$('.pdx',pd).onclick=closePay;
/* 09.12 Таня: PDF программы только после заявки (имя, телефон, ник в Telegram). LEAD_URL: куда слать заявки (POST JSON); пусто = только в localStorage */
const LEAD_URL='';
const sendLead=d=>{d.page=location.href;d.at=new Date().toISOString();try{const a=JSON.parse(localStorage.getItem('ns_leads')||'[]');a.push(d);localStorage.setItem('ns_leads',JSON.stringify(a))}catch(e){}
 if(LEAD_URL)try{fetch(LEAD_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d),keepalive:true}).catch(()=>{})}catch(e){}};
const pg=$('#pg'),pgf=$('#pgf'),pgok=$('#pgok');let pgPrev=null;
const pgClose=()=>{if(!pg.open||pg.classList.contains('out'))return;const end=()=>{pg.classList.remove('out');pg.close()};if(rm){end();return}pg.classList.add('out');const f=e=>{if(e.target!==pg)return;pg.removeEventListener('animationend',f);end()};pg.addEventListener('animationend',f)};
if(pg){pg.addEventListener('close',()=>{root.style.overflow='';lenis&&lenis.start();pgPrev&&pgPrev.focus&&pgPrev.focus({preventScroll:true})});
 pg.addEventListener('cancel',e=>{e.preventDefault();pgClose()});pg.addEventListener('click',e=>{if(e.target===pg)pgClose()});$('.pdx',pg).onclick=pgClose;
 $$('[data-gate]').forEach(a=>a.addEventListener('click',e=>{let ok=false;try{ok=localStorage.getItem('ns_pdf')==='1'}catch(x){}if(ok)return;e.preventDefault();pgPrev=a;pgf.hidden=false;pgok.hidden=true;pg.showModal();pg.scrollTop=0;root.style.overflow='hidden';lenis&&lenis.stop()}));
 const pchk=i=>{const v=i.value.trim();let ok=i.type==='checkbox'?i.checked:!!v;if(ok&&i.name==='phone')ok=v.replace(/[^0-9]/g,'').length>=9;if(ok&&i.name==='tg')ok=/^@?[A-Za-z0-9_]{4,}$/.test(v)||/^[+]?[0-9 ()-]{9,}$/.test(v);(i.closest('label')||i).classList.toggle('bad',!ok);i.setAttribute('aria-invalid',ok?'false':'true');return ok};
 pgf.addEventListener('input',e=>{if(pgf.classList.contains('tried')&&e.target.required)pchk(e.target)});
 pgf.addEventListener('submit',e=>{e.preventDefault();pgf.classList.add('tried');const bad=$$('[required]',pgf).filter(i=>!pchk(i));if(bad.length){bad[0].focus();return}
  const F=n=>pgf.elements.namedItem(n).value.trim();sendLead({type:'program_pdf',name:F('name'),phone:F('phone'),tg:F('tg')});try{localStorage.setItem('ns_pdf','1')}catch(x){}
  goal('lead_pdf');window.open('program.pdf','_blank','noopener');pgf.hidden=true;pgok.hidden=false;pgok.focus({preventScroll:true})})}
/* видео-знакомство и бесплатный фрагмент: пока ролика нет, кнопка честно говорит «скоро» */

/* 10.12 Глеб: финал цепляется целиком. Остановился, когда финал виден больше чем на четверть по ходу вниз — доезжаем до конца; по ходу вверх и видно меньше 3/4 — уводим финал из кадра */
const ftr=$('footer');
if(ftr&&fine&&!rm){let tm=0,ly=scrollY,dir=1,busy=false;
 const go=t=>{busy=true;if(lenis)lenis.scrollTo(t,{duration:.9,easing:x=>1-Math.pow(1-x,3),onComplete:()=>{busy=false}});else{scrollTo({top:t,behavior:'smooth'});setTimeout(()=>{busy=false},900)}};
 const snap=()=>{if(busy||document.querySelector('dialog[open]'))return;const vh=innerHeight,max=root.scrollHeight-vh,y=scrollY,vis=vh-ftr.getBoundingClientRect().top;if(vis<=0||y>=max-2)return;
  if(dir>0&&vis>vh*.25)go(max);else if(dir<0&&vis<vh*.75)go(max-ftr.offsetHeight);else if(dir<0)go(max)};
 addEventListener('scroll',()=>{const y=scrollY;if(y!==ly)dir=y>ly?1:-1;ly=y;clearTimeout(tm);if(!busy)tm=setTimeout(snap,160)},{passive:true})}
/* телефон: магнит к финалу вместо CSS-снапа (снап, включённый посреди жеста, iOS не ловит, а на всей странице гасит инерцию).
   1) летит вниз по инерции и финал показался на четверть экрана — ловим на лету: инерцию гасим (overflow:hidden на миг), доводим верх финала к верху экрана с той же скоростью, плавно тормозя;
   2) скролл остановился: вниз и финал ≥25% — доводим; пролетел финал, начав выше него, — возвращаем; вверх, но финал почти весь виден — возвращаем. Юр. блок ниже финала — отдельным жестом из финала */
if(ftr&&!fine&&!rm){let tm=0,ly=scrollY,lt=performance.now(),v=0,dir=1,touch=false,raf=0,busy=false,armed=false;
 const fTop=()=>ftr.getBoundingClientRect().top;
 const unlock=()=>{root.style.overflow=''};
 const stop=()=>{if(raf){cancelAnimationFrame(raf);raf=0}busy=false;unlock()};
 const go=(T,v0)=>{const y0=scrollY,d=T-y0;if(Math.abs(d)<1)return;const dur=v0?Math.max(280,Math.min(750,3*Math.abs(d)/v0)):Math.min(700,380+Math.abs(d)*.45),t0=performance.now();busy=true;armed=false;clearTimeout(tm);
  root.style.overflow='hidden';
  const f=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);scrollTo(0,y0+d*e);if(k<1)raf=requestAnimationFrame(f);else{raf=0;busy=false;unlock();ly=scrollY}};raf=requestAnimationFrame(f)};
 const snap=()=>{if(touch||busy||document.querySelector('dialog[open]'))return;const vh=innerHeight,top=fTop(),vis=vh-top,T=scrollY+top;
  if(top<=1){if(armed&&dir>0&&top>-vh)go(T);armed=false;return}
  if(vis<=0)return;
  if(dir>0&&vis>=vh*.25)go(T);else if(dir<0&&top<vh*.22)go(T)};
 addEventListener('touchstart',()=>{touch=true;stop();clearTimeout(tm)},{passive:true});
 addEventListener('touchend',()=>{touch=false;armed=fTop()>1;clearTimeout(tm);tm=setTimeout(snap,140)},{passive:true});
 addEventListener('touchcancel',()=>{touch=false},{passive:true});
 addEventListener('scroll',()=>{if(busy)return;const y=scrollY,t=performance.now(),dt=t-lt;if(y!==ly){dir=y>ly?1:-1;if(dt>0&&dt<100)v=v*.5+Math.abs(y-ly)/dt*.5}ly=y;lt=t;
  if(!touch&&armed&&dir>0&&!document.querySelector('dialog[open]')){const top=fTop();if(top>1&&top<=innerHeight*.75){go(scrollY+top,Math.max(v,.6));return}}
  clearTimeout(tm);tm=setTimeout(snap,140)},{passive:true})}
$$('[data-video]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.video;if(v){window.open(v,'_blank','noopener');return}
 const t=b.querySelector('.vd-s');const old=t?t.textContent:b.textContent;b.classList.add('soon');if(t)t.textContent='Таня снимает видео, совсем скоро оно будет здесь';else b.textContent='Фрагмент урока появится совсем скоро';
 clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('soon');if(t)t.textContent=old;else b.textContent=old},2600)}));

/* кому подойдёт: вкладки с фото, сами листаются по полоске */
const aud=$('#aud');
if(aud){const cs=$$('.apn',aud),bs=cs.map(c=>$('.ah',c));let ai=0,vis=false,hov=false,ht;
 const st=()=>aud.classList.toggle('paused',!vis||hov);
 const sel=(i,focus)=>{ai=(i+cs.length)%cs.length;cs.forEach((c,k)=>{const on=k===ai;c.classList.toggle('on',on);bs[k].setAttribute('aria-expanded',on)});if(focus)bs[ai].focus({preventScroll:true})};
 cs.forEach((c,k)=>{c.addEventListener('click',()=>sel(k));if(fine)c.addEventListener('pointerenter',()=>{clearTimeout(ht);ht=setTimeout(()=>sel(k),160)})});
 aud.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d&&e.target.closest('.ah')){e.preventDefault();sel(ai+d,true)}});
 aud.addEventListener('animationend',e=>{if(e.animationName==='fillx')sel(ai+1)});
 if(fine){aud.addEventListener('pointerenter',()=>{hov=true;st()});aud.addEventListener('pointerleave',()=>{hov=false;clearTimeout(ht);st()})}
 new IntersectionObserver(([en])=>{vis=en.isIntersecting;st()},{threshold:.35}).observe(aud);st();
}
/* рукописное «фотографии» по ширине обычного, чтобы не было дырки перед «на» */
const fitB=()=>{const a=$('.mw .a'),b=$('.mw .b');if(!a||!b)return;b.style.fontSize='';const r=a.getBoundingClientRect().width/b.getBoundingClientRect().width;if(r>0&&isFinite(r))b.style.fontSize=Math.min(1.4,.92*r).toFixed(3)+'em'};
// только при смене ширины: высота меняется, когда Safari сворачивает панели
let fbw=innerWidth;document.fonts.ready.then(fitB);addEventListener('resize',()=>{if(innerWidth!==fbw){fbw=innerWidth;fitB()}});
/* hero: лента едет слева направо с постоянной скоростью в px/с, слово морфится */
const at=$('#arch .arch-t');
const filmSp=()=>{if(at)at.style.setProperty('--fd',(at.scrollWidth/2/(innerWidth<760?26:34)).toFixed(1)+'s')};
filmSp();addEventListener('load',filmSp);let fsw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==fsw){fsw=innerWidth;filmSp()}});
if(!rm){
 const a=$('.mw .a'),b=$('.mw .b');
 if(G&&a&&b){const tl=G.timeline({repeat:-1,repeatDelay:2.4,delay:1.6});
  tl.to(a,{filter:'blur(10px)',opacity:0,duration:.55,ease:'power2.inOut'}).to(b,{filter:'blur(0px)',opacity:1,duration:.6,ease:'power2.inOut'},'<.06').to(b,{filter:'blur(10px)',opacity:0,duration:.55,ease:'power2.inOut'},'+=3').to(a,{filter:'blur(0px)',opacity:1,duration:.6,ease:'power2.inOut'},'<.06')}
}
/* появление, параллакс, счётчики */
const rvs=$$('.rv');
if(G&&ST&&!rm){
 ST.batch(rvs,{start:'top 90%',once:true,onEnter:els=>G.to(els,{opacity:1,y:0,duration:.8,ease:'expo.out',stagger:.07,onComplete:()=>els.forEach(e=>e.classList.add('in'))})});
 G.from('.hl > *, .hx > *',{y:26,opacity:0,duration:.9,ease:'expo.out',stagger:.07,delay:.05});
 G.from('.hv',{y:40,opacity:0,duration:1,ease:'expo.out'});
 $$('[data-sp]').forEach(e=>G.to(e,{yPercent:+e.dataset.sp,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}));
 $$('[data-par]').forEach(im=>G.fromTo(im,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:im.parentElement,scrub:true}}));
 $$('.stats b').forEach(el=>{const n=+el.dataset.n,p=el.dataset.p||'',o={v:0};ST.create({trigger:el,start:'top 90%',once:true,onEnter:()=>G.to(o,{v:n,duration:1.8,ease:'power2.out',onUpdate:()=>el.firstChild.nodeValue=Math.round(o.v)})})});
}else rvs.forEach(e=>e.classList.add('in'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
$$('.dev,.sig,.fw').forEach(el=>rm?el.classList.add('in'):io.observe(el));
/* бегущие строки: каждое слово отдельным слоем, без огромных текстур, не останавливаются, ускоряются от скролла */
let sv=0,sy0=scrollY;addEventListener('scroll',()=>{const d=scrollY-sy0;sy0=scrollY;sv=Math.max(-40,Math.min(40,d))},{passive:true});
function marquee(box,speed,dir0){const tr=$('.mqt',box),orig=[...tr.children];if(!orig.length||rm)return;
 let items=[],T=0,off=0,boost=0,dir=dir0,run=false,last=0,w0=0;
 const paint=()=>{for(const x of items){let p=((x._l-off)%T+T)%T;if(p>T-x._w)p-=T;x.style.transform='translate3d('+p.toFixed(1)+'px,0,0)'}};
 const build=()=>{if(innerWidth===w0)return;w0=innerWidth;tr.classList.remove('on');$$('[data-c]',tr).forEach(x=>x.remove());items=orig;items.forEach(x=>x.style.transform='');
  const set=orig.reduce((s,x)=>s+x.offsetWidth,0),mx=Math.max(...orig.map(x=>x.offsetWidth));if(!set)return;const copies=Math.ceil((innerWidth+mx)/set)+1;
  for(let c=1;c<copies;c++)orig.forEach(x=>{const k=x.cloneNode(true);k.dataset.c='';tr.append(k)});
  items=[...tr.children];let acc=0;items.forEach(x=>{x._w=x.offsetWidth;x._l=acc;acc+=x._w});T=acc;tr.classList.add('on');paint()};
 const tick=t=>{if(!run)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;boost+=(Math.abs(sv)*.12-boost)*.08;sv*=.9;const want=sv<-1?-dir0:sv>1?dir0:dir;dir+=(want-dir)*.06;off+=speed*(1+boost)*dir*dt;paint();requestAnimationFrame(tick)};
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!run){run=true;last=performance.now();requestAnimationFrame(tick)}else if(!e.isIntersecting)run=false}).observe(box);
 build();addEventListener('resize',()=>{clearTimeout(box._rt);box._rt=setTimeout(build,200)})}
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{marquee($('.mq'),52,1);marquee($('.brands'),38,-1)});
/* лента работ: стрелки и перетаскивание мышью */
$$('.arr').forEach(a=>{const s=$('#'+a.dataset.for);a.addEventListener('click',e=>{const b=e.target.closest('.abt');b&&s.scrollBy({left:+b.dataset.d*s.clientWidth*.8,behavior:rm?'auto':'smooth'})})});
$$('#film').forEach(fm=>{let dn=false,sx=0,sl=0,mv=0;
 fm.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=true;mv=0;sx=e.clientX;sl=fm.scrollLeft});
 addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-sx;mv=Math.max(mv,Math.abs(d));if(mv>5)fm.classList.add('drag');fm.scrollLeft=sl-d});
 addEventListener('pointerup',()=>{dn=false;setTimeout(()=>fm.classList.remove('drag'),0)});
 fm.addEventListener('click',e=>{if(mv>5){e.stopPropagation();e.preventDefault();mv=0}},true)});
/* отзывы на компе: три колонки, карточка встаёт в самую короткую, без дыр */
const rl=$('.rq-list'),rqs=$$('.rq',rl);
function layR(){if(innerWidth<1000){if(rl.classList.contains('mz')){rl.classList.remove('mz');rl.style.height='';rqs.forEach(c=>c.style.cssText='')}return}
 rl.classList.add('mz');const cs=getComputedStyle(rl),pl=parseFloat(cs.paddingLeft),pt=parseFloat(cs.paddingTop),W=rl.clientWidth-pl-parseFloat(cs.paddingRight),gx=40,gy=56,cw=(W-gx*2)/3,hs=[0,0,0];
 rqs.forEach(c=>c.style.width=cw+'px');
 // 6 карточек: перебираем все 3^6 раскладок по колонкам (порядок внутри колонки как в разметке), берём самую ровную по низу
 const hh=rqs.map(c=>c.offsetHeight+gy),N=rqs.length;let best=null,bd=1/0;
 for(let m=0;m<3**N;m++){const s=hs.slice();let x=m;const a=[];for(let k=0;k<N;k++){a.push(x%3);s[x%3]+=hh[k];x=(x/3)|0}const d=Math.max(...s)-Math.min(...s);if(d<bd){bd=d;best=a}}
 const fin=hs.slice();best.forEach((i,k)=>fin[i]+=hh[k]);const top=Math.max(...fin),sh=fin.map(()=>0);// все колонки от одной верхней линии: цифры первого ряда на одной высоте
 rqs.forEach((c,k)=>{const i=best[k];c.style.transform='translate('+(pl+i*(cw+gx))+'px,'+(pt+hs[i]+sh[i])+'px)';hs[i]+=hh[k]});
 rl.style.height=(pt+Math.max(...hs)-gy+parseFloat(cs.paddingBottom))+'px';ST&&ST.refresh()}
layR();document.fonts.ready.then(layR);addEventListener('resize',layR);
/* лайтбокс: фото вырастает из превью */
const lb=$('#lb'),li=$('#lbi'),lc=$('#lbc');let list=[],ix=0,cur=null,busy=false;
const th=el=>$('img',el);
const box=ar=>{const sm=innerWidth<900,pad=sm?10:72,mw=innerWidth-pad*2,mh=innerHeight-(sm?150:120);const w=Math.min(mw,mh*ar),h=w/ar;return{w,h,x:(innerWidth-w)/2,y:(innerHeight-h)/2-(sm?24:0)}};
const place=el=>{const im=th(el),ar=(im.naturalWidth||+im.getAttribute('width'))/(im.naturalHeight||+im.getAttribute('height'));cur=box(ar);Object.assign(li.style,{width:cur.w+'px',height:cur.h+'px',transform:'translate('+cur.x+'px,'+cur.y+'px)'})};
const load=el=>{const im=th(el),f=el.dataset.src||'img/p/'+el.dataset.open+'.avif';li.src=im.currentSrc||im.src;li.alt=im.alt;if(!li.src.endsWith(f)){const pre=new Image();pre.src=f;(pre.decode?pre.decode():Promise.resolve()).then(()=>{if(list[ix]===el)li.src=f}).catch(()=>{})}lc.textContent=list.length>1?(ix+1)+' / '+list.length:''};
const from=el=>{const r=th(el).getBoundingClientRect(),s=r.width/cur.w;return 'translate('+r.left+'px,'+(r.top+(r.height-cur.h*s)/2)+'px) scale('+s+')'};
const visible=el=>{const r=th(el).getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth};
document.addEventListener('click',e=>{const o=e.target.closest('[data-open],[data-src]');if(!o||lb.open)return;
 const sec=o.closest('.film,.rq-list')||document;list=$$('[data-open],[data-src]',sec).filter(x=>!x.closest('[hidden]'));ix=Math.max(0,list.indexOf(o));
 load(o);place(o);lb.classList.remove('out');lb.showModal();lenis&&lenis.stop();root.style.overflow='hidden';
 if(!rm)li.animate([{transform:from(o),borderRadius:'14px'},{transform:'translate('+cur.x+'px,'+cur.y+'px)',borderRadius:'6px'}],{duration:540,easing:'cubic-bezier(.2,.8,.2,1)'})});
function closeLb(){if(busy||!lb.open)return;const el=list[ix];lb.classList.add('out');
 if(!rm&&el&&visible(el)){busy=true;const an=li.animate([{transform:'translate('+cur.x+'px,'+cur.y+'px)'},{transform:from(el),borderRadius:'14px'}],{duration:420,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});an.onfinish=()=>{lb.close();an.cancel();busy=false}}else lb.close()}
lb.addEventListener('close',()=>{lenis&&lenis.start();root.style.overflow=''});
lb.addEventListener('cancel',e=>{e.preventDefault();closeLb()});
const step=d=>{if(list.length<2)return;ix=(ix+d+list.length)%list.length;const el=list[ix];load(el);place(el);if(!rm)li.animate([{opacity:0,transform:'translate('+(cur.x+d*50)+'px,'+cur.y+'px)'},{opacity:1,transform:'translate('+cur.x+'px,'+cur.y+'px)'}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'})};
$('.x',lb).onclick=closeLb;$('.p',lb).onclick=()=>step(-1);$('.nx',lb).onclick=()=>step(1);
lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('lbg'))closeLb()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let tx=0,ty=0;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1);else if(dy>90)closeLb()});
addEventListener('resize',()=>{if(lb.open&&list[ix])place(list[ix])});
/* курсор «смотреть» над фото (только мышь) */
if(fine&&!rm){const cu=$('#cur');let x=-200,y=-200,tx2=-200,ty2=-200,on=false,raf=0;
 const loop=()=>{x+=(tx2-x)*.22;y+=(ty2-y)*.22;cu.style.translate=x+'px '+y+'px';raf=Math.abs(tx2-x)+Math.abs(ty2-y)>.2?requestAnimationFrame(loop):0};
 addEventListener('pointermove',e=>{tx2=e.clientX;ty2=e.clientY;const t=e.target.closest&&e.target.closest('.fc button,.rq-shot');if(!!t!==on){on=!!t;cu.classList.toggle('on',on)}if(t)cu.textContent=t.classList.contains('rq-shot')?'читать':'смотреть';if(!raf)raf=requestAnimationFrame(loop)},{passive:true});
 document.addEventListener('pointerleave',()=>{on=false;cu.classList.remove('on')})}

// письмо Тани: конверт лежит на месте. Один раз, когда въехал в экран: печать отрывается, клапан откидывается,
// письмо выходит из кармана и ложится на своё место из вёрстки (на компе справа, на телефоне сверху). Только transform/opacity.
{const env=$('#env');if(env&&G&&ST&&!rm){
 const box=$('.env-box',env),slot=$('.env-slot',env),q=$('.ab-q',env),fl=$('.env-fl',env),fo=$('.fl-o',env),fi=$('.fl-i',env),seal=$('.env-seal',env),E=[$('.env-bk',env),$('.env-fr',env),fl,seal];
 // X0: на компе конверт стартует по центру блока и уезжает влево, когда письмо ложится справа
 const R=()=>{const b=box.getBoundingClientRect(),s=slot.getBoundingClientRect(),e=env.getBoundingClientRect(),k=Math.min(b.width*.88/s.width,1),X0=innerWidth>=900?(e.left+e.width/2)-(b.left+b.width/2):0;
  return{k,X0,dx:X0+b.left+(b.width-s.width*k)/2-s.left,yIn:b.top+b.height*.1-s.top,yOut:b.top+b.height*.03-s.height*k-s.top,cb:s.bottom-b.bottom,D:innerWidth>=900?s.height*k*.42:0}};
 let r=R();const rot=()=>parseFloat(getComputedStyle(q).getPropertyValue('--rot'))||0;
 const closed=()=>{r=R();G.set(E,{x:r.X0,y:0});G.set(fl,{transformPerspective:1400,rotationX:0,zIndex:4});G.set(fo,{visibility:'visible'});G.set(fi,{visibility:'hidden'});
  G.set(seal,{opacity:1,scale:1,y:0,rotation:0});G.set(slot,{zIndex:2,clipPath:`inset(-300vh -300vw ${r.cb}px -300vw)`});G.set(q,{x:r.dx,y:r.yIn,scale:r.k,rotation:0,'--lift':0})};
 closed();
 const tl=G.timeline({paused:true});
 // печать поддевается и падает по дуге (вбок ровно, вниз с разгоном), гаснет в конце
 tl.to(seal,{y:-5,rotation:-12,scale:1.06,duration:.2,ease:'power2.out'})
   .addLabel('fall')
   .to(seal,{x:'+=30',rotation:-78,duration:.5,ease:'power1.out'},'fall')
   .to(seal,{y:()=>box.offsetHeight*.4,duration:.5,ease:'power2.in'},'fall')
   .to(seal,{opacity:0,duration:.2,ease:'power1.in'},'fall+=.3')
   .addLabel('open','fall+=.28')
   // клапан откидывается и чуть отпружинивает
   .to(fl,{rotationX:180,duration:.72,ease:'power2.inOut'},'open')
   .set(fo,{visibility:'hidden'},'open+=.36').set(fi,{visibility:'visible'},'open+=.36').set(fl,{zIndex:0},'open+=.36')
   .to(fl,{rotationX:170,duration:.15,ease:'sine.out'},'open+=.72')
   .to(fl,{rotationX:180,duration:.24,ease:'sine.inOut'},'open+=.87')
   // письмо тянут за угол: выходит с лёгким наклоном, конверт опускается навстречу с опозданием
   .to(q,{y:()=>r.yOut+r.D,duration:.85,ease:'power3.out'},'open+=.5')
   .to(q,{rotation:-1.6,duration:.85,ease:'sine.out'},'open+=.5')
   .to(E,{y:()=>r.D,duration:.85,ease:'power2.out'},'open+=.57')
   .set(slot,{zIndex:6,clipPath:'none'})
   .addLabel('lay','-=.12')
   // ложится по дуге: сначала вбок, потом вниз; в полёте приподнято (тень, масштаб), поворот с перелётом
   .to(q,{x:0,duration:.9,ease:'power2.inOut'},'lay')
   .to(q,{y:0,duration:.8,ease:'power2.inOut'},'lay+=.16')
   .to(q,{scale:1.03,'--lift':1,duration:.5,ease:'power2.out'},'lay')
   .to(q,{scale:1,'--lift':0,duration:.42,ease:'power2.in'},'lay+=.56')
   .to(q,{rotation:rot,duration:1.05,ease:'back.out(2.2)'},'lay+=.1')
   .to(E,{x:0,y:0,duration:.95,ease:'power2.inOut'},'lay+=.07')
   .eventCallback('onComplete',()=>{G.set(q,{clearProps:'transform'});q.style.removeProperty('--lift');G.set(E.slice(0,2).concat(seal),{clearProps:'transform'})});
 window.__envTL=tl;ST.create({trigger:box,start:'top 80%',once:true,onEnter:()=>tl.play()});
 // размер окна поменялся до старта: пересчитать закрытое положение
 addEventListener('resize',()=>{if(!tl.isActive()&&tl.progress()===0)closed()});
}}
})();

/* тарифы: окна в слое зерна под карточками, чтобы стекло не рябило */
(()=>{const tr=document.querySelector('.tr');if(!tr)return;const cs=[...tr.querySelectorAll('.tf')];
 const f=()=>{tr.style.setProperty('--gm',['linear-gradient(#000 0 0)'].concat(cs.map(c=>'linear-gradient(#000 0 0) '+c.offsetLeft+'px '+c.offsetTop+'px/'+c.offsetWidth+'px '+c.offsetHeight+'px no-repeat')).join(','))};
 f();addEventListener('load',f);document.fonts.ready.then(f);new ResizeObserver(f).observe(tr)})();
// 10.12: на телефоне высота фото в финале = экран минус текст с кнопкой, чтобы финал вставал ровно в один экран
{const f=document.querySelector('footer'),fb=f&&f.querySelector('.bgp'),fc=f&&f.querySelector('.cta');if(fb&&fc){let lw=0;const fit=()=>{if(innerWidth>=900){f.style.removeProperty('--ft');return}f.style.setProperty('--ft',Math.ceil(fc.getBoundingClientRect().bottom+24-fb.getBoundingClientRect().bottom)+'px')};fit();addEventListener('load',fit);document.fonts&&document.fonts.ready.then(fit);addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;fit()}})}}
