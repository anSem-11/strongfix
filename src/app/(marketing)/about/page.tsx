import type { Metadata } from 'next'
import { Reveal } from '@/components/motion/Reveal'
import { Media } from '@/components/common/Media'
import { BigNumber } from '@/components/motion/BigNumber'
import { LeadDialog } from '@/components/forms/LeadDialog'

export const metadata: Metadata = {
  title: 'О нас',
  description:
    'StrongFix — Алексей Лисовский и команда специалистов. 13+ лет в ремонте и обслуживании коммерческого фитнес-оборудования в Санкт-Петербурге.',
}

const TEAM_SKILLS = [
  { name: 'Алексей Лисовский', role: 'Основатель, руководитель', skills: 'Диагностика, электроника, прошивки, управление проектами' },
  { name: 'Специалист по механике', role: 'Старший механик', skills: 'Механика, подшипники, тросы, приводы, смазка систем' },
  { name: 'Электронщик', role: 'Специалист по электронике', skills: 'Платы управления, датчики, прошивки, консоли тренажёров' },
  { name: 'Мастер по обивке', role: 'Обивка и восстановление', skills: 'Перешивка, подбор материалов, восстановление мягких элементов' },
]

export default function AboutPage() {
  return (
    <div className="pt-24 lg:pt-32">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <Reveal>
            <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">О компании</p>
            <h1
              className="font-display font-black text-[#F5F5F5] uppercase leading-tight tracking-tighter mb-6"
              style={{ fontSize: 'clamp(40px, 6vw, 90px)' }}
            >
              Алексей <br />Лисовский
            </h1>
            <p className="text-[#A8A8B3] text-base leading-relaxed mb-8">
              Основатель StrongFix. 13 лет занимается ремонтом и обслуживанием коммерческого фитнес-оборудования — начал как мастер, вырос до команды с несколькими специалистами под задачи любого масштаба.
            </p>
            <blockquote className="border-l-2 border-[#C6FF3D] pl-6 mb-8">
              <p className="text-[#F5F5F5] text-lg font-medium leading-relaxed italic">
                «Я видел, как клубы теряли клиентов из-за сломанной беговой дорожки, которую ждали месяц от официального сервиса. Это неправильно. Оборудование должно работать — это моя работа.»
              </p>
            </blockquote>
            <LeadDialog
              trigger={
                <button className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black px-8 py-4 rounded-2xl hover:bg-[#d4ff5a] transition-colors">
                  Связаться с Алексеем
                </button>
              }
            />
          </Reveal>

          <Reveal delay={0.1}>
            <Media slotId="OWNER_MAIN" className="rounded-3xl overflow-hidden" sizes="(max-width: 1024px) 100vw, 50vw" />
          </Reveal>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
          {[
            { value: '13+', label: 'лет в ремонте тренажёров' },
            { value: '20+', label: 'марок оборудования' },
            { value: '50+', label: 'клубов-клиентов в СПб' },
            { value: '4', label: 'специалиста в команде' },
          ].map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6">
                <BigNumber value={m.value} label={m.label} />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Team */}
        <Reveal>
          <h2 className="font-display font-black text-[#F5F5F5] text-3xl lg:text-5xl uppercase tracking-tighter mb-10">
            Команда
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          {TEAM_SKILLS.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.07}>
              <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6 hover:border-[#C6FF3D]/30 transition-colors">
                <h3 className="font-display font-black text-[#F5F5F5] text-base mb-1">{member.name}</h3>
                <p className="text-[#C6FF3D] text-xs font-mono-sf mb-3">{member.role}</p>
                <p className="text-[#A8A8B3] text-sm">{member.skills}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Team photos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(['OWNER_WORK', 'TEAM_01', 'TEAM_02', 'TEAM_TOOLS'] as const).map((slot, i) => (
            <Reveal key={slot} delay={i * 0.06}>
              <Media slotId={slot} className="rounded-2xl overflow-hidden" />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
