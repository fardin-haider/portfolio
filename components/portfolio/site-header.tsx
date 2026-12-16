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
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="/#top" className="flex items-center gap-2 font-mono text-sm font-medium">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-xs text-primary-foreground">
            FH
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <nav aria-label="Primary" className="overflow-x-auto">
          <ul className="flex items-center gap-1 text-sm">
            {navItems.map((item) => (
              <li
                key={item.href}
                className={item.label === 'About' || item.label === 'Automations' ? 'hidden md:block' : undefined}
              >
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
      </div>
    </header>
  )
}
