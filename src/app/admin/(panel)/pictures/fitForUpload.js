import { MAX_UPLOAD_BYTES } from '../../upload'

export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

/**
 * Returns the picture as it is, or a smaller copy if it is too large to send
 * (most phone photos are). Throws if the browser can't open the file.
 */
export async function fitForUpload(file) {
  const bitmap = await createImageBitmap(file)
  try {
    if (ACCEPTED_TYPES.includes(file.type) && file.size <= MAX_UPLOAD_BYTES) return file

    // WebP keeps transparency. Safari can't write it and makes a much larger
    // PNG instead, which is why smaller sizes are tried as well.
    const type = file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp'
    for (const longestSide of [2400, 1600, 1200]) {
      const scale = Math.min(1, longestSide / Math.max(bitmap.width, bitmap.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(bitmap.width * scale)
      canvas.height = Math.round(bitmap.height * scale)
      canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)

      const copy = await new Promise((resolve) => canvas.toBlob(resolve, type, 0.92))
      if (copy && copy.size <= MAX_UPLOAD_BYTES) return new File([copy], file.name, { type: copy.type })
    }
    throw new Error('Still too large')
  } finally {
    bitmap.close()
  }
}
