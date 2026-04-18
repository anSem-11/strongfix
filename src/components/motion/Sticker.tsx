import { cn } from '@/lib/cn'
import { type ReactNode } from 'react'

type Props = {
  children: ReactNode
  rotation?: number
  variant?: 'lime' | 'orange' | 'outline'
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Sticker({
  children,
  rotation = 4,
  variant = 'lime',
  className,
  size = 'md',
}: Props) {
  const variantStyles = {
    lime: 'bg-[#C6FF3D] text-[#0B0B0F] border-transparent',
    orange: 'bg-[#FF5A1F] text-white border-transparent',
    outline: 'bg-transparent text-[#C6FF3D] border-[#C6FF3D]',
  }

  const sizeStyles = {
    sm: 'text-[10px] px-2.5 py-1',
    md: 'text-xs px-3.5 py-1.5',
    lg: 'text-sm px-4 py-2',
  }

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border font-display font-black uppercase tracking-wide select-none pointer-events-none',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {children}
    </div>
  )
}
