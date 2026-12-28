import 'server-only'
import { cache } from 'react'
import { notFound, redirect } from 'next/navigation'
import { connection } from 'next/server'
import { getAuth, isAdminEmail } from './auth'

/**
 * Call this first in every admin page, route and action. Actions can be called
 * directly, so the page's own check does not protect them.
 */
export const requireAdmin = cache(async () => {
  await connection() // never at build time, when nobody is signed in
  const auth = getAuth()
  if (!auth) notFound()

  const { data } = await auth.getSession()
  if (!isAdminEmail(data?.user?.email)) redirect('/admin/login')

  return { id: data.user.id, email: data.user.email }
})
