'use client'

import { useState } from 'react'
import { Reveal } from '@/components/motion/Reveal'
import { Marquee } from '@/components/motion/Marquee'
import { BRANDS } from '@/content/brands'
import { cn } from '@/lib/cn'
import Image from 'next/image'

function BrandLogo({ brand }: { brand: (typeof BRANDS)[number] }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={cn(
        'flex items-center justify-center bg-[#141418] border rounded-2xl p-4 sm:p-6 h-20 sm:h-24 transition-all duration-200 cursor-default',
        hovered ? 'border-[#C6FF3D]/40 shadow-[0_0_20px_rgba(198,255,61,0.06)]' : 'border-[#26262C]',
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {brand.logoSrc ? (
        // TODO: заменить на реальный логотип
        <Image
          src={brand.logoSrc}
          alt={brand.name}
          width={120}
          height={40}
          className="object-contain max-h-10 opacity-70 hover:opacity-100 transition-opacity"
        />
      ) : (
        // Текстовый плейсхолдер логотипа
        <div
          className={cn(
            'border border-dashed rounded-lg px-3 py-1.5 transition-colors',
            hovered ? 'border-[#C6FF3D]/60' : 'border-[#26262C]',
          )}
          title={`TODO: заменить на реальный логотип ${brand.name}`}
        >
          <span
            className={cn(
              'font-display font-black text-xs uppercase tracking-widest transition-colors',
              hovered ? 'text-[#C6FF3D]' : 'text-[#A8A8B3]',
            )}
          >
            {brand.name}
          </span>
        </div>
      )}
    </div>
  )
}

export function Brands() {
  return (
    <section
      id="brands"
      className="py-24 lg:py-32 bg-[#141418] border-y border-[#26262C]"
      aria-labelledby="brands-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
            Совместимость
          </p>
          <h2
            id="brands-heading"
            className="font-display font-black text-[#F5F5F5] leading-tight tracking-tighter uppercase mb-4"
            style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
          >
            Работаем со всеми
          </h2>
          <p className="text-[#A8A8B3] text-base max-w-xl mb-12">
            17+ ведущих брендов фитнес-оборудования — коммерческий сегмент, любые годы выпуска, в том числе снятые с производства модели.
          </p>
        </Reveal>

        {/* Brand grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-12">
          {BRANDS.map((brand, i) => (
            <Reveal key={brand.id} delay={i * 0.03}>
              <BrandLogo brand={brand} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <Marquee speed={35} className="w-full">
        {BRANDS.map((brand) => (
          <span
            key={brand.id}
            className="font-display font-black text-sm text-[#A8A8B3] uppercase tracking-widest whitespace-nowrap"
          >
            {brand.name}
            <span className="mx-6 text-[#26262C]">·</span>
          </span>
        ))}
      </Marquee>
    </section>
  )
}
