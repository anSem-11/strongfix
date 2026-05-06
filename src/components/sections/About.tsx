import { Reveal } from '@/components/motion/Reveal'
import { BigNumber } from '@/components/motion/BigNumber'
import { Media } from '@/components/common/Media'

const COMPETENCIES = [
  { icon: '🔧', label: 'Механика' },
  { icon: '⚡', label: 'Электроника' },
  { icon: '💻', label: 'Прошивки и ПО' },
  { icon: '🔩', label: 'Сварка и металл' },
  { icon: '🪡', label: 'Обивка и обшивка' },
  { icon: '📦', label: 'Подбор запчастей' },
]

export function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-labelledby="about-heading"
    >
      <Reveal>
        <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
          Команда
        </p>
        <h2
          id="about-heading"
          className="font-display font-black text-[#F5F5F5] leading-tight tracking-tighter uppercase mb-16"
          style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
        >
          Алексей и команда <br />
          <span className="text-[#C6FF3D]">StrongFix</span>
        </h2>
      </Reveal>

      <div className="grid lg:grid-cols-[2fr_3fr] gap-8 items-start mb-12">
        {/* Owner photo */}
        <Reveal>
          <Media
            slotId="OWNER_MAIN"
            className="rounded-3xl overflow-hidden w-full"
            sizes="(max-width: 1024px) 100vw, 40vw"
            objectPosition="top"
          />
        </Reveal>

        {/* Bento info grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Quote */}
          <Reveal delay={0.05} className="col-span-2">
            <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6 sm:p-8">
              <p className="text-4xl text-[#C6FF3D] font-display font-black leading-none mb-3" aria-hidden="true">"</p>
              <p className="text-[#F5F5F5] text-base sm:text-lg leading-relaxed font-medium">
                13 лет я занимаюсь одним делом — держу тренажёры в рабочем состоянии. За это время научился чинить то, что другие называют «нечинибельным», и находить запчасти там, где их «нет».
              </p>
              <p className="text-[#A8A8B3] text-sm mt-4 font-mono-sf">— Алексей Лисовский, основатель StrongFix</p>
            </div>
          </Reveal>

          {/* Metrics */}
          <Reveal delay={0.1}>
            <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6 flex flex-col gap-4">
              <BigNumber value="13+" label="лет в ремонте" />
              <BigNumber value="20+" label="марок тренажёров" delay={0.05} />
              <BigNumber value="50+" label="клубов Москвы, СПб и ЛО" delay={0.1} />
            </div>
          </Reveal>

          {/* Competencies */}
          <Reveal delay={0.15}>
            <div className="bg-[#141418] border border-[#26262C] rounded-3xl p-6">
              <p className="font-display font-black text-xs text-[#A8A8B3] uppercase tracking-widest mb-4">
                Компетенции
              </p>
              <ul className="space-y-2">
                {COMPETENCIES.map((c) => (
                  <li key={c.label} className="flex items-center gap-2.5 text-sm text-[#F5F5F5]">
                    <span className="text-base" aria-hidden="true">{c.icon}</span>
                    {c.label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Team photos row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {(['OWNER_WORK', 'TEAM_01', 'TEAM_02'] as const).map((slot, i) => (
          <Reveal key={slot} delay={i * 0.08}>
            <Media slotId={slot} className="rounded-2xl overflow-hidden" />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
