import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

type Props = {
  slotId: string
  description: string
  aspectRatio?: string
  className?: string
  noAspect?: boolean // for fill mode: skip aspect-ratio style
}

export function PhotoPlaceholder({
  slotId,
  description,
  aspectRatio = '16/9',
  className,
  noAspect = false,
}: Props) {
  const dimensionHint: Record<string, string> = {
    '16/9': '1920×1080 · 16:9',
    '4/5': '800×1000 · 4:5',
    '3/2': '1200×800 · 3:2',
    '1/1': '800×800 · 1:1',
    '4/3': '1200×900 · 4:3',
    '1200/630': '1200×630 · OG',
  }
  const hint = dimensionHint[aspectRatio] ?? aspectRatio

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#1A1A20] border-2 border-dashed border-[#C6FF3D]/30 rounded-2xl group',
        className,
      )}
      style={noAspect ? undefined : { aspectRatio: aspectRatio.replace('/', ' / ') }}
      role="img"
      aria-label={`Фото: ${description}`}
    >
      {/* Diagonal hatch */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`hatch-${slotId}`} patternUnits="userSpaceOnUse" width="16" height="16" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="16" stroke="#C6FF3D" strokeWidth="4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#hatch-${slotId})`} />
      </svg>

      {/* Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
        <div className="border-2 border-dashed border-[#C6FF3D]/40 rounded-xl p-4 max-w-xs">
          <ImageIcon className="w-8 h-8 text-[#C6FF3D]/50 mx-auto mb-3" aria-hidden="true" />
          <p className="font-mono-sf text-[#C6FF3D] text-sm font-bold tracking-wider mb-1.5">
            [{slotId}]
          </p>
          <p className="text-[#A8A8B3] text-xs leading-relaxed mb-2">{description}</p>
          <p className="text-[#A8A8B3]/60 text-[10px] font-mono-sf">{hint}</p>
        </div>
      </div>

      {/* Hover hint */}
      <div className="absolute inset-0 bg-[#C6FF3D]/[0.03] opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
        <p className="w-full bg-[#0B0B0F]/80 text-[#C6FF3D] text-[10px] font-mono-sf px-3 py-2 text-center">
          Заменить в src/content/media.ts → {slotId}
        </p>
      </div>
    </div>
  )
}
