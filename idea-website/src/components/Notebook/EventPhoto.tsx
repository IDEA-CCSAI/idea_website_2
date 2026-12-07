import Image from 'next/image'

import type { Event, Media } from '@/payload-types'
import { canOptimizeEventImage } from '@/utilities/getMediaUrl'

export function getEventPoster({ image, landscapeImage }: Pick<Event, 'image' | 'landscapeImage'>) {
  const poster = typeof image === 'object' ? image : null
  if (poster?.url && poster.width && poster.height) return poster

  return typeof landscapeImage === 'object' ? landscapeImage : null
}

export function EventPhoto({ photo, sizes }: { photo?: Media | string | null; sizes: string }) {
  if (!photo || typeof photo !== 'object' || !photo.url || !photo.width || !photo.height) {
    return null
  }

  const medium = photo.sizes?.medium
  const source = medium?.url || photo.url

  return (
    <Image
      alt={photo.alt || ''}
      className="block h-auto w-full"
      height={medium?.height || photo.height}
      quality={80}
      sizes={sizes}
      src={source}
      width={medium?.width || photo.width}
      unoptimized={!canOptimizeEventImage(source)}
    />
  )
}
