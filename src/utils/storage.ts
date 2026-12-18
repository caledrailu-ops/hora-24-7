import { Channel } from '../types/tv';

export const ADMIN_PASSWORD_HASH = '789654';
const STORAGE_KEY = 'HORA_DE_24_7_CHANNELS_DATA_V7';
const BACKUP_KEY = 'HORA_DE_24_7_CHANNELS_BACKUP_V7';

export const DEFAULT_CHANNELS: Channel[] = [
  {
    id: 'ch-1',
    number: 1,
    name: 'CATDOG T1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de CatDog Temporada 1 en bucle.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15828043369198',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-2',
    number: 2,
    name: 'ED, EDD Y EDDY T1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Ed, Edd y Eddy Temporada 1 en bucle.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15423263935214',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-3',
    number: 3,
    name: 'EFECTOS COLATERALES T1',
    category: 'Series',
    description: 'Transmisión continua 24/7 de Efectos Colaterales Temporada 1 en bucle.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15879888767726',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-4',
    number: 4,
    name: 'La vaca y el pollito - Temporada 1, 2, 3 y 4',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de La Vaca y el Pollito Temporadas 1, 2, 3 y 4.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15839006886638?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-5',
    number: 5,
    name: 'Yu-Gi-Oh! - Temporada 1',
    category: 'Anime',
    description: 'Transmisión continua 24/7 de Yu-Gi-Oh! Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/14641539058414?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-6',
    number: 6,
    name: 'Dragon Ball - Temporada 3',
    category: 'Anime',
    description: 'Transmisión continua 24/7 de Dragon Ball Temporada 3.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/14863541996270?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-7',
    number: 7,
    name: 'Pucca - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Pucca Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/14400712542958?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-8',
    number: 8,
    name: 'Death Note',
    category: 'Anime',
    description: 'Transmisión continua 24/7 de Death Note serie completa.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/14029381831406?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-9',
    number: 9,
    name: 'Phineas y Ferb - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Phineas y Ferb Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15360358681326?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-10',
    number: 10,
    name: '¡Scooby-Doo, dónde estás! - Temporada 1 y 2',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de ¡Scooby-Doo, dónde estás! Temporadas 1 y 2.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15773354298094?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-11',
    number: 11,
    name: 'Bob Esponja - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Bob Esponja Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15458056604398?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-12',
    number: 12,
    name: 'Jimmy Neutrón: El niño genio - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Jimmy Neutrón Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/14420369935086?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-13',
    number: 13,
    name: 'Dave el Bárbaro',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Dave el Bárbaro.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/14435538766574?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-14',
    number: 14,
    name: 'Los Simpsons - Temporada 2',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Los Simpsons Temporada 2.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15456175262446?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-15',
    number: 15,
    name: 'Las sombrías aventuras de Billy y Mandy - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Billy y Mandy Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15591096912622?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-16',
    number: 16,
    name: 'Coraje, el perro cobarde - Temporada 3',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Coraje, el perro cobarde Temporada 3.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15413314587374?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-17',
    number: 17,
    name: 'Aaahh!!! Monstruos de verdad - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Aaahh!!! Monstruos de verdad Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15411794873070?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-18',
    number: 18,
    name: 'Samurai Jack - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Samurai Jack Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15470353386222?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-19',
    number: 19,
    name: 'Las Chicas Superpoderosas - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Las Chicas Superpoderosas Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15363244952302?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-20',
    number: 20,
    name: 'South Park - Temporada 2',
    category: 'Animación / Adultos',
    description: 'Transmisión continua 24/7 de South Park Temporada 2.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15457900694254?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-21',
    number: 21,
    name: 'Arcane - Temporada 1',
    category: 'Animación / Acción',
    description: 'Transmisión continua 24/7 de Arcane Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/14747937868526?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-22',
    number: 22,
    name: 'KND: los chicos del barrio - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de KND: Los Chicos del Barrio Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15417835457262?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-23',
    number: 23,
    name: 'Hora de Aventura - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Hora de Aventura Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15523712797422?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-24',
    number: 24,
    name: 'Los jóvenes titanes - Temporada 1',
    category: 'Animación / Acción',
    description: 'Transmisión continua 24/7 de Los Jóvenes Titanes Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15362912094958?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-25',
    number: 25,
    name: 'Looney Tunes - El correcaminos',
    category: 'Animación / Clásicos',
    description: 'Transmisión continua 24/7 de Looney Tunes: El Correcaminos.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15299830287086?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-26',
    number: 26,
    name: 'Los padrinos mágicos - Temporada 1',
    category: 'Animación',
    description: 'Transmisión continua 24/7 de Los Padrinos Mágicos Temporada 1.',
    mode: 'single',
    singleUrl: 'https://ok.ru/videoembed/15782338693870?st.lang=es',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-27',
    number: 27,
    name: 'Power Ranger Fuerza Salvaje',
    category: 'Acción / Series',
    description: 'Transmisión continua 24/7 de Power Rangers Fuerza Salvaje por capítulos en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      {
        id: 'pl-27-1',
        title: 'Power Rangers Fuerza Salvaje - Capítulo 1',
        url: 'https://ok.ru/videoembed/2484081396297?st._aid=VideoState_open_album&st.lang=es',
        durationMinutes: 22,
      },
      {
        id: 'pl-27-2',
        title: 'Power Rangers Fuerza Salvaje - Capítulo 2',
        url: 'https://ok.ru/videoembed/2484081855049?st._aid=VideoState_open_album&st.lang=es',
        durationMinutes: 22,
      },
      {
        id: 'pl-27-3',
        title: 'Power Rangers Fuerza Salvaje - Capítulo 3',
        url: 'https://ok.ru/videoembed/2484081592905?st._aid=VideoState_open_album&st.lang=es',
        durationMinutes: 22,
      },
      {
        id: 'pl-27-4',
        title: 'Power Rangers Fuerza Salvaje - Capítulo 4',
        url: 'https://ok.ru/videoembed/2484081723977?st._aid=VideoState_open_album&st.lang=es',
        durationMinutes: 22,
      },
      {
        id: 'pl-27-5',
        title: 'Power Rangers Fuerza Salvaje - Capítulo 5',
        url: 'https://ok.ru/videoembed/2484081789513?st._aid=VideoState_open_album&st.lang=es',
        durationMinutes: 22,
      },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-28',
    number: 28,
    name: 'Animales asombrosos',
    category: 'Naturaleza / Animales',
    description: 'Transmisión continua 24/7 de documentales de Animales Asombrosos en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-28-1', title: 'Animales Asombrosos - Episodio 1', url: 'https://www.youtube.com/watch?v=pQFEulDvrlk', durationMinutes: 25 },
      { id: 'pl-28-2', title: 'Animales Asombrosos - Episodio 2', url: 'https://www.youtube.com/watch?v=4SUkkVzfymA', durationMinutes: 25 },
      { id: 'pl-28-3', title: 'Animales Asombrosos - Episodio 3', url: 'https://www.youtube.com/watch?v=N6M5FZVxpaY', durationMinutes: 25 },
      { id: 'pl-28-4', title: 'Animales Asombrosos - Episodio 4', url: 'https://www.youtube.com/watch?v=dMML_J_P5UE', durationMinutes: 25 },
      { id: 'pl-28-5', title: 'Animales Asombrosos - Episodio 5', url: 'https://www.youtube.com/watch?v=Rm6CxC7k2eg', durationMinutes: 25 },
      { id: 'pl-28-6', title: 'Animales Asombrosos - Episodio 6', url: 'https://www.youtube.com/watch?v=mWbPXp1m-kw', durationMinutes: 25 },
      { id: 'pl-28-7', title: 'Animales Asombrosos - Episodio 7', url: 'https://www.youtube.com/watch?v=SpbcgaGNOIA', durationMinutes: 25 },
      { id: 'pl-28-8', title: 'Animales Asombrosos - Episodio 8', url: 'https://www.youtube.com/watch?v=IOyvQlUYhYs', durationMinutes: 25 },
      { id: 'pl-28-9', title: 'Animales Asombrosos - Episodio 9', url: 'https://www.youtube.com/watch?v=CcukZrACeFI', durationMinutes: 25 },
      { id: 'pl-28-10', title: 'Animales Asombrosos - Episodio 10', url: 'https://www.youtube.com/watch?v=mEgSFoa_wP0', durationMinutes: 25 },
      { id: 'pl-28-11', title: 'Animales Asombrosos - Episodio 11', url: 'https://www.youtube.com/watch?v=-9sD8VXv4jc', durationMinutes: 25 },
      { id: 'pl-28-12', title: 'Animales Asombrosos - Episodio 12', url: 'https://www.youtube.com/watch?v=AnvDU-igOcg', durationMinutes: 25 },
      { id: 'pl-28-13', title: 'Animales Asombrosos - Episodio 13', url: 'https://www.youtube.com/watch?v=vUx6EcqFc60', durationMinutes: 25 },
      { id: 'pl-28-14', title: 'Animales Asombrosos - Episodio 14', url: 'https://www.youtube.com/watch?v=0olY4pQ7yik', durationMinutes: 25 },
      { id: 'pl-28-15', title: 'Animales Asombrosos - Episodio 15', url: 'https://www.youtube.com/watch?v=rAaUPFJpm4s', durationMinutes: 25 },
      { id: 'pl-28-16', title: 'Animales Asombrosos - Episodio 16', url: 'https://www.youtube.com/watch?v=B1uizrMbZeo', durationMinutes: 25 },
      { id: 'pl-28-17', title: 'Animales Asombrosos - Episodio 17', url: 'https://www.youtube.com/watch?v=pnQDvPPxhS8', durationMinutes: 25 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-29',
    number: 29,
    name: 'EL ZORRO',
    category: 'Clásicos / Aventura',
    description: 'Transmisión continua 24/7 de El Zorro por capítulos en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-29-1', title: 'El Zorro - Capítulo 1', url: 'https://ok.ru/video/4707723184764', durationMinutes: 25 },
      { id: 'pl-29-2', title: 'El Zorro - Capítulo 2', url: 'http://ok.ru/video/4707697035900', durationMinutes: 25 },
      { id: 'pl-29-3', title: 'El Zorro - Capítulo 3', url: 'https://ok.ru/video/4707684387452', durationMinutes: 25 },
      { id: 'pl-29-4', title: 'El Zorro - Capítulo 4', url: 'https://ok.ru/video/4707657779836', durationMinutes: 25 },
      { id: 'pl-29-5', title: 'El Zorro - Capítulo 5', url: 'https://ok.ru/video/4707634907772', durationMinutes: 25 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-30',
    number: 30,
    name: 'Zoboomafoo',
    category: 'Infantil / Naturaleza',
    description: 'Transmisión continua 24/7 de Zoboomafoo por episodios en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-30-1', title: 'Zoboomafoo - Episodio 1', url: 'https://ok.ru/video/2601795914406', durationMinutes: 26 },
      { id: 'pl-30-2', title: 'Zoboomafoo - Episodio 2', url: 'https://ok.ru/video/3893851982456', durationMinutes: 26 },
      { id: 'pl-30-3', title: 'Zoboomafoo - Episodio 3', url: 'https://ok.ru/video/3893851916920', durationMinutes: 26 },
      { id: 'pl-30-4', title: 'Zoboomafoo - Episodio 4', url: 'https://ok.ru/video/3893851851384', durationMinutes: 26 },
      { id: 'pl-30-5', title: 'Zoboomafoo - Episodio 5', url: 'https://ok.ru/video/3893851785848', durationMinutes: 26 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-31',
    number: 31,
    name: 'Bananas en pijamas',
    category: 'Infantil / Clásicos',
    description: 'Transmisión continua 24/7 de Bananas en Pijamas por episodios en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-31-1', title: 'Bananas en pijamas - Episodio 1', url: 'https://www.youtube.com/watch?v=CFzl3VKN-SM&list=PLJLEE2mku4QhwUGCwHnD1xdwWa2z9FjD4', durationMinutes: 12 },
      { id: 'pl-31-2', title: 'Bananas en pijamas - Episodio 2', url: 'https://www.youtube.com/watch?v=BQtxTZa5CXg&list=PLJLEE2mku4QhwUGCwHnD1xdwWa2z9FjD4&index=2', durationMinutes: 12 },
      { id: 'pl-31-3', title: 'Bananas en pijamas - Episodio 3', url: 'https://www.youtube.com/watch?v=H84rpIQ6nOw&list=PLJLEE2mku4QhwUGCwHnD1xdwWa2z9FjD4&index=3', durationMinutes: 12 },
      { id: 'pl-31-4', title: 'Bananas en pijamas - Episodio 4', url: 'https://www.youtube.com/watch?v=1EjbjccNsIE&list=PLJLEE2mku4QhwUGCwHnD1xdwWa2z9FjD4&index=4', durationMinutes: 12 },
      { id: 'pl-31-5', title: 'Bananas en pijamas - Episodio 5', url: 'https://www.youtube.com/watch?v=TPJYUfqC1e4&list=PLJLEE2mku4QhwUGCwHnD1xdwWa2z9FjD4&index=5', durationMinutes: 12 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-32',
    number: 32,
    name: 'Teletubbies',
    category: 'Infantil / Preescolar',
    description: 'Transmisión continua 24/7 de Teletubbies por episodios en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-32-1', title: 'Teletubbies - Episodio 1', url: 'https://www.youtube.com/watch?v=yI6HKcyRz00', durationMinutes: 24 },
      { id: 'pl-32-2', title: 'Teletubbies - Episodio 2', url: 'https://www.youtube.com/watch?v=rwf2e7HCDv4', durationMinutes: 24 },
      { id: 'pl-32-3', title: 'Teletubbies - Episodio 3', url: 'https://www.youtube.com/watch?v=svB3ow4LA8U&pp=0gcJCTsMAYcqIYzv', durationMinutes: 24 },
      { id: 'pl-32-4', title: 'Teletubbies - Episodio 4', url: 'https://www.youtube.com/watch?v=p09Rpfl7s0Y', durationMinutes: 24 },
      { id: 'pl-32-5', title: 'Teletubbies - Episodio 5', url: 'https://www.youtube.com/watch?v=TGpdz9YT3yY', durationMinutes: 24 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-33',
    number: 33,
    name: 'Power Rangers Time Force',
    category: 'Acción / Series',
    description: 'Transmisión continua 24/7 de Power Rangers Time Force por capítulos en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-33-1', title: 'Power Rangers Time Force - Capítulo 1', url: 'https://ok.ru/videoembed/3364840606387?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 22 },
      { id: 'pl-33-2', title: 'Power Rangers Time Force - Capítulo 2', url: 'https://ok.ru/videoembed/3364840802995?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 22 },
      { id: 'pl-33-3', title: 'Power Rangers Time Force - Capítulo 3', url: 'https://ok.ru/videoembed/3364842244787?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 22 },
      { id: 'pl-33-4', title: 'Power Rangers Time Force - Capítulo 4', url: 'https://ok.ru/videoembed/3364840868531?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 22 },
      { id: 'pl-33-5', title: 'Power Rangers Time Force - Capítulo 5', url: 'https://ok.ru/videoembed/3364840934067?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 22 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-34',
    number: 34,
    name: 'Rugrats - Aventuras en pañales',
    category: 'Animación / Clásicos',
    description: 'Transmisión continua 24/7 de Rugrats: Aventuras en Pañales por capítulos en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-34-1', title: 'Rugrats - Capítulo 1', url: 'https://ok.ru/videoembed/6792551664245?st.lang=es', durationMinutes: 24 },
      { id: 'pl-34-2', title: 'Rugrats - Capítulo 2', url: 'https://ok.ru/videoembed/6792554744437?st.lang=es', durationMinutes: 24 },
      { id: 'pl-34-3', title: 'Rugrats - Capítulo 3', url: 'https://ok.ru/videoembed/6792557562485?st.lang=es', durationMinutes: 24 },
      { id: 'pl-34-4', title: 'Rugrats - Capítulo 4', url: 'https://ok.ru/videoembed/6792559331957?st.lang=es', durationMinutes: 24 },
      { id: 'pl-34-5', title: 'Rugrats - Capítulo 5', url: 'https://ok.ru/videoembed/6792559856245?st.lang=es', durationMinutes: 24 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-35',
    number: 35,
    name: 'Tom y Jerry',
    category: 'Animación / Clásicos',
    description: 'Transmisión continua 24/7 de Tom y Jerry por episodios en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-35-1', title: 'Tom y Jerry - Episodio 1', url: 'https://ok.ru/videoembed/4325300636186?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 20 },
      { id: 'pl-35-2', title: 'Tom y Jerry - Episodio 2', url: 'https://ok.ru/videoembed/4325302798874?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 20 },
      { id: 'pl-35-3', title: 'Tom y Jerry - Episodio 3', url: 'https://ok.ru/videoembed/4325302864410?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 20 },
      { id: 'pl-35-4', title: 'Tom y Jerry - Episodio 4', url: 'https://ok.ru/videoembed/4325302995482?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 20 },
      { id: 'pl-35-5', title: 'Tom y Jerry - Episodio 5', url: 'https://ok.ru/videoembed/4325303126554?st._aid=VideoState_open_album&st.lang=es', durationMinutes: 20 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-36',
    number: 36,
    name: 'Recreo',
    category: 'Animación / Clásicos',
    description: 'Transmisión continua 24/7 de Recreo por capítulos en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-36-1', title: 'Recreo - Capítulo 1', url: 'https://ok.ru/video/34196687481', durationMinutes: 22 },
      { id: 'pl-36-2', title: 'Recreo - Capítulo 2', url: 'https://ok.ru/video/34281163385', durationMinutes: 22 },
      { id: 'pl-36-3', title: 'Recreo - Capítulo 3', url: 'https://ok.ru/video/34235615865', durationMinutes: 22 },
      { id: 'pl-36-4', title: 'Recreo - Capítulo 4', url: 'https://ok.ru/video/34281228921', durationMinutes: 22 },
      { id: 'pl-36-5', title: 'Recreo - Capítulo 5', url: 'https://ok.ru/video/34235681401', durationMinutes: 22 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-37',
    number: 37,
    name: 'El autobús mágico',
    category: 'Animación / Educativo',
    description: 'Transmisión continua 24/7 de El Autobús Mágico por episodios en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-37-1', title: 'El Autobús Mágico - Episodio 1', url: 'https://ok.ru/video/4002320288259', durationMinutes: 25 },
      { id: 'pl-37-2', title: 'El Autobús Mágico - Episodio 2', url: 'https://ok.ru/video/4062340319894', durationMinutes: 25 },
      { id: 'pl-37-3', title: 'El Autobús Mágico - Episodio 3', url: 'https://ok.ru/video/4002298857987', durationMinutes: 25 },
      { id: 'pl-37-4', title: 'El Autobús Mágico - Episodio 4', url: 'https://ok.ru/video/4002401683971', durationMinutes: 25 },
      { id: 'pl-37-5', title: 'El Autobús Mágico - Episodio 5', url: 'https://ok.ru/video/4002299644419', durationMinutes: 25 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-38',
    number: 38,
    name: 'Shin chan',
    category: 'Anime / Comedia',
    description: 'Transmisión continua 24/7 de Shin chan por episodios en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-38-1', title: 'Shin chan - Episodio 1', url: 'https://www.youtube.com/watch?v=dYKe7ST7agM&list=PLY33qgXq3rf6e6NnOL22P0zVppmlueDbO', durationMinutes: 20 },
      { id: 'pl-38-2', title: 'Shin chan - Episodio 2', url: 'https://www.youtube.com/watch?v=Jw0hOyiz_K0&list=PLY33qgXq3rf6e6NnOL22P0zVppmlueDbO&index=3', durationMinutes: 20 },
      { id: 'pl-38-3', title: 'Shin chan - Episodio 3', url: 'https://www.youtube.com/watch?v=HLLbsU9142Q&list=PLY33qgXq3rf6e6NnOL22P0zVppmlueDbO&index=4', durationMinutes: 20 },
      { id: 'pl-38-4', title: 'Shin chan - Episodio 4', url: 'https://www.youtube.com/watch?v=VECu_vLDrFc&list=PLY33qgXq3rf6e6NnOL22P0zVppmlueDbO&index=5', durationMinutes: 20 },
      { id: 'pl-38-5', title: 'Shin chan - Episodio 5', url: 'https://www.youtube.com/watch?v=TzrSAZ6VhSE&list=PLY33qgXq3rf6e6NnOL22P0zVppmlueDbO&index=6', durationMinutes: 20 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-39',
    number: 39,
    name: 'Alejo y Valentina',
    category: 'Animación / Humor',
    description: 'Transmisión continua 24/7 de Alejo y Valentina por episodios en bucle.',
    mode: 'playlist',
    singleUrl: '',
    playlist: [
      { id: 'pl-39-1', title: 'Alejo y Valentina - Episodio 1', url: 'https://www.youtube.com/watch?v=7KaiJ53W3uU&list=PL3yYTOt0h5FNzAdxtxT4bfrLOGO8xhA_h', durationMinutes: 15 },
      { id: 'pl-39-2', title: 'Alejo y Valentina - Episodio 2', url: 'https://www.youtube.com/watch?v=lZA55pOGNB8&list=PL3yYTOt0h5FNzAdxtxT4bfrLOGO8xhA_h&index=3', durationMinutes: 15 },
      { id: 'pl-39-3', title: 'Alejo y Valentina - Episodio 3', url: 'https://www.youtube.com/watch?v=QPLNW1bleOE&list=PL3yYTOt0h5FNzAdxtxT4bfrLOGO8xhA_h&index=3&pp=iAQB', durationMinutes: 15 },
      { id: 'pl-39-4', title: 'Alejo y Valentina - Episodio 4', url: 'https://www.youtube.com/watch?v=cRG0M1ouLUk&list=PL3yYTOt0h5FNzAdxtxT4bfrLOGO8xhA_h&index=5', durationMinutes: 15 },
      { id: 'pl-39-5', title: 'Alejo y Valentina - Episodio 5', url: 'https://www.youtube.com/watch?v=4ZDzlH0_fX8&list=PL3yYTOt0h5FNzAdxtxT4bfrLOGO8xhA_h&index=6', durationMinutes: 15 },
    ],
    badge: 'PROGRAMA',
    isLive: true,
  },
  {
    id: 'ch-40',
    number: 40,
    name: 'Angela Anaconda',
    category: 'Animación / Clásicos',
    description: 'Transmisión continua 24/7 de Angela Anaconda en bucle.',
    mode: 'single',
    singleUrl: 'https://www.youtube.com/watch?v=bR_Waurkda8',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-41',
    number: 41,
    name: 'El Escuadron Del Tiempo',
    category: 'Animación / Clásicos',
    description: 'Transmisión continua 24/7 de El Escuadrón del Tiempo en bucle.',
    mode: 'single',
    singleUrl: 'https://www.youtube.com/watch?v=a4LCLvBPXKM',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-42',
    number: 42,
    name: 'Gasparin',
    category: 'Animación / Clásicos',
    description: 'Transmisión continua 24/7 de Gasparín en bucle.',
    mode: 'single',
    singleUrl: 'https://www.youtube.com/watch?v=VOIqf0WQs5Y',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
  {
    id: 'ch-43',
    number: 43,
    name: 'Pepper Ann',
    category: 'Animación / Clásicos',
    description: 'Transmisión continua 24/7 de Pepper Ann en bucle.',
    mode: 'single',
    singleUrl: 'https://www.youtube.com/watch?v=kMQTnyW2qlM',
    playlist: [],
    badge: 'EN VIVO',
    isLive: true,
  },
];

/**
 * Loads channels from localStorage or falls back to backup or default channels
 */
export function loadChannels(): Channel[] {
  try {
    try {
      localStorage.removeItem('HORA_DE_24_7_CHANNELS_DATA');
      localStorage.removeItem('HORA_DE_24_7_CHANNELS_DATA_V2');
      localStorage.removeItem('HORA_DE_24_7_CHANNELS_DATA_V3');
      localStorage.removeItem('HORA_DE_24_7_CHANNELS_DATA_V5');
      localStorage.removeItem('HORA_DE_24_7_CHANNELS_DATA_V6');
      localStorage.removeItem('HORA_DE_24_7_CHANNELS_BACKUP');
      localStorage.removeItem('HORA_DE_24_7_CHANNELS_BACKUP_V5');
      localStorage.removeItem('HORA_DE_24_7_CHANNELS_BACKUP_V6');
    } catch {
      // ignore
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    let list: Channel[] | null = null;
    const deletedNames = ['hey, arnold', 'oye-arnold', 'la guerra de los sexos', 'mega match'];

    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        list = parsed.filter(
          (c) => !deletedNames.some((d) => c.name.toLowerCase().includes(d))
        );
      }
    }

    // If no list or if the browser has fewer channels than the master DEFAULT_CHANNELS list,
    // update immediately to include all channels!
    if (!list || list.length < DEFAULT_CHANNELS.length) {
      saveChannels(DEFAULT_CHANNELS);
      return DEFAULT_CHANNELS;
    }

    // Verify all default channels are included in the list
    let modified = false;
    for (const defChan of DEFAULT_CHANNELS) {
      const exists = list.some(
        (c) =>
          c.name.trim().toLowerCase() === defChan.name.trim().toLowerCase() ||
          (c.singleUrl && defChan.singleUrl && c.singleUrl.includes(defChan.singleUrl.slice(-14)))
      );
      if (!exists) {
        list.push(defChan);
        modified = true;
      }
    }

    if (modified) {
      list = list.map((c, i) => ({ ...c, number: i + 1 }));
      saveChannels(list);
    }

    return list;
  } catch (err) {
    console.error('Error loading channels from storage:', err);
    return DEFAULT_CHANNELS;
  }
}

/**
 * Saves channels permanently into localStorage and keeps an automatic backup
 */
export function saveChannels(channels: Channel[]): boolean {
  try {
    const serialized = JSON.stringify(channels);
    localStorage.setItem(STORAGE_KEY, serialized);
    // Also save backup
    localStorage.setItem(BACKUP_KEY, serialized);
    return true;
  } catch (err) {
    console.error('Error saving channels to storage:', err);
    return false;
  }
}

/**
 * Resets to default factory channels
 */
export function resetChannelsToDefault(): Channel[] {
  saveChannels(DEFAULT_CHANNELS);
  return DEFAULT_CHANNELS;
}

/**
 * Exports channels as formatted JSON string
 */
export function exportChannelsJSON(channels: Channel[]): string {
  return JSON.stringify(channels, null, 2);
}

/**
 * Imports channels from JSON string
 */
export function importChannelsJSON(jsonString: string): { success: boolean; channels?: Channel[]; error?: string } {
  try {
    const parsed = JSON.parse(jsonString);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return { success: false, error: 'El formato JSON no contiene una lista válida de canales.' };
    }
    saveChannels(parsed);
    return { success: true, channels: parsed };
  } catch {
    return { success: false, error: 'El texto ingresado no es un JSON válido.' };
  }
}
