'use client'

import { Check } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { Sticker } from '@/components/motion/Sticker'
import { LeadDialog } from '@/components/forms/LeadDialog'
import { PRICING_PLANS } from '@/content/services'
import { cn } from '@/lib/cn'

export function Pricing() {
  return (
    <section
      id="pricing"
      className="pt-12 pb-24 lg:pt-16 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-labelledby="pricing-heading"
    >
      <Reveal>
        <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
          Форматы сотрудничества
        </p>
        <h2
          id="pricing-heading"
          className="font-display font-black text-[#F5F5F5] leading-tight tracking-tighter uppercase mb-4"
          style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
        >
          Выберите свой формат
        </h2>
        <p className="text-[#A8A8B3] text-base max-w-xl mb-16">
          Начните с разовой диагностики — и убедитесь сами. Большинство клубов переходят на абонемент уже после первого выезда.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {PRICING_PLANS.map((plan, i) => (
          <Reveal key={plan.id} delay={i * 0.12}>
            <div
              className={cn(
                'relative flex flex-col bg-[#141418] rounded-3xl p-8 sm:p-10 border transition-all duration-300 h-full',
                plan.highlighted
                  ? 'border-[#C6FF3D] shadow-[0_0_40px_rgba(198,255,61,0.08)] lg:scale-[1.02]'
                  : 'border-[#26262C] hover:border-[#C6FF3D]/40',
              )}
            >
              {/* Recommended badge */}
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-8">
                  <span className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black text-xs px-4 py-1.5 rounded-full uppercase tracking-wide">
                    Рекомендуем
                  </span>
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <h3 className="font-display font-black text-[#F5F5F5] text-lg uppercase tracking-tight mb-4">
                  {plan.title}
                </h3>

                {/* Price */}
                <div className="flex items-end gap-2 mb-2">
                  <span
                    className="font-display font-black text-[#C6FF3D] leading-none font-mono-sf"
                    style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
                  >
                    {plan.price}
                  </span>
                  {plan.priceNote && (
                    <span className="text-[#A8A8B3] text-base mb-3">{plan.priceNote}</span>
                  )}
                </div>

                {/* Badge */}
                {plan.badge && (
                  <div className="mb-4">
                    <Sticker variant="orange" rotation={-2}>
                      🎁 {plan.badge}
                    </Sticker>
                  </div>
                )}

                <p className="text-[#A8A8B3] text-sm leading-relaxed">{plan.description}</p>
              </div>

              {/* Divider */}
              <div className="border-t border-[#26262C] my-6" />

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#C6FF3D] flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm text-[#F5F5F5]/80">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <LeadDialog
                defaultTariff={plan.id as 'single' | 'subscription'}
                trigger={
                  <button
                    className={cn(
                      'w-full font-display font-black py-4 rounded-2xl transition-all text-base min-h-[56px]',
                      plan.ctaVariant === 'primary'
                        ? 'bg-[#C6FF3D] text-[#0B0B0F] hover:bg-[#d4ff5a] hover:scale-[1.01]'
                        : 'border border-[#26262C] text-[#F5F5F5] hover:border-[#C6FF3D] hover:text-[#C6FF3D]',
                    )}
                  >
                    {plan.cta}
                  </button>
                }
              />
            </div>
          </Reveal>
        ))}
      </div>

      {/* Note */}
      <Reveal delay={0.2}>
        <p className="text-center text-[#A8A8B3] text-sm mt-8">
          Запчасти и перешивка обивки оплачиваются отдельно по факту.
          Стоимость абонемента зависит от размера зала и частоты выездов.
        </p>
      </Reveal>
    </section>
  )
}
