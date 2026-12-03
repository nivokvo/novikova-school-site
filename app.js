(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* header + sticky bar */
const hd=$('#hd'),sb=$('#sb'),hero=$('.hero'),tar=$('#tariffs');let sol=false,tk=0;
const inT=()=>{const r=tar.getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>0};
const onS=()=>{tk=0;const y=scrollY;if((y>12)!==sol){sol=y>12;hd.classList.toggle('solid',sol)}
 sb.classList.toggle('on',y>hero.offsetHeight*.7&&!(innerHeight+y>document.body.scrollHeight-innerHeight*.8)&&!inT());
 for(const p of par)if(p.v){const r=p.e.parentElement.getBoundingClientRect(),c=(r.top+r.height/2-innerHeight/2)/innerHeight;p.e.style.transform='translate3d(0,'+(c*-p.k).toFixed(1)+'px,0)'}
 hc&&y<innerHeight&&hc.style.setProperty('--py',(-y*.14).toFixed(1)+'px')};
const hc=$('.hc'),par=rm?[]:$$('[data-par]').map(e=>({e,v:false,k:60}));
addEventListener('scroll',()=>{tk||(tk=requestAnimationFrame(onS))},{passive:true});onS();
if(par.length){const io=new IntersectionObserver(es=>es.forEach(x=>{par.find(p=>p.e.parentElement===x.target).v=x.isIntersecting}),{rootMargin:'100px'});par.forEach(p=>io.observe(p.e.parentElement))}
/* accordion */
const EASE='cubic-bezier(.16,1,.3,1)';
function shut(d){const ac=d.querySelector('.ac'),h=ac.offsetHeight;d.classList.add('closing');ac.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:rm?1:380,easing:'cubic-bezier(.65,0,.35,1)'}).onfinish=()=>{d.open=false;d.classList.remove('closing')}}
function tog(d){if(d.classList.contains('closing'))return;if(d.open){shut(d);return}
 d.open=true;const ac=d.querySelector('.ac');ac.animate([{height:'0px',opacity:0},{height:ac.scrollHeight+'px',opacity:1}],{duration:rm?1:560,easing:EASE});
 $$('details.row[data-g="'+d.dataset.g+'"][open]').forEach(o=>o!==d&&shut(o))}
$$('details.row').forEach(d=>{const s=d.querySelector('summary'),ac=document.createElement('div');ac.className='ac';[...d.children].filter(x=>x!==s).forEach(x=>ac.append(x));d.append(ac);s.addEventListener('click',e=>{e.preventDefault();tog(d)})});
/* tariffs select */
$$('.tf').forEach(t=>t.addEventListener('click',e=>{if(e.target.closest('a'))return;$$('.tf').forEach(x=>{const on=x===t;x.classList.toggle('sel',on);x.querySelector('.pk').setAttribute('aria-pressed',on)})}));
/* menu */
const mn=$('#mn'),bgb=$('#bg');
function openM(){mn.classList.add('on');bgb.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';$('#mx').focus()}
function closeM(){if(!mn.classList.contains('on'))return;mn.classList.remove('on');bgb.setAttribute('aria-expanded','false');document.documentElement.style.overflow=''}
bgb.onclick=openM;$('#mx').onclick=closeM;addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
mn.addEventListener('click',e=>{if(e.target.closest('a'))closeM()});
/* hero arch + word morph */
const hi=$$('#arch img');let hn=0,hz=1;const mw=$('.mw');
if(!rm&&!document.hidden){
 if(hi.length>1)setInterval(()=>{if(document.hidden)return;hn=(hn+1)%hi.length;const n=hi[hn];n.classList.remove('on');n.style.zIndex=++hz;void n.offsetWidth;n.classList.add('on')},4600);
 mw&&setTimeout(()=>setInterval(()=>mw.classList.toggle('m'),3600),1800)}
/* reveal + counters */
const rvs=$$('.rv');
if(rm||!('IntersectionObserver' in window))rvs.forEach(e=>e.classList.add('in'));
else{let i=0,t=0;const io=new IntersectionObserver(es=>{es.filter(x=>x.isIntersecting).forEach((x,j)=>{x.target.style.setProperty('--d',j*90+'ms');x.target.classList.add('in');io.unobserve(x.target)})},{rootMargin:'0px 0px -8% 0px'});rvs.forEach(e=>io.observe(e));
 const co=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;co.unobserve(x.target);const el=x.target,n=+el.dataset.n,p=el.dataset.p||'',t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1800);el.textContent=Math.round(n*(1-Math.pow(1-k,3)))+p;k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)}));$$('.stats b').forEach(e=>co.observe(e))}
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
function paint(){let n=0,tot=0;gs.forEach(g=>{const ok=f==='all'||g.dataset.c===f;if(ok)tot++;const show=ok&&(all||n<LIM);if(show)n++;g.hidden=!show});more.hidden=all||tot<=LIM;more.textContent='Показать все '+tot}
$$('#fl button').forEach(bt=>bt.onclick=()=>{f=bt.dataset.f;$$('#fl button').forEach(x=>x.setAttribute('aria-pressed',x===bt));paint()});
more.onclick=()=>{all=true;paint()};paint();
/* lightbox */
const lb=$('#lb'),li=$('#lbi'),lc=$('#lbc');let ids=[...new Set($$('[data-open]').map(x=>x.dataset.open))],ix=0;
const show=()=>{li.src='img/p/'+ids[ix]+'.avif';lc.textContent=(ix+1)+' / '+ids.length};
const step=d=>{ix=(ix+d+ids.length)%ids.length;show()};
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){ix=Math.max(0,ids.indexOf(o.dataset.open));show();lb.showModal()}});
$('.x',lb).onclick=()=>lb.close();$('.p',lb).onclick=()=>step(-1);$('.nx',lb).onclick=()=>step(1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)step(d<0?1:-1)});
})();