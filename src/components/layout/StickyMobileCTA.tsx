'use client'

import { useState, useEffect } from 'react'
import { LeadDialog } from '@/components/forms/LeadDialog'
import { Phone } from 'lucide-react'

export function StickyMobileCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 300)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  if (!visible) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#0B0B0F]/95 backdrop-blur-md border-t border-[#26262C] px-4 py-3 flex gap-3"
      role="region"
      aria-label="Быстрый контакт"
    >
      <a
        href="tel:+79991234567" // TODO: заменить на реальный телефон
        className="flex items-center justify-center gap-2 flex-1 bg-[#141418] border border-[#26262C] text-[#F5F5F5] font-medium text-sm py-3 rounded-xl"
        aria-label="Позвонить в StrongFix"
      >
        <Phone className="w-4 h-4 text-[#C6FF3D]" aria-hidden="true" />
        Позвонить
      </a>
      <LeadDialog
        trigger={
          <button className="flex-[2] bg-[#C6FF3D] text-[#0B0B0F] font-display font-black text-sm py-3 rounded-xl min-h-[44px]">
            Оставить заявку
          </button>
        }
      />
    </div>
  )
}
