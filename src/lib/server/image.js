import 'server-only'

const MAX_SIDE = 2400 // the widest place a picture is shown, on a high-density screen
const MAX_PIXELS = 60_000_000
const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

/** Judged by the content, because a file's name and type can say anything. */
const isJpgPngOrWebp = (bytes) =>
  bytes.toString('hex', 0, 3) === 'ffd8ff' ||
  bytes.subarray(0, 8).equals(PNG) ||
  (bytes.toString('latin1', 0, 4) === 'RIFF' && bytes.toString('latin1', 8, 12) === 'WEBP')

/**
 * Turns an upload into a web picture: upright, at most 2400px and saved as
 * WebP, which also drops camera details and location. `square` crops from the
 * top, so a portrait keeps the face. Throws if the file isn't a usable picture.
 */
export async function preparePicture(bytes, { square = false } = {}) {
  if (!isJpgPngOrWebp(bytes)) throw new Error('Not a JPG, PNG or WebP file')

  // Loaded only when needed: it is large, and the rest of the admin works without it.
  const { default: sharp } = await import('sharp')
  const source = sharp(bytes, { limitInputPixels: MAX_PIXELS })
  const { width, height } = (await source.metadata()).autoOrient
  const side = Math.min(width, height, MAX_SIDE)

  const { data, info } = await source
    .autoOrient()
    .resize(
      square
        ? { width: side, height: side, position: 'top' }
        : { width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true }
    )
    .webp({ quality: 90, smartSubsample: true })
    .toBuffer({ resolveWithObject: true })

  // The tiny blurred copy shown while the real picture loads.
  const blur = await sharp(data)
    .resize({ width: 8, height: 8, fit: 'inside' })
    .webp({ quality: 70 })
    .toBuffer({ resolveWithObject: true })

  return {
    bytes: data,
    width: info.width,
    height: info.height,
    blurDataURL: `data:image/webp;base64,${blur.data.toString('base64')}`,
    blurWidth: blur.info.width,
    blurHeight: blur.info.height,
  }
}
