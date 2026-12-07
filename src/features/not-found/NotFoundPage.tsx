import { useEffect } from 'react'
import { Link } from 'react-router'
import { Container } from '@/components/common/Container'
import { siteConfig } from '@/config/site'

export function NotFoundPage() {
  useEffect(() => {
    document.title = `Página não encontrada | ${siteConfig.name}`
    return () => {
      document.title = siteConfig.title
    }
  }, [])

  return (
    <Container className="my-auto py-24">
      <meta name="robots" content="noindex" />
      <h1 className="page-title">Página não encontrada</h1>
      <p className="mt-4 text-muted-foreground">
        O endereço que você procurou pode ter mudado.
      </p>
      <Link
        className="mt-6 inline-flex min-h-11 items-center rounded-md underline underline-offset-4"
        to={siteConfig.homePath}
      >
        Voltar ao início
      </Link>
    </Container>
  )
}
