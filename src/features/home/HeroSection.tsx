import { animate } from 'motion/mini'
import { useEffect, useRef } from 'react'
import { Container } from '@/components/common/Container'
import { Badge } from '@/components/ui/badge'
import { siteConfig } from '@/config/site'
import { homeContent } from './content'
import { HeroArtwork } from './HeroArtwork'

export function HeroSection() {
  const artwork = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (
      !artwork.current ||
      typeof artwork.current.animate !== 'function' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const animation = animate(
      artwork.current,
      { opacity: [0.75, 1], transform: ['scale(0.97)', 'scale(1)'] },
      { duration: 0.65, ease: 'easeOut' },
    )
    return () => animation.stop()
  }, [])

  return (
    <section
      aria-labelledby="home-title"
      className="hero flex flex-1 items-center"
    >
      <Container className="hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{siteConfig.studioLabel}</p>
          <h1 id="home-title" className="hero-title">
            {homeContent.heading}
          </h1>
          <p className="hero-description">{homeContent.description}</p>
          <Badge className="hero-status">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-current"
            />
            {homeContent.status}
          </Badge>
        </div>
        <div ref={artwork} className="hero-visual">
          <HeroArtwork />
        </div>
      </Container>
    </section>
  )
}
