// Картинки лежат в public/img (взяты из рабочего документа; ссылки на источники — в подписях).
export function img(file: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/img/${file}`;
}
