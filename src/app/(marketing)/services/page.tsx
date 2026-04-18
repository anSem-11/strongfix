import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { SERVICES, PRICING_PLANS } from '@/content/services'
import { Sticker } from '@/components/motion/Sticker'
import { LeadDialog } from '@/components/forms/LeadDialog'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Услуги',
  description:
    'Ремонт тренажёров, ТО, замена запчастей, перешивка обивки, диагностика зала. Срочный выезд и абонементное обслуживание в Санкт-Петербурге.',
}

export default function ServicesPage() {
  return (
    <div className="pt-24 lg:pt-32">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal>
          <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">Что мы делаем</p>
          <h1
            className="font-display font-black text-[#F5F5F5] leading-tight tracking-tighter uppercase mb-6"
            style={{ fontSize: 'clamp(40px, 7vw, 100px)' }}
          >
            Услуги <span className="text-[#C6FF3D]">StrongFix</span>
          </h1>
          <p className="text-[#A8A8B3] text-lg max-w-2xl">
            Полный спектр работ по ремонту и обслуживанию коммерческого фитнес-оборудования. Работаем с 20+ марками, любыми годами выпуска.
          </p>
        </Reveal>
      </section>

      {/* Services grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.07}>
              <Link
                href={`/services/${s.slug}`}
                className="group block bg-[#141418] border border-[#26262C] rounded-3xl p-8 hover:border-[#C6FF3D]/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,255,61,0.05)] h-full"
              >
                <span className="text-3xl mb-5 block" aria-hidden="true">{s.icon}</span>
                <h2 className="font-display font-black text-[#F5F5F5] text-xl mb-3 group-hover:text-[#C6FF3D] transition-colors">
                  {s.title}
                </h2>
                <p className="text-[#A8A8B3] text-sm leading-relaxed mb-6">{s.description}</p>
                <span className="flex items-center gap-2 text-sm text-[#A8A8B3] group-hover:text-[#C6FF3D] transition-colors font-medium">
                  Подробнее <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-[#141418] border-y border-[#26262C] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display font-black text-[#F5F5F5] text-4xl lg:text-6xl uppercase tracking-tighter mb-16">
              Тарифы
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PRICING_PLANS.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 0.1}>
                <div
                  className={cn(
                    'bg-[#0B0B0F] border rounded-3xl p-8 sm:p-10 h-full flex flex-col',
                    plan.highlighted ? 'border-[#C6FF3D]' : 'border-[#26262C]',
                  )}
                >
                  {plan.badge && (
                    <div className="mb-4">
                      <Sticker variant="orange" rotation={-2}>🎁 {plan.badge}</Sticker>
                    </div>
                  )}
                  <h3 className="font-display font-black text-[#F5F5F5] text-lg uppercase mb-4">
                    {plan.title}
                  </h3>
                  <p className="font-display font-black text-[#C6FF3D] font-mono-sf mb-2" style={{ fontSize: '64px', lineHeight: 1 }}>
                    {plan.price}
                  </p>
                  {plan.priceNote && <p className="text-[#A8A8B3] text-sm mb-6">{plan.priceNote}</p>}
                  <p className="text-[#A8A8B3] text-sm mb-8">{plan.description}</p>
                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <Check className="w-4 h-4 text-[#C6FF3D] flex-shrink-0 mt-0.5" />
                        <span className="text-[#F5F5F5]/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <LeadDialog
                    defaultTariff={plan.id as 'single' | 'subscription'}
                    trigger={
                      <button className={cn(
                        'w-full font-display font-black py-4 rounded-2xl transition-colors',
                        plan.ctaVariant === 'primary'
                          ? 'bg-[#C6FF3D] text-[#0B0B0F] hover:bg-[#d4ff5a]'
                          : 'border border-[#26262C] text-[#F5F5F5] hover:border-[#C6FF3D] hover:text-[#C6FF3D]',
                      )}>
                        {plan.cta}
                      </button>
                    }
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
