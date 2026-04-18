import Link from 'next/link'
import { Wrench, Send, Mail, Phone } from 'lucide-react'

const NAV = [
  { href: '/services', label: 'Услуги' },
  { href: '/brands', label: 'Бренды' },
  { href: '/cases', label: 'Кейсы' },
  { href: '/about', label: 'О нас' },
  { href: '/contacts', label: 'Контакты' },
]

const SERVICES_LINKS = [
  { href: '/services/srochnyy-remont', label: 'Срочный ремонт' },
  { href: '/services/profilaktika-i-to', label: 'Профилактика и ТО' },
  { href: '/services/zapchasti-i-komplektuyushchie', label: 'Запчасти' },
  { href: '/services/pereшivka-obivki', label: 'Перешивка обивки' },
  { href: '/services/diagnostika-zala', label: 'Диагностика зала' },
]

export function Footer() {
  return (
    <footer className="bg-[#0B0B0F] border-t border-[#26262C] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#C6FF3D] rounded-lg flex items-center justify-center">
                <Wrench className="w-4 h-4 text-[#0B0B0F]" aria-hidden="true" />
              </div>
              <span className="font-display font-black text-lg text-[#F5F5F5]">
                STRONG<span className="text-[#C6FF3D]">FIX</span>
              </span>
            </Link>
            <p className="text-[#A8A8B3] text-sm leading-relaxed mb-6">
              Ремонт и обслуживание тренажёров в Санкт-Петербурге. 13+ лет держим залы СПб в рабочем состоянии.
            </p>
            <div className="flex gap-3">
              <a
                href="https://t.me/strongfix_spb" // TODO: заменить на реальный Telegram
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg border border-[#26262C] flex items-center justify-center text-[#A8A8B3] hover:border-[#C6FF3D] hover:text-[#C6FF3D] transition-colors"
                aria-label="Telegram StrongFix"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@strongfix.ru" // TODO: заменить на реальный email
                className="w-9 h-9 rounded-lg border border-[#26262C] flex items-center justify-center text-[#A8A8B3] hover:border-[#C6FF3D] hover:text-[#C6FF3D] transition-colors"
                aria-label="Email StrongFix"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav */}
          <div>
            <h3 className="font-display font-black text-xs uppercase tracking-widest text-[#A8A8B3] mb-4">
              Навигация
            </h3>
            <ul className="space-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A8A8B3] hover:text-[#F5F5F5] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-black text-xs uppercase tracking-widest text-[#A8A8B3] mb-4">
              Услуги
            </h3>
            <ul className="space-y-2.5">
              {SERVICES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A8A8B3] hover:text-[#F5F5F5] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-display font-black text-xs uppercase tracking-widest text-[#A8A8B3] mb-4">
              Контакты
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+79991234567" // TODO: заменить на реальный телефон
                  className="flex items-center gap-2 text-sm text-[#A8A8B3] hover:text-[#C6FF3D] transition-colors font-mono-sf"
                >
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                  +7 (999) 123-45-67
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@strongfix.ru" // TODO: заменить на реальный email
                  className="flex items-center gap-2 text-sm text-[#A8A8B3] hover:text-[#C6FF3D] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                  hello@strongfix.ru
                </a>
              </li>
              <li className="text-sm text-[#A8A8B3]">
                Санкт-Петербург
              </li>
            </ul>
            <div className="mt-6 p-3 bg-[#141418] rounded-xl border border-[#26262C]">
              <p className="text-xs text-[#A8A8B3]">Срочный выезд</p>
              <p className="text-sm font-mono-sf text-[#C6FF3D] font-bold mt-0.5">24/7</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-[#26262C] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#A8A8B3]">
            © {new Date().getFullYear()} StrongFix. Все права защищены.
          </p>
          <div className="flex items-center gap-4 text-xs text-[#A8A8B3]">
            <Link href="/privacy" className="hover:text-[#F5F5F5] transition-colors">
              Политика конфиденциальности
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
