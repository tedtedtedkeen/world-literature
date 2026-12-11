// Сноски на источники: нумерует все [data-cite] на странице по порядку
// и собирает их в список «Источники» ([data-sources], компонент SourceList.astro).
const cites = [...document.querySelectorAll<HTMLElement>('[data-cite]')];

cites.forEach((c, i) => {
  const n = String(i + 1);
  c.querySelectorAll('[data-cite-n]').forEach((el) => (el.textContent = n));
  c.querySelector('[data-info-btn]')?.setAttribute('aria-label', `Источник ${n}`);
});

document.querySelectorAll<HTMLElement>('[data-sources]').forEach((box) => {
  const list = box.querySelector('ol')!;
  if (!cites.length) return;
  cites.forEach((c, i) => {
    const li = document.createElement('li');
    const num = document.createElement('span');
    num.className = 'sources__n';
    num.textContent = String(i + 1);
    const text = document.createElement('span');
    text.innerHTML = c.querySelector('[data-cite-text]')!.innerHTML;
    li.append(num, text);
    list.append(li);
  });
  box.hidden = false;
});
