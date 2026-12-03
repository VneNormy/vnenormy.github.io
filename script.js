'use strict';
const items=[...document.querySelectorAll('[data-en]')];items.forEach(el=>el.dataset.ru=el.innerHTML);
function language(lang){lang=lang==='en'?'en':'ru';document.documentElement.lang=lang;items.forEach(el=>el.innerHTML=el.dataset[lang]);document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('active',b.dataset.lang===lang);b.setAttribute('aria-pressed',String(b.dataset.lang===lang))});try{localStorage.setItem('vn-language',lang)}catch{}}
let initial='ru';try{initial=localStorage.getItem('vn-language')||'ru'}catch{}language(initial);document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>language(b.dataset.lang)));
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
let timeout;document.querySelectorAll('.hotspot').forEach(b=>b.addEventListener('click',()=>{const toast=b.parentElement.querySelector('.toast');toast.hidden=false;clearTimeout(timeout);timeout=setTimeout(()=>toast.hidden=true,3500)}));
document.querySelectorAll('.embers').forEach(layer=>{for(let i=0;i<20;i++){const dot=document.createElement('i');dot.style.left=(i*37%100)+'%';dot.style.top=(i*23%100)+'%';dot.style.animationDelay=-(i*.43)+'s';layer.append(dot)}});

// Cinematic effects: no external dependencies.
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.hero').forEach(hero=>{
 const smoke=document.createElement('div');smoke.className='smoke';smoke.setAttribute('aria-hidden','true');hero.querySelector('.art').after(smoke);
 const button=hero.querySelector('.hotspot');let pressTimer;
 button.addEventListener('click',()=>{hero.classList.add('is-pressed');clearTimeout(pressTimer);pressTimer=setTimeout(()=>hero.classList.remove('is-pressed'),220)});
});
if(!reducedMotion.matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}}),{threshold:0,rootMargin:'0px 0px 30px 0px'});
 document.querySelectorAll('.split section,.news article,.news > h2,footer .wrap').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-ready');observer.observe(el)}});
}
