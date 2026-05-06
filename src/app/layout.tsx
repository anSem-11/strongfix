import type { Metadata } from 'next'
import { Unbounded, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'

const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-unbounded',
  display: 'swap',
  weight: ['400', '700', '900'],
})

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://strongfix.ru'),
  title: {
    template: '%s — StrongFix',
    default: 'StrongFix — Ремонт и обслуживание тренажёров в СПб',
  },
  description:
    'Профессиональный ремонт и техническое обслуживание фитнес-оборудования в Санкт-Петербурге. Срочный выезд, абонентское обслуживание, замена запчастей. 13+ лет опыта.',
  keywords: [
    'ремонт тренажёров спб',
    'обслуживание фитнес-клубов',
    'ремонт беговых дорожек',
    'техническое обслуживание тренажёров',
    'ремонт Technogym',
    'ремонт Matrix',
    'ремонт Life Fitness',
    'сервис тренажёров Санкт-Петербург',
  ],
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://strongfix.ru',
    siteName: 'StrongFix',
    title: 'StrongFix — Ремонт и обслуживание тренажёров в СПб',
    description:
      'Держим ваш зал в форме. Без простоев. Срочный ремонт, профилактика, запчасти — 13+ лет опыта.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StrongFix — Ремонт тренажёров СПб',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ru"
      className={`${unbounded.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#141418',
              border: '1px solid #26262C',
              color: '#F5F5F5',
            },
          }}
        />
      </body>
    </html>
  )
}
