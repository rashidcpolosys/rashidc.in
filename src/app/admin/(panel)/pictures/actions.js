'use server'

import { randomUUID } from 'node:crypto'
import { requireAdmin } from '@/lib/server/admin'
import { getSql } from '@/lib/server/db'
import { preparePicture } from '@/lib/server/image'
import { failed, refreshSite } from '@/lib/server/publish'
import { putObject } from '@/lib/server/storage'
import { MAX_UPLOAD_BYTES } from '../../upload'
import { getSlots } from './slots'

const findSlot = async (name) => (await getSlots()).find(({ slot }) => slot === name)

export async function publishPicture(_state, formData) {
  await requireAdmin()

  let target
  try {
    target = await findSlot(formData.get('id'))
  } catch (error) {
    return failed('finding the picture', error)
  }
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

/** Back to the picture that ships with the code, if there is one. The uploaded one stays in the history. */
export async function removePicture(_state, formData) {
  await requireAdmin()

  try {
    await getSql()`
      UPDATE content_items SET published = NULL, published_at = NULL, updated_at = now()
      WHERE collection = 'picture' AND slug = ${String(formData.get('id'))}`
  } catch (error) {
    return failed('removing the picture', error)
  }

  refreshSite()
  return { ok: true }
}
