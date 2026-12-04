import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const motionOK = document.documentElement.classList.contains('js-motion');
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(s));

/* ---------------- Плавный скролл ---------------- */
let lenis: Lenis | null = null;
if (motionOK) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

const scrollToTarget = (target: string | HTMLElement) => {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.6 });
  else el.scrollIntoView({ behavior: 'auto' });
};

window.addEventListener('lenis:stop', () => lenis?.stop());
window.addEventListener('lenis:start', () => lenis?.start());
window.addEventListener('lenis:scrollTo', (e) => scrollToTarget((e as CustomEvent<string>).detail));

// Якорные ссылки — через плавный скролл
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  if (a.hasAttribute('data-works-link')) return;
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')!;
    if (id.length < 2) return;
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    scrollToTarget(el);
  });
});

/* ---------------- Шапка и прогресс чтения ---------------- */
const header = $('[data-header]');
const bar = $('[data-progress]');
let lastY = window.scrollY;
const onScroll = () => {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  // Шапка меняет состояние только при движении: вниз — прячется, вверх — появляется.
  // Когда прокрутка стоит, ничего не меняем (раньше toggle(false) показывал шапку при остановке).
  const dy = y - lastY;
  if (y <= 240) header?.classList.remove('is-hidden');
  else if (dy > 2) header?.classList.add('is-hidden');
  else if (dy < -2) header?.classList.remove('is-hidden');
  if (Math.abs(dy) > 2 || y <= 240) lastY = y;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------------- Всё остальное — только если движение разрешено ---------------- */
if (motionOK) {
  document.fonts.ready.then(initMotion);
}

function initMotion() {
  /* --- Обложка раздела --- */
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro
    .from(['.hero__title', '.hero__cell'], { opacity: 0, duration: 0.5, ease: 'power1.out' }, 0);

  /* --- Бегущая строка: скорость зависит от скорости прокрутки --- */
  $$('[data-marquee-track]').forEach((track) => {
    const loop = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    let dir = 1;
    lenis?.on('scroll', (l: Lenis) => {
      const v = l.velocity;
      if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1;
      gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(v) * 0.35, 8)), duration: 0.3, overwrite: true });
    });
  });

  /* --- Появление: минимальное, чтобы не мешать чтению.
     Только короткое проявление прозрачности у отдельных блоков (оглавление и т. п.),
     без сдвигов, посимвольных и построчных эффектов. Текст, стихи, фото — сразу на месте. --- */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 95%',
    onEnter: (els) => gsap.to(els, { opacity: 1, duration: 0.4, ease: 'power1.out', overwrite: true }),
  });

  /* --- Большая цитата: слова проявляются --- */
  $$('[data-pull]').forEach((sec) => {
    gsap.to($$('[data-pull-word]', sec), {
      opacity: 1,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top 75%', end: 'bottom 70%', scrub: true },
    });
  });

  /* --- Сцены: предыдущая карточка уходит вглубь --- */
  const scenes = $$('[data-scene]');
  scenes.forEach((scene, i) => {
    const next = scenes[i + 1];
    if (!next) return;
    gsap.to($('.scene__card', scene), {
      scale: 0.92,
      filter: 'brightness(0.82)',
      ease: 'none',
      scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 25%', scrub: true },
    });
  });

  // Картинки догружаются — пересчитываем позиции
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
