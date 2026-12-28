import { requireAdmin } from '@/lib/server/admin'
import { getSql } from '@/lib/server/db'
import ActionButton from '../ActionButton'
import { deleteResume, makeResumeCurrent } from './actions'
import ResumeForm from './ResumeForm'

export const metadata = { title: 'Resume' }

const dubaiTime = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Dubai',
})

const formatSize = (bytes) =>
  bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`

export default async function ResumePage() {
  await requireAdmin()
  const resumes = await getSql()`
    SELECT id, filename, size_bytes, is_current, created_at FROM resumes
    ORDER BY created_at DESC, id DESC`

  return (
    <main>
      <h1 className='headline-2 mb-2'>Resume</h1>
      <p className='mb-6 max-w-[60ch] text-sm text-zinc-500 dark:text-zinc-400'>
        The Download CV button, /cv and /resume give visitors the current version. Older versions
        stay private.
      </p>

      <ResumeForm />

      <h2 className='title-1 mb-3 mt-10'>Versions</h2>
      {resumes.length === 0 ? (
        <p className='text-sm text-zinc-500 dark:text-zinc-400'>
          Nothing uploaded yet, so visitors get the resume that came with the site&apos;s code.
        </p>
      ) : (
        <ul className='max-w-3xl space-y-2'>
          {resumes.map(({ id, filename, size_bytes, is_current, created_at }) => (
            <li
              key={id}
              className='flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3 ring-1 ring-inset ring-zinc-900/10 dark:ring-zinc-50/10'
            >
              <div className='min-w-0 text-sm'>
                <p className='break-words'>{filename}</p>
                <p className='text-zinc-500 dark:text-zinc-400'>
                  {is_current && (
                    <span className='text-emerald-700 dark:text-emerald-400'>Current &middot; </span>
                  )}
                  {dubaiTime.format(created_at)} &middot; {formatSize(size_bytes)}
                </p>
              </div>
              <div className='flex flex-wrap gap-2'>
                <a href={`/admin/resume/${id}`} target='_blank' className='btn btn-outline'>View</a>
                {!is_current && (
                  <>
                    <ActionButton action={makeResumeCurrent} fields={{ id }} label='Make current' />
                    <ActionButton
                      action={deleteResume}
                      fields={{ id }}
                      label='Delete'
                      question={`Delete ${filename}? This can't be undone.`}
                    />
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
