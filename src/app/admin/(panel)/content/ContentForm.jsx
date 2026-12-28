'use client'

import {
  createContext,
  startTransition,
  use,
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import { withErrorMessage } from '../withErrorMessage'
import { useLeaveWarning } from './useLeaveWarning'

const Errors = createContext({})

/** An input, or another control given as `as`, with its label and a hint or error below. */
export const Field = ({ as: Control = 'input', name, label, hint, ...props }) => {
  const id = useId()
  const error = use(Errors)[name]
  const note = error ?? hint

  return (
    <div>
      <label htmlFor={id} className='label'>{label}</label>
      <Control
        id={id}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={note && `${id}-note`}
        className='text-field min-h-11 aria-[invalid=true]:ring-red-500'
        {...props}
      />
      {note && (
        <p
          id={`${id}-note`}
          className={`mt-1.5 text-sm ${
            error ? 'text-red-600 dark:text-red-400' : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          {note}
        </p>
      )}
    </div>
  )
}

/** Grows with its text in browsers that can do that. */
const TextArea = (props) => (
  <textarea {...props} className={`${props.className} min-h-24 resize-y [field-sizing:content]`} />
)

export const LongField = (props) => <Field as={TextArea} {...props} />

/** One entry per line. A blank line between long entries keeps them easy to tell apart. */
export const LinesField = ({ lines = [], isLong = false, ...props }) => (
  <Field as={TextArea} defaultValue={lines.join(isLong ? '\n\n' : '\n')} {...props} />
)

export const Checkbox = ({ label, ...props }) => (
  <label className='flex min-h-11 cursor-pointer items-center gap-3 text-sm'>
    <input type='checkbox' className='h-5 w-5 shrink-0 accent-sky-500' {...props} />
    {label}
  </label>
)

/**
 * The form around the fields of one item; without an `item` it adds a new one.
 * Typed text stays in place whatever the answer is, even if the login has ended.
 *
 * `href` is where the item is on the site. `question` may return something to
 * ask before sending.
 */
export const ContentForm = ({ action, item, addLabel, href, question, children }) => {
  const form = useRef(null)
  const [isChanged, setIsChanged] = useState(false)
  // Each answer keeps the version of the text on screen, which is not always the newest one saved.
  const [state, send, pending] = useActionState(
    async (previous, formData) => {
      const answer = await withErrorMessage(action)(previous, formData)
      if (answer.ok) setIsChanged(false)
      return { version: previous.version, ...answer }
    },
    { version: item?.version }
  )
  useLeaveWarning(isChanged)

  useEffect(() => {
    if (state.errors) form.current.querySelector('[aria-invalid=true]')?.focus()
  }, [state])

  const submit = (event) => {
    event.preventDefault() // otherwise React empties the fields afterwards
    const formData = new FormData(event.currentTarget)
    const ask = question?.(formData)
    if (ask && !window.confirm(ask)) return
    startTransition(() => send(formData))
  }

  const label = !item ? addLabel : item.visible ? 'Publish' : 'Save'

  return (
    <form
      ref={form}
      action={send}
      onSubmit={submit}
      onInput={() => setIsChanged(true)}
      noValidate // the server checks everything and answers per field
    >
      {item && (
        <>
          <input type='hidden' name='id' value={item.id} />
          <input type='hidden' name='version' value={state.version} />
        </>
      )}

      <fieldset disabled={pending} className='min-w-0 space-y-5'>
        <Errors value={state.errors ?? {}}>{children}</Errors>
      </fieldset>

      <div className='publish-bar sticky bottom-0 z-10 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-zinc-900/10 bg-zinc-100 py-3 dark:border-zinc-50/10 dark:bg-zinc-900'>
        <button type='submit' disabled={pending} className='btn btn-primary disabled:opacity-60'>
          {pending ? 'Saving...' : label}
        </button>
        <div aria-live='polite' className='min-w-0 flex-1 basis-48 text-sm text-red-600 dark:text-red-400'>
          {pending ? null : state.loginExpired ? (
            <p>
              Your login has ended.{' '}
              <a href='/admin/login' target='_blank' className='underline'>Log in again in a new tab</a>,
              then press {label} here. Your text stays.
            </p>
          ) : state.errors ? (
            <p>Not saved yet. Check the fields marked in red.</p>
          ) : state.error ? (
            <p>{state.error}</p>
          ) : isChanged ? (
            <p className='text-zinc-500 dark:text-zinc-400'>Not saved yet.</p>
          ) : state.ok ? (
            <p className='text-emerald-700 dark:text-emerald-400'>
              {item.visible ? (
                <>
                  Published. <a href={href} target='_blank' className='underline'>See it on the site</a>
                </>
              ) : (
                'Saved. Visitors do not see it yet.'
              )}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  )
}
