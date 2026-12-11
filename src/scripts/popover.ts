// Карточка-поповер у слова: подсказка «i» (Info.astro) и сноска на источник (Cite.astro).
// Разметка: [data-info] > [data-info-btn] + [data-info-pop]. Открыта одна карточка за раз.
// Появляется и исчезает с той же скоростью, что модалки и панели (src/scripts/timing.ts).
import { OPEN_MS, CLOSE_MS, EASE_OPEN, EASE_CLOSE, ms } from './timing';
  const GAP = 16;

  function place(root: HTMLElement) {
    const pop = root.querySelector<HTMLElement>('[data-info-pop]')!;
    const btn = root.querySelector<HTMLElement>('[data-info-btn]')!;
    pop.style.left = '0px';
    const b = btn.getBoundingClientRect();
    const r = root.getBoundingClientRect();
    const w = pop.offsetWidth;
    const vw = document.documentElement.clientWidth;
    // Карточка уходит влево от иконки: правый край — у иконки, как на Arzamas.
    let left = b.right + 8 - w;
    left = Math.max(GAP, Math.min(left, vw - GAP - w));
    pop.style.left = `${left - r.left}px`;
  }

  function close(root: HTMLElement) {
    const btn = root.querySelector('[data-info-btn]')!;
    if (btn.getAttribute('aria-expanded') !== 'true') return;
    btn.setAttribute('aria-expanded', 'false');
    const pop = root.querySelector<HTMLElement>('[data-info-pop]')!;
    pop.getAnimations().forEach((a) => a.cancel());
    const a = pop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms(CLOSE_MS), easing: EASE_CLOSE, fill: 'forwards' });
    a.finished.then(() => {
      if (btn.getAttribute('aria-expanded') !== 'true') pop.hidden = true;
      a.cancel();
    }, () => {});
  }

  function openPop(root: HTMLElement) {
    root.querySelector('[data-info-btn]')!.setAttribute('aria-expanded', 'true');
    const pop = root.querySelector<HTMLElement>('[data-info-pop]')!;
    pop.getAnimations().forEach((a) => a.cancel());
    pop.hidden = false;
    place(root);
    pop.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: ms(OPEN_MS), easing: EASE_OPEN });
  }

  function closeAll(except?: HTMLElement) {
    document.querySelectorAll<HTMLElement>('[data-info]').forEach((el) => {
      if (el !== except) close(el);
    });
  }

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const btn = target.closest<HTMLElement>('[data-info-btn]');
    if (btn) {
      const root = btn.closest<HTMLElement>('[data-info]')!;
      const open = btn.getAttribute('aria-expanded') === 'true';
      closeAll(root);
      if (open) return close(root);
      openPop(root);
      return;
    }
    if (!target.closest('[data-info-pop]')) closeAll();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = document.querySelector<HTMLElement>('[data-info-btn][aria-expanded="true"]');
    if (open) { closeAll(); open.focus(); }
  });

  window.addEventListener('resize', () => {
    document.querySelectorAll<HTMLElement>('[data-info-btn][aria-expanded="true"]').forEach((b) =>
      place(b.closest<HTMLElement>('[data-info]')!),
    );
  });
