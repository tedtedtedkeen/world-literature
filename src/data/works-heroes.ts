// Список произведений раздела «Герои и легенды» — в хронологическом порядке, как в рабочем документе.
// region у группы — подзаголовок (пустой — без подзаголовка); place — где создано произведение.
// anchor — id главы на странице; если его нет, глава ещё не написана.

export interface Work {
  title: string;
  author?: string;
  place?: string;
  anchor?: string;
}

export interface WorkGroup {
  region?: string;
  works: Work[];
}

export const heroesWorks: WorkGroup[] = [
  {
    works: [
      { title: 'Возвеличивание Инанны', author: 'Энхедуана', place: 'Месопотамия', anchor: 'enheduana' },
      { title: 'Эпос о Гильгамеше', author: 'Син-леке-уннинни (редактор)', place: 'Месопотамия', anchor: 'gilgamesh' },
      { title: 'Книга перемен', place: 'Древний Китай' },
      { title: 'Махабхарата', place: 'Древняя Индия' },
      { title: 'Илиада', author: 'Гомер', place: 'Древняя Греция' },
      { title: 'Одиссея', author: 'Гомер', place: 'Древняя Греция' },
      { title: 'Книга песен', place: 'Древний Китай' },
      { title: 'Пять канонов', author: 'Конфуций', place: 'Древний Китай' },
      { title: 'Рамаяна', author: 'Валмики', place: 'Древняя Индия' },
    ],
  },
  {
    region: 'Древнегреческая литература и театр',
    works: [
      { title: 'История', author: 'Геродот', place: 'Древняя Греция' },
      { title: 'Орестея', author: 'Эсхил', place: 'Древняя Греция' },
      { title: 'Медея', author: 'Еврипид', place: 'Древняя Греция' },
      { title: 'Царь Эдип', author: 'Софокл', place: 'Древняя Греция' },
      { title: 'Осы', author: 'Аристофан', place: 'Древняя Греция' },
      { title: 'Поэтика', author: 'Аристотель', place: 'Древняя Греция' },
    ],
  },
  {
    region: 'Древнеримская литература',
    works: [
      { title: 'Пунические войны', author: 'Гней Невий', place: 'Древний Рим' },
      { title: 'Анналы', author: 'Квинт Энний', place: 'Древний Рим' },
      { title: 'Цицерон', place: 'Древний Рим' },
      { title: 'Энеида', author: 'Вергилий', place: 'Древний Рим' },
      { title: 'Гораций', place: 'Древний Рим' },
      { title: 'Метаморфозы', author: 'Овидий', place: 'Древний Рим' },
      { title: 'География', author: 'Страбон', place: 'Древний Рим' },
      { title: 'Иудейские войны', author: 'Иосиф Флавий', place: 'Древний Рим' },
      { title: 'Золотой осёл', author: 'Апулей', place: 'Древний Рим' },
    ],
  },
  {
    works: [{ title: 'Калидаса', place: 'Древняя Индия, классический период' }],
  },
];

export const heroesWorksCount = heroesWorks.reduce((n, g) => n + g.works.length, 0);
