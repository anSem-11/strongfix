import Link from 'next/link'
import { Wrench } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0B0F] flex flex-col items-center justify-center px-4 text-center">
      <div className="w-16 h-16 bg-[#C6FF3D] rounded-2xl flex items-center justify-center mb-8">
        <Wrench className="w-8 h-8 text-[#0B0B0F]" />
      </div>

      <p className="font-mono-sf text-[#C6FF3D] text-xs tracking-widest uppercase mb-4">
        Ошибка 404
      </p>

      <h1
        className="font-display font-black text-[#F5F5F5] uppercase leading-tight tracking-tighter mb-6"
        style={{ fontSize: 'clamp(48px, 10vw, 120px)' }}
      >
        Страница
        <span className="block text-[#C6FF3D]">не найдена</span>
      </h1>

      <p className="text-[#A8A8B3] text-base max-w-md mb-4 leading-relaxed">
        Кажется, эту страницу мы уже отправили в ремонт. Но зал ещё работает.
      </p>
      <p className="text-[#A8A8B3] text-sm mb-10 font-mono-sf">
        Диагностика: страница не обнаружена в базе данных.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black px-8 py-4 rounded-2xl hover:bg-[#d4ff5a] transition-colors"
        >
          На главную
        </Link>
        <Link
          href="/contacts"
          className="border border-[#26262C] text-[#F5F5F5] font-display font-bold px-8 py-4 rounded-2xl hover:border-[#C6FF3D] hover:text-[#C6FF3D] transition-colors"
        >
          Написать нам
        </Link>
      </div>
    </div>
  )
}
