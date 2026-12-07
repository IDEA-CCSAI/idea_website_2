import Link from 'next/link'
import React from 'react'

import { EventPhoto, getEventPoster } from './EventPhoto'
import type { Event } from '@/payload-types'
import { eventFull, eventTime } from '@/utilities/formatEventDate'

const COLORS = ['var(--note-1)', 'var(--note-2)', 'var(--note-3)', 'var(--note-4)']
const TILTS = ['-2deg', '1.5deg', '-1deg', '2.2deg', '-1.6deg', '0.8deg']

/** An event as a taped-on sticky note. */
export function EventNote({
  event,
  index,
  archived = false,
}: {
  event: Event
  index: number
  archived?: boolean
}) {
  const weekly = event.repeats === 'weekly'
  const detailsUrl = event.showDetails && event.slug ? `/events/${event.slug}` : null

  return (
    <article
      className="note flex min-w-0 flex-col gap-4"
      style={
        {
          '--note-bg': COLORS[index % COLORS.length],
          '--tilt': TILTS[index % TILTS.length],
        } as React.CSSProperties
      }
    >
      <span aria-hidden className="tape" />

      <h3 className="font-display text-2xl font-bold leading-tight [overflow-wrap:anywhere]">
        {detailsUrl ? (
          <Link
            className="underline decoration-1 underline-offset-4 after:absolute after:inset-0"
            href={detailsUrl}
          >
            {event.title} <span aria-hidden>↗</span>
          </Link>
        ) : (
          event.title
        )}
      </h3>

      {(weekly || event.date || event.location) && (
        <dl className="flex flex-wrap gap-x-5 gap-y-2.5">
          {weekly ? (
            <div>
              <dt className="text-sm font-bold">Schedule</dt>
              <dd className="font-medium">{event.schedule || 'Every week'}</dd>
            </div>
          ) : (
            event.date && (
              <>
                <div>
                  <dt className="text-sm font-bold">Date</dt>
                  <dd>
                    <time dateTime={event.date}>{eventFull(event.date)}</time>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold">Time</dt>
                  <dd>
                    <time dateTime={event.date}>{eventTime(event.date)}</time>
                  </dd>
                </div>
              </>
            )
          )}
          {event.location && (
            <div>
              <dt className="text-sm font-bold">Location</dt>
              <dd className="font-medium [overflow-wrap:anywhere]">{event.location}</dd>
            </div>
          )}
        </dl>
      )}

      <EventPhoto
        photo={getEventPoster(event)}
        sizes="(min-width: 1280px) 385px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
      />

      {event.description && <p className="text-[0.95rem] leading-relaxed">{event.description}</p>}

      {!archived && event.link && (
        <a
          className="relative z-10 self-start font-hand text-2xl underline decoration-wavy underline-offset-4"
          href={event.link}
          rel="noreferrer"
          target="_blank"
        >
          count me in →
        </a>
      )}
    </article>
  )
}
