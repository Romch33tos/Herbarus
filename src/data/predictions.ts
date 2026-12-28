import { BrandFeature, PredictionItem, StoreItem } from '../types/tea';

export const PREDICTIONS: PredictionItem[] = [
  {
    id: 1,
    text: 'Сегодня самый подходящий момент, чтобы замедлиться и услышать свои настоящие желания.',
    recommendedTeaId: 'alpine-mint',
  },
  {
    id: 2,
    text: 'Неожиданная встреча или тёплое сообщение подарят вдохновение на всю предстоящую неделю.',
    recommendedTeaId: 'jasmine-dew',
  },
  {
    id: 3,
    text: 'Ваша внутренняя энергия на пике — смело беритесь за идею, которую давно откладывали.',
    recommendedTeaId: 'matcha-lemongrass',
  },
  {
    id: 4,
    text: 'Уютный вечер в кругу близких или наедине с хорошей книгой восстановит все силы.',
    recommendedTeaId: 'chamomile-honey',
  },
  {
    id: 5,
    text: 'Внимание к мелочам откроет перед вами дверь, которую вы раньше не замечали.',
    recommendedTeaId: 'earl-grey-lavender',
  },
  {
    id: 6,
    text: 'Позвольте себе маленькую радость прямо сейчас — она станет началом череды приятных событий.',
    recommendedTeaId: 'white-peach-oolong',
  },
  {
    id: 7,
    text: 'Тёплый разговор по душам расставит всё по своим местам и принесёт лёгкость.',
    recommendedTeaId: 'sea-buckthorn-ginger',
  },
  {
    id: 8,
    text: 'Природа подсказывает верный ритм: делайте каждый шаг спокойно и с удовольствием.',
    recommendedTeaId: 'ivan-tea-meadow',
  },
];

export const BRAND_FEATURES: BrandFeature[] = [
  {
    number: '01',
    title: 'Натуральные ингредиенты',
    description:
      'Используем только цельные листья чая, сушёные ягоды, лепестки цветов и ароматные травы без искусственных ароматизаторов.',
  },
  {
    number: '02',
    title: 'Послание на каждом ярлычке',
    description:
      'Каждый пакетик-саше дополнен тёплым пожеланием или мудрой мыслью, превращая обычное чаепитие в маленький ритуал.',
  },
  {
    number: '03',
    title: 'Авторские купажи',
    description:
      'Рецептуры создаются титестерами с учётом баланса вкуса, аромата и пользы каждого растительного компонента.',
  },
  {
    number: '04',
    title: 'Экологичная упаковка',
    description:
      'Индивидуальные саше бережно сохраняют свежесть эфирных масел, а картонная упаковка подходит для вторичной переработки.',
  },
];

export const STORES: StoreItem[] = [
  {
    id: 'ozon',
    name: 'Ozon',
    description: 'Полная коллекция вкусов и подарочные наборы с быстрой доставкой',
    url: 'https://ozon.ru',
    tag: 'Маркетплейс',
  },
  {
    id: 'wildberries',
    name: 'Wildberries',
    description: 'Выгодные наборы из нескольких упаковок для дома и офиса',
    url: 'https://wildberries.ru',
    tag: 'Маркетплейс',
  },
  {
    id: 'yandex-market',
    name: 'Яндекс Маркет',
    description: 'Доставка по клику от 15 минут и скидки по подписке Плюс',
    url: 'https://yandex.ru',
    tag: 'Маркетплейс',
  },
  {
    id: 'vkusvill',
    name: 'ВкусВилл',
    description: 'Избранные травяные и ягодные купажи на полках и в онлайн-доставке',
    url: 'https://vkusvill.ru',
    tag: 'Супермаркеты',
  },
  {
    id: 'perekrestok',
    name: 'Перекрёсток',
    description: 'Популярные вкусы в чайных отделах супермаркетов вашего города',
    url: 'https://perekrestok.ru',
    tag: 'Супермаркеты',
  },
  {
    id: 'samokat',
    name: 'Самокат',
    description: 'Экспресс-доставка любимого чая к вашему завтраку или вечернему отдыху',
    url: 'https://samokat.ru',
    tag: 'Экспресс-доставка',
  },
];
