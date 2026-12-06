'use strict';

const root = document.documentElement;
root.classList.add('js-enabled');

const languageKey = 'vn-language';
const russianTitle = document.title;
const translated = [...document.querySelectorAll('[data-en]')];
for (const element of translated) element.dataset.ru = element.innerHTML;

function setLanguage(requested) {
  const lang = requested === 'en' ? 'en' : 'ru';
  root.lang = lang;
  for (const element of translated) element.innerHTML = element.dataset[lang] ?? element.dataset.ru;
  if (root.dataset.titleEn) document.title = lang === 'en' ? root.dataset.titleEn : russianTitle;
  for (const element of document.querySelectorAll('[data-en-content]')) {
    if (!element.dataset.ruContent) element.dataset.ruContent = element.getAttribute('content') ?? '';
    element.setAttribute('content', lang === 'en' ? element.dataset.enContent : element.dataset.ruContent);
  }
  for (const element of document.querySelectorAll('[data-en-aria]')) {
    if (!element.dataset.ruAria) element.dataset.ruAria = element.getAttribute('aria-label') ?? '';
    element.setAttribute('aria-label', lang === 'en' ? element.dataset.enAria : element.dataset.ruAria);
  }
  for (const image of document.querySelectorAll('img[data-en-alt]')) {
    if (!image.dataset.ruAlt) image.dataset.ruAlt = image.alt;
    image.alt = lang === 'en' ? image.dataset.enAlt : image.dataset.ruAlt;
  }
  for (const button of document.querySelectorAll('[data-lang]')) {
    const active = button.dataset.lang === lang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  try { localStorage.setItem(languageKey, lang); } catch { /* Storage may be disabled. */ }
}

let initialLanguage = 'ru';
try {
  const savedLanguage = localStorage.getItem(languageKey);
  if (savedLanguage === 'ru' || savedLanguage === 'en') initialLanguage = savedLanguage;
} catch { /* Keep the default language when storage is unavailable. */ }
setLanguage(initialLanguage);

for (const button of document.querySelectorAll('[data-lang]')) {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
}

const menuButton = document.querySelector('.menu');
const nav = document.querySelector('#primary-nav');
if (menuButton && nav) {
  const closeMenu = () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  };
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeMenu();
      menuButton.focus();
    }
  });
}

for (const button of document.querySelectorAll('.hotspot')) {
  let timeoutId;
  button.addEventListener('click', () => {
    const hero = button.closest('.hero, .game-hero');
    const toast = hero?.querySelector('.toast');
    if (!hero || !toast) return;
    hero.classList.add('is-pressed');
    toast.hidden = false;
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => {
      toast.hidden = true;
      hero.classList.remove('is-pressed');
    }, 3500);
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  for (const layer of document.querySelectorAll('.embers')) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 12; i += 1) {
      const ember = document.createElement('i');
      ember.style.left = `${(i * 37) % 100}%`;
      ember.style.top = `${(i * 23) % 100}%`;
      ember.style.animationDelay = `${-(i * 0.43)}s`;
      fragment.append(ember);
    }
    layer.append(fragment);
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0, rootMargin: '0px 0px 32px 0px' });
    for (const element of document.querySelectorAll('.game-card, .news-item, .testing-panel, .studio-manifesto')) {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add('reveal-ready');
        observer.observe(element);
      }
    }
  }
}
