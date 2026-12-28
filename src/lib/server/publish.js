import 'server-only'
import { revalidatePath } from 'next/cache'

/** Rebuilds every public page at its next visit: home, projects, pop-ups, share pictures, sitemap. */
export const refreshSite = () => revalidatePath('/', 'layout')

/** Logs the reason on the server; the admin gets a plain message. */
export function failed(what, error) {
  console.error(`[admin] ${what} failed:`, error.message)
  return { error: 'That did not work. Try again.' }
}
