'use server'

import { randomUUID } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/server/admin'
import { getSql } from '@/lib/server/db'
import { preparePicture } from '@/lib/server/image'
import { putObject } from '@/lib/server/storage'
import { MAX_UPLOAD_BYTES } from '../../upload'
import { slots } from './slots'

const findSlot = (name) => slots.find(({ slot }) => slot === name)

const failed = (what, error) => {
  console.error(`[admin] ${what} failed:`, error.message)
  return { error: 'That did not work. Try again.' }
}

/** Every page under the root layout: home, case studies, pop-ups and the share preview. */
const refreshSite = () => revalidatePath('/', 'layout')

export async function publishPicture(_state, formData) {
  await requireAdmin()

  const target = findSlot(formData.get('id'))
  if (!target) return { error: 'This picture is no longer on the site.' }

  const file = formData.get('file')
  if (!(file instanceof File) || file.size === 0) return { error: 'Choose a picture first.' }
  if (file.size > MAX_UPLOAD_BYTES) return { error: 'This picture is over 4 MB.' }

  let picture
  try {
    picture = await preparePicture(Buffer.from(await file.arrayBuffer()), { square: target.square })
  } catch (error) {
    console.error('[admin] picture refused:', error.message)
    return { error: "This picture can't be opened. Choose a JPG, PNG or WebP file." }
  }

  try {
    const { bytes, ...details } = picture
    const key = `media/${randomUUID()}.webp`
    await putObject(key, bytes, 'image/webp')

    // One statement, so the picture, its file record and its history are saved together or not at all.
    const published = JSON.stringify({ src: `/${key}`, ...details })
    await getSql()`
      WITH file AS (
        INSERT INTO media (object_key, filename, mime_type, size_bytes, width, height)
        VALUES (${key}, ${file.name.slice(0, 200)}, 'image/webp', ${bytes.length},
          ${details.width}, ${details.height})
      ), item AS (
        INSERT INTO content_items (collection, slug, draft, published, published_at)
        VALUES ('picture', ${target.slot}, ${published}::jsonb, ${published}::jsonb, now())
        ON CONFLICT (collection, slug) DO UPDATE SET
          draft = EXCLUDED.draft,
          published = EXCLUDED.published,
          published_at = now(),
          updated_at = now()
        RETURNING id, published
      )
      INSERT INTO content_revisions (item_id, data) SELECT id, published FROM item`
  } catch (error) {
    return failed('publishing the picture', error)
  }

  refreshSite()
  return { ok: true }
}

/** Back to the picture that ships with the code. The uploaded one stays in the history. */
export async function restoreOriginal(_state, formData) {
  await requireAdmin()

  const target = findSlot(formData.get('id'))
  if (!target) return { error: 'This picture is no longer on the site.' }

  try {
    await getSql()`
      UPDATE content_items SET published = NULL, published_at = NULL, updated_at = now()
      WHERE collection = 'picture' AND slug = ${target.slot}`
  } catch (error) {
    return failed('restoring the original picture', error)
  }

  refreshSite()
  return { ok: true }
}
