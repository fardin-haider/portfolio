import Image from 'next/image'
import { ArrowUpRight, Lock } from 'lucide-react'
import { flagship } from '@/lib/portfolio-data'

export function InvoiceShowcase() {
  const host = flagship.url.replace(/^https?:\/\//, '')

  return (
    <figure className="flex min-w-0 flex-col gap-4 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      <a
        href={flagship.url}
        target="_blank"
        rel="noreferrer"
        className="group block overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/10 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-muted-foreground/30" />
            <span className="size-2.5 rounded-full bg-muted-foreground/30" />
            <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
            <Lock className="size-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{host}/dashboard</span>
          </div>
          <ArrowUpRight
            className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
        <Image
          src="/images/rd-invoice-dashboard.png"
          alt="RD Invoice dashboard showing total sales, net collected, outstanding and overdue balances in BDT, with a monthly revenue chart"
          width={1440}
          height={900}
          priority
          className="h-auto w-full"
        />
        <span className="sr-only">Open the {flagship.name} live demo in a new tab</span>
      </a>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          {flagship.name} · {flagship.status}
        </span>
        <span>{'Guest demo, no sign-up needed'}</span>
      </figcaption>
    </figure>
  )
}
