'use client'

import { ChevronDown } from 'lucide-react'
import { Sticker } from '@/components/motion/Sticker'
import { Marquee } from '@/components/motion/Marquee'
import { Media } from '@/components/common/Media'
import { LeadDialog } from '@/components/forms/LeadDialog'
import Image from 'next/image'
import { BRANDS } from '@/content/brands'

export function Hero() {
  const scrollToProcess = () => {
    document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#0B0B0F]" aria-label="Главный экран">

      {/* Background: gradient always visible, photo slot on top when added */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 130% 90% at 65% 35%, rgba(198,255,61,0.09) 0%, transparent 65%),' +
              'radial-gradient(ellipse 80% 70% at 15% 85%, rgba(255,90,31,0.06) 0%, transparent 55%)',
          }}
        />
        <Media slotId="HERO_BG" fill className="opacity-50" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F]/60 via-[#0B0B0F]/40 to-[#0B0B0F]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 lg:pt-24 pb-8">
        <div className="flex-1 grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-start">

          {/* Left: copy */}
          <div className="max-w-4xl">
            <p className="font-mono-sf text-[#A8A8B3] text-xs tracking-widest uppercase mb-2">
              STRONGFIX / РЕМОНТ И ОБСЛУЖИВАНИЕ ТРЕНАЖЁРОВ / САНКТ-ПЕТЕРБУРГ / МОСКВА
            </p>

            <h1
              className="font-display font-black text-[#F5F5F5] leading-[0.9] tracking-tighter uppercase mb-8"
              style={{ fontSize: 'clamp(44px, 8vw, 120px)' }}
            >
              Держим ваш зал{' '}
              <span className="block">
                в форме.{' '}
                <span className="underline-lime italic text-[#C6FF3D]">Без простоев</span>
              </span>
            </h1>

            {/* Stickers */}
            <div className="flex flex-wrap gap-3 mb-8">
              <Sticker rotation={-4} variant="orange">
                Первая диагностика — бесплатно при абонементе
              </Sticker>
              <Sticker rotation={3} variant="outline">
                Срочный выезд 24/7
              </Sticker>
              <Sticker rotation={-2} variant="lime" size="sm">
                13+ лет опыта
              </Sticker>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <LeadDialog
                trigger={
                  <button className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black text-base px-8 py-4 rounded-2xl hover:bg-[#d4ff5a] transition-all hover:scale-[1.02] active:scale-[0.98] min-h-[56px]">
                    Оставить заявку
                  </button>
                }
              />
              <button
                onClick={scrollToProcess}
                className="border border-[#26262C] text-[#F5F5F5] font-display font-bold text-base px-8 py-4 rounded-2xl hover:border-[#C6FF3D] hover:text-[#C6FF3D] transition-all flex items-center justify-center gap-2 min-h-[56px]"
              >
                Как мы работаем
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: metrics — desktop */}
          <div className="hidden lg:flex flex-col gap-6 pt-4">
            {[
              { value: '13+', label: 'лет опыта' },
              { value: '20+', label: 'марок тренажёров' },
              { value: '50+', label: 'клубов в СПб' },
            ].map((m) => (
              <div key={m.label} className="text-right">
                <p className="font-display font-black text-[#C6FF3D] leading-none font-mono-sf" style={{ fontSize: 'clamp(40px, 4vw, 72px)' }}>
                  {m.value}
                </p>
                <p className="text-[#A8A8B3] text-sm mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile metrics */}
        <div className="flex lg:hidden gap-8 mt-8 mb-4">
          {[
            { value: '13+', label: 'лет' },
            { value: '20+', label: 'марок' },
            { value: '50+', label: 'клубов' },
          ].map((m) => (
            <div key={m.label}>
              <p className="font-display font-black text-[#C6FF3D] text-3xl font-mono-sf leading-none">{m.value}</p>
              <p className="text-[#A8A8B3] text-xs mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee brands */}
      <div className="relative z-10 border-t border-[#26262C] bg-[#0B0B0F]/90 backdrop-blur-sm py-4">
        <Marquee speed={40} className="w-full">
          {BRANDS.map((brand) => (
            <span key={brand.id} className="inline-flex items-center mx-6">
              {brand.logoSrc ? (
                <Image
                  src={brand.logoSrc}
                  alt={brand.name}
                  width={80}
                  height={28}
                  className="h-7 w-auto object-contain opacity-50 grayscale"
                />
              ) : (
                <span className="font-display font-black text-sm text-[#A8A8B3] uppercase tracking-widest whitespace-nowrap">
                  {brand.name}
                </span>
              )}
              <span className="ml-6 text-[#26262C]">·</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
