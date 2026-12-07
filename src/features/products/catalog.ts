export type ProductStatus =
  'planned' | 'development' | 'beta' | 'available' | 'archived'

export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  category: string
  status: ProductStatus
  published: boolean
  featured: boolean
  websiteUrl?: string
  appUrl?: string
  logo?: string
  coverImage?: string
  theme?: { primary: string; background: string; foreground: string }
}

export const products: readonly Product[] = [
  {
    id: 'kune',
    slug: 'kune',
    name: 'Kune',
    tagline: 'A vida é melhor juntos.',
    description:
      'Uma experiência digital para organização doméstica e convivência compartilhada.',
    category: 'Organização e comunidade',
    status: 'development',
    published: false,
    featured: true,
  },
]

export function getPublishedProducts(catalog: readonly Product[] = products) {
  return catalog.filter(
    ({ published, status }) => published && status !== 'archived',
  )
}

export function getExternalUrl(value?: string) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password)
      return url.href
  } catch {
    return undefined
  }
}
