import 'server-only'
import { S3Client } from '@aws-sdk/client-s3'

let client

/** Own variable names, so they can't clash with the AWS_* names a host sets itself. */
export function getStorage() {
  const {
    STORAGE_ENDPOINT: endpoint,
    STORAGE_REGION: region,
    STORAGE_ACCESS_KEY_ID: accessKeyId,
    STORAGE_SECRET_ACCESS_KEY: secretAccessKey,
    STORAGE_BUCKET: bucket,
  } = process.env
  if (!endpoint || !region || !accessKeyId || !secretAccessKey || !bucket) {
    throw new Error('Storage settings are not complete')
  }

  client ??= new S3Client({
    endpoint,
    region,
    credentials: { accessKeyId, secretAccessKey },
    forcePathStyle: true, // Neon storage has no per-bucket hostnames
    requestChecksumCalculation: 'WHEN_REQUIRED',
  })
  return { client, bucket }
}
