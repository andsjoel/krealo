import { Link } from 'react-router'
import { siteConfig } from '@/config/site'

export function BrandLogo() {
  return (
    <Link
      className="wordmark inline-flex min-h-11 items-center"
      to={siteConfig.homePath}
    >
      {siteConfig.displayName}
    </Link>
  )
}
