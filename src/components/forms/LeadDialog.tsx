'use client'

import { useState, type ReactNode } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { LeadForm } from './LeadForm'

type Props = {
  trigger: ReactNode
  defaultTariff?: 'single' | 'subscription' | 'other'
}

export function LeadDialog({ trigger, defaultTariff }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <span onClick={() => setOpen(true)} style={{ cursor: 'pointer', display: 'contents' }}>
        {trigger}
      </span>
      <DialogContent className="bg-[#0B0B0F] border border-[#26262C] max-w-lg p-6 sm:p-8">
        <DialogHeader className="mb-6">
          <DialogTitle className="font-display font-black text-2xl text-[#F5F5F5]">
            Оставить заявку
          </DialogTitle>
          <DialogDescription className="text-[#A8A8B3] text-sm mt-1.5">
            Алексей свяжется с вами в течение часа в рабочее время.
          </DialogDescription>
        </DialogHeader>
        <LeadForm
          defaultTariff={defaultTariff}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
