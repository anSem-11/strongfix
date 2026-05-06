export type MediaSlot = {
  id: string
  description: string
  aspectRatio: string
  src: string | null
  alt: string
}

export const MEDIA: Record<string, MediaSlot> = {
  // Hero и общие фоны
  HERO_BG: {
    id: 'HERO_BG',
    description: 'Фоновое фото тёмного тренажёрного зала для hero',
    aspectRatio: '16/9',
    src: '/images/gym/hero-bg.webp',
    alt: 'Тренажёрный зал StrongFix',
  },
  CTA_FINAL_BG: {
    id: 'CTA_FINAL_BG',
    description: 'Фон финального CTA-блока (тренажёрный зал)',
    aspectRatio: '16/9',
    src: null,
    alt: 'Зал готов к работе',
  },

  // Владелец и команда
  OWNER_MAIN: {
    id: 'OWNER_MAIN',
    description: 'Портрет Алексея Лисовского в зале (3/4, тёмный фон)',
    aspectRatio: '4/5',
    src: '/images/owner/ovner.png',
    alt: 'Алексей Лисовский, основатель StrongFix',
  },
  OWNER_WORK: {
    id: 'OWNER_WORK',
    description: 'Алексей в процессе работы над тренажёром',
    aspectRatio: '3/2',
    src: '/images/owner/process-1.png',
    alt: 'Алексей Лисовский за работой',
  },
  TEAM_01: {
    id: 'TEAM_01',
    description: 'Специалист по механике за работой',
    aspectRatio: '3/2',
    src: '/images/owner/process-2.png',
    alt: 'Механик StrongFix',
  },
  TEAM_02: {
    id: 'TEAM_02',
    description: 'Специалист по электронике тренажёров',
    aspectRatio: '3/2',
    src: '/images/owner/process-3.png',
    alt: 'Электронщик StrongFix',
  },
  TEAM_03: {
    id: 'TEAM_03',
    description: 'Сварщик / специалист по металлоконструкциям',
    aspectRatio: '3/2',
    src: null,
    alt: 'Специалист StrongFix',
  },
  TEAM_TOOLS: {
    id: 'TEAM_TOOLS',
    description: 'Инструменты и оборудование команды',
    aspectRatio: '1/1',
    src: null,
    alt: 'Профессиональные инструменты StrongFix',
  },

  // Услуги
  SERVICE_URGENT: {
    id: 'SERVICE_URGENT',
    description: 'Срочный ремонт — мастер за работой',
    aspectRatio: '1/1',
    src: null,
    alt: 'Срочный ремонт тренажёра',
  },
  SERVICE_MAINTENANCE: {
    id: 'SERVICE_MAINTENANCE',
    description: 'Регулярная профилактика — ТО тренажёров',
    aspectRatio: '1/1',
    src: null,
    alt: 'Техническое обслуживание тренажёров',
  },
  SERVICE_PARTS: {
    id: 'SERVICE_PARTS',
    description: 'Запасные части — склад комплектующих',
    aspectRatio: '1/1',
    src: null,
    alt: 'Запчасти для тренажёров',
  },
  SERVICE_UPHOLSTERY: {
    id: 'SERVICE_UPHOLSTERY',
    description: 'Перешивка обивки тренажёров',
    aspectRatio: '1/1',
    src: null,
    alt: 'Восстановление обивки тренажёра',
  },
  SERVICE_DIAGNOSTICS: {
    id: 'SERVICE_DIAGNOSTICS',
    description: 'Диагностика всего зала',
    aspectRatio: '1/1',
    src: null,
    alt: 'Диагностика фитнес-оборудования',
  },

  // Тарифы
  PRICING_SINGLE_VISIT: {
    id: 'PRICING_SINGLE_VISIT',
    description: 'Фото для карточки разового выезда с диагностикой',
    aspectRatio: '4/3',
    src: null,
    alt: 'Разовый выезд — диагностика зала',
  },
  PRICING_SUBSCRIPTION: {
    id: 'PRICING_SUBSCRIPTION',
    description: 'Фото для карточки абонентского обслуживания',
    aspectRatio: '4/3',
    src: null,
    alt: 'Абонентское обслуживание зала',
  },

  // Кейсы
  CASE_01_BEFORE: {
    id: 'CASE_01_BEFORE',
    description: 'Кейс 1 — беговая дорожка до ремонта',
    aspectRatio: '3/2',
    src: null,
    alt: 'Беговая дорожка до ремонта',
  },
  CASE_01_AFTER: {
    id: 'CASE_01_AFTER',
    description: 'Кейс 1 — беговая дорожка после ремонта',
    aspectRatio: '3/2',
    src: null,
    alt: 'Беговая дорожка после ремонта',
  },
  CASE_02_BEFORE: {
    id: 'CASE_02_BEFORE',
    description: 'Кейс 2 — силовой тренажёр до ремонта',
    aspectRatio: '3/2',
    src: null,
    alt: 'Силовой тренажёр до ремонта',
  },
  CASE_02_AFTER: {
    id: 'CASE_02_AFTER',
    description: 'Кейс 2 — силовой тренажёр после ремонта',
    aspectRatio: '3/2',
    src: null,
    alt: 'Силовой тренажёр после ремонта',
  },
  CASE_03_BEFORE: {
    id: 'CASE_03_BEFORE',
    description: 'Кейс 3 — велотренажёр до ремонта',
    aspectRatio: '3/2',
    src: null,
    alt: 'Велотренажёр до ремонта',
  },
  CASE_03_AFTER: {
    id: 'CASE_03_AFTER',
    description: 'Кейс 3 — велотренажёр после ремонта',
    aspectRatio: '3/2',
    src: null,
    alt: 'Велотренажёр после ремонта',
  },
  CASE_01_GALLERY_01: {
    id: 'CASE_01_GALLERY_01',
    description: 'Кейс 1 — галерея, фото 1 (разборка)',
    aspectRatio: '3/2',
    src: null,
    alt: 'Процесс ремонта беговой дорожки',
  },
  CASE_01_GALLERY_02: {
    id: 'CASE_01_GALLERY_02',
    description: 'Кейс 1 — галерея, фото 2 (замена ремня)',
    aspectRatio: '3/2',
    src: null,
    alt: 'Замена ремня беговой дорожки',
  },
  CASE_01_GALLERY_03: {
    id: 'CASE_01_GALLERY_03',
    description: 'Кейс 1 — галерея, фото 3 (финальный вид)',
    aspectRatio: '3/2',
    src: null,
    alt: 'Отремонтированная беговая дорожка',
  },

  // Процесс работы
  PROCESS_01_DIAGNOSTICS: {
    id: 'PROCESS_01_DIAGNOSTICS',
    description: 'Шаг 1 — диагностика оборудования',
    aspectRatio: '1/1',
    src: null,
    alt: 'Диагностика тренажёров',
  },
  PROCESS_02_QUOTE: {
    id: 'PROCESS_02_QUOTE',
    description: 'Шаг 2 — составление сметы работ',
    aspectRatio: '1/1',
    src: null,
    alt: 'Смета на ремонт',
  },
  PROCESS_03_REPAIR: {
    id: 'PROCESS_03_REPAIR',
    description: 'Шаг 3 — выполнение ремонтных работ',
    aspectRatio: '1/1',
    src: null,
    alt: 'Ремонт тренажёра',
  },
  PROCESS_04_DELIVERY: {
    id: 'PROCESS_04_DELIVERY',
    description: 'Шаг 4 — сдача работ и проверка',
    aspectRatio: '1/1',
    src: null,
    alt: 'Проверка тренажёра после ремонта',
  },

  // Отзывы (аватары)
  TESTIMONIAL_01_AVATAR: {
    id: 'TESTIMONIAL_01_AVATAR',
    description: 'Аватар клиента — отзыв 1',
    aspectRatio: '1/1',
    src: null,
    alt: 'Директор фитнес-клуба',
  },
  TESTIMONIAL_02_AVATAR: {
    id: 'TESTIMONIAL_02_AVATAR',
    description: 'Аватар клиента — отзыв 2',
    aspectRatio: '1/1',
    src: null,
    alt: 'Управляющий спортивным клубом',
  },
  TESTIMONIAL_03_AVATAR: {
    id: 'TESTIMONIAL_03_AVATAR',
    description: 'Аватар клиента — отзыв 3',
    aspectRatio: '1/1',
    src: null,
    alt: 'Владелец фитнес-центра',
  },
  TESTIMONIAL_04_AVATAR: {
    id: 'TESTIMONIAL_04_AVATAR',
    description: 'Аватар клиента — отзыв 4',
    aspectRatio: '1/1',
    src: null,
    alt: 'Менеджер спортивного комплекса',
  },

  // OG
  OG_DEFAULT: {
    id: 'OG_DEFAULT',
    description: 'OpenGraph-изображение по умолчанию 1200×630',
    aspectRatio: '1200/630',
    src: null,
    alt: 'StrongFix — Ремонт тренажёров СПб',
  },
}
