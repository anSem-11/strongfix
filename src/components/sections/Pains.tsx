'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from '@/components/motion/Reveal'
import { LeadDialog } from '@/components/forms/LeadDialog'

const PAINS = [
  {
    id: 'treadmills',
    icon: '🏃',
    question: 'Клиенты жалуются на неработающие дорожки?',
    answer: 'Диагностируем и чиним в день обращения. Зал не простаивает.',
  },
  {
    id: 'wear',
    icon: '⚙️',
    question: 'Изношенные тросы, подшипники и порванная обивка?',
    answer: 'Заменим качественными аналогами или оригиналами — со склада в СПб.',
  },
  {
    id: 'timing',
    icon: '⏰',
    question: 'Поломки случаются в самый неподходящий момент?',
    answer: 'Абонемент — плановая профилактика предотвращает 80% срочных поломок.',
  },
  {
    id: 'service',
    icon: '💸',
    question: 'Сервис от поставщиков — долго и дорого?',
    answer: 'Работаем со всеми марками. Без официальных наценок и трёхнедельных ожиданий.',
  },
]

export function Pains() {
  const [hovered, setHovered] = useState<string | null>(null)
  const shouldReduce = useReducedMotion()

  return (
    <section className="pt-12 pb-12 lg:pt-16 lg:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-labelledby="pains-heading">
      <Reveal>
        <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
          Узнаёте себя?
        </p>
        <h2
          id="pains-heading"
          className="font-display font-black text-[#F5F5F5] leading-tight tracking-tighter uppercase mb-12"
          style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
        >
          Проблемы, которые мы{' '}
          <span className="text-[#C6FF3D]">решаем</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {PAINS.map((pain, i) => {
          const isHovered = hovered === pain.id
          return (
            <Reveal key={pain.id} delay={i * 0.08}>
              <motion.div
                className="relative bg-[#141418] border border-[#26262C] rounded-3xl p-6 sm:p-8 cursor-default overflow-hidden card-hover"
                onHoverStart={() => !shouldReduce && setHovered(pain.id)}
                onHoverEnd={() => setHovered(null)}
                animate={
                  shouldReduce
                    ? undefined
                    : { rotate: isHovered ? 0.8 : 0 }
                }
                transition={{ duration: 0.2 }}
              >
                {/* Lime corner accent */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-[#C6FF3D] flex items-center justify-center">
                  <span
                    className="font-display font-black text-lg leading-none transition-opacity duration-200"
                    style={{ opacity: isHovered ? 0 : 1 }}
                    aria-hidden="true"
                  >
                    ?
                  </span>
                  <span
                    className="absolute font-display font-black text-lg text-[#C6FF3D] leading-none transition-opacity duration-200"
                    style={{ opacity: isHovered ? 1 : 0 }}
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                </div>

                <span className="text-3xl mb-4 block" aria-hidden="true">{pain.icon}</span>
                <h3 className="font-display font-black text-[#F5F5F5] text-lg leading-tight mb-3">
                  {pain.question}
                </h3>
                <motion.p
                  className="text-[#A8A8B3] text-sm leading-relaxed"
                  animate={{ opacity: isHovered ? 1 : 0.7 }}
                >
                  {pain.answer}
                </motion.p>
              </motion.div>
            </Reveal>
          )
        })}
      </div>

      {/* CTA */}
      <Reveal>
        <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display font-black text-[#F5F5F5] text-xl sm:text-2xl leading-tight">
              Продиагностируем ваш зал за один выезд
            </p>
            <p className="text-[#A8A8B3] text-sm mt-2">
              Диагностика всего оборудования + план работ с ценами
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="font-mono-sf font-bold text-[#C6FF3D] text-2xl whitespace-nowrap">
              3 000 ₽
            </span>
            <LeadDialog
              defaultTariff="single"
              trigger={
                <button className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black text-sm px-6 py-3 rounded-xl hover:bg-[#d4ff5a] transition-colors whitespace-nowrap">
                  Заказать выезд
                </button>
              }
            />
          </div>
        </div>
      </Reveal>
    </section>
  )
}
