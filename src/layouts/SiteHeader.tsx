import { BrandLogo } from '@/components/common/BrandLogo'
import { Container } from '@/components/common/Container'
import { ThemeToggle } from '@/components/navigation/ThemeToggle'

export function SiteHeader() {
  return (
    <header>
      <Container className="site-header flex items-center justify-between gap-4 border-b border-border">
        <BrandLogo />
        <ThemeToggle />
      </Container>
    </header>
  )
}
