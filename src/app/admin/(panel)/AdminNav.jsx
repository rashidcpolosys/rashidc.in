'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const pages = [
  { href: '/admin', label: 'Status' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/experience', label: 'Experience' },
  { href: '/admin/pictures', label: 'Pictures' },
  { href: '/admin/resume', label: 'Resume' },
]

const AdminNav = () => {
  const pathname = usePathname()

  return (
    <nav aria-label='Admin' className='flex flex-wrap gap-2'>
      {pages.map(({ href, label }) => {
        const isCurrent = pathname === href || (href !== '/admin' && pathname.startsWith(`${href}/`))
        return (
          <Link
            key={href}
            href={href}
            prefetch={false} // every admin page reads the database
            aria-current={isCurrent ? 'page' : undefined}
            className={`btn ${
              isCurrent
                ? 'min-h-11 bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900'
                : 'btn-outline'
            }`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

export default AdminNav
