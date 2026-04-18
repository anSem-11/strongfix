export type Testimonial = {
  id: string
  name: string
  role: string
  club: string
  text: string
  avatarSlot: string
  rating: number
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Андрей К.',
    role: 'Директор',
    club: 'FitZone СПб',
    text: 'Работаем с Алексеем уже второй год на абонементе. За это время ни одного простоя по вине оборудования. Раньше каждый месяц что-то ломалось — сейчас забыли об этой головной боли.',
    avatarSlot: 'TESTIMONIAL_01_AVATAR',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Марина В.',
    role: 'Управляющий',
    club: 'SportLife Приморский',
    text: 'Обратились по рекомендации после того, как официальный сервис Technogym назвал срок 5 недель. StrongFix восстановил 4 кардиотренажёра за 3 дня. Теперь только с ними.',
    avatarSlot: 'TESTIMONIAL_02_AVATAR',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Сергей Т.',
    role: 'Владелец',
    club: 'GymHub Московский',
    text: 'Ценю честность в работе. Всегда говорят, что реально сделать, а что нет. Ни разу не было «сделали, но через неделю снова сломалось». Гарантия реальная, не на бумаге.',
    avatarSlot: 'TESTIMONIAL_03_AVATAR',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Ольга Р.',
    role: 'Менеджер по объектам',
    club: 'Сеть клубов (3 точки)',
    text: 'Передала все три клуба на обслуживание StrongFix. Очень удобно — один контрагент, единая отчётность, нормальные закрывающие документы. Рекомендую коллегам.',
    avatarSlot: 'TESTIMONIAL_04_AVATAR',
    rating: 5,
  },
]
