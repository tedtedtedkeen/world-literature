// Ссылка внутри сайта с учётом base (на GitHub Pages сайт живёт в /world-literature/).
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const p = path.replace(/^\//, '');
  return p ? `${base}/${p}` : `${base}/`;
}
