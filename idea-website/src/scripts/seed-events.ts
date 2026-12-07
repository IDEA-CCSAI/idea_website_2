import config from '@payload-config'
import { getPayload } from 'payload'
import { fileURLToPath } from 'node:url'

// Dates and times are printed on the original posters, in Toronto time.
const events = [
  {
    title: 'IDEA Wordle Workshop',
    slug: 'wordle-workshop-summer-2023',
    poster: 'Wordle-Workshop-S2023.JPG',
    date: '2023-07-31T17:00:00-04:00',
    description:
      'Wordle is a web-based word game where players have 6 attempts to guess a 5 letter word. Join us to create a simple Wordle clone from scratch or challenge yourself and create it via our pseudocode.',
  },
  {
    title: 'IDEA Co-op AMA',
    slug: 'co-op-ama-fall-2023',
    poster: 'Co-op-AMA-F2023.jpg',
    date: '2023-09-29T17:30:00-04:00',
    description:
      "Come and chat with current co-op students and gain insights and tips on how to navigate the local tech industry. For this event, we'll open the floor to students to ask questions regarding the co-op process at Centennial College, application and interview processes, and how to get the most out of any co-op experience.",
  },
  {
    title: 'IDEA Co-op AMA',
    slug: 'co-op-ama-winter-2024',
    poster: 'Co-op-AMA-W2024.png',
    date: '2024-01-25T16:00:00-05:00',
    description:
      "Come and chat with current co-op students and gain insights and tips on how to navigate the local tech industry. For this event, we'll open the floor to students to ask questions regarding the co-op process at Centennial College, application and interview processes, and how to get the most out of any co-op experience.",
  },
  {
    title: 'IDEA Resume Workshop',
    slug: 'resume-workshop-winter-2024',
    poster: 'Resume-Workshop-W2024.png',
    date: '2024-02-08T16:00:00-05:00',
    description:
      "Join us for a Resume Workshop where we bring you insider tips and industry secrets from a seasoned professional. Our guest speaker, a former Amazon engineer, will share invaluable insights into the industry standards for crafting a standout resume. Learn the dos and don'ts that can make all the difference in catching the eye of potential employers. We recommend you bring your resumes along for a hands-on experience.",
  },
  {
    title: 'IDEA Networking Event',
    slug: 'idea-networking-event',
    poster: 'IDEA-Networking-Event-Poster.jpg',
    date: '2024-03-11T13:30:00-04:00',
    location: 'Room A2-17',
    description:
      'Get ready to expand your horizons and forge meaningful connections at IDEA’s Networking Event.',
  },
]

const payload = await getPayload({ config })

try {
  for (const { title, slug, poster, date, location, description } of events) {
    const { docs: existing } = await payload.find({
      collection: 'events',
      where: { slug: { equals: slug } },
      limit: 1,
      pagination: false,
      depth: 0,
      select: { slug: true },
    })
    if (existing.length) continue

    const { docs } = await payload.find({
      collection: 'media',
      where: { filename: { equals: poster } },
      limit: 1,
      pagination: false,
      depth: 0,
      select: { filename: true },
    })
    const image =
      docs[0] ??
      (await payload.create({
        collection: 'media',
        data: { alt: `${title} poster` },
        filePath: fileURLToPath(new URL(`./event-posters/${poster}`, import.meta.url)),
      }))

    await payload.create({
      collection: 'events',
      data: { title, slug, date, location, description, image: image.id, archived: true },
    })
    payload.logger.info(`Imported ${title} (${slug})`)
  }
} finally {
  await payload.destroy()
}
