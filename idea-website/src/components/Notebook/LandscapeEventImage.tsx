import Image from 'next/image'

import type { Event } from '@/payload-types'
import { canOptimizeEventImage } from '@/utilities/getMediaUrl'
import { centeredPosterCrop, posterCropStyle, readPosterCrop } from '@/utilities/posterCrop'

export function getLandscapeEventImage(event: Event) {
  const alternate = typeof event.landscapeImage === 'object' ? event.landscapeImage : null
  const fullPoster = typeof event.image === 'object' ? event.image : null
  const crop = readPosterCrop(event.posterCrop)
  const photo = alternate?.url ? alternate : crop ? fullPoster : null
  if (!photo?.url) return null

  return {
    alt: photo.alt || `${event.title} event image`,
    src: photo.sizes?.medium?.url || photo.url,
    crop: (alternate?.url ? readPosterCrop(event.landscapeCrop) : crop) || centeredPosterCrop,
  }
}

export function LandscapeEventImage({
  image,
  fullBleed = false,
  sizes = '(min-width: 1536px) 850px, (min-width: 1024px) 57vw, 100vw',
}: {
  image: NonNullable<ReturnType<typeof getLandscapeEventImage>>
  fullBleed?: boolean
  sizes?: string
}) {
  return (
    <div
      className={
        fullBleed
          ? 'absolute inset-0 overflow-hidden'
          : 'relative aspect-video w-full overflow-hidden rounded-md'
      }
    >
      <Image
        alt={image.alt}
        className="object-cover"
        fill
        quality={80}
        sizes={sizes}
        src={image.src}
        style={posterCropStyle(image.crop)}
        unoptimized={!canOptimizeEventImage(image.src)}
      />
    </div>
  )
}
