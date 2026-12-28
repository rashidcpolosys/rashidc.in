// Runs any new files in db/migrations, in name order. Usage: npm run db:migrate
import { readdir, readFile } from 'node:fs/promises'
import { Client } from '@neondatabase/serverless'

const url = process.env.DATABASE_URL
if (!url) {
  console.error('DATABASE_URL is missing. Add it to .env.local first.')
  process.exit(1)
}

const folder = new URL('../db/migrations/', import.meta.url)
const client = new Client(url)
await client.connect()

try {
  await client.query(
    'CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())'
  )
  const { rows } = await client.query('SELECT name FROM schema_migrations')
  const applied = new Set(rows.map((row) => row.name))
  const pending = (await readdir(folder))
    .filter((name) => name.endsWith('.sql') && !applied.has(name))
    .sort()

  for (const name of pending) {
    // Each file applies completely or not at all.
    await client.query('BEGIN')
    try {
      await client.query(await readFile(new URL(name, folder), 'utf8'))
      await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [name])
      await client.query('COMMIT')
    } catch (error) {
      await client.query('ROLLBACK')
      throw new Error(`${name} failed: ${error.message}`)
    }
    console.log(`Applied ${name}`)
  }
  console.log(pending.length ? 'Database is ready.' : 'Nothing to apply; already up to date.')
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  await client.end()
}
