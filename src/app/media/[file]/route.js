import { getObject } from '@/lib/server/storage'

// Exactly the names the admin gives to pictures, so nothing else in the bucket can be read here.
const PICTURE = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.webp$/

/** Serves an uploaded picture from the private bucket. */
export async function GET(_request, { params }) {
  const { file } = await params
  const bytes = PICTURE.test(file) ? await getObject(`media/${file}`) : null
  if (!bytes) return new Response('Not found', { status: 404 })

  return new Response(bytes, {
    headers: {
      'Content-Type': 'image/webp',
      // A new picture gets a new name, so this one can be kept for a year. s-maxage is for Vercel's cache.
      'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
    },
  })
}
