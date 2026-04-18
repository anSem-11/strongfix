import { Reveal } from '@/components/motion/Reveal'
import { Sticker } from '@/components/motion/Sticker'
import { LeadDialog } from '@/components/forms/LeadDialog'

export function FinalCTA() {
  return (
    <section
      className="py-24 lg:py-40 bg-[#141418] border-t border-[#26262C] relative overflow-hidden"
      aria-labelledby="final-cta-heading"
    >
      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(198,255,61,0.07) 0%, transparent 65%)',
          filter: 'blur(80px)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Floating stickers */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          <Sticker rotation={-5} variant="outline" size="sm">24/7 выезд</Sticker>
          <Sticker rotation={3} variant="lime" size="sm">СПб</Sticker>
          <Sticker rotation={-3} variant="orange" size="sm">Без простоев</Sticker>
        </div>

        <Reveal>
          <h2
            id="final-cta-heading"
            className="font-display font-black text-[#F5F5F5] leading-[0.9] tracking-tighter uppercase mb-8"
            style={{ fontSize: 'clamp(36px, 7vw, 120px)' }}
          >
            Готовы, чтобы ваш зал
            <span className="block text-[#C6FF3D]">работал без перебоев?</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-[#A8A8B3] text-base sm:text-lg max-w-xl mx-auto mb-12 leading-relaxed">
            Оставьте заявку — Алексей свяжется в течение часа и предложит оптимальный вариант для вашего зала.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <LeadDialog
              defaultTariff="single"
              trigger={
                <button className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black text-base px-8 py-4 rounded-2xl hover:bg-[#d4ff5a] transition-all hover:scale-[1.02] active:scale-[0.98] min-h-[56px] min-w-[240px]">
                  Разовый выезд — 3 000 ₽
                </button>
              }
            />
            <LeadDialog
              defaultTariff="subscription"
              trigger={
                <button className="border border-[#C6FF3D] text-[#C6FF3D] font-display font-black text-base px-8 py-4 rounded-2xl hover:bg-[#C6FF3D]/10 transition-all min-h-[56px] min-w-[240px]">
                  Обсудить абонемент
                </button>
              }
            />
          </div>
        </Reveal>

        {/* Bottom trust bar */}
        <Reveal delay={0.2}>
          <div className="mt-16 pt-8 border-t border-[#26262C] flex flex-wrap justify-center gap-8 text-sm text-[#A8A8B3]">
            {[
              { label: 'Гарантия на работы', icon: '✓' },
              { label: 'Официальный договор', icon: '✓' },
              { label: 'Выезд в день обращения', icon: '✓' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className="text-[#C6FF3D] font-bold">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
