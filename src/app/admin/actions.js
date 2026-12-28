'use server'

import { redirect } from 'next/navigation'
import * as z from 'zod'
import { getAuth, isAdminEmail } from '@/lib/server/auth'

const Credentials = z.object({
  email: z.string().trim().pipe(z.email()),
  password: z.string().min(1).max(256),
})

// One message for every failure, so it doesn't reveal which part was wrong.
const FAILED = { error: 'Wrong email or password.' }

export async function signIn(_state, formData) {
  const auth = getAuth()
  if (!auth) return { error: 'Login is not set up yet.' }

  const parsed = Credentials.safeParse(Object.fromEntries(formData))
  if (!parsed.success || !isAdminEmail(parsed.data.email)) return FAILED

  const { error } = await auth.signIn.email(parsed.data)
  if (error?.status === 429) return { error: 'Too many attempts. Wait a minute and try again.' }
  if (error?.status >= 500) return { error: 'The login service is not responding. Try again soon.' }
  if (error) return FAILED

  redirect('/admin')
}

export async function signOut() {
  await getAuth()?.signOut()
  redirect('/admin/login')
}
