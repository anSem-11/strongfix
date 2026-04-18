import type { Metadata } from 'next'
import { Hero } from '@/components/sections/Hero'
import { BentoGrid } from '@/components/sections/BentoGrid'
import { Pains } from '@/components/sections/Pains'
import { Pricing } from '@/components/sections/Pricing'
import { Process } from '@/components/sections/Process'
import { About } from '@/components/sections/About'
import { Cases } from '@/components/sections/Cases'
import { Brands } from '@/components/sections/Brands'
import { FAQ } from '@/components/sections/FAQ'
import { FinalCTA } from '@/components/sections/FinalCTA'
import { STRUCTURED_DATA_LOCAL_BUSINESS } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'StrongFix — Ремонт и обслуживание тренажёров в СПб',
  description:
    'Держим ваш зал в строю. Без простоев. Срочный ремонт, профилактика, запчасти — 13+ лет опыта в обслуживании фитнес-оборудования Санкт-Петербурга.',
  alternates: { canonical: 'https://strongfix.ru' },
}

export default function HomePage() {
  return (
    <>
      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA_LOCAL_BUSINESS) }}
      />

      <Hero />
      <BentoGrid />
      <Pains />
      <Pricing />
      <Process />
      <About />
      <Cases />
      <Brands />
      <FAQ />
      <FinalCTA />
    </>
  )
}
