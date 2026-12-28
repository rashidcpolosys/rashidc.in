import 'server-only'
import { cache } from 'react'
import { notFound, redirect } from 'next/navigation'
import { getAuth, isAdminEmail } from './auth'

/**
 * Call this first in every admin page AND every admin server action. Actions
 * can be called directly, so the page's own check does not protect them.
 */
export const requireAdmin = cache(async () => {
  const auth = getAuth()
  if (!auth) notFound()

  const { data } = await auth.getSession()
  if (!isAdminEmail(data?.user?.email)) redirect('/admin/login')

  return { id: data.user.id, email: data.user.email }
})
