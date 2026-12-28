import { connection } from 'next/server'
import { requireAdmin } from '@/lib/server/admin'
import { getHealth } from '@/lib/server/health'
import { signOut } from './actions'

export default async function AdminPage() {
  await connection()
  const admin = await requireAdmin()
  const health = await getHealth()

  return (
    <main className='container py-10'>
      <div className='mb-8 flex flex-wrap items-center justify-between gap-4'>
        <div>
          <h1 className='headline-2'>Admin</h1>
          <p className='mt-1 text-sm text-zinc-500 dark:text-zinc-400'>{admin.email}</p>
        </div>
        <form action={signOut}>
          <button type='submit' className='btn btn-outline'>Log out</button>
        </form>
      </div>

      <h2 className='title-1 mb-3'>System status</h2>
      <ul className='max-w-md space-y-2'>
        {health.map(({ name, ok }) => (
          <li
            key={name}
            className='flex items-center justify-between rounded-xl bg-zinc-200 px-4 py-3 text-sm dark:bg-zinc-800'
          >
            {name}
            <span className={ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}>
              {ok ? 'Connected' : 'Not connected'}
            </span>
          </li>
        ))}
      </ul>
    </main>
  )
}
