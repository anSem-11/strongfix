import type { Metadata } from 'next'
import Image from 'next/image'
import { Reveal } from '@/components/motion/Reveal'
import { Marquee } from '@/components/motion/Marquee'
import { BRANDS } from '@/content/brands'
import { cn } from '@/lib/cn'

export const metadata: Metadata = {
  title: 'Бренды',
  description:
    'Ремонт и обслуживание тренажёров всех ведущих брендов: Technogym, Matrix, Precor, Life Fitness, Hammer Strength и других в Санкт-Петербурге.',
}

const CATEGORIES = [
  { id: 'cardio', label: 'Кардио' },
  { id: 'strength', label: 'Силовые' },
  { id: 'functional', label: 'Функциональный' },
] as const

export default function BrandsPage() {
  const byCategory = Object.fromEntries(
    CATEGORIES.map((c) => [c.id, BRANDS.filter((b) => b.category === c.id)]),
  )

  return (
    <div className="pt-24 lg:pt-32">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal>
          <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
            Совместимость
          </p>
          <h1
            className="font-display font-black text-[#F5F5F5] uppercase leading-tight tracking-tighter mb-6"
            style={{ fontSize: 'clamp(40px, 7vw, 100px)' }}
          >
            Работаем со{' '}
            <span className="text-[#C6FF3D]">всеми</span>
          </h1>
          <p className="text-[#A8A8B3] text-lg max-w-2xl mb-16">
            17+ ведущих брендов коммерческого фитнес-оборудования. Если вашего бренда нет в списке — скорее всего, мы с ним тоже работаем. Спросите.
          </p>
        </Reveal>

        {CATEGORIES.map((cat) => (
          <div key={cat.id} className="mb-16">
            <Reveal>
              <h2 className="font-display font-black text-[#A8A8B3] text-sm uppercase tracking-widest mb-6">
                {cat.label}
              </h2>
            </Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {byCategory[cat.id].map((brand, i) => (
                <Reveal key={brand.id} delay={i * 0.04}>
                  <div className="group flex items-center justify-center bg-[#141418] border border-[#26262C] rounded-2xl p-5 h-24 hover:border-[#C6FF3D]/40 hover:shadow-[0_0_20px_rgba(198,255,61,0.06)] transition-all duration-200 cursor-default">
                    {brand.logoSrc ? (
                      // TODO: заменить на реальный логотип
                      <Image
                        src={brand.logoSrc}
                        alt={brand.name}
                        width={120}
                        height={40}
                        className="object-contain max-h-10 opacity-60 group-hover:opacity-100 transition-opacity"
                      />
                    ) : (
                      <div
                        className={cn(
                          'border border-dashed rounded-lg px-3 py-1.5 transition-colors',
                          'border-[#26262C] group-hover:border-[#C6FF3D]/50',
                        )}
                        title={`TODO: заменить на реальный логотип ${brand.name}`} // TODO: заменить на реальный логотип
                      >
                        <span className="font-display font-black text-xs uppercase tracking-widest text-[#A8A8B3] group-hover:text-[#C6FF3D] transition-colors">
                          {brand.name}
                        </span>
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Marquee */}
      <div className="border-t border-[#26262C] py-4 bg-[#141418]">
        <Marquee speed={40}>
          {BRANDS.map((b) => (
            <span key={b.id} className="font-display font-black text-sm text-[#A8A8B3] uppercase tracking-widest whitespace-nowrap">
              {b.name}<span className="mx-6 text-[#26262C]">·</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  )
}
