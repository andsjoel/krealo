import { Monitor, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

const options = [
  { value: 'system', label: 'Sistema', icon: Monitor },
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Escuro', icon: Moon },
] as const

type Theme = (typeof options)[number]['value']
const storageKey = 'krealo-theme'
const systemQuery = '(prefers-color-scheme: light)'

function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // Private or restricted contexts can disable storage.
  }
  return 'system'
}

export function ThemeToggle() {
  const [preference, setPreference] = useState(readTheme)
  const optionIndex = options.findIndex(({ value }) => value === preference)
  const { label, icon: Icon } = options[optionIndex]
  const next = options[(optionIndex + 1) % options.length]

  useEffect(() => {
    const system = window.matchMedia(systemQuery)
    function applyTheme() {
      const theme =
        preference === 'system'
          ? system.matches
            ? 'light'
            : 'dark'
          : preference
      document.documentElement.dataset.theme = theme
      document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute('content', theme === 'light' ? '#fafafa' : '#101012')
    }
    applyTheme()
    system.addEventListener('change', applyTheme)
    return () => system.removeEventListener('change', applyTheme)
  }, [preference])

  function changeTheme() {
    setPreference(next.value)
    try {
      localStorage.setItem(storageKey, next.value)
    } catch {
      // The preference still applies to the current page.
    }
  }

  return (
    <Button
      aria-label={`Tema: ${label}. Ativar tema ${next.label.toLowerCase()}`}
      title={`Tema: ${label}`}
      onClick={changeTheme}
      className="theme-toggle"
    >
      <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
      <span>{label}</span>
    </Button>
  )
}
