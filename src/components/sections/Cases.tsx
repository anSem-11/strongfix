import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { Media } from '@/components/common/Media'
import { CASES } from '@/content/cases'

export function Cases() {
  return (
    <section
      id="cases"
      className="pt-12 pb-24 lg:pt-16 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-labelledby="cases-heading"
    >
      <Reveal>
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
              Наши работы
            </p>
            <h2
              id="cases-heading"
              className="font-display font-black text-[#F5F5F5] leading-tight tracking-tighter uppercase"
              style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
            >
              Кейсы
            </h2>
          </div>
          <Link
            href="/cases"
            className="flex items-center gap-2 text-sm text-[#A8A8B3] hover:text-[#C6FF3D] transition-colors font-medium"
          >
            Все кейсы <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CASES.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.1}>
            <Link
              href={`/cases/${c.slug}`}
              className="group block bg-[#141418] border border-[#26262C] rounded-3xl overflow-hidden hover:border-[#C6FF3D]/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,255,61,0.06)]"
            >
              {/* Before/after preview */}
              <div className="relative grid grid-cols-2 gap-0.5 bg-[#26262C]">
                <div className="relative">
                  <Media slotId={c.mediaSlotBefore} className="rounded-none aspect-[3/2]" />
                  <div className="absolute bottom-2 left-2">
                    <span className="bg-[#0B0B0F]/80 text-[#A8A8B3] text-[10px] font-mono-sf px-2 py-0.5 rounded-md uppercase">
                      До
                    </span>
                  </div>
                </div>
                <div className="relative">
                  <Media slotId={c.mediaSlotAfter} className="rounded-none aspect-[3/2]" />
                  <div className="absolute bottom-2 right-2">
                    <span className="bg-[#C6FF3D]/90 text-[#0B0B0F] text-[10px] font-mono-sf font-bold px-2 py-0.5 rounded-md uppercase">
                      После
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {c.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono-sf text-[#A8A8B3] bg-[#1C1C22] px-2 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-display font-black text-[#F5F5F5] text-base leading-tight mb-2 group-hover:text-[#C6FF3D] transition-colors">
                  {c.title}
                </h3>
                <p className="text-[#A8A8B3] text-sm">{c.subtitle}</p>

                <div className="mt-4 flex items-center justify-between text-xs text-[#A8A8B3]">
                  <span className="font-mono-sf">{c.duration}</span>
                  <span className="flex items-center gap-1 group-hover:text-[#C6FF3D] transition-colors">
                    Читать <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
