// Карточка-поповер у слова: подсказка «i» (Info.astro) и сноска на источник (Cite.astro).
// Разметка: [data-info] > [data-info-btn] + [data-info-pop]. Открыта одна карточка за раз.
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
    root.querySelector('[data-info-btn]')!.setAttribute('aria-expanded', 'false');
    root.querySelector<HTMLElement>('[data-info-pop]')!.hidden = true;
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
      btn.setAttribute('aria-expanded', 'true');
      root.querySelector<HTMLElement>('[data-info-pop]')!.hidden = false;
      place(root);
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
