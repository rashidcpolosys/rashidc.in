import 'server-only'
import { neon } from '@neondatabase/serverless'

let sql

/** Tagged-template queries: getSql()`SELECT ... WHERE id = ${id}` is parameterised. */
export function getSql() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set')
  sql ??= neon(process.env.DATABASE_URL)
  return sql
}
