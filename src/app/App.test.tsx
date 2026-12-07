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
  it('apresenta o conteúdo, a marca e os pontos de referência', () => {
    renderSite()
    expect(screen.getByRole('banner')).toBeVisible()
    expect(screen.getByRole('main')).toBeVisible()
    expect(screen.getByRole('contentinfo')).toHaveTextContent(
      String(new Date().getFullYear()),
    )
    expect(screen.getByRole('link', { name: 'krealo.' })).toHaveAttribute(
      'href',
      '/',
    )
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Ideias que ganham vida.',
      }),
    ).toBeVisible()
    expect(
      screen.getByText(
        'Criamos experiências digitais que transformam necessidades reais em novas possibilidades.',
      ),
    ).toBeVisible()
    expect(screen.getByText('Em desenvolvimento.')).toBeVisible()
    expect(screen.queryByText('Kune')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'Produtos' }),
    ).not.toBeInTheDocument()
  })

  it('oferece o atalho de teclado para o conteúdo', async () => {
    renderSite()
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
    expect(
      screen.getByRole('heading', { name: 'Ideias que ganham vida.' }),
    ).toBeVisible()
  })

  it('alterna e persiste os temas', async () => {
    renderSite()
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
    renderSite()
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
