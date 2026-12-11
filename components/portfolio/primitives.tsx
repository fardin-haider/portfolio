import type { Status } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const statusStyles: Record<Status, string> = {
  Live: 'bg-primary text-primary-foreground border-primary',
  'In progress': 'border-primary text-primary',
  Prototype: 'bg-secondary text-foreground border-border',
  Demo: 'border-dashed border-muted-foreground/50 text-muted-foreground',
  Academic: 'border-border text-muted-foreground',
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs',
        statusStyles[status],
      )}
    >
      {status === 'Live' && <span className="size-1.5 rounded-full bg-primary-foreground" aria-hidden="true" />}
      {status}
    </span>
  )
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-xs text-muted-foreground">
      {children}
    </span>
  )
}

export function SectionHeading({
  id,
  label,
  title,
  description,
}: {
  id: string
  label: string
  title: string
  description?: string
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-mono text-sm text-primary">{label}</p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      {description && <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">{description}</p>}
    </div>
  )
}

export function Section({
  id,
  children,
  className,
}: {
  id: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('scroll-mt-20 border-t border-border', className)}>
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:px-8 md:py-28">{children}</div>
    </section>
  )
}
