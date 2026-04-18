'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { FAQ as FAQ_DATA } from '@/content/faq'
import { cn } from '@/lib/cn'

function FaqItem({ item, isOpen, onToggle }: {
  item: (typeof FAQ_DATA)[number]
  isOpen: boolean
  onToggle: () => void
}) {
  const shouldReduce = useReducedMotion()

  return (
    <div className={cn('border-b border-[#26262C] last:border-b-0')}>
      <button
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-${item.id}`}
      >
        <span className="flex items-start gap-3">
          <span
            className={cn(
              'w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2.5 transition-colors duration-200',
              isOpen ? 'bg-[#C6FF3D]' : 'bg-[#26262C]',
            )}
            aria-hidden="true"
          />
          <span className="font-display font-black text-[#F5F5F5] text-base sm:text-lg leading-tight group-hover:text-[#C6FF3D] transition-colors">
            {item.question}
          </span>
        </span>
        <span className="flex-shrink-0 w-6 h-6 text-[#A8A8B3] group-hover:text-[#C6FF3D] transition-colors mt-0.5">
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-${item.id}`}
            key="content"
            initial={shouldReduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pl-4 pb-6 text-[#A8A8B3] text-sm leading-relaxed max-w-3xl">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA[0].id)

  return (
    <section
      id="faq"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-labelledby="faq-heading"
    >
      <Reveal>
        <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
          Вопросы и ответы
        </p>
        <h2
          id="faq-heading"
          className="font-display font-black text-[#F5F5F5] leading-tight tracking-tighter uppercase mb-12"
          style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
        >
          FAQ
        </h2>
      </Reveal>

      <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16">
        {/* Left: decorative */}
        <Reveal className="hidden lg:block">
          <div className="sticky top-28 space-y-4">
            <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6">
              <p className="font-display font-black text-[#C6FF3D] text-5xl font-mono-sf leading-none mb-2">
                {FAQ_DATA.length}
              </p>
              <p className="text-[#A8A8B3] text-sm">частых вопросов</p>
            </div>
            <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6">
              <p className="text-[#F5F5F5] text-sm font-medium mb-2">Не нашли ответ?</p>
              <p className="text-[#A8A8B3] text-xs mb-4">Спросите напрямую — ответим честно.</p>
              <a
                href="tel:+79991234567" // TODO: заменить на реальный телефон
                className="block w-full text-center bg-[#C6FF3D] text-[#0B0B0F] font-display font-black text-sm py-3 rounded-xl hover:bg-[#d4ff5a] transition-colors"
              >
                Позвонить
              </a>
            </div>
          </div>
        </Reveal>

        {/* Right: accordion */}
        <div>
          {FAQ_DATA.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => setOpenId(openId === item.id ? null : item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
