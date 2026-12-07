import { ProductSection } from '@/features/products/ProductSection'
import { HeroSection } from './HeroSection'
import { homeContent } from './content'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductSection heading={homeContent.productsHeading} />
    </>
  )
}
