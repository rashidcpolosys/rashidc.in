import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { CV_FILENAME } from '@/data/site'
import { getSql } from '@/lib/server/db'
import { getObject } from '@/lib/server/storage'

// Kept as a ready-made file, so visitors never wait for the database. The admin
// refreshes it on every change; once a day it also refreshes by itself.
export const dynamic = 'force-static'
export const revalidate = 86400

/** The resume chosen in the admin or, before the first upload, the one in the code. */
async function getCurrentPdf() {
  if (process.env.DATABASE_URL) {
    const [resume] = await getSql()`SELECT object_key FROM resumes WHERE is_current`
    if (resume) {
      const pdf = await getObject(resume.object_key)
      // Failing keeps the last good copy online; the file in the code may be an old resume.
      if (!pdf) throw new Error('The current resume is missing from storage')
      return pdf
    }
  }
  return readFile(join(process.cwd(), 'src/files/Rashid_C_Full_Stack_Engineer_UAE.pdf'))
}

export async function GET() {
  return new Response(await getCurrentPdf(), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${CV_FILENAME}"`,
    },
  })
}
