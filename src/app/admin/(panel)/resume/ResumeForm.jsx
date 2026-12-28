'use client'

import { useActionState, useState } from 'react'
import { MAX_UPLOAD_BYTES } from '../../upload'
import { withErrorMessage } from '../withErrorMessage'
import { publishResume } from './actions'

const ResumeForm = () => {
  const [isTooBig, setIsTooBig] = useState(false)
  const [state, publish, pending] = useActionState(withErrorMessage(publishResume), null)
  const error = isTooBig ? 'This file is over 4 MB. Save a smaller PDF.' : state?.error

  return (
    <form action={publish} className='max-w-xl'>
      <label htmlFor='file' className='label'>New resume (PDF, up to 4 MB)</label>
      <input
        id='file'
        name='file'
        type='file'
        accept='application/pdf'
        required
        onChange={(event) => setIsTooBig(event.target.files[0]?.size > MAX_UPLOAD_BYTES)}
        className='text-field file:mr-3 file:rounded-lg file:border-0 file:bg-zinc-900 file:px-3 file:py-1.5 file:text-sm file:text-zinc-50 dark:file:bg-zinc-50 dark:file:text-zinc-900'
      />
      <div aria-live='polite' className='my-3 min-h-5 text-sm'>
        {error && <p className='text-red-600 dark:text-red-400'>{error}</p>}
        {!error && state?.ok && (
          <p className='text-emerald-700 dark:text-emerald-400'>
            Published. <a href='/cv' target='_blank' className='underline'>See what visitors get</a>
          </p>
        )}
      </div>
      <button type='submit' disabled={pending || isTooBig} className='btn btn-primary disabled:opacity-60'>
        {pending ? 'Publishing...' : 'Publish resume'}
      </button>
    </form>
  )
}

export default ResumeForm
