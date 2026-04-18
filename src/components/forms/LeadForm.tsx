'use client'

import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { leadSchema, type LeadFormData } from '@/lib/validation'
import { cn } from '@/lib/cn'

type Props = {
  onSuccess?: () => void
  defaultTariff?: 'single' | 'subscription' | 'other'
  className?: string
}

const TARIFF_OPTIONS = [
  { value: 'single', label: 'Разовая диагностика — 3 000 ₽' },
  { value: 'subscription', label: 'Абонентское обслуживание' },
  { value: 'other', label: 'Другое / не уверен' },
]

export function LeadForm({ onSuccess, defaultTariff, className }: Props) {
  const startTimeRef = useRef<number>(Date.now())

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      tariff: defaultTariff,
      _startTime: startTimeRef.current,
    },
  })

  useEffect(() => {
    startTimeRef.current = Date.now()
  }, [])

  const onSubmit = async (data: LeadFormData) => {
    // Honeypot check
    if (data.website) return

    // Minimum fill time check (2 seconds)
    const elapsed = Date.now() - (data._startTime ?? 0)
    if (elapsed < 2000) {
      await new Promise((r) => setTimeout(r, 2000 - elapsed))
    }

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          club: data.club,
          tariff: data.tariff,
          comment: data.comment,
        }),
      })

      const json = await res.json()

      if (!res.ok || !json.ok) {
        throw new Error(json.error ?? 'Ошибка отправки')
      }

      toast.success('Заявка отправлена!', {
        description: 'Алексей свяжется с вами в ближайшее время.',
      })
      reset()
      onSuccess?.()
    } catch {
      toast.error('Не удалось отправить заявку', {
        description: 'Позвоните нам напрямую: +7 (999) 123-45-67',
      })
    }
  }

  const fieldClass = cn(
    'w-full bg-[#141418] border border-[#26262C] rounded-xl px-4 py-3 text-[#F5F5F5] text-sm',
    'placeholder:text-[#A8A8B3]/60',
    'focus:outline-none focus:border-[#C6FF3D] transition-colors',
  )

  const errorClass = 'text-xs text-red-400 mt-1'

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn('space-y-4', className)} noValidate>
      {/* Honeypot — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      <input type="hidden" {...register('_startTime', { valueAsNumber: true })} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label htmlFor="lead-name" className="text-xs text-[#A8A8B3] font-medium mb-1.5 block">
            Имя <span className="text-[#C6FF3D]">*</span>
          </label>
          <input
            id="lead-name"
            type="text"
            placeholder="Алексей"
            autoComplete="given-name"
            className={cn(fieldClass, errors.name && 'border-red-500')}
            {...register('name')}
          />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="lead-phone" className="text-xs text-[#A8A8B3] font-medium mb-1.5 block">
            Телефон <span className="text-[#C6FF3D]">*</span>
          </label>
          <input
            id="lead-phone"
            type="tel"
            placeholder="+7 (999) 123-45-67"
            autoComplete="tel"
            className={cn(fieldClass, errors.phone && 'border-red-500')}
            {...register('phone')}
          />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>
      </div>

      {/* Club */}
      <div>
        <label htmlFor="lead-club" className="text-xs text-[#A8A8B3] font-medium mb-1.5 block">
          Название клуба <span className="text-[#A8A8B3]/50">(необязательно)</span>
        </label>
        <input
          id="lead-club"
          type="text"
          placeholder="FitZone СПб"
          className={fieldClass}
          {...register('club')}
        />
      </div>

      {/* Tariff */}
      <div>
        <label htmlFor="lead-tariff" className="text-xs text-[#A8A8B3] font-medium mb-1.5 block">
          Что вас интересует?
        </label>
        <select
          id="lead-tariff"
          className={cn(fieldClass, 'appearance-none cursor-pointer')}
          {...register('tariff')}
        >
          <option value="">— Выберите тариф —</option>
          {TARIFF_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Comment */}
      <div>
        <label htmlFor="lead-comment" className="text-xs text-[#A8A8B3] font-medium mb-1.5 block">
          Комментарий <span className="text-[#A8A8B3]/50">(необязательно)</span>
        </label>
        <textarea
          id="lead-comment"
          rows={3}
          placeholder="Опишите ситуацию или количество тренажёров..."
          className={cn(fieldClass, 'resize-none')}
          {...register('comment')}
        />
      </div>

      {/* Privacy */}
      <div className="flex items-start gap-3">
        <input
          id="lead-privacy"
          type="checkbox"
          className="mt-0.5 w-4 h-4 accent-[#C6FF3D] cursor-pointer flex-shrink-0"
          {...register('privacy')}
        />
        <label htmlFor="lead-privacy" className="text-xs text-[#A8A8B3] cursor-pointer leading-relaxed">
          Я согласен(а) на{' '}
          <a href="/privacy" className="text-[#C6FF3D] hover:underline" target="_blank">
            обработку персональных данных
          </a>{' '}
          <span className="text-[#C6FF3D]">*</span>
        </label>
      </div>
      {errors.privacy && <p className={cn(errorClass, '-mt-2')}>{errors.privacy.message}</p>}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          'w-full bg-[#C6FF3D] text-[#0B0B0F] font-display font-black py-3.5 rounded-xl',
          'hover:bg-[#d4ff5a] transition-colors',
          'disabled:opacity-60 disabled:cursor-not-allowed',
          'flex items-center justify-center gap-2 min-h-[48px]',
        )}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Отправляем...
          </>
        ) : (
          'Отправить заявку'
        )}
      </button>
    </form>
  )
}
