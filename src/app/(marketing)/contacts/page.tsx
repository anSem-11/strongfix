import type { Metadata } from 'next'
import { Phone, Mail, Send, Clock } from 'lucide-react'
import { Reveal } from '@/components/motion/Reveal'
import { LeadForm } from '@/components/forms/LeadForm'

export const metadata: Metadata = {
  title: 'Контакты',
  description:
    'Свяжитесь с StrongFix: телефон, email, Telegram. Ремонт и обслуживание тренажёров в Санкт-Петербурге.',
}

const CONTACTS = [
  {
    icon: Phone,
    label: 'Телефон',
    value: '+7 (999) 123-45-67', // TODO: заменить на реальный телефон
    href: 'tel:+79991234567',
    hint: 'Срочный выезд — звоните сразу',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@strongfix.ru', // TODO: заменить на реальный email
    href: 'mailto:hello@strongfix.ru',
    hint: 'Для деловой переписки и КП',
  },
  {
    icon: Send,
    label: 'Telegram',
    value: '@strongfix_spb', // TODO: заменить на реальный Telegram
    href: 'https://t.me/strongfix_spb',
    hint: 'Быстрый способ написать',
  },
]

export default function ContactsPage() {
  return (
    <div className="pt-24 lg:pt-32">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal>
          <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">Связь</p>
          <h1
            className="font-display font-black text-[#F5F5F5] uppercase leading-tight tracking-tighter mb-16"
            style={{ fontSize: 'clamp(40px, 7vw, 100px)' }}
          >
            Контакты
          </h1>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div>
            <Reveal>
              <h2 className="font-display font-black text-[#F5F5F5] text-2xl mb-2">Оставить заявку</h2>
              <p className="text-[#A8A8B3] text-sm mb-8">
                Алексей ответит в течение часа в рабочее время (пн–пт 9:00–20:00, сб–вс 10:00–18:00).
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6 sm:p-8">
                <LeadForm />
              </div>
            </Reveal>
          </div>

          {/* Contact cards */}
          <div className="space-y-4">
            <Reveal>
              <h2 className="font-display font-black text-[#F5F5F5] text-2xl mb-6">Прямой контакт</h2>
            </Reveal>
            {CONTACTS.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.07}>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-start gap-4 bg-[#141418] border border-[#26262C] rounded-3xl p-6 hover:border-[#C6FF3D]/40 transition-all"
                >
                  <div className="w-10 h-10 bg-[#1C1C22] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#C6FF3D]/10 transition-colors">
                    <c.icon className="w-5 h-5 text-[#C6FF3D]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[#A8A8B3] font-mono-sf uppercase tracking-widest mb-0.5">{c.label}</p>
                    <p className="font-display font-black text-[#F5F5F5] text-lg group-hover:text-[#C6FF3D] transition-colors">
                      {c.value}
                    </p>
                    <p className="text-[#A8A8B3] text-xs mt-1">{c.hint}</p>
                  </div>
                </a>
              </Reveal>
            ))}

            {/* Hours */}
            <Reveal delay={0.25}>
              <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-[#C6FF3D]" aria-hidden="true" />
                  <p className="font-display font-black text-[#F5F5F5] text-base">Режим работы</p>
                </div>
                <div className="space-y-2 text-sm">
                  {[
                    { days: 'Пн–Пт', hours: '09:00 – 20:00' },
                    { days: 'Сб–Вс', hours: '10:00 – 18:00' },
                  ].map((h) => (
                    <div key={h.days} className="flex justify-between">
                      <span className="text-[#A8A8B3]">{h.days}</span>
                      <span className="text-[#F5F5F5] font-mono-sf">{h.hours}</span>
                    </div>
                  ))}
                  <p className="text-[#C6FF3D] text-xs mt-3 font-medium">
                    ⚡ Срочный выезд — круглосуточно
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6">
                <p className="text-xs text-[#A8A8B3] font-mono-sf uppercase tracking-widest mb-1">Регион</p>
                <p className="font-display font-black text-[#F5F5F5] text-lg">Санкт-Петербург</p>
                <p className="text-[#A8A8B3] text-sm mt-1">+ Ленинградская область при объёме от 1 рабочего дня</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
