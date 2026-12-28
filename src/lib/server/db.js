import 'server-only'
import { neon } from '@neondatabase/serverless'

let sql

/** Tagged-template queries: getSql()`SELECT ... WHERE id = ${id}` is parameterised. */
export function getSql() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set')
  // Queries travel over fetch, and Next.js may answer a fetch from its cache during a build.
  sql ??= neon(process.env.DATABASE_URL, { fetchOptions: { cache: 'no-store' } })
  return sql
}
