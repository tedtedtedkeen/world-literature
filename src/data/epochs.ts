import { heroesWorks } from './works-heroes';
import { worksByEpoch } from './works-all';
import type { WorkGroup } from './works-heroes';

export interface Epoch {
  num: string;
  numWord: string; // «Раздел первый»
  slug: string;
  title: string;
  period: string;
}

export const epochs: Epoch[] = [
  { num: '01', numWord: 'первый', slug: 'geroi-i-legendy', title: 'Герои и легенды', period: '2300 до н. э. — 500 н. э.' },
  { num: '02', numWord: 'второй', slug: 'srednie-veka', title: 'Средние века', period: '500 — 1300' },
  { num: '03', numWord: 'третий', slug: 'vozrozhdenie', title: 'Возрождение', period: 'XIV — XVI века' },
  { num: '04', numWord: 'четвёртый', slug: 'prosveshchenie', title: 'Просвещение', period: 'XVII — XVIII века' },
  { num: '05', numWord: 'пятый', slug: 'romantizm', title: 'Романтизм и восход романа', period: 'конец XVIII — середина XIX века' },
  { num: '06', numWord: 'шестой', slug: 'realizm', title: 'Реализм и не только', period: 'вторая половина XIX века' },
  { num: '07', numWord: 'седьмой', slug: 'slom-traditsiy', title: 'Слом традиций', period: '1900 — 1945' },
  { num: '08', numWord: 'восьмой', slug: 'posle-voyny', title: 'После Второй мировой войны', period: '1945 — 1980' },
  { num: '09', numWord: 'девятый', slug: 'sovremennost', title: 'Современная литература', period: '1980 — наши дни' },
];

/** Списки произведений по эпохам */
export function worksOf(slug: string): WorkGroup[] {
  return slug === 'geroi-i-legendy' ? heroesWorks : worksByEpoch[slug] ?? [];
}
export function countWorks(groups: WorkGroup[]): number {
  return groups.reduce((n, g) => n + g.works.length, 0);
}
/** Сколько глав уже написано (у произведения есть anchor) */
export function readyCount(slug: string): number {
  return worksOf(slug).reduce((n, g) => n + g.works.filter((w) => w.anchor).length, 0);
}

/** Порядок чтения: предисловие, затем эпохи — для ссылок «назад / дальше» */
export interface PageLink {
  href: string; // путь без base
  label: string; // «Раздел 02 / 09»
  title: string;
  period?: string;
}
export const readingOrder: PageLink[] = [
  { href: 'predislovie', label: 'Предисловие', title: 'Предисловие' },
  ...epochs.map((e) => ({ href: e.slug, label: `Раздел ${e.num} / 09`, title: e.title, period: e.period })),
];
export function neighbours(href: string): { prev?: PageLink; next?: PageLink } {
  const i = readingOrder.findIndex((p) => p.href === href);
  return { prev: readingOrder[i - 1], next: readingOrder[i + 1] };
}
