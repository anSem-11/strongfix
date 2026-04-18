import { notFound } from 'next/navigation'
import { MEDIA } from '@/content/media'
import { PhotoPlaceholder } from '@/components/common/PhotoPlaceholder'

// Only available in development
export default function DevMediaPage() {
  if (process.env.NODE_ENV === 'production') {
    notFound()
  }

  const slots = Object.values(MEDIA)
  const filled = slots.filter((s) => s.src !== null)
  const empty = slots.filter((s) => s.src === null)

  return (
    <div className="min-h-screen bg-[#0B0B0F] p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="font-display font-black text-[#F5F5F5] text-4xl mb-2">
            Карта медиа-слотов
          </h1>
          <p className="text-[#A8A8B3] text-sm font-mono-sf mb-6">
            src/content/media.ts — управляйте слотами здесь
          </p>
          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#C6FF3D]" />
              <span className="text-[#F5F5F5]">{filled.length} заполнено</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#26262C]" />
              <span className="text-[#A8A8B3]">{empty.length} пустых</span>
            </div>
            <div className="text-[#A8A8B3]">Всего: {slots.length}</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-[#141418] rounded-full mb-10 overflow-hidden">
          <div
            className="h-full bg-[#C6FF3D] rounded-full transition-all"
            style={{ width: `${(filled.length / slots.length) * 100}%` }}
          />
        </div>

        {/* All slots */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {slots.map((slot) => (
            <div key={slot.id} className="bg-[#141418] border border-[#26262C] rounded-2xl overflow-hidden">
              {slot.src ? (
                <div className="relative aspect-video bg-[#1C1C22] flex items-center justify-center">
                  <span className="text-[#C6FF3D] text-2xl">✅</span>
                  <span className="absolute bottom-2 right-2 bg-[#C6FF3D] text-[#0B0B0F] text-[10px] font-mono-sf font-bold px-2 py-0.5 rounded">
                    FILLED
                  </span>
                </div>
              ) : (
                <PhotoPlaceholder
                  slotId={slot.id}
                  description={slot.description}
                  aspectRatio={slot.aspectRatio}
                />
              )}
              <div className="p-3 border-t border-[#26262C]">
                <p className="font-mono-sf text-[#C6FF3D] text-xs font-bold">{slot.id}</p>
                <p className="text-[#A8A8B3] text-[11px] mt-0.5 leading-snug">{slot.description}</p>
                <p className="text-[#26262C] text-[10px] mt-1 font-mono-sf">{slot.aspectRatio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-[#141418] border border-[#26262C] rounded-2xl">
          <p className="font-display font-black text-[#F5F5F5] text-lg mb-3">
            Как заменить заглушку на реальное фото
          </p>
          <ol className="space-y-2 text-sm text-[#A8A8B3] list-decimal list-inside">
            <li>Положить файл в <code className="text-[#C6FF3D] font-mono-sf">/public/images/папка/имя.jpg</code></li>
            <li>Открыть <code className="text-[#C6FF3D] font-mono-sf">src/content/media.ts</code></li>
            <li>Найти нужный слот по ID (список выше)</li>
            <li>Поменять <code className="text-[#C6FF3D] font-mono-sf">src: null</code> на путь к файлу</li>
            <li>Сохранить — плейсхолдер заменится автоматически</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
