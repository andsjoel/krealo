import { Container } from '@/components/common/Container'
import { Badge } from '@/components/ui/badge'
import {
  getExternalUrl,
  getPublishedProducts,
  type ProductStatus,
} from './catalog'

const labels: Record<ProductStatus, string> = {
  planned: 'Planejado',
  development: 'Em desenvolvimento',
  beta: 'Beta',
  available: 'Disponível',
  archived: 'Arquivado',
}

export function ProductSection({ heading }: { heading: string }) {
  const published = getPublishedProducts()
  if (published.length === 0) return null

  return (
    <section aria-labelledby="products-title">
      <Container className="border-t border-border py-16">
        <h2 id="products-title" className="page-title">
          {heading}
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {published.map((product) => {
            const websiteUrl = getExternalUrl(product.websiteUrl)
            const appUrl =
              product.status === 'available'
                ? getExternalUrl(product.appUrl)
                : undefined
            return (
              <li
                key={product.id}
                className="rounded-lg border border-border bg-surface p-6"
              >
                <Badge>{labels[product.status]}</Badge>
                <h3 className="mt-4 font-display text-2xl font-semibold">
                  {product.name}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {product.description}
                </p>
                {(websiteUrl || appUrl) && (
                  <div className="mt-4 flex flex-wrap gap-4">
                    {websiteUrl && (
                      <a
                        className="inline-flex min-h-11 items-center underline"
                        href={websiteUrl}
                      >
                        Conhecer {product.name}
                      </a>
                    )}
                    {appUrl && (
                      <a
                        className="inline-flex min-h-11 items-center underline"
                        href={appUrl}
                      >
                        Acessar {product.name}
                      </a>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
