import { headers } from 'next/headers'
import { SITE_URL } from '@/data/site'
import { requireAdmin } from '@/lib/server/admin'
import { signOut } from '../actions'
import AdminNav from './AdminNav'

export default async function PanelLayout({ children }) {
  const admin = await requireAdmin()
  const liveHost = new URL(SITE_URL).host
  const isLiveSite = (await headers()).get('host') === liveHost

  return (
    <div className='container py-6 sm:py-10'>
      <header className='mb-8 space-y-5'>
        <div className='flex items-center justify-between gap-4'>
          <div className='min-w-0'>
            <p className='title-1'>Admin</p>
            <p className='truncate text-sm text-zinc-500 dark:text-zinc-400'>{admin.email}</p>
          </div>
          <form action={signOut}>
            <button type='submit' className='btn btn-outline'>Log out</button>
          </form>
        </div>

        <AdminNav />

        {!isLiveSite && (
          <p className='rounded-xl bg-amber-400/15 px-4 py-3 text-sm text-amber-800 dark:text-amber-200'>
            This is not the live site. Changes are saved to the same database, but visitors may
            wait up to a day to see them. To update the site at once, use {liveHost}/admin.
          </p>
        )}
      </header>

      {children}
    </div>
  )
}
