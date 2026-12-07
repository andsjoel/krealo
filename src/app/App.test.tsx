import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { App } from './App'

function renderSite(path = '/') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('site institucional', () => {
  it('apresenta a marca, o simbolo e a assinatura', () => {
    document.documentElement.dataset.theme = 'light'
    renderSite()

    const banner = screen.getByRole('banner')
    const main = screen.getByRole('main')
    const footer = screen.getByRole('contentinfo')

    expect(
      screen.getByRole('heading', { level: 1, name: 'krealo.' }),
    ).toBeVisible()
    expect(banner.textContent).toBe('krealo.')
    expect(main.textContent).toBe('')
    expect(main.querySelector('svg')).toBeVisible()
    expect(footer.textContent).toBe('origin: web & design')
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Ativar tema claro' }),
    ).toBeVisible()
    expect(main.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark')
  })

  it('alterna o tema da landing pelo ponto central', async () => {
    renderSite()
    await userEvent.tab()
    expect(
      screen.getByRole('button', { name: 'Ativar tema claro' }),
    ).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    expect(screen.getByRole('main').closest('[data-theme]')).toHaveAttribute(
      'data-theme',
      'light',
    )
    await userEvent.click(
      screen.getByRole('button', { name: 'Ativar tema escuro' }),
    )
    expect(screen.getByRole('main').closest('[data-theme]')).toHaveAttribute(
      'data-theme',
      'dark',
    )
  })

  it('oferece o atalho de teclado para o conteúdo', async () => {
    renderSite('/desconhecida')
    await userEvent.tab()
    expect(
      screen.getByRole('link', { name: 'Ir para o conteúdo' }),
    ).toHaveFocus()
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
  })

  it('permite voltar ao início a partir de uma rota desconhecida', async () => {
    renderSite('/kune')
    expect(
      screen.getByRole('heading', { name: 'Página não encontrada' }),
    ).toBeVisible()
    await userEvent.click(
      screen.getByRole('link', { name: 'Voltar ao início' }),
    )
    expect(screen.getByRole('heading', { name: 'krealo.' })).toBeVisible()
  })

  it('alterna e persiste os temas', async () => {
    renderSite('/desconhecida')
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    await userEvent.click(
      screen.getByRole('button', { name: /tema: sistema/i }),
    )
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(localStorage.getItem('krealo-theme')).toBe('light')
    await userEvent.click(screen.getByRole('button', { name: /tema: claro/i }))
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    await userEvent.click(screen.getByRole('button', { name: /tema: escuro/i }))
    expect(screen.getByRole('button', { name: /tema: sistema/i })).toBeVisible()
  })

  it('acompanha mudanças de preferência do sistema', () => {
    const preference = {
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }
    vi.stubGlobal('matchMedia', () => preference)
    renderSite('/desconhecida')
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    preference.matches = false
    const [, listener] = preference.addEventListener.mock.calls[0] as [
      string,
      () => void,
    ]
    listener()
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  })
})
