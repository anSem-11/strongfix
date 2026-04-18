import type { Metadata } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://strongfix.ru'

export function buildMetadata(overrides: Partial<Metadata> & { title: string }): Metadata {
  const { title, description, ...rest } = overrides
  return {
    title,
    description:
      description ??
      'Профессиональный ремонт и обслуживание тренажёров в Санкт-Петербурге. 13+ лет опыта. Срочный выезд, абонемент.',
    openGraph: {
      title,
      description:
        description ??
        'Профессиональный ремонт и обслуживание тренажёров в Санкт-Петербурге.',
      url: BASE_URL,
      siteName: 'StrongFix',
      locale: 'ru_RU',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
    },
    ...rest,
  }
}

export const STRUCTURED_DATA_LOCAL_BUSINESS = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'StrongFix',
  description:
    'Ремонт и обслуживание коммерческого фитнес-оборудования в Санкт-Петербурге. Срочный ремонт, профилактика, запчасти.',
  url: BASE_URL,
  telephone: '+7-999-123-45-67', // TODO: заменить на реальный телефон
  email: 'hello@strongfix.ru', // TODO: заменить на реальный email
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Санкт-Петербург',
    addressRegion: 'Санкт-Петербург',
    addressCountry: 'RU',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '59.9311',
    longitude: '30.3609',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '10:00',
      closes: '18:00',
    },
  ],
  priceRange: '₽₽',
  areaServed: 'Санкт-Петербург',
  knowsAbout: [
    'Ремонт беговых дорожек',
    'Ремонт силовых тренажёров',
    'Обслуживание кардиооборудования',
    'Замена запчастей тренажёров',
    'Перешивка обивки тренажёров',
  ],
}
