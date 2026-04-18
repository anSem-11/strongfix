import { Reveal } from '@/components/motion/Reveal'
import { BentoCard } from '@/components/bento/BentoCard'
import { Sticker } from '@/components/motion/Sticker'

export function BentoGrid() {
  return (
    <section
      className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      aria-label="Ключевые факты о StrongFix"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-auto">

        {/* Big number: years */}
        <Reveal delay={0} className="sm:col-span-1">
          <BentoCard lime className="flex flex-col justify-between min-h-[180px]">
            <p className="font-display font-black text-[10px] uppercase tracking-widest text-[#0B0B0F]/60">
              Опыт
            </p>
            <div>
              <p className="font-display font-black text-[#0B0B0F] leading-none font-mono-sf" style={{ fontSize: '80px' }}>
                13+
              </p>
              <p className="font-display font-black text-[#0B0B0F]/70 text-sm uppercase tracking-wide">
                лет в ремонте
              </p>
            </div>
          </BentoCard>
        </Reveal>

        {/* No downtime */}
        <Reveal delay={0.05} className="sm:col-span-1">
          <BentoCard className="flex flex-col justify-between min-h-[180px]" accent>
            <Sticker rotation={5} variant="lime" size="sm" className="self-start">Ключевой принцип</Sticker>
            <div>
              <p className="font-display font-black text-[#F5F5F5] text-2xl leading-tight mt-4">
                Зал не должен простаивать. Никогда.
              </p>
              <p className="text-[#A8A8B3] text-sm mt-2">
                Срочный выезд в день обращения по СПб.
              </p>
            </div>
          </BentoCard>
        </Reveal>

        {/* Brands count */}
        <Reveal delay={0.08}>
          <BentoCard className="flex flex-col justify-between min-h-[180px]">
            <p className="text-[#A8A8B3] text-xs font-mono-sf uppercase tracking-widest">Совместимость</p>
            <div>
              <p className="font-display font-black text-[#C6FF3D] leading-none font-mono-sf" style={{ fontSize: '72px' }}>
                20+
              </p>
              <p className="text-[#A8A8B3] text-sm">марок тренажёров</p>
            </div>
          </BentoCard>
        </Reveal>

        {/* Price */}
        <Reveal delay={0.1}>
          <BentoCard className="flex flex-col justify-between min-h-[180px]">
            <p className="text-[#A8A8B3] text-xs font-mono-sf uppercase tracking-widest">Диагностика зала</p>
            <div>
              <p className="font-display font-black text-[#C6FF3D] leading-none font-mono-sf" style={{ fontSize: '48px' }}>
                3 000 ₽
              </p>
              <p className="text-[#A8A8B3] text-sm mt-1">разовый выезд + отчёт</p>
            </div>
          </BentoCard>
        </Reveal>

        {/* Skills */}
        <Reveal delay={0.12} className="sm:col-span-2">
          <BentoCard className="min-h-[200px]">
            <p className="text-[#A8A8B3] text-xs font-mono-sf uppercase tracking-widest mb-5">Что умеем</p>
            <div className="flex flex-wrap gap-2">
              {[
                'Механика', 'Электроника', 'Прошивки', 'Сварка',
                'Обивка', 'Запчасти', 'ТО и профилактика',
              ].map((skill) => (
                <span
                  key={skill}
                  className="bg-[#1C1C22] border border-[#26262C] text-[#F5F5F5] text-xs font-medium px-3 py-1.5 rounded-lg"
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="text-[#A8A8B3] text-sm mt-5">
              Бригада под задачи любого масштаба. Не один мастер — команда.
            </p>
          </BentoCard>
        </Reveal>

        {/* SPB coverage */}
        <Reveal delay={0.14}>
          <BentoCard className="flex flex-col justify-between min-h-[200px]">
            <p className="text-[#A8A8B3] text-xs font-mono-sf uppercase tracking-widest">Регион</p>
            <div>
              <p className="font-display font-black text-[#F5F5F5] text-3xl mt-4 mb-1">
                Санкт-Петербург
              </p>
              <p className="text-[#A8A8B3] text-sm">+ ЛО по договорённости</p>
            </div>
            <Sticker rotation={-3} variant="outline" size="sm" className="mt-4">B2B</Sticker>
          </BentoCard>
        </Reveal>

        {/* Subscription CTA mini */}
        <Reveal delay={0.16}>
          <BentoCard className="flex flex-col justify-between min-h-[200px] bg-[#0D1C00] border-[#C6FF3D]/20">
            <p className="text-[#C6FF3D] text-xs font-mono-sf uppercase tracking-widest">Абонемент</p>
            <div>
              <p className="font-display font-black text-[#C6FF3D] leading-none font-mono-sf" style={{ fontSize: '40px' }}>
                от 30к
              </p>
              <p className="text-[#A8A8B3] text-sm mt-1">₽ / месяц</p>
              <p className="text-[#F5F5F5]/70 text-xs mt-3 leading-relaxed">
                Первая диагностика при оформлении — бесплатно
              </p>
            </div>
          </BentoCard>
        </Reveal>

      </div>
    </section>
  )
}
