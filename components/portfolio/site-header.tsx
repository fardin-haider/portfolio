'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/lib/portfolio-data'

const navItems = [
  { href: '/#about', label: 'About' },
  { href: '/#work', label: 'Work' },
  { href: '/#automations', label: 'Automations' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
]

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', closeOnDesktop)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', closeOnDesktop)
    }
  }, [isMenuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
          <a href="/#top" className="flex items-center gap-2 font-mono text-sm font-medium">
            <span className="flex size-7 items-center justify-center rounded-md bg-primary text-xs text-primary-foreground">
              FH
            </span>
            <span>{profile.name}</span>
          </a>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 whitespace-nowrap text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            className="relative z-50 flex size-11 shrink-0 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-primary-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
            <span
              aria-hidden="true"
              className={`absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                isMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-3'
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                isMenuOpen ? 'scale-x-0 opacity-0' : ''
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                isMenuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-3'
              }`}
            />
          </button>
        </div>
      </header>
      <div
        className={`fixed inset-0 top-16 z-40 overflow-hidden bg-background/70 transition-opacity duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${
          isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        onClick={() => setIsMenuOpen(false)}
      >
        <nav
          id="mobile-primary-navigation"
          aria-label="Mobile primary"
          className={`absolute right-0 top-0 h-full w-[min(20rem,85vw)] border-l border-border bg-background p-5 shadow-2xl transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-lg px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
