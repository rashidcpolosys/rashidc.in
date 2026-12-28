'use client'

import { useActionState } from 'react'
import { signIn } from '../actions'

const LoginForm = () => {
  const [state, action, pending] = useActionState(signIn, null)

  return (
    <form action={action} className='space-y-4'>
      <div>
        <label htmlFor='email' className='label'>Email</label>
        <input id='email' name='email' type='email' autoComplete='username' required className='text-field' />
      </div>
      <div>
        <label htmlFor='password' className='label'>Password</label>
        <input
          id='password'
          name='password'
          type='password'
          autoComplete='current-password'
          required
          className='text-field'
        />
      </div>
      <p role='alert' className='min-h-5 text-sm text-red-600 dark:text-red-400'>
        {state?.error}
      </p>
      <button type='submit' disabled={pending} className='btn btn-primary disabled:opacity-60'>
        {pending ? 'Logging in...' : 'Log in'}
      </button>
    </form>
  )
}

export default LoginForm
