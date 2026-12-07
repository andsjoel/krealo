import { describe, expect, it } from 'vitest'
import { getExternalUrl, getPublishedProducts, products } from './catalog'

describe('catálogo', () => {
  it('exibe apenas produtos publicados e ativos', () => {
    const product = products[0]
    const available = { ...product, id: 'released', published: true } as const
    const archived = {
      ...product,
      id: 'archived',
      published: true,
      status: 'archived',
    } as const
    expect(getPublishedProducts([product, archived, available])).toEqual([
      available,
    ])
    expect(getPublishedProducts()).toEqual([])
  })

  it('aceita apenas links HTTPS absolutos sem credenciais', () => {
    expect(getExternalUrl('https://example.com/app')).toBe(
      'https://example.com/app',
    )
    expect(getExternalUrl('http://example.com')).toBeUndefined()
    expect(getExternalUrl('/app')).toBeUndefined()
    expect(getExternalUrl('https://user:pass@example.com')).toBeUndefined()
  })
})
