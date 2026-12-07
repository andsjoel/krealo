import { Container } from '@/components/common/Container'
import { siteConfig } from '@/config/site'

export function SiteFooter() {
  return (
    <footer>
      <Container className="site-footer flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}
        </span>
        <span>{siteConfig.studioLabel}</span>
      </Container>
    </footer>
  )
}
