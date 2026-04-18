import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Check } from 'lucide-react'
import { SERVICES } from '@/content/services'
import { Reveal } from '@/components/motion/Reveal'
import { Media } from '@/components/common/Media'
import { LeadDialog } from '@/components/forms/LeadDialog'

export const revalidate = 86400

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.description,
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) notFound()

  return (
    <div className="pt-24 lg:pt-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Reveal>
          <Link href="/services" className="inline-flex items-center gap-2 text-[#A8A8B3] hover:text-[#C6FF3D] text-sm mb-10 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Все услуги
          </Link>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <Reveal>
              <span className="text-4xl mb-4 block" aria-hidden="true">{service.icon}</span>
              <h1
                className="font-display font-black text-[#F5F5F5] uppercase leading-tight tracking-tighter mb-6"
                style={{ fontSize: 'clamp(36px, 5vw, 72px)' }}
              >
                {service.title}
              </h1>
              <p className="text-[#A8A8B3] text-base leading-relaxed mb-8">{service.details}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="space-y-3 mb-10">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#C6FF3D] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#F5F5F5]">{f}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <LeadDialog
                trigger={
                  <button className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black px-8 py-4 rounded-2xl hover:bg-[#d4ff5a] transition-colors">
                    Заказать {service.shortTitle.toLowerCase()}
                  </button>
                }
              />
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <Media slotId={service.mediaSlot} className="rounded-3xl overflow-hidden" />
          </Reveal>
        </div>

        {/* JSON-LD Service */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              name: service.title,
              description: service.description,
              provider: { '@type': 'LocalBusiness', name: 'StrongFix' },
              areaServed: 'Санкт-Петербург',
            }),
          }}
        />
      </div>
    </div>
  )
}
