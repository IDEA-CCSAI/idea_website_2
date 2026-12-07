import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'

function revalidateBlog() {
  revalidatePath('/posts')
  revalidatePath('/posts/page/[pageNumber]', 'page')
  revalidateTag('posts-sitemap', 'max')
}

export const revalidatePost: CollectionAfterChangeHook<Post> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (context.disableRevalidate) return doc

  const published = doc._status === 'published'
  const wasPublished = previousDoc?._status === 'published'
  if (published) {
    const path = `/posts/${doc.slug}`
    payload.logger.info(`Revalidating post at path: ${path}`)
    revalidatePath(path)
  }

  if (wasPublished && (!published || previousDoc.slug !== doc.slug)) {
    revalidatePath(`/posts/${previousDoc.slug}`)
  }

  if (published || wasPublished) revalidateBlog()
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Post> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    revalidatePath(`/posts/${doc.slug}`)
    revalidateBlog()
  }

  return doc
}
