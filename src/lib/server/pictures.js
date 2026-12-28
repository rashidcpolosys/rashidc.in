import 'server-only'
import { cache } from 'react'
import { getSql } from './db'

/**
 * Pictures uploaded in the admin, by slot: 'profile' or a project's slug. Each
 * has the shape of an imported image, so next/image takes either one. A slot
 * that isn't here uses the picture that ships with the code.
 */
export const getPictures = cache(async () => {
  if (!process.env.DATABASE_URL) return {}

  const rows = await getSql()`
    SELECT slug, published FROM content_items
    WHERE collection = 'picture' AND published IS NOT NULL`
  return Object.fromEntries(rows.map(({ slug, published }) => [slug, published]))
})
