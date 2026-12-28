import { requireAdmin } from '@/lib/server/admin'
import { getHealth } from '@/lib/server/health'

export default async function StatusPage() {
  await requireAdmin()
  const health = await getHealth()

  return (
    <main>
      <h1 className='headline-2 mb-5'>System status</h1>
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
