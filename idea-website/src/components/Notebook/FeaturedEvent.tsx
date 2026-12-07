import Image from 'next/image'
import Link from 'next/link'
import { canOptimizeEventImage } from '@/utilities/getMediaUrl'

import { Logo } from '@/components/Logo/Logo'
import { getLandscapeEventImage, LandscapeEventImage } from './LandscapeEventImage'
import type { Event } from '@/payload-types'
import { eventFull, eventTime } from '@/utilities/formatEventDate'

export function FeaturedEvent({ event, featured = false }: { event: Event; featured?: boolean }) {
  const photo = typeof event.image === 'object' ? event.image : null
  const poster = photo?.sizes?.medium
  const source = poster?.url || photo?.url
  const landscape = featured ? getLandscapeEventImage(event) : null
  const when =
    event.repeats === 'weekly'
      ? event.schedule || 'Every week'
      : event.date && `${eventFull(event.date)} · ${eventTime(event.date)}`
  const details = event.showDetails && event.slug ? `/events/${event.slug}` : null

  return (
    <article
      className={
        featured
          ? 'relative isolate grid overflow-hidden rounded-xl border border-[#406289] bg-[#14263f] text-white shadow-[0_18px_45px_-30px_#0b1e36] md:min-h-[22rem] md:grid-cols-[54%_1fr]'
          : 'flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--paper-2)]'
      }
    >
      <div
        className={
          featured
            ? 'relative z-10 flex flex-col gap-5 p-7 sm:p-10 lg:p-14'
            : 'flex flex-1 flex-col gap-3 p-6'
        }
      >
        {featured && (
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ffe45c]">
            {event.repeats === 'weekly' ? 'Weekly event' : 'Next event'}
          </p>
        )}
        <h3
          className={
            featured
              ? 'font-display text-4xl font-bold leading-[1.02] [overflow-wrap:anywhere] sm:text-5xl lg:text-6xl'
              : 'font-display text-2xl font-bold leading-tight [overflow-wrap:anywhere]'
          }
        >
          {event.title}
        </h3>
        {(when || event.location) && (
          <div
            className={`flex flex-wrap gap-x-5 gap-y-1 font-mono text-sm ${featured ? 'text-[#d4e5fc]' : 'text-[var(--ink-soft)]'}`}
          >
            {when && <span>{when}</span>}
            {event.location && <span>{event.location}</span>}
          </div>
        )}
        {event.description && (
          <p
            className={
              featured ? 'max-w-prose text-lg leading-relaxed text-[#e4ecfa]' : 'leading-relaxed'
            }
          >
            {event.description}
          </p>
        )}
        {(details || event.link) && (
          <div className="mt-auto flex flex-wrap items-center gap-4 pt-2">
            {details && (
              <Link
                className={
                  featured
                    ? 'rounded-md bg-[#ffe45c] px-4 py-2.5 font-semibold text-[#16243a] hover:bg-[#fff3a3]'
                    : 'font-semibold underline underline-offset-4'
                }
                href={details}
              >
                Event details <span aria-hidden>→</span>
              </Link>
            )}
            {event.link && (
              <a
                className="font-semibold underline underline-offset-4"
                href={event.link}
                rel="noreferrer"
                target="_blank"
              >
                Register <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        )}
      </div>
      {featured && (
        <div
          className={`featured-event-art ${landscape ? 'aspect-video' : 'items-center justify-center p-6 sm:p-8'} ${source || landscape ? 'flex' : 'hidden md:flex'}`}
        >
          {landscape ? (
            <LandscapeEventImage image={landscape} fullBleed />
          ) : source && photo ? (
            <Image
              alt={photo.alt || `${event.title} poster`}
              className="h-auto max-h-[25rem] w-auto max-w-full rounded-md object-contain shadow-xl"
              height={poster?.height || photo.height || 600}
              quality={80}
              sizes="(min-width: 1536px) 850px, (min-width: 768px) 57vw, 100vw"
              src={source}
              width={poster?.width || photo.width || 900}
              unoptimized={!canOptimizeEventImage(source)}
            />
          ) : (
            <div aria-hidden="true">
              <Logo className="h-20 text-[#a5c8fa]/30 lg:h-28" />
            </div>
          )}
        </div>
      )}
    </article>
  )
}
