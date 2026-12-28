import 'server-only'
import { ListObjectsV2Command } from '@aws-sdk/client-s3'
import { requireAdmin } from './admin'
import { getSql } from './db'
import { getStorage } from './storage'

const check = async (name, test) => {
  try {
    await test()
    return { name, ok: true }
  } catch (error) {
    // Details go to the server log only; they can contain host names.
    console.error(`[admin] ${name} check failed:`, error.message)
    return { name, ok: false }
  }
}

export async function getHealth() {
  await requireAdmin()

  return Promise.all([
    check('Database', () => getSql()`SELECT 1 FROM content_items LIMIT 1`),
    check('File storage', () => {
      const { client, bucket } = getStorage()
      return client.send(new ListObjectsV2Command({ Bucket: bucket, MaxKeys: 1 }))
    }),
  ])
}
