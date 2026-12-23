import { CollectionLine } from '../models/collection-line.model';
import { FlaconItem } from '../models/flacon-item.model';

export const COLLECTION_LINES: CollectionLine[] = [
  {
    id: 'ocean-time',
    order: 1,
    title: 'Ocean Time',
    itemsSummary: 'Pacific, Atlantic, Indian, Arctic Ocean Time',
    visualIdea:
      'Стеклянные глобусы, рельефные материки, экватор/меридианы, снежинки, золотой распылитель-подвес и шнур',
    scentMeaning: 'География, время, путешествия и масштаб коллекции',
    wave: 'flagship-base',
    waveLabel: 'Базовая / стартовая волна',
  },
  {
    id: 'rainbow-snowflakes',
    order: 2,
    title: 'Радужные шары со снежинками (Фруктовые)',
    itemsSummary:
      '7 цветов радуги: красный, оранжевый, жёлтый, зелёный, голубой, синий, фиолетовый',
    visualIdea:
      'Яркие цветные шары спектра, на каждом — свой уникальный узор снежинок, золотой колпачок-подвес',
    scentMeaning:
      'Фруктовые ароматы — каждый цвет радуги ассоциируется со своим сочным или пряно-фруктовым звучанием',
    wave: 'wave-1-2',
    waveLabel: 'Первая / вторая волна',
  },
  {
    id: 'worlds-inside-sphere',
    order: 3,
    title: 'Новый год — «Миры внутри шара»',
    itemsSummary:
      'Шар со снежинкой внутри; шар с луной и звёздным небом внутри; шар с солнцем внутри',
    visualIdea:
      'Объёмные или резные элементы внутри стеклянного шара (луна на фоне звёздного неба, снежинка, солнце); плотный глянец и правило «один флакон — одна неповторимая снежинка»',
    scentMeaning: 'Контраст зимы, ночи, света и начала нового цикла',
    wave: 'wave-1-2',
    waveLabel: 'Первая / вторая волна',
  },
  {
    id: 'new-year-characters',
    order: 4,
    title: 'Новый год — Персонажи',
    itemsSummary:
      'Ангелы, Дед Мороз, Снегурочка, Снеговик, Белочка, Зайчик и другие звери',
    visualIdea:
      'Флаконы-игрушки в виде сказочных персонажей и лесных/диких зверей',
    scentMeaning: 'Праздничная сказка, тепло, детский и семейный уют',
    wave: 'wave-2-3',
    waveLabel: 'Вторая волна',
  },
  {
    id: 'forest-holiday-forms',
    order: 5,
    title: 'Новый год — Лесные и праздничные формы',
    itemsSummary:
      'Шишки разных видов (еловые, сосновые, кедровые и др.), сосулька/капля, колокольчик, фонарик/хлопушка',
    visualIdea:
      'Фактурное стекло с природным рельефом и классическими новогодними силуэтами',
    scentMeaning: 'Традиция зимнего леса, бой часов и торжество',
    wave: 'wave-2-3',
    waveLabel: 'Вторая волна',
  },
  {
    id: 'flagship-zvezda',
    order: 6,
    title: 'Главный флагман «Звезда»',
    itemsSummary:
      '1) Классическая Золотая; 2) Ледяная / Морозная; 3) Полночная / Небесная',
    visualIdea:
      'Центральный символ бренда в разных фактурах и оттенках стекла с фирменным подвесом-распылителем',
    scentMeaning: 'Главный образ Zvezda — точка отсчёта нового года',
    wave: 'flagship-base',
    waveLabel: 'Базовая / флагман',
  },
  {
    id: 'metropolises',
    order: 7,
    title: 'Цветные шары «Мегаполисы»',
    itemsSummary:
      'Москва в центре и крупные города мира: Нью-Йорк, Лондон, Париж, Токио, Дубай, Алматы и др.',
    visualIdea:
      'Цветные шары с символикой, архитектурой, координатами или цветовыми кодами мегаполисов',
    scentMeaning:
      'Характер, ритм и настроение больших городов в формате ёлочной игрушки',
    wave: 'wave-2-3',
    waveLabel: 'Вторая / третья волна',
  },
  {
    id: 'after-launch-status',
    order: 8,
    title: 'Статусные / коллекционные линии «После раскрутки»',
    itemsSummary: 'Рояль (Royal), Нефтяные, Кессоны, Спорт',
    visualIdea:
      'Премиальные, более сложные и концептуальные исполнения для опытных коллекционеров и VIP-сегмента',
    scentMeaning:
      'Лимитированные выпуски, статус, драйв, мощь и престиж после укрепления бренда',
    wave: 'after-launch',
    waveLabel: 'Поздние волны («После раскрутки»)',
  },
];

export const PACIFIC_COLLECTION_12_ITEMS = [
  // 1–3: Pacific Ocean
  {
    id: 'pacific-ocean-man',
    name: 'PACIFIC OCEAN MAN',
    scentProfile:
      'Глубокий океанический бриз, солёная древесина, кедр и прохладная минеральность',
    image: 'assets/Image/z5.jpeg',
  },
  {
    id: 'pacific-ocean-woman',
    name: 'PACIFIC OCEAN WOMAN',
    scentProfile:
      'Морская свежесть, светлые цветочные ноты, амбра и прозрачный бриз',
    image: 'assets/zw5/.jpeg',
  },
  {
    id: 'pacific-ocean-unisex',
    name: 'PACIFIC OCEAN UNISEX',
    scentProfile:
      'Стеклянный глобус, океанская волна, белые породы, мускус и золотой аккорд',
    image: 'assets/Image/.jpeg',
  },

  // 4–6: Atlantic Ocean
  {
    id: 'atlantic-ocean-man',
    name: 'ATLANTIC OCEAN MAN',
    scentProfile:
      'Атлантический бриз, солёная древесина, кедр и прохладная глубина',
    image: 'assets/Image/z4.jpeg',
  },
  {
    id: 'atlantic-ocean-woman',
    name: 'ATLANTIC OCEAN WOMAN',
    scentProfile: 'Морской ветер, светлые цветочные ноты, амбра и чистый шлейф',
    image: 'assets/Image/z2.jpeg',
  },
  {
    id: 'atlantic-ocean-unisex',
    name: 'ATLANTIC OCEAN UNISEX',
    scentProfile:
      'Атлантический глобус, океанская волна, белые породы и золотой аккорд',
    image: 'assets/Image/z9.jpeg',
  },

  // 7–9: Indian Ocean
  {
    id: 'indian-ocean-man',
    name: 'INDIAN OCEAN MAN',
    scentProfile:
      'Тёплый экваториальный ветер, пряности, тёмное дерево и смолистая глубина',
    image: 'assets/Image/z8.jpeg',
  },
  {
    id: 'indian-ocean-woman',
    name: 'INDIAN OCEAN WOMAN',
    scentProfile:
      'Тёплый морской бриз, экзотические цветы, ваниль и мягкое золото',
    image: 'assets/Image/z6.jpeg',
  },
  {
    id: 'indian-ocean-unisex',
    name: 'INDIAN OCEAN UNISEX',
    scentProfile:
      'Тропический океан, пряная древесина, солёная вода и золотой шлейф',
    image: 'assets/Image/z13.jpeg',
  },

  // 10–12: Arctic Ocean
  {
    id: 'arctic-ocean-man',
    name: 'ARCTIC OCEAN MAN',
    scentProfile:
      'Северный ветер, хвойная смола, ледяная вода и строгая древесная база',
    image: 'assets/Image/arctic-man.jpeg',
  },
  {
    id: 'arctic-ocean-woman',
    name: 'ARCTIC OCEAN WOMAN',
    scentProfile:
      'Полярное сияние, морозная свежесть, белые цветы и хрустальная чистота',
    image: 'assets/Image/arctic-woman.jpeg',
  },
  {
    id: 'arctic-ocean-unisex',
    name: 'ARCTIC OCEAN UNISEX',
    scentProfile:
      'Арктический лёд, чистая вода, белые породы и снежная прохлада',
    image: 'assets/Image/z11.jpeg',
  },
];

export const INITIAL_FLACONS: FlaconItem[] = [
  {
    id: 'moscow-hub',
    name: 'Москва — Сердце столицы',
    lineId: 'metropolises',
    cityOrTheme: 'Москва',
    colorName: 'Небесно-голубой глянец + рубин и золото',
    hexColor: '#3b82f6',
    finish: 'glossy-opaque',
    motif:
      'Красный силуэт Москвы, уникальная снежинка, скрытый золотой распылитель',
    scentProfile:
      'Парадный зимний характер, благородное тепло и столичный масштаб',
    imageUrl: 'assets/flacons/moscow.png',
    isMoscowHub: true,
  },
  {
    id: 'zvezda-gold',
    name: 'Звезда — Классическая Золотая',
    lineId: 'flagship-zvezda',
    cityOrTheme: 'Флагман',
    colorName: 'Золотой',
    hexColor: '#d4af37',
    finish: 'textured',
    motif: 'Главный символ «Звезда» с фирменным подвесом-распылителем',
    scentProfile: 'Точка отсчёта нового года, торжество и сияние',
    imageUrl: 'assets/flacons/zvezda-gold.png',
  },
  {
    id: 'ocean-pacific',
    name: 'Pacific Ocean Time',
    lineId: 'ocean-time',
    cityOrTheme: 'Тихий океан',
    colorName: 'Глубокий океанический',
    hexColor: '#1d4ed8',
    finish: 'glass-globe',
    motif:
      'Глобус 1,5–2x, рельефные материки, экватор/меридианы, координаты Мекки, снежинка, шнур',
    scentProfile: 'География, время, путешествия и масштаб коллекции',
    imageUrl: 'assets/flacons/ocean-pacific.png',
  },
  {
    id: 'world-moon-stars',
    name: 'Миры внутри шара — Луна и звёздное небо',
    lineId: 'worlds-inside-sphere',
    cityOrTheme: 'Ночной цикл',
    colorName: 'Ночной индиго / глянец',
    hexColor: '#1e3a8a',
    finish: 'glossy-opaque',
    motif: 'Луна на фоне звёздного неба внутри шара, неповторимая снежинка',
    scentProfile: 'Контраст зимы, ночи, света и начала нового цикла',
    imageUrl: 'assets/flacons/world-moon.png',
  },
];

export type ZvezdaCatalogLine = CollectionLine;
export type ZvezdaFlacon = FlaconItem;
export const ZVEZDA_CATALOG_LINES = COLLECTION_LINES;
export const ZVEZDA_FLACONS = INITIAL_FLACONS;