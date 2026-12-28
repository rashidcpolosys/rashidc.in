'use client'

import Image from 'next/image'
import { useActionState, useEffect, useState } from 'react'
import ActionButton from '../ActionButton'
import { withErrorMessage } from '../withErrorMessage'
import { publishPicture, removePicture } from './actions'
import { ACCEPTED_TYPES, fitForUpload } from './fitForUpload'

/** One picture on the site: choose a new one, check the preview, publish. */
const PictureCard = ({ slot, label, picture, isUploaded, hasOriginal, square = false }) => {
  const [chosen, setChosen] = useState(null)
  const [unreadable, setUnreadable] = useState(false)
  const [state, publish, pending] = useActionState(withErrorMessage(publishPicture), null)

  // Publishing brings in a new `picture`, which ends the preview by itself.
  const preview = chosen?.replaces === picture?.src ? chosen : null
  const previewUrl = preview?.url
  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  const choose = async (event) => {
    const input = event.target
    const [file] = input.files
    if (!file) return

    setUnreadable(false)
    try {
      const upload = await fitForUpload(file)
      setChosen({ file: upload, url: URL.createObjectURL(upload), replaces: picture?.src })
    } catch {
      setChosen(null)
      setUnreadable(true)
    }
    input.value = '' // lets the same file be chosen again
  }

  const error = unreadable
    ? "This picture can't be opened. Choose a JPG, PNG or WebP file."
    : state?.error

  return (
    <li className='flex flex-col rounded-2xl p-4 ring-1 ring-inset ring-zinc-900/10 dark:ring-zinc-50/10'>
      {/* The same frame and crop as on the site */}
      <div
        className={`relative mb-4 overflow-hidden rounded-xl ${
          square
            ? 'mx-auto aspect-square w-full max-w-[240px] bg-gradient-to-t from-sky-400 via-sky-400 to-65%'
            : 'img-box aspect-video'
        }`}
      >
        {(preview || picture) && (
          <Image
            src={preview?.url ?? picture}
            alt=''
            fill
            sizes='(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw'
            className={`object-cover ${square ? 'object-top' : ''}`}
          />
        )}
      </div>

      <h2 className='text-sm font-medium'>{label}</h2>
      <p className='mb-3 text-sm text-zinc-500 dark:text-zinc-400'>
        {preview
          ? 'Preview, not published yet'
          : isUploaded
            ? 'Uploaded picture'
            : hasOriginal
              ? 'Original picture'
              : 'No picture yet'}
      </p>

      <div aria-live='polite' className='text-sm'>
        {error && <p className='mb-3 text-red-600 dark:text-red-400'>{error}</p>}
        {!error && !preview && isUploaded && state?.ok && (
          <p className='mb-3 text-emerald-700 dark:text-emerald-400'>
            Published. <a href='/' target='_blank' className='underline'>See the site</a>
          </p>
        )}
      </div>

      <div className='mt-auto flex flex-wrap gap-2'>
        {preview ? (
          <>
            <form
              action={(formData) => {
                formData.set('file', preview.file)
                publish(formData)
              }}
            >
              <input type='hidden' name='id' value={slot} />
              <button type='submit' disabled={pending} className='btn btn-primary disabled:opacity-60'>
                {pending ? 'Publishing...' : 'Publish'}
              </button>
            </form>
            <button
              type='button'
              disabled={pending}
              onClick={() => setChosen(null)}
              className='btn btn-outline disabled:opacity-60'
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <label className='btn btn-outline relative cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-sky-400'>
              Choose picture
              <span className='sr-only'> for {label}</span>
              <input type='file' accept={ACCEPTED_TYPES.join()} onChange={choose} className='sr-only' />
            </label>
            {isUploaded && (
              <ActionButton
                action={removePicture}
                fields={{ id: slot }}
                label={hasOriginal ? 'Use original' : 'Remove'}
                question={
                  hasOriginal ? `Go back to the original picture for ${label}?` : `Remove the picture for ${label}?`
                }
              />
            )}
          </>
        )}
      </div>
    </li>
  )
}

export default PictureCard
