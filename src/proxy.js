import { NextResponse } from 'next/server'
import { getAuth } from '@/lib/server/auth'

/**
 * Early redirect to the login page, and session refresh. The real check is
 * requireAdmin(), which every admin page and action runs itself.
 */
export default function proxy(request) {
  const auth = getAuth()
  // Actions send their own redirect. One from here would look like a failed request to the page.
  if (!auth || request.method === 'POST') return NextResponse.next()
  return auth.middleware({ loginUrl: '/admin/login' })(request)
}

export const config = { matcher: ['/admin', '/admin/:path*'] }
