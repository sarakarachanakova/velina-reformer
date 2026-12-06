// Story content for the "Velina во Париз" event page (src/views/ParisEventView.vue).
// Same static-content pattern as src/content/events.js — edit copy here, no
// database involved.
//
// Photos live in frontend/public/events/event 7 paris/ (compressed exports of
// the photographer's originals, which are in ~/Downloads/Smash(2)/).
//
// Each chapter photo has a `size` that controls its tile in the mosaic:
//   'feature' — full width          'wide'  — half width
//   'tall'    — quarter width, portrait photos only
//   'third'   — one third width
// Keep each row adding up to a full width (feature | wide+wide |
// tall+wide+tall | third+third+third) so the grid has no gaps.

const base = '/events/event%207%20paris'
// `focus` (optional) is a CSS object-position for the grid thumbnail, e.g.
// 'center 72%' to keep the lower part of a portrait photo in a wide tile.
// The lightbox always shows the whole photo.
const photo = (file, alt, size = 'wide', focus) => ({ url: `${base}/${file}.webp`, alt, size, focus })

export const parisEvent = {
  eyebrow: '12 – 15 ноември 2026 · Париз',
  title: 'Velina во Париз',
  lead: 'Пилатес пред Ајфеловата кула и на крстарење по Сена.',
  hero: {
    url: `${base}/hero.webp`,
    mobileUrl: `${base}/hero-mobile.webp`,
    alt: 'Групата на Velina вежба пилатес на тревата пред Ајфеловата кула',
  },

  intro:
    'Од Струмица до Париз — заедно. Спакувавме матови, удобна облека и многу насмевки и ја однесовме нашата заедница во најромантичниот град на светот. Четири дена, две незаборавни сесии пилатес на отворено и спомени што ќе ги носиме уште долго.',

  stats: [
    { value: '4', label: 'дена во Париз' },
    { value: '2', label: 'пилатес сесии на отворено' },
    { value: '1', label: 'Velina заедница' },
  ],

  chapters: [
    {
      id: 'journey',
      number: '01',
      date: '12 ноември',
      title: 'Патувањето',
      text: 'Рано наутро, пред автобусот во Струмица, сите во исти бели маици. Потоа аеродромот во Скопје, заедничка фотографија и лет за Париз — возбудата почна уште пред да полетаме.',
      photos: [
        photo('journey-bus', 'Групата пред автобусот на тргнување од Струмица', 'third'),
        photo('journey-airport', 'Заедничка фотографија на аеродромот пред летот', 'third'),
        photo('journey-plane', 'Авионот за Париз на пистата', 'third'),
      ],
    },
    {
      id: 'eiffel',
      number: '02',
      date: '13 ноември · Шан де Марс',
      title: 'Пилатес пред Ајфеловата кула',
      text: 'Есенско сонце, жолти лисја и Ајфеловата кула над нас. На тревата на Шан де Марс ги раширивме матовите и одржавме сесија каква што досега немавме — секое движење со поглед кон еден од најпознатите симболи во светот.',
      photos: [
        photo('eiffel-1', 'Вежби на матови на тревата, со Ајфеловата кула во позадина', 'feature'),
        photo('eiffel-7', 'Целата група вежба под Ајфеловата кула', 'tall'),
        photo('eiffel-2', 'Групата во исчекор со раширени раце пред кулата'),
        photo('eiffel-5', 'Инструкторка во исчекор пред Ајфеловата кула', 'tall'),
        photo('eiffel-3', 'Истегнување со раце над глава на Шан де Марс'),
        photo('eiffel-4', 'Пилатес сесијата пред Ајфеловата кула од страна'),
        photo('eiffel-group', 'Заедничка фотографија на учесничките на матовите'),
        photo('eiffel-8', 'Групна фотографија пред Ајфеловата кула', 'wide', 'center 72%'),
      ],
    },
    {
      id: 'cruise',
      number: '03',
      date: '14 ноември · Сена',
      title: 'Пилатес на крстарење по Сена',
      text: 'Следното утро палубата на бродот стана наше студио. Додека пловевме по Сена, под мостовите на Париз и покрај Ајфеловата кула, вежбавме, се смеевме и уживавме во секој метар од реката.',
      photos: [
        photo('cruise-3', 'Групата клечи на палубата со раце над глава, мост во позадина', 'feature'),
        photo('cruise-1', 'Матови подготвени на палубата, Ајфеловата кула во позадина'),
        photo('cruise-10', 'Вежби со подигната нога на палубата, предводени од инструкторката', 'wide', 'center 58%'),
        photo('cruise-4', 'Инструкторката ги поздравува учесниците на палубата', 'third'),
        photo('cruise-9', 'Пешкир Velina × HUMN на мат', 'third'),
        photo('cruise-6', 'Склек на палубата на бродот', 'third'),
        photo('cruise-7', 'Инструкторка на оградата на бродот пред Ајфеловата кула'),
        photo('cruise-8', 'Пауза на палубата со поглед кон Сена'),
      ],
    },
    {
      id: 'paris',
      number: '04',
      date: 'Меѓу сесиите',
      title: 'Париз, чекор по чекор',
      text: 'Кафулиња полни со цвеќиња, крајбрежјето на Сена, поглед од Трокадеро и вечерни прошетки низ осветлените улици — Париз го доживеавме и надвор од матот.',
      photos: [
        photo('paris-1', 'Прошетка покрај Сена со Ајфеловата кула во далечина'),
        photo('paris-2', 'Ајфеловата кула гледана од Трокадеро'),
        photo('paris-3', 'Кафе Saint Honoré украсено со цвеќиња', 'third'),
        photo('paris-6', 'Париско кафуле со тераса', 'third'),
        photo('paris-4', 'Цвеќарница во Париз осветлена навечер', 'third'),
        photo('paris-7', 'Лувр и стаклената пирамида при зајдисонце', 'third'),
        photo('paris-9', 'Ајфеловата кула и златните статуи на Трокадеро', 'third', 'center 55%'),
        photo('paris-8', 'Мостот Александар III и куполата на Инвалидите од Сена', 'third'),
      ],
    },
  ],

  finale: {
    url: `${base}/finale.webp`,
    alt: 'Заедничка фотографија на сите учесници на палубата на бродот по Сена',
    title: 'Ви благодариме што бевте дел од ова патување.',
    text: 'Следната дестинација? Наскоро. Бидете дел од Velina заедницата.',
  },
}
