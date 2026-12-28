import { notFound } from 'next/navigation'
import { requireAdmin } from '@/lib/server/admin'
import { getSql } from '@/lib/server/db'
import { getObject } from '@/lib/server/storage'

/** Opens any stored version, for the admin only. */
export async function GET(_request, { params }) {
  await requireAdmin()
  const { id } = await params
  if (!/^\d{1,18}$/.test(id)) notFound()

  const [resume] = await getSql()`SELECT object_key FROM resumes WHERE id = ${id}`
  const pdf = resume && (await getObject(resume.object_key))
  if (!pdf) notFound()

  return new Response(pdf, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="resume-${id}.pdf"`,
      'Cache-Control': 'private, no-store',
    },
  })
}
