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
if(L&&!rm&&fine)lenis=new L({lerp:.1,smoothWheel:true,prevent:n=>!!(n.closest&&n.closest('.film,.rq-list,#lb,.mnav,.strip,.aud-l,.pd'))});
if(G&&ST){G.registerPlugin(ST);if(lenis){lenis.on('scroll',ST.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0)}}
else if(lenis){const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
const hd=$('#hd'),bar=$('#hd .bar');
const go=el=>{if(typeof el==='string')el=$(el);if(!el)return;const off=-(bar.offsetHeight+16);if(lenis)lenis.scrollTo(el,{offset:off,duration:1.2});else scrollTo({top:el.getBoundingClientRect().top+scrollY+off,behavior:rm?'auto':'smooth'})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h.length<2)return;const el=$(h);if(!el)return;e.preventDefault();if(a.dataset.pick)pick(a.dataset.pick,a.dataset.m);closeM();if(h==='#pay'){openPay();return}go(el);if(h==='#main')el.focus({preventScroll:true})});
/* header: стекло, тёмный режим над тёмными секциями, прячется при скролле вниз на телефоне; липкая кнопка */
const sb=$('#sb'),hero=$('.hero'),tar=$('#tariffs'),ft=$('footer'),darkS=$$('.res,.tr,footer,.strip');const capb=$('#capb');let lastY=scrollY,tk=0,lastEdge=null;
const onS=()=>{tk=0;const y=scrollY,vh=innerHeight,hb=bar.offsetHeight;
 hd.classList.toggle('solid',y>12);
 const dy=y-lastY;if(innerWidth<1000&&!mn.classList.contains('on')){if(dy>6&&y>vh*.7)hd.classList.add('up');else if(dy<-6||y<vh*.3)hd.classList.remove('up')}else hd.classList.remove('up');lastY=y;if(y+vh>=root.scrollHeight-220)hd.classList.remove('up');
 const rs=[...darkS].map(s=>s.getBoundingClientRect()),at=py=>rs.some(r=>r.top<=py&&r.bottom>py);
 hd.classList.toggle('dark',at(hd.classList.contains('up')&&!hd.classList.contains('pin')?3:hb));
 // Safari 26 красит панели цветом фиксированной полосы у края, иначе фоном страницы: держим оба. Конец страницы всегда тёмный (футер)
 const edge=y+vh>=root.scrollHeight-80||at(vh-2)||at(vh-70)?'#16130f':'';
 if(edge!==lastEdge){root.style.backgroundColor=document.body.style.backgroundColor=edge;capb.style.backgroundColor=edge||'#f1ece3';lastEdge=edge}
 const tr=tar.getBoundingClientRect(),inT=tr.top<vh*.85&&tr.bottom>vh*.25;
 const on=y>hero.offsetHeight*.75&&!inT&&ft.getBoundingClientRect().top>vh;
 if(on!==sb.classList.contains('on')){sb.classList.toggle('on',on);document.body.classList.toggle('sb-on',on)}};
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
/* accordion: соседний модуль закрывается, открытый остаётся на месте */
const EASE='cubic-bezier(.16,1,.3,1)';
function shut(d){const ac=d.querySelector('.ac'),h=ac.offsetHeight;d.classList.add('closing');ac.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:rm?1:380,easing:'cubic-bezier(.65,0,.35,1)'}).onfinish=()=>{d.open=false;d.classList.remove('closing');ST&&ST.refresh()}}
function tog(d){if(d.classList.contains('closing'))return;if(d.open){shut(d);return}
 const s=d.querySelector('summary'),others=d.dataset.g==='faq'?[]:$$('details.row[data-g="'+d.dataset.g+'"][open]').filter(o=>o!==d);
 const up=others.filter(o=>o.compareDocumentPosition(d)&4);
 // открытый модуль выше схлопываем сразу и держим нажатый на месте: без рывков от двух анимаций
 if(up.length){const t0=s.getBoundingClientRect().top;up.forEach(o=>{o.querySelector('.ac').getAnimations().forEach(a=>a.cancel());o.open=false;o.classList.remove('closing')});const dy=s.getBoundingClientRect().top-t0;if(dy){if(lenis)lenis.scrollTo(lenis.scroll+dy,{immediate:true,force:true});else scrollTo(0,scrollY+dy)}}
 others.filter(o=>!up.includes(o)).forEach(shut);
 d.open=true;const ac=d.querySelector('.ac');ac.animate([{height:'0px',opacity:0},{height:ac.scrollHeight+'px',opacity:1}],{duration:rm?1:560,easing:EASE}).onfinish=()=>{ST&&ST.refresh();if(s.getBoundingClientRect().top<bar.offsetHeight)go(s)}}
$$('details.row').forEach(d=>{const s=d.querySelector('summary'),ac=document.createElement('div');ac.className='ac';[...d.children].filter(x=>x!==s).forEach(x=>ac.append(x));d.append(ac);s.addEventListener('click',e=>{e.preventDefault();tog(d)})});
/* тарифы + форма записи (заглушка оплаты) */
const pf=$('#pf'),pmn=$('#pmn'),pgt=$('#pgt'),pok=$('#pok');
const MN={card:'Оплата картой Visa, Mastercard или Белкарт на защищённой странице bePaid.',erip:'Счёт ЕРИП придёт на почту, оплатить можно в интернет-банке.',bank:'Для граждан РБ и РФ: до 5 месяцев без первого взноса и переплат, проценты платит школа.',school:'Доверительная рассрочка от школы без процентов, условия менеджер обсудит лично.'};
function upd(){const t=$('[name=tariff]:checked',pf),m=$('[name=method]:checked',pf),p=+t.dataset.price;
 pgt.textContent=p?'К оплате · '+p+' BYN':'Отправить заявку на VIP';
 let n=MN[m.value];if(p&&m.value==='bank')n+=' Платёж <b>≈ '+Math.ceil(p/5)+' BYN в месяц</b>.';if(!p)n='VIP: стоимость и даты менеджер обсудит лично. '+n;pmn.innerHTML=n;
 $$('.tf').forEach(c=>{const on=c.dataset.t===t.value;c.classList.toggle('sel',on);const k=$('.pk',c);k&&k.setAttribute('aria-pressed',on)})}
function pick(t,m){const r=$('[name=tariff][value="'+t+'"]',pf);if(r)r.checked=true;if(m){const x=$('[name=method][value="'+m+'"]',pf);x&&(x.checked=true)}upd()}
pf.addEventListener('change',upd);upd();
$$('.tf').forEach(c=>c.addEventListener('click',e=>{if(!e.target.closest('a'))pick(c.dataset.t)}));
const V={name:v=>v.trim().length>1,phone:v=>v.replace(/\D/g,'').length>=9,email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())};
const chk=i=>{const ok=i.type==='checkbox'?i.checked:(V[i.name]?V[i.name](i.value):!!i.value.trim());i.setAttribute('aria-invalid',ok?'false':'true');return ok};
pf.addEventListener('input',e=>{if(pf.classList.contains('tried')&&e.target.required)chk(e.target)});
pf.addEventListener('submit',e=>{e.preventDefault();pf.classList.add('tried');const bad=$$('[required]',pf).filter(i=>!chk(i));if(bad.length){bad[0].focus();return}
 const F=n=>pf.elements.namedItem(n).value.trim(),t=$('[name=tariff]:checked',pf),m=$('[name=method]:checked',pf),p=+t.dataset.price;
 const rows=[['Тариф',t.dataset.name+(p?', '+p+' BYN':'')],['Оплата',m.dataset.name],['Имя',F('name')],['Телефон',F('phone')],['Почта',F('email')]];if(F('tg'))rows.push(['Telegram',F('tg')]);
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
/* кому подойдёт: вкладки с фото, сами листаются по полоске */
const aud=$('#aud');
if(aud){const tabs=$$('[role=tab]',aud),pans=$$('.ap',aud),rail=$('.aud-l',aud),stage=$('.aud-s',aud);let ai=0,vis=false,hov=false;
 const st=()=>aud.classList.toggle('paused',!vis||hov);
 const sel=(i,focus)=>{ai=(i+tabs.length)%tabs.length;tabs.forEach((t,k)=>{const on=k===ai;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;pans[k].classList.toggle('on',on);pans[k].setAttribute('aria-hidden',!on)});
  if(focus)tabs[ai].focus({preventScroll:true});
  if(rail.scrollWidth>rail.clientWidth+2)rail.scrollTo({left:tabs[ai].offsetLeft-(rail.clientWidth-tabs[ai].offsetWidth)/2,behavior:rm?'auto':'smooth'})};
 tabs.forEach((t,k)=>t.onclick=()=>sel(k));
 aud.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d&&e.target.closest('[role=tab]')){e.preventDefault();sel(ai+d,true)}});
 aud.addEventListener('animationend',e=>{if(e.animationName==='fillx')sel(ai+1)});
 if(fine){aud.addEventListener('pointerenter',()=>{hov=true;st()});aud.addEventListener('pointerleave',()=>{hov=false;st()})}
 new IntersectionObserver(([en])=>{vis=en.isIntersecting;st()},{threshold:.35}).observe(aud);st();
 let sx=0,sy=0;stage.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))sel(ai+(dx<0?1:-1))},{passive:true});
 stage.addEventListener('click',e=>{if(!fine)return;const r=stage.getBoundingClientRect();sel(ai+(e.clientX-r.left>r.width/2?1:-1))})}
/* рукописное «фотографии» по ширине обычного, чтобы не было дырки перед «на» */
const fitB=()=>{const a=$('.mw .a'),b=$('.mw .b');if(!a||!b)return;b.style.fontSize='';const r=a.getBoundingClientRect().width/b.getBoundingClientRect().width;if(r>0&&isFinite(r))b.style.fontSize=Math.min(1.4,.92*r).toFixed(3)+'em'};
document.fonts.ready.then(fitB);addEventListener('resize',fitB);
/* hero: смена фото в арке + морф слова */
const hi=$$('#arch img');let hn=0,hz=1;
if(!rm){
 if(hi.length>1)setInterval(()=>{if(document.hidden)return;const c=hi[hn];hn=(hn+1)%hi.length;const n=hi[hn];n.style.zIndex=++hz;n.classList.add('on');c.classList.add('prev');setTimeout(()=>{c.classList.remove('on','prev');c.style.zIndex=0},1100)},4600);
 const a=$('.mw .a'),b=$('.mw .b');
 if(G&&a&&b){const tl=G.timeline({repeat:-1,repeatDelay:2.4,delay:1.6});
  tl.to(a,{filter:'blur(10px)',opacity:0,duration:.55,ease:'power2.inOut'}).to(b,{filter:'blur(0px)',opacity:1,duration:.6,ease:'power2.inOut'},'<.06').to(b,{filter:'blur(10px)',opacity:0,duration:.55,ease:'power2.inOut'},'+=3').to(a,{filter:'blur(0px)',opacity:1,duration:.6,ease:'power2.inOut'},'<.06')}
}
/* появление, параллакс, счётчики */
const rvs=$$('.rv');
if(G&&ST&&!rm){
 ST.batch(rvs,{start:'top 90%',once:true,onEnter:els=>G.to(els,{opacity:1,y:0,duration:.8,ease:'expo.out',stagger:.07,onComplete:()=>els.forEach(e=>e.classList.add('in'))})});
 G.from('.ht > *',{y:26,opacity:0,duration:.9,ease:'expo.out',stagger:.07,delay:.05});
 G.from('.hv',{y:40,opacity:0,duration:1,ease:'expo.out'});
 $$('[data-sp]').forEach(e=>G.to(e,{yPercent:+e.dataset.sp,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}));
 $$('[data-par]').forEach(im=>G.fromTo(im,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:im.parentElement,scrub:true}}));
 G.fromTo('.res .bgp img',{scale:1.2},{scale:1,ease:'none',scrollTrigger:{trigger:'.res',start:'top bottom',end:'bottom top',scrub:true}});
 $$('.stats b').forEach(el=>{const n=+el.dataset.n,p=el.dataset.p||'',o={v:0};ST.create({trigger:el,start:'top 90%',once:true,onEnter:()=>G.to(o,{v:n,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)+p})})});
}else rvs.forEach(e=>e.classList.add('in'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
$$('.dev,.sig').forEach(el=>rm?el.classList.add('in'):io.observe(el));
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
/* галерея: фильтр и «показать все» */
const gal=$('#gal'),gs=$$('.g',gal),more=$('#more'),LIM=innerWidth<760?10:innerWidth<1100?15:16;let f='all',all=false;
function lay(){if(!gal.offsetWidth)return;const cs=getComputedStyle(gal),pl=parseFloat(cs.paddingLeft),W=gal.clientWidth-pl-parseFloat(cs.paddingRight),n=W<700?2:W<1000?3:4,gp=W<700?10:14,cw=(W-gp*(n-1))/n,cols=Array.from({length:n},()=>({h:0,a:[]}));
 gs.forEach(g=>{if(g.hidden)return;const im=$('img',g),r=+im.getAttribute('height')/+im.getAttribute('width')||1.25,c=cols.reduce((m,x)=>x.h<m.h?x:m);c.a.push([g,cw*r]);c.h+=cw*r+gp});
 const H=Math.max(...cols.map(c=>c.h-gp));let mx=0;
 // низ выравниваем лёгким докадрированием, но не больше чем на 30%
 cols.forEach((c,i)=>{const sum=c.a.reduce((t,x)=>t+x[1],0),k=sum?Math.min(1.3,(sum+H-(c.h-gp))/sum):1;let y=0;c.a.forEach(([g,hh])=>{hh*=k;g.style.cssText='width:'+cw+'px;height:'+hh+'px;transform:translate('+(pl+i*(cw+gp))+'px,'+y+'px)';y+=hh+gp});mx=Math.max(mx,y-gp)});
 gal.style.height=Math.max(0,mx)+'px';requestAnimationFrame(()=>gal.classList.add('lay'))}
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;lay();ST&&ST.refresh()}});
function paintG(){let n=0,tot=0;gs.forEach(g=>{const ok=f==='all'||g.dataset.c===f;if(ok)tot++;const show=ok&&(all||n<LIM);if(show)n++;g.hidden=!show});more.closest('.more').hidden=all||tot<=LIM;more.textContent='Показать все '+tot;lay();ST&&ST.refresh()}
$$('#fl button').forEach(bt=>bt.onclick=()=>{f=bt.dataset.f;$$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x===bt));paintG()});
more.onclick=()=>{all=true;paintG()};paintG();
/* отзывы на компе: три колонки, карточка встаёт в самую короткую, без дыр */
const rl=$('.rq-list'),rqs=$$('.rq',rl);
function layR(){if(innerWidth<1000){if(rl.classList.contains('mz')){rl.classList.remove('mz');rl.style.height='';rqs.forEach(c=>c.style.cssText='')}return}
 rl.classList.add('mz');const cs=getComputedStyle(rl),pl=parseFloat(cs.paddingLeft),pt=parseFloat(cs.paddingTop),W=rl.clientWidth-pl-parseFloat(cs.paddingRight),gx=40,gy=56,cw=(W-gx*2)/3,hs=[0,60,0];
 rqs.forEach(c=>c.style.width=cw+'px');
 // 7 карточек: перебираем все 3^7 раскладок по колонкам (порядок внутри колонки как в разметке), берём самую ровную по низу
 const hh=rqs.map(c=>c.offsetHeight+gy),N=rqs.length;let best=null,bd=1/0;
 for(let m=0;m<3**N;m++){const s=hs.slice();let x=m;const a=[];for(let k=0;k<N;k++){a.push(x%3);s[x%3]+=hh[k];x=(x/3)|0}const d=Math.max(...s)-Math.min(...s);if(d<bd){bd=d;best=a}}
 const fin=hs.slice();best.forEach((i,k)=>fin[i]+=hh[k]);const top=Math.max(...fin),sh=fin.map(v=>(top-v)/2);// короткую колонку сдвигаем к середине, чтобы разница была сверху и снизу поровну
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
 const sec=o.closest('.film,.mas,.rq-list')||document;list=$$('[data-open],[data-src]',sec).filter(x=>!x.closest('[hidden]'));ix=Math.max(0,list.indexOf(o));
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
 addEventListener('pointermove',e=>{tx2=e.clientX;ty2=e.clientY;const t=e.target.closest&&e.target.closest('.g button,.fc button,.rq-shot');if(!!t!==on){on=!!t;cu.classList.toggle('on',on)}if(t)cu.textContent=t.classList.contains('rq-shot')?'читать':'смотреть';if(!raf)raf=requestAnimationFrame(loop)},{passive:true});
 document.addEventListener('pointerleave',()=>{on=false;cu.classList.remove('on')})}
})();
