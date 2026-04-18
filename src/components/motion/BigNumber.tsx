'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'

type Props = {
  value: string
  label: string
  className?: string
  delay?: number
}

export function BigNumber({ value, label, className, delay = 0 }: Props) {
  const shouldReduce = useReducedMotion()

  return (
    <motion.div
      className={cn('flex flex-col', className)}
      initial={shouldReduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="font-display font-black text-[#C6FF3D] leading-none font-mono-sf">
        {value}
      </span>
      <span className="text-[#A8A8B3] text-sm mt-1 leading-tight">{label}</span>
    </motion.div>
  )
}
