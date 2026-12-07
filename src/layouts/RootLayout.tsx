import { Outlet } from 'react-router'
import { siteConfig } from '@/config/site'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function RootLayout() {
  return (
    <div className="site-shell flex min-h-svh flex-col">
      <a className="skip-link" href="#main-content">
        {siteConfig.skipLabel}
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
