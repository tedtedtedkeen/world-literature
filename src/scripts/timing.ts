// Одна скорость для всего, что открывается поверх страницы:
// боковые панели («Оглавление», «Произведения»), просмотр фото, карточки сносок и подсказок.
// Открытие — 0.2 с, закрытие — 0.15 с. Ховеры у ссылок быстрее — 0.1 с (--t-hover в global.css).
export const OPEN_MS = 200;
export const CLOSE_MS = 150;
export const EASE_OPEN = 'cubic-bezier(0.45, 0, 0.2, 1)'; // мягкий разгон и мягкое торможение
export const EASE_CLOSE = 'cubic-bezier(0.45, 0, 0.55, 1)';

export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ms = (t: number) => (reduceMotion() ? 1 : t);
