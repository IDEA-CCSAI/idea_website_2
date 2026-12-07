import Link from 'next/link'
import { notFound } from 'next/navigation'

import { EventPhoto, getEventPoster } from '@/components/Notebook/EventPhoto'
import {
  getLandscapeEventImage,
  LandscapeEventImage,
} from '@/components/Notebook/LandscapeEventImage'
import RichText from '@/components/RichText'
import { eventFull, eventTime } from '@/utilities/formatEventDate'
import { getEventDetails } from '@/utilities/getEvents'

export const dynamic = 'force-dynamic'

export default async function EventDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const event = await getEventDetails(slug)
  if (!event) notFound()
  const landscape = event.detailImageDisplay === 'landscape' ? getLandscapeEventImage(event) : null
  const poster = event.detailImageDisplay !== 'none' ? getEventPoster(event) : null
  const gallery = (event.gallery || [])
    .filter((photo) => typeof photo !== 'string')
    .filter((photo) => photo.url && photo.width && photo.height)

  const weekly = event.repeats === 'weekly'
  const links = event.links || []
  const hasSidebar = links.length > 0 || landscape || poster?.url
  const hasStory = event.details || gallery.length > 0

  return (
    <main className="container py-10 sm:py-16">
      <article className="mx-auto max-w-5xl">
        <Link
          className="text-sm font-semibold text-[var(--blueprint)] hover:underline"
          href="/events"
        >
          ← All events
        </Link>

        <header className="mt-8 space-y-5 border-b border-[var(--border)] pb-7 sm:mt-10">
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight [overflow-wrap:anywhere] sm:text-6xl lg:text-7xl">
            {event.title}
          </h1>
          {event.description && (
            <p className="max-w-[60ch] text-xl leading-relaxed text-[var(--ink-soft)] sm:text-2xl">
              {event.description}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            {(weekly || event.date || event.location) && (
              <dl className="flex flex-wrap gap-x-8 gap-y-3">
                {weekly ? (
                  <div>
                    <dt className="text-sm font-semibold text-[var(--ink-soft)]">Schedule</dt>
                    <dd className="text-lg font-medium">{event.schedule || 'Every week'}</dd>
                  </div>
                ) : (
                  event.date && (
                    <>
                      <div>
                        <dt className="text-sm font-semibold text-[var(--ink-soft)]">Date</dt>
                        <dd className="text-lg font-medium">
                          <time dateTime={event.date}>{eventFull(event.date)}</time>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold text-[var(--ink-soft)]">Time</dt>
                        <dd className="text-lg font-medium">
                          <time dateTime={event.date}>{eventTime(event.date)}</time>
                        </dd>
                      </div>
                    </>
                  )
                )}
                {event.location && (
                  <div>
                    <dt className="text-sm font-semibold text-[var(--ink-soft)]">Location</dt>
                    <dd className="text-lg font-medium [overflow-wrap:anywhere]">
                      {event.location}
                    </dd>
                  </div>
                )}
              </dl>
            )}
            {event.link && (
              <a className="btn-ink" href={event.link} rel="noreferrer" target="_blank">
                Register <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </header>

        <div
          className={
            hasSidebar && hasStory
              ? 'mt-8 grid gap-10 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-16'
              : 'mt-8 sm:mt-10'
          }
        >
          {hasStory && (
            <div className="min-w-0 space-y-10">
              {event.details && (
                <RichText
                  className="prose prose-lg mr-0 ml-0 max-w-[65ch] leading-relaxed [overflow-wrap:anywhere] prose-a:text-[var(--blueprint)] dark:prose-invert"
                  data={event.details}
                  enableGutter={false}
                  enableProse={false}
                />
              )}
              {gallery.length > 0 && (
                <section className="space-y-4" aria-labelledby="event-photos">
                  <h2 className="font-display text-2xl font-bold sm:text-3xl" id="event-photos">
                    Event photos
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {gallery.map((photo) => (
                      <a
                        className="block overflow-hidden rounded-md bg-[var(--paper-2)] [&_img]:aspect-[4/3] [&_img]:object-cover"
                        href={photo.url || undefined}
                        key={photo.id}
                      >
                        <EventPhoto
                          photo={photo}
                          sizes="(min-width: 1024px) 480px, (min-width: 640px) 45vw, 90vw"
                        />
                        <span className="sr-only">View full photo</span>
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {hasSidebar && (
            <aside
              className={
                hasStory ? 'space-y-8 lg:border-l lg:border-[var(--border)] lg:pl-6' : 'space-y-8'
              }
            >
              {links.length > 0 && (
                <section aria-labelledby="event-resources">
                  <h2 className="font-display text-xl font-bold" id="event-resources">
                    Resources
                  </h2>
                  <ul className="mt-3 space-y-3">
                    {links.map(({ id, label, url }) => (
                      <li key={id || url}>
                        <a
                          className="font-medium text-[var(--blueprint)] underline-offset-4 hover:underline"
                          href={url}
                        >
                          <span className="[overflow-wrap:anywhere]">{label}</span>{' '}
                          <span aria-hidden>↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {(landscape || poster?.url) && (
                <figure className="max-w-56">
                  {landscape ? (
                    <LandscapeEventImage image={landscape} sizes="224px" />
                  ) : (
                    poster?.url && (
                      <a className="block overflow-hidden rounded-md" href={poster.url}>
                        <EventPhoto photo={poster} sizes="224px" />
                        <span className="sr-only">View full event poster</span>
                      </a>
                    )
                  )}
                  <figcaption className="mt-2 text-sm text-[var(--ink-soft)]">
                    {landscape ? 'Event image' : 'Event poster'}
                  </figcaption>
                </figure>
              )}
            </aside>
          )}
        </div>
      </article>
    </main>
  )
}
