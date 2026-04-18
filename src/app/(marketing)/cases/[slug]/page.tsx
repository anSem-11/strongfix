import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { CASES } from '@/content/cases'
import { Reveal } from '@/components/motion/Reveal'
import { Media } from '@/components/common/Media'
import { LeadDialog } from '@/components/forms/LeadDialog'

export const revalidate = 86400

export async function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = CASES.find((c) => c.slug === slug)
  if (!c) return {}
  return {
    title: c.title,
    description: c.problem.slice(0, 160),
  }
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = CASES.find((c) => c.slug === slug)
  if (!c) notFound()

  return (
    <div className="pt-24 lg:pt-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <Link href="/cases" className="inline-flex items-center gap-2 text-[#A8A8B3] hover:text-[#C6FF3D] text-sm mb-10 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Все кейсы
          </Link>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {c.tags.map((t) => (
              <span key={t} className="text-xs font-mono-sf text-[#A8A8B3] bg-[#141418] border border-[#26262C] px-3 py-1 rounded-full">
                {t}
              </span>
            ))}
          </div>

          <h1
            className="font-display font-black text-[#F5F5F5] uppercase leading-tight tracking-tighter mb-4"
            style={{ fontSize: 'clamp(32px, 5vw, 64px)' }}
          >
            {c.title}
          </h1>
          <p className="text-[#A8A8B3] text-base mb-3">{c.subtitle}</p>
          <div className="flex gap-6 text-sm text-[#A8A8B3] font-mono-sf mb-16">
            <span>{c.city}</span>
            <span>·</span>
            <span>{c.duration}</span>
            <span>·</span>
            <span>{c.category}</span>
          </div>
        </Reveal>

        {/* Before/After */}
        <Reveal delay={0.05}>
          <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-16">
            <div>
              <p className="font-mono-sf text-xs text-[#A8A8B3] uppercase mb-2">До</p>
              <Media slotId={c.mediaSlotBefore} className="rounded-2xl overflow-hidden" />
            </div>
            <div>
              <p className="font-mono-sf text-xs text-[#C6FF3D] uppercase mb-2">После</p>
              <Media slotId={c.mediaSlotAfter} className="rounded-2xl overflow-hidden" />
            </div>
          </div>
        </Reveal>

        {/* Story */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {[
            { label: 'Ситуация', text: c.problem },
            { label: 'Решение', text: c.solution },
            { label: 'Результат', text: c.result, accent: true },
          ].map((block, i) => (
            <Reveal key={block.label} delay={i * 0.08}>
              <div className={`bg-[#141418] border rounded-3xl p-6 h-full ${block.accent ? 'border-[#C6FF3D]/30' : 'border-[#26262C]'}`}>
                <p className="font-mono-sf text-xs text-[#A8A8B3] uppercase tracking-widest mb-4">{block.label}</p>
                <p className="text-[#F5F5F5] text-sm leading-relaxed">{block.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Gallery */}
        {c.gallery && c.gallery.length > 0 && (
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-16">
              {c.gallery.map((slotId) => (
                <Media key={slotId} slotId={slotId} className="rounded-2xl overflow-hidden" />
              ))}
            </div>
          </Reveal>
        )}

        {/* CTA */}
        <Reveal>
          <div className="bg-[#141418] border border-[#C6FF3D]/20 rounded-3xl p-8 text-center">
            <p className="font-display font-black text-[#F5F5F5] text-2xl mb-3">
              Похожая ситуация?
            </p>
            <p className="text-[#A8A8B3] text-sm mb-6">
              Разберёмся за один выезд. Диагностика + план работ — 3 000 ₽.
            </p>
            <LeadDialog
              defaultTariff="single"
              trigger={
                <button className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black px-8 py-4 rounded-2xl hover:bg-[#d4ff5a] transition-colors">
                  Заказать выезд
                </button>
              }
            />
          </div>
        </Reveal>
      </div>
    </div>
  )
}
