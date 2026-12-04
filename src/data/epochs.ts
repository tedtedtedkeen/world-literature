export interface Epoch {
  num: string;
  slug: string;
  title: string;
  period: string;
}

export const epochs: Epoch[] = [
  { num: '01', slug: 'geroi-i-legendy', title: 'Герои и легенды', period: '2300 до н. э. — 500 н. э.' },
  { num: '02', slug: 'srednie-veka', title: 'Средние века', period: '500 — 1300' },
  { num: '03', slug: 'vozrozhdenie', title: 'Возрождение', period: 'XIV — XVI века' },
  { num: '04', slug: 'prosveshchenie', title: 'Просвещение', period: 'XVII — XVIII века' },
  { num: '05', slug: 'romantizm', title: 'Романтизм и восход романа', period: 'конец XVIII — середина XIX века' },
  { num: '06', slug: 'realizm', title: 'Реализм и не только', period: 'вторая половина XIX века' },
  { num: '07', slug: 'slom-traditsiy', title: 'Слом традиций', period: '1900 — 1945' },
  { num: '08', slug: 'posle-voyny', title: 'После Второй мировой войны', period: '1945 — 1980' },
  { num: '09', slug: 'sovremennost', title: 'Современная литература', period: '1980 — наши дни' },
];
