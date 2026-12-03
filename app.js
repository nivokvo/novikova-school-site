(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
if(location.search.indexOf('dev')>-1)document.documentElement.classList.add('dev');
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const G=window.gsap,ST=window.ScrollTrigger,L=window.Lenis;
let lenis=null;
if(L&&!rm&&fine)lenis=new L({lerp:.1,smoothWheel:true,prevent:n=>n.classList&&(n.classList.contains('film')||n.classList.contains('rvl'))});
if(G&&ST){G.registerPlugin(ST);if(lenis){lenis.on('scroll',ST.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0)}}
const go=h=>{const el=$(h);if(!el)return;if(lenis)lenis.scrollTo(el,{offset:-72,duration:1.2});else el.scrollIntoView({behavior:rm?'auto':'smooth'})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href')==='#')return;e.preventDefault();closeM();go(a.getAttribute('href'))});
/* header + sticky bar */
const hd=$('#hd'),sb=$('#sb'),hero=$('.hero'),tar=$('#tariffs');let sol=false,tk=0;
const inT=()=>{const r=tar.getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>0};
const ft=$('footer');
const onS=()=>{tk=0;const y=scrollY;if((y>12)!==sol){sol=y>12;hd.classList.toggle('solid',sol)}hd.classList.toggle('hd-dark',y>12&&ft.getBoundingClientRect().top<64)
 sb.classList.toggle('on',y>hero.offsetHeight*.7&&!(innerHeight+y>document.body.scrollHeight-innerHeight*.8)&&!inT());document.body.classList.toggle('sb-on',sb.classList.contains('on'))};
addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(onS))},{passive:true});onS();
/* accordion */
const EASE='cubic-bezier(.16,1,.3,1)';
function shut(d){const ac=d.querySelector('.ac'),h=ac.offsetHeight;d.classList.add('closing');ac.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:rm?1:380,easing:'cubic-bezier(.65,0,.35,1)'}).onfinish=()=>{d.open=false;d.classList.remove('closing');ST&&ST.refresh()}}
function tog(d){if(d.classList.contains('closing'))return;if(d.open){shut(d);return}
 d.open=true;const ac=d.querySelector('.ac');ac.animate([{height:'0px',opacity:0},{height:ac.scrollHeight+'px',opacity:1}],{duration:rm?1:560,easing:EASE}).onfinish=()=>ST&&ST.refresh();
 const fix=()=>{const sr=d.getBoundingClientRect();if(sr.top<80)scrollBy({top:sr.top-96,behavior:'auto'})};fix();setTimeout(fix,600);
 if(d.dataset.g!=='faq')$$('details.row[data-g="'+d.dataset.g+'"][open]').forEach(o=>o!==d&&shut(o))}
$$('details.row').forEach(d=>{const s=d.querySelector('summary'),ac=document.createElement('div');ac.className='ac';[...d.children].filter(x=>x!==s).forEach(x=>ac.append(x));d.append(ac);s.addEventListener('click',e=>{e.preventDefault();tog(d)})});
/* tariffs select */
$$('.tf').forEach(t=>t.addEventListener('click',e=>{if(e.target.closest('a'))return;$$('.tf').forEach(x=>{const on=x===t;x.classList.toggle('sel',on);x.querySelector('.pk').setAttribute('aria-pressed',on)})}));
/* menu */
const mn=$('#mn'),bgb=$('#bg');mn.inert=true;
const mainEl=$('main'),ftEl=$('footer');let fPrev=null;
function openM(){fPrev=document.activeElement;mn.inert=false;mainEl.inert=true;ftEl.inert=true;mn.classList.add('on');bgb.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';lenis&&lenis.stop();requestAnimationFrame(()=>$('#mx').focus())}
function closeM(){if(!mn.classList.contains('on'))return;mn.classList.remove('on');mn.inert=true;mainEl.inert=false;ftEl.inert=false;bgb.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';lenis&&lenis.start();(fPrev||bgb).focus()}
bgb.onclick=openM;$('#mx').onclick=closeM;addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
mn.addEventListener('click',e=>{if(e.target.closest('a'))closeM()});
/* hero arch + word morph */
const hi=$$('#arch img');let hn=0,hz=1;
if(!rm){
 if(hi.length>1)setInterval(()=>{if(document.hidden)return;const c=hi[hn];hn=(hn+1)%hi.length;const n=hi[hn];n.style.zIndex=++hz;n.classList.add('on');c.classList.add('prev');setTimeout(()=>{c.classList.remove('on','prev');c.style.zIndex=0},1100)},4600);
 const a=$('.mw .a'),b=$('.mw .b');
 if(G&&a&&b){const tl=G.timeline({repeat:-1,repeatDelay:2.4,delay:1.6});
  tl.to(a,{filter:'blur(10px)',opacity:0,duration:.55,ease:'power2.inOut'}).to(b,{filter:'blur(0px)',opacity:1,duration:.6,ease:'power2.inOut'},'<.06').to(b,{filter:'blur(10px)',opacity:0,duration:.55,ease:'power2.inOut'},'+=3').to(a,{filter:'blur(0px)',opacity:1,duration:.6,ease:'power2.inOut'},'<.06')}
}
/* reveal, parallax, counters */
const rvs=$$('.rv');
if(G&&ST&&!rm){
 ST.batch(rvs,{start:'top 90%',once:true,onEnter:els=>G.to(els,{opacity:1,y:0,duration:.4,ease:'power2.out',stagger:.06,onComplete:()=>els.forEach(e=>e.classList.add('in'))})});
 G.from('.ht > *',{y:24,opacity:0,duration:.6,ease:'power2.out',stagger:.06,delay:.1});
 G.from('.hv',{y:36,opacity:0,duration:.7,ease:'power2.out'});
 $$('[data-sp]').forEach(e=>G.to(e,{yPercent:+e.dataset.sp,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}));
 $$('[data-par]').forEach(im=>G.fromTo(im,{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:im.parentElement,scrub:true}}));
 $$('.stats b').forEach(el=>{const n=+el.dataset.n,p=el.dataset.p||'',o={v:0};ST.create({trigger:el,start:'top 90%',once:true,onEnter:()=>G.to(o,{v:n,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v)+p})})});
}else rvs.forEach(e=>e.classList.add('in'));
/* strips: arrows + mouse drag */
$$('.arr').forEach(a=>{const s=$('#'+a.dataset.for);a.addEventListener('click',e=>{const b=e.target.closest('.abt');b&&s.scrollBy({left:+b.dataset.d*s.clientWidth*.8,behavior:rm?'auto':'smooth'})})});
$$('#film,.rvl').forEach(fm=>{let dn=false,sx=0,sl=0,mv=0;
 fm.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;dn=true;mv=0;sx=e.clientX;sl=fm.scrollLeft});
 addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-sx;mv=Math.max(mv,Math.abs(d));if(mv>5)fm.classList.add('drag');fm.scrollLeft=sl-d});
 addEventListener('pointerup',()=>{dn=false;setTimeout(()=>fm.classList.remove('drag'),0)});
 fm.addEventListener('click',e=>{if(mv>5){e.stopPropagation();e.preventDefault();mv=0}},true)});
/* gallery filter */
const gal=$('#gal'),gs=$$('.g',gal),LIM=16;let f='all',all=false;
const more=$('#more');
function paint(){let n=0,tot=0;gs.forEach(g=>{const ok=f==='all'||g.dataset.c===f;if(ok)tot++;const show=ok&&(all||n<LIM);if(show)n++;g.hidden=!show});more.hidden=all||tot<=LIM;more.closest('.more').hidden=more.hidden;more.textContent='Показать все '+tot;
 if(G&&!rm){const fresh=gs.filter(g=>!g.hidden&&!g.dataset.seen);fresh.forEach(g=>g.dataset.seen='1');if(fresh.length)G.fromTo(fresh,{opacity:0},{opacity:1,duration:.2,ease:'power1.out',overwrite:true})}ST&&ST.refresh()}
const cnt={};gs.forEach(g=>cnt[g.dataset.c]=(cnt[g.dataset.c]||0)+1);$$('#fl button').forEach(bt=>{const sp=bt.querySelector('sup');if(sp&&bt.dataset.f!=='all')sp.textContent=cnt[bt.dataset.f]||0;const sp0=bt.querySelector('sup');if(sp0&&bt.dataset.f==='all')sp0.textContent=gs.length});
$$('#fl button').forEach(bt=>bt.onclick=()=>{f=bt.dataset.f;$$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x===bt));paint()});
more.onclick=()=>{all=true;paint()};paint();
/* lightbox */
const lb=$('#lb'),li=$('#lbi'),lc=$('#lbc');let ids=[...new Set($$('[data-open]').map(x=>x.dataset.open))],ix=0;
const show=()=>{li.src='img/p/'+ids[ix]+'.avif';li.alt='Работа Тани Новиковой, фото '+(ix+1);lc.textContent=(ix+1)+' / '+ids.length};
const step=d=>{ix=(ix+d+ids.length)%ids.length;show()};
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){const sec=o.closest('section')||document;const local=[...new Set($$('[data-open]',sec).filter(x=>!x.closest('[hidden]')).map(x=>x.dataset.open))];ids=local.length?local:ids;ix=Math.max(0,ids.indexOf(o.dataset.open));show();lb.showModal();lenis&&lenis.stop()}});
lb.addEventListener('close',()=>{lenis&&lenis.start();document.activeElement&&document.activeElement.blur()});
$('.x',lb).onclick=()=>lb.close();$('.p',lb).onclick=()=>step(-1);$('.nx',lb).onclick=()=>step(1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)step(d<0?1:-1)});
})();
