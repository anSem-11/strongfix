'use client'

import * as RadixDialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '@/lib/cn'
import { type ReactNode } from 'react'

export const Sheet = RadixDialog.Root
export const SheetTrigger = RadixDialog.Trigger

export function SheetContent({
  children,
  className,
  side = 'right',
}: {
  children: ReactNode
  className?: string
  side?: 'right' | 'left'
}) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
      <RadixDialog.Content
        className={cn(
          'fixed top-0 z-50 h-full',
          side === 'right' ? 'right-0' : 'left-0',
          'w-80 max-w-full',
          className,
        )}
      >
        {children}
        <RadixDialog.Close className="absolute right-4 top-4 rounded-lg p-1.5 text-[#A8A8B3] hover:text-[#F5F5F5] transition-colors">
          <X className="h-5 w-5" />
          <span className="sr-only">Закрыть</span>
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  )
}
