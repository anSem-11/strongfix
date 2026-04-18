import { type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Span = 1 | 2

type Props = {
  children: ReactNode
  colSpan?: Span
  rowSpan?: Span
  className?: string
  accent?: boolean
  lime?: boolean
}

export function BentoCard({
  children,
  colSpan = 1,
  rowSpan = 1,
  className,
  accent,
  lime,
}: Props) {
  return (
    <div
      className={cn(
        'bg-[#141418] border border-[#26262C] rounded-3xl p-6 overflow-hidden card-hover relative',
        colSpan === 2 && 'sm:col-span-2',
        rowSpan === 2 && 'sm:row-span-2',
        accent && 'border-[#C6FF3D]/30',
        lime && 'bg-[#C6FF3D] text-[#0B0B0F]',
        className,
      )}
    >
      {children}
    </div>
  )
}
