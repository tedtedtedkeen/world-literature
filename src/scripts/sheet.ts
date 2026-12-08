// Выезжающая панель-модалка (<dialog>): «Произведения» справа, «Оглавление» слева.
// Анимация — через Web Animations API, а не через CSS-переход по классу:
// переход на только что открытом <dialog> браузер может пропустить, и панель появляется рывком.
const EASE_IN = 'cubic-bezier(0.45, 0, 0.2, 1)'; // мягкий разгон и мягкое торможение
const EASE_OUT = 'cubic-bezier(0.45, 0, 0.55, 1)';
const OPEN_MS = 200;
const CLOSE_MS = 150;

export function sheet(dlg: HTMLDialogElement, panel: HTMLElement, side: 'left' | 'right') {
  const off = side === 'right' ? 'translateX(100%)' : 'translateX(-100%)';
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let running: Animation[] = [];
  let closing = false;

  const stop = () => { running.forEach((a) => a.cancel()); running = []; };

  const play = (frames: Keyframe[], ms: number, easing: string, pseudo?: string) => {
    const opts: KeyframeAnimationOptions = { duration: reduce() ? 1 : ms, easing, fill: 'forwards' };
    if (pseudo) opts.pseudoElement = pseudo;
    try {
      const a = (pseudo ? dlg : panel).animate(frames, opts);
      running.push(a);
      return a;
    } catch {
      return null; // старый браузер без анимации ::backdrop — фон просто появится
    }
  };

  const open = () => {
    if (dlg.open && !closing) return;
    closing = false;
    stop();
    if (!dlg.open) dlg.showModal();
    play([{ transform: off }, { transform: 'none' }], OPEN_MS, EASE_IN);
    play([{ opacity: 0 }, { opacity: 1 }], OPEN_MS, 'ease-out', '::backdrop');
    window.dispatchEvent(new CustomEvent('lenis:stop'));
  };

  const close = () => {
    if (!dlg.open || closing) return;
    closing = true;
    stop();
    const a = play([{ transform: 'none' }, { transform: off }], CLOSE_MS, EASE_OUT);
    play([{ opacity: 1 }, { opacity: 0 }], CLOSE_MS, 'ease-in', '::backdrop');
    window.dispatchEvent(new CustomEvent('lenis:start'));
    const done = () => { if (closing) { dlg.close(); stop(); closing = false; } };
    if (a) a.finished.then(done, () => {}); else done();
  };

  return { open, close, closeMs: CLOSE_MS };
}
