import 'server-only'
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'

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

export async function putObject(key, body, contentType) {
  const { client, bucket } = getStorage()
  await client.send(
    new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: contentType })
  )
}

/** The file's bytes, or null if there is no such file. */
export async function getObject(key) {
  const { client, bucket } = getStorage()
  try {
    const { Body } = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }))
    return await Body.transformToByteArray()
  } catch (error) {
    if (error.name === 'NoSuchKey') return null
    throw error
  }
}

export async function deleteObject(key) {
  const { client, bucket } = getStorage()
  await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }))
}
