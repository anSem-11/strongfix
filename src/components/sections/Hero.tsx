'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Sticker } from '@/components/motion/Sticker'
import { Marquee } from '@/components/motion/Marquee'
import { Media } from '@/components/common/Media'
import { LeadDialog } from '@/components/forms/LeadDialog'
import { BRANDS } from '@/content/brands'

const BRAND_NAMES = BRANDS.map((b) => b.name)

export function Hero() {
  const shouldReduce = useReducedMotion()

  const scrollToProcess = () => {
    document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden" aria-label="Главный экран">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Media slotId="HERO_BG" fill className="w-full h-full" priority />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F]/80 via-[#0B0B0F]/60 to-[#0B0B0F]" />
        {/* Lime radial glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(198,255,61,0.08) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 lg:pt-40 pb-8">
        <div className="flex-1 grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-start">

          {/* Left: main copy */}
          <div className="max-w-4xl">
            {/* Mono sub-tag */}
            <motion.p
              className="font-mono-sf text-[#A8A8B3] text-xs sm:text-sm tracking-widest uppercase mb-6"
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              STRONGFIX / РЕМОНТ И ОБСЛУЖИВАНИЕ ТРЕНАЖЁРОВ / САНКТ-ПЕТЕРБУРГ
            </motion.p>

            {/* Main headline */}
            <motion.h1
              className="font-display font-black text-[#F5F5F5] leading-[0.9] tracking-tighter uppercase mb-8"
              style={{ fontSize: 'clamp(52px, 10vw, 160px)' }}
              initial={shouldReduce ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Держим ваш зал{' '}
              <span className="block text-[#F5F5F5]">
                в строю.{' '}
                <span className="underline-lime italic text-[#C6FF3D]">
                  Без простоев
                </span>
              </span>
            </motion.h1>

            {/* Stickers */}
            <motion.div
              className="flex flex-wrap gap-3 mb-8"
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Sticker rotation={-4} variant="orange">
                Первая диагностика — бесплатно при абонементе
              </Sticker>
              <Sticker rotation={3} variant="outline">
                Срочный выезд 24/7
              </Sticker>
              <Sticker rotation={-2} variant="lime" size="sm">
                13+ лет
              </Sticker>
            </motion.div>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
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
            </motion.div>
          </div>

          {/* Right: metrics */}
          <motion.div
            className="hidden lg:flex flex-col gap-6 pt-4"
            initial={shouldReduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {[
              { value: '13+', label: 'лет опыта' },
              { value: '20+', label: 'марок тренажёров' },
              { value: '50+', label: 'клубов в СПб' },
            ].map((m, i) => (
              <div key={m.label} className="text-right">
                <p
                  className="font-display font-black text-[#C6FF3D] leading-none font-mono-sf"
                  style={{ fontSize: 'clamp(40px, 4vw, 72px)' }}
                >
                  {m.value}
                </p>
                <p className="text-[#A8A8B3] text-sm mt-1">{m.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Mobile metrics row */}
        <motion.div
          className="flex lg:hidden gap-8 mt-8 mb-4"
          initial={shouldReduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[
            { value: '13+', label: 'лет' },
            { value: '20+', label: 'марок' },
            { value: '50+', label: 'клубов' },
          ].map((m) => (
            <div key={m.label}>
              <p className="font-display font-black text-[#C6FF3D] text-3xl font-mono-sf leading-none">
                {m.value}
              </p>
              <p className="text-[#A8A8B3] text-xs mt-0.5">{m.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Marquee brands */}
      <div className="relative z-10 border-t border-[#26262C] bg-[#0B0B0F]/80 backdrop-blur-sm py-4">
        <Marquee speed={40} className="w-full">
          {BRAND_NAMES.map((name) => (
            <span
              key={name}
              className="font-display font-black text-sm text-[#A8A8B3] uppercase tracking-widest whitespace-nowrap"
            >
              {name}
              <span className="mx-6 text-[#26262C]">·</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
