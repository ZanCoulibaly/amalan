import { useEffect, useState } from 'react'

const KEY = 'amalan-theme'
const initial = () => {
  try { const t = localStorage.getItem(KEY); if (t === 'light' || t === 'dark') return t } catch { /* stockage indisponible */ }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/* Bouton mode jour / nuit */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(initial)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(KEY, theme) } catch { /* stockage indisponible */ }
  }, [theme])

  const dark = theme === 'dark'
  return (
    <button type="button" className="theme" onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Passer en mode jour' : 'Passer en mode nuit'} title={dark ? 'Mode jour' : 'Mode nuit'}>
      {dark ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" /></svg>
      )}
    </button>
  )
}
