import { useEffect, useState } from 'react'
import { Menu, X, MoonStar, SunMedium } from 'lucide-react'

const NAV = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#categories', label: 'Catégories' },
  { href: '#carte', label: 'Carte' },
  { href: '#contact', label: 'Contact' },
]

function getInitialTheme() {
  if (typeof window === 'undefined') return true
  const stored = localStorage.getItem('theme')
  if (stored === 'dark') return true
  if (stored === 'light') return false
  // fallback: préfère le système ou la classe déjà présente
  return (
    document.documentElement.classList.contains('dark') ||
    window.matchMedia?.('(prefers-color-scheme: dark)').matches
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(getInitialTheme)

  // applique la classe 'dark' + persiste la préférence
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  const toggleTheme = () => setDark(d => !d)

  return (
    <header className="sticky top-0 z-50 backdrop-blur
      supports-[backdrop-filter]:bg-white/40 bg-white/30
      dark:supports-[backdrop-filter]:bg-black/40 dark:bg-black/30
      border-b border-slate-200 dark:border-base-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#accueil" className="font-semibold text-lg tracking-tight">
          Chill<span className="text-slate-500 dark:text-base-mute">Map</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}
               className="relative text-slate-600 dark:text-base-mute hover:text-slate-900 dark:hover:text-white transition">
              <span className="after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0
                               after:bg-gradient-to-r after:from-indigo-500 after:to-fuchsia-500
                               hover:after:w-full after:transition-all">
                {n.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggleTheme}
                  className="hidden sm:inline-flex btn-ghost"
                  aria-label="Basculer le thème">
            {dark ? <SunMedium className="w-4 h-4"/> : <MoonStar className="w-4 h-4"/>}
          </button>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-base-border">
          <div className="px-4 py-3 space-y-2">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}
                 onClick={() => setOpen(false)}
                 className="block text-slate-600 dark:text-base-mute hover:text-slate-900 dark:hover:text-white">
                {n.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
