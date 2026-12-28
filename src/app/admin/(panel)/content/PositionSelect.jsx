'use client'

import { startTransition, useActionState, useOptimistic } from 'react'
import { withErrorMessage } from '../withErrorMessage'
import { moveItem } from './actions'

/** Shows the place of an item in its list. Choosing another number moves it there. */
const PositionSelect = ({ id, position, count, label }) => {
  const [state, move, pending] = useActionState(withErrorMessage(moveItem), null)
  const [shown, setShown] = useOptimistic(position)

  const choose = (event) => {
    const formData = new FormData()
    formData.set('id', id)
    formData.set('position', event.target.value)
    startTransition(() => {
      setShown(event.target.value)
      move(formData)
    })
  }

  return (
    <div>
      <select
        aria-label={`Position of ${label}`}
        value={shown}
        onChange={choose}
        disabled={pending}
        className='btn btn-outline cursor-pointer disabled:opacity-60'
      >
        {Array.from({ length: count }, (_, index) => (
          <option key={index} value={index + 1}>{index + 1}</option>
        ))}
      </select>
      {state?.error && (
        <p role='alert' className='mt-2 text-sm text-red-600 dark:text-red-400'>{state.error}</p>
      )}
    </div>
  )
}

export default PositionSelect
