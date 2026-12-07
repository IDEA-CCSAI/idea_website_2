import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'

const eventCardFields = {
  title: true,
  date: true,
  repeats: true,
  schedule: true,
  location: true,
  description: true,
  image: true,
  landscapeImage: true,
  landscapeCrop: true,
  posterCrop: true,
  link: true,
  showDetails: true,
  slug: true,
  createdAt: true,
  updatedAt: true,
} as const

export async function getEvents({ upcomingLimit = 50, includeArchive = true } = {}) {
  const payload = await getPayload({ config: configPromise })
  const now = new Date().toISOString()
  const active: Where = { archived: { not_equals: true } }
  const oneTime: Where = { repeats: { not_equals: 'weekly' } }

  const findCards = (where: Where, sort: string, limit: number) =>
    payload
      .find({
        collection: 'events',
        where,
        sort,
        limit,
        overrideAccess: false,
        pagination: false,
        depth: 1,
        select: eventCardFields,
      })
      .then(({ docs }) => docs)

  const [weekly, upcoming, past, undated] = await Promise.all([
    findCards({ and: [active, { repeats: { equals: 'weekly' } }] }, 'date', 10),
    findCards(
      { and: [active, oneTime, { date: { greater_than_equal: now } }] },
      'date',
      upcomingLimit,
    ),
    includeArchive
      ? findCards(
          {
            or: [{ archived: { equals: true } }, { and: [oneTime, { date: { less_than: now } }] }],
          },
          '-date',
          20,
        )
      : [],
    includeArchive
      ? findCards(
          {
            and: [
              active,
              oneTime,
              { or: [{ date: { exists: false } }, { date: { equals: null } }] },
            ],
          },
          '-createdAt',
          50,
        )
      : [],
  ])

  return { weekly, upcoming, past, undated }
}

export async function getEventDetails(slug: string) {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'events',
    where: { slug: { equals: slug }, showDetails: { equals: true } },
    limit: 1,
    pagination: false,
    overrideAccess: false,
    depth: 1,
  })
  return docs[0] ?? null
}
