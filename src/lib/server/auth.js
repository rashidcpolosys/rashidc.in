import { createNeonAuth } from '@neon/auth/next/server'

let auth

/**
 * Returns null until the login settings exist. Created on first use, because
 * the library throws at import time (and breaks the build) without its secret.
 */
export function getAuth() {
  const baseUrl = process.env.NEON_AUTH_BASE_URL
  const secret = process.env.NEON_AUTH_COOKIE_SECRET
  if (!baseUrl || !secret || !process.env.ADMIN_EMAIL) return null

  auth ??= createNeonAuth({ baseUrl, cookies: { secret, sameSite: 'strict' } })
  return auth
}

export const isAdminEmail = (email) =>
  Boolean(process.env.ADMIN_EMAIL) &&
  email?.trim().toLowerCase() === process.env.ADMIN_EMAIL.trim().toLowerCase()
