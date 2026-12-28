'use server'

import { randomUUID } from 'node:crypto'
import { refresh, revalidatePath } from 'next/cache'
import * as z from 'zod'
import { requireAdmin } from '@/lib/server/admin'
import { getSql } from '@/lib/server/db'
import { deleteObject, putObject } from '@/lib/server/storage'
import { MAX_UPLOAD_BYTES } from '../../upload'

const Id = z.string().regex(/^\d{1,18}$/)

const failed = (what, error) => {
  console.error(`[admin] ${what} failed:`, error.message)
  return { error: 'That did not work. Try again.' }
}

/** Saves the PDF and makes it the resume visitors get. */
export async function publishResume(_state, formData) {
  await requireAdmin()

  const file = formData.get('file')
  if (!(file instanceof File) || file.size === 0) return { error: 'Choose a PDF first.' }
  if (file.size > MAX_UPLOAD_BYTES) return { error: 'This file is over 4 MB. Save a smaller PDF.' }

  const bytes = Buffer.from(await file.arrayBuffer())
  if (!bytes.subarray(0, 1024).includes('%PDF-')) return { error: 'This is not a PDF file.' }

  try {
    const key = `resumes/${randomUUID()}.pdf`
    await putObject(key, bytes, 'application/pdf')

    const sql = getSql()
    await sql.transaction([
      sql`UPDATE resumes SET is_current = false WHERE is_current`,
      sql`
        INSERT INTO resumes (object_key, filename, size_bytes, is_current)
        VALUES (${key}, ${file.name.slice(0, 200)}, ${bytes.length}, true)`,
    ])
  } catch (error) {
    return failed('publishing the resume', error)
  }

  revalidatePath('/cv')
  return { ok: true }
}

export async function makeResumeCurrent(_state, formData) {
  await requireAdmin()
  const id = Id.safeParse(formData.get('id'))
  if (!id.success) return { error: 'This version no longer exists.' }

  try {
    const sql = getSql()
    // The first line does nothing when the id is gone, so there is always a current one.
    await sql.transaction([
      sql`
        UPDATE resumes SET is_current = false
        WHERE is_current AND EXISTS (SELECT 1 FROM resumes WHERE id = ${id.data})`,
      sql`UPDATE resumes SET is_current = true WHERE id = ${id.data}`,
    ])
  } catch (error) {
    return failed('changing the current resume', error)
  }

  revalidatePath('/cv')
  return { ok: true }
}

/** The current resume can't be deleted, only older ones. */
export async function deleteResume(_state, formData) {
  await requireAdmin()
  const id = Id.safeParse(formData.get('id'))
  if (!id.success) return { error: 'This version no longer exists.' }

  try {
    const sql = getSql()
    const [resume] = await sql`
      SELECT object_key FROM resumes WHERE id = ${id.data} AND NOT is_current`
    if (resume) {
      // The file goes first: if this stops halfway, the row is still here to try again.
      await deleteObject(resume.object_key)
      await sql`DELETE FROM resumes WHERE id = ${id.data} AND NOT is_current`
    }
  } catch (error) {
    return failed('deleting the resume', error)
  }

  refresh()
  return { ok: true }
}
