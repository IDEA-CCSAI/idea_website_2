import type { CollectionAfterReadHook } from 'payload'
import type { Post } from '@/payload-types'

// Keep the users collection private and expose only public author names.
export const populateAuthors: CollectionAfterReadHook<Post> = async ({ doc, req }) => {
  if (!doc.authors?.length) return doc

  const ids = doc.authors.map((author) => (typeof author === 'string' ? author : author.id))
  const { docs } = await req.payload.find({
    collection: 'users',
    where: { id: { in: ids } },
    select: { name: true },
    depth: 0,
    pagination: false,
    limit: ids.length,
    overrideAccess: true,
    req,
  })
  const authors = new Map(docs.map(({ id, name }) => [id, { id, name }]))
  doc.populatedAuthors = ids.flatMap((id) => authors.get(id) ?? [])
  return doc
}
