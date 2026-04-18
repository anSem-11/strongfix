import { Reveal } from '@/components/motion/Reveal'

const STEPS = [
  {
    num: '01',
    title: 'Звонок или заявка',
    description: 'Оставьте заявку на сайте или позвоните. Уточним задачу и согласуем время выезда — в тот же день при срочном запросе.',
  },
  {
    num: '02',
    title: 'Диагностика на месте',
    description: 'Мастер осматривает оборудование, определяет характер неисправности. Вы получаете чёткое понимание объёма и стоимости работ.',
  },
  {
    num: '03',
    title: 'Ремонт и замена запчастей',
    description: 'Большинство ремонтов — в тот же или следующий день. Если нужны запчасти — оперативно заказываем и устанавливаем.',
  },
  {
    num: '04',
    title: 'Сдача и гарантия',
    description: 'Проверяем работу оборудования вместе с вами. Выдаём акт и гарантийный талон. Зал работает.',
  },
]

export function Process() {
  return (
    <section
      id="process"
      className="py-24 lg:py-32 bg-[#141418] border-y border-[#26262C]"
      aria-labelledby="process-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
            Как мы работаем
          </p>
          <h2
            id="process-heading"
            className="font-display font-black text-[#F5F5F5] leading-tight tracking-tighter uppercase mb-16"
            style={{ fontSize: 'clamp(32px, 5vw, 72px)' }}
          >
            4 шага до рабочего зала
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step, i) => (
            <Reveal key={step.num} delay={i * 0.1}>
              <div className="relative bg-[#0B0B0F] border border-[#26262C] rounded-3xl p-6 sm:p-8 h-full hover:border-[#C6FF3D]/30 transition-colors">
                <p
                  className="font-display font-black text-[#26262C] leading-none mb-4 font-mono-sf"
                  style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
                  aria-hidden="true"
                >
                  {step.num}
                </p>
                <h3 className="font-display font-black text-[#F5F5F5] text-base mb-3">{step.title}</h3>
                <p className="text-[#A8A8B3] text-sm leading-relaxed">{step.description}</p>
                {/* Step connector line on desktop */}
                {i < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-[#26262C] z-10"
                    aria-hidden="true"
                  />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
