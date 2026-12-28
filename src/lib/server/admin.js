import 'server-only'
import { cache } from 'react'
import { notFound, redirect } from 'next/navigation'
import { connection } from 'next/server'
import { getAuth, isAdminEmail } from './auth'

/** The signed-in admin, or null. */
export const getAdmin = cache(async () => {
  await connection() // never at build time, when nobody is signed in
  const auth = getAuth()
  if (!auth) return null

  const { data } = await auth.getSession()
  if (!isAdminEmail(data?.user?.email)) return null
  return { id: data.user.id, email: data.user.email }
})

/**
 * Call this first in every admin page, route and action. Actions can be called
 * directly, so the page's own check does not protect them. Actions behind a
 * long form call getAdmin() instead, because a redirect would lose the text.
 */
export async function requireAdmin() {
  const admin = await getAdmin()
  if (admin) return admin
  if (!getAuth()) notFound()
  redirect('/admin/login')
}
