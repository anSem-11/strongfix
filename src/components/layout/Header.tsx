'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X, Wrench } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/cn'
import { LeadDialog } from '@/components/forms/LeadDialog'

const NAV_LINKS = [
  { href: '/services', label: 'Услуги' },
  { href: '/brands', label: 'Бренды' },
  { href: '/cases', label: 'Кейсы' },
  { href: '/about', label: 'О нас' },
  { href: '/contacts', label: 'Контакты' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#0B0B0F]/90 backdrop-blur-md border-b border-[#26262C]'
          : 'bg-transparent',
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="StrongFix — на главную">
            <div className="w-8 h-8 bg-[#C6FF3D] rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <Wrench className="w-4 h-4 text-[#0B0B0F]" aria-hidden="true" />
            </div>
            <span className="font-display font-black text-lg text-[#F5F5F5] tracking-tight">
              STRONG<span className="text-[#C6FF3D]">FIX</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Основная навигация">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#A8A8B3] hover:text-[#F5F5F5] transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C6FF3D] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+79991234567" // TODO: заменить на реальный телефон
              className="font-mono-sf text-sm text-[#A8A8B3] hover:text-[#C6FF3D] transition-colors"
            >
              +7 (999) 123-45-67
            </a>
            <LeadDialog
              trigger={
                <button className="bg-[#C6FF3D] text-[#0B0B0F] font-display font-black text-sm px-5 py-2.5 rounded-xl hover:bg-[#d4ff5a] transition-colors">
                  Оставить заявку
                </button>
              }
            />
          </div>

          {/* Mobile burger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                className="lg:hidden p-2 text-[#A8A8B3] hover:text-[#F5F5F5]"
                aria-label="Открыть меню"
              >
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#0B0B0F] border-l border-[#26262C] w-80 p-0">
              <div className="flex flex-col h-full p-6">
                <Link
                  href="/"
                  className="flex items-center gap-2 mb-10"
                  onClick={() => setOpen(false)}
                >
                  <div className="w-8 h-8 bg-[#C6FF3D] rounded-lg flex items-center justify-center">
                    <Wrench className="w-4 h-4 text-[#0B0B0F]" />
                  </div>
                  <span className="font-display font-black text-lg text-[#F5F5F5]">
                    STRONG<span className="text-[#C6FF3D]">FIX</span>
                  </span>
                </Link>

                <nav className="flex flex-col gap-1 flex-1" aria-label="Мобильная навигация">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-[#A8A8B3] hover:text-[#F5F5F5] font-medium text-lg py-3 border-b border-[#26262C] hover:pl-2 transition-all"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto space-y-3">
                  <a
                    href="tel:+79991234567" // TODO: заменить на реальный телефон
                    className="flex items-center gap-2 text-[#A8A8B3] hover:text-[#C6FF3D] font-mono-sf"
                  >
                    +7 (999) 123-45-67
                  </a>
                  <LeadDialog
                    trigger={
                      <button
                        className="w-full bg-[#C6FF3D] text-[#0B0B0F] font-display font-black py-3 rounded-xl"
                        onClick={() => setOpen(false)}
                      >
                        Оставить заявку
                      </button>
                    }
                  />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
