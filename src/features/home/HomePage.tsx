import { useState } from 'react'
import { flushSync } from 'react-dom'
import { BrandLogo } from '@/components/common/BrandLogo'
import { Container } from '@/components/common/Container'
import { BrandSymbol } from './BrandSymbol'
import { homeContent } from './content'

export function HomePage() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  function toggleTheme(trigger: HTMLButtonElement) {
    const root = document.documentElement
    if (
      !document.startViewTransition ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setTheme(nextTheme)
      return
    }
    if (root.classList.contains('brand-theme-wave')) return

    const bounds = trigger.getBoundingClientRect()
    const x = bounds.x + bounds.width / 2
    const y = bounds.y + bounds.height / 2
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    )

    root.classList.add('brand-theme-wave')
    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme))
    })
    void transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 850,
            easing: 'cubic-bezier(0.22, 0.72, 0.24, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(() => {})
    void transition.finished
      .finally(() => root.classList.remove('brand-theme-wave'))
      .catch(() => {})
  }

  return (
    <div
      className="landing min-h-screen bg-background text-foreground"
      data-theme={theme}
    >
      <header className="flex items-center">
        <Container>
          <h1>
            <BrandLogo linked={false} />
          </h1>
        </Container>
      </header>
      <main className="grid place-items-center py-4">
        <Container className="relative grid place-items-center">
          <BrandSymbol
            themeLabel={
              nextTheme === 'light' ? 'Ativar tema claro' : 'Ativar tema escuro'
            }
            onThemeToggle={toggleTheme}
          />
        </Container>
      </main>
      <footer className="flex items-start">
        <Container className="border-t border-border pt-4">
          <p
            lang="en"
            className="text-caption tracking-wide text-muted-foreground"
          >
            {homeContent.signature}
          </p>
        </Container>
      </footer>
    </div>
  )
}
