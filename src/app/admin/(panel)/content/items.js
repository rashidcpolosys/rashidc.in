import 'server-only'
import { getSql } from '@/lib/server/db'

/**
 * Every item of a collection in the order of the site, hidden ones included.
 * A form sends `version` back, so an old tab can't overwrite a newer change.
 */
export const listItems = (collection) => getSql()`
  SELECT id, slug, visible, published AS data, updated_at::text AS version FROM content_items
  WHERE collection = ${collection} ORDER BY position, id`

/** One item, or undefined. `id` comes from the address, so it can be anything. */
export const getItem = async (collection, id) =>
  (await listItems(collection)).find((item) => item.id === id)
