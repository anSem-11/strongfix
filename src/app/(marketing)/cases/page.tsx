import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { Media } from '@/components/common/Media'
import { CASES } from '@/content/cases'

export const metadata: Metadata = {
  title: 'Кейсы',
  description:
    'Реальные примеры ремонта и обслуживания тренажёров в фитнес-клубах Санкт-Петербурга. Результаты работы команды StrongFix.',
}

export default function CasesPage() {
  return (
    <div className="pt-24 lg:pt-32">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal>
          <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">Наши работы</p>
          <h1
            className="font-display font-black text-[#F5F5F5] uppercase leading-tight tracking-tighter mb-6"
            style={{ fontSize: 'clamp(40px, 7vw, 100px)' }}
          >
            Кейсы
          </h1>
          <p className="text-[#A8A8B3] text-lg max-w-2xl mb-16">
            Реальные ситуации — реальные результаты. Без приукрашиваний.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CASES.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <Link
                href={`/cases/${c.slug}`}
                className="group block bg-[#141418] border border-[#26262C] rounded-3xl overflow-hidden hover:border-[#C6FF3D]/40 transition-all duration-300"
              >
                <div className="grid grid-cols-2 gap-0.5 bg-[#26262C]">
                  <div className="relative">
                    <Media slotId={c.mediaSlotBefore} className="rounded-none aspect-[3/2]" />
                    <span className="absolute bottom-2 left-2 bg-[#0B0B0F]/80 text-[#A8A8B3] text-[10px] font-mono-sf px-2 py-0.5 rounded">
                      До
                    </span>
                  </div>
                  <div className="relative">
                    <Media slotId={c.mediaSlotAfter} className="rounded-none aspect-[3/2]" />
                    <span className="absolute bottom-2 right-2 bg-[#C6FF3D]/90 text-[#0B0B0F] text-[10px] font-mono-sf font-bold px-2 py-0.5 rounded">
                      После
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {c.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono-sf text-[#A8A8B3] bg-[#1C1C22] px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-display font-black text-[#F5F5F5] text-xl mb-2 group-hover:text-[#C6FF3D] transition-colors">
                    {c.title}
                  </h2>
                  <p className="text-[#A8A8B3] text-sm mb-4">{c.problem.slice(0, 140)}…</p>
                  <div className="flex items-center justify-between text-xs text-[#A8A8B3]">
                    <span className="font-mono-sf">{c.duration} · {c.category}</span>
                    <span className="flex items-center gap-1 group-hover:text-[#C6FF3D] transition-colors">
                      Читать подробнее <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
