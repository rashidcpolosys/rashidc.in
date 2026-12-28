'use client'

import { usePathname } from 'next/navigation'
import SmoothScroll from './SmoothScroll'

/** Header, footer and smooth scrolling for the public site; /admin gets a plain page. */
const SiteChrome = ({ header, footer, children }) => {
  const pathname = usePathname()
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return children

  return (
    <SmoothScroll>
      {header}
      {children}
      {footer}
    </SmoothScroll>
  )
}

export default SiteChrome
