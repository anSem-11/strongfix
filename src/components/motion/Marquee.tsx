'use client'

import { useReducedMotion } from 'framer-motion'
import { type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  children: ReactNode
  speed?: number // seconds for one full cycle
  direction?: 'left' | 'right'
  className?: string
  gap?: number
}

export function Marquee({
  children,
  speed = 30,
  direction = 'left',
  className,
  gap = 32,
}: Props) {
  const shouldReduce = useReducedMotion()

  return (
    <div
      className={cn('overflow-hidden pause-on-hover', className)}
      aria-hidden="true"
    >
      <div
        className={cn(
          'flex w-max',
          !shouldReduce && 'animate-marquee',
          direction === 'right' && '[animation-direction:reverse]',
        )}
        style={
          {
            '--marquee-duration': `${speed}s`,
            gap: `${gap}px`,
          } as React.CSSProperties
        }
      >
        {/* Duplicate content for seamless loop */}
        <div className="flex items-center" style={{ gap: `${gap}px` }}>
          {children}
        </div>
        <div className="flex items-center" style={{ gap: `${gap}px` }} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
