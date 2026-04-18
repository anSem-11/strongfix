import Image from 'next/image'
import { MEDIA } from '@/content/media'
import { PhotoPlaceholder } from './PhotoPlaceholder'
import { cn } from '@/lib/cn'

type Props = {
  slotId: string
  className?: string
  priority?: boolean
  fill?: boolean
  sizes?: string
}

export function Media({ slotId, className, priority = false, fill = false, sizes }: Props) {
  const slot = MEDIA[slotId]

  if (!slot) {
    return (
      <PhotoPlaceholder
        slotId={slotId}
        description={`Неизвестный слот: ${slotId}`}
        className={className}
      />
    )
  }

  if (!slot.src) {
    return (
      <PhotoPlaceholder
        slotId={slot.id}
        description={slot.description}
        aspectRatio={slot.aspectRatio}
        className={className}
      />
    )
  }

  const [w, h] = slot.aspectRatio.split('/').map(Number)

  if (fill) {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          priority={priority}
          sizes={sizes ?? '100vw'}
          className="object-cover"
        />
      </div>
    )
  }

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      <Image
        src={slot.src}
        alt={slot.alt}
        fill
        priority={priority}
        sizes={sizes ?? '(max-width: 768px) 100vw, 50vw'}
        className="object-cover"
      />
    </div>
  )
}
