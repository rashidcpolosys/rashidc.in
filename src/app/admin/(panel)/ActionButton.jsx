'use client'

import { useActionState } from 'react'
import { withErrorMessage } from './withErrorMessage'

/**
 * One button that runs a server action with `fields`, and says so if it fails.
 * `about` names the item for screen readers when the same button is on every row.
 */
const ActionButton = ({ action, fields = {}, label, about, question }) => {
  const [state, run, pending] = useActionState(withErrorMessage(action), null)

  return (
    <form
      action={run}
      onSubmit={(event) => {
        if (question && !window.confirm(question)) event.preventDefault()
      }}
    >
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type='hidden' name={name} value={String(value)} />
      ))}
      <button type='submit' disabled={pending} className='btn btn-outline disabled:opacity-60'>
        {pending ? 'Working...' : label}
        {about && <span className='sr-only'> {about}</span>}
      </button>
      {state?.error && (
        <p role='alert' className='mt-2 text-sm text-red-600 dark:text-red-400'>{state.error}</p>
      )}
    </form>
  )
}

export default ActionButton
