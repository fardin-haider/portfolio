import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { flagship } from '@/lib/portfolio-data'
import { Section, SectionHeading, StatusBadge, Tag } from './primitives'

export function FlagshipProject() {
  return (
    <Section id="work">
      <SectionHeading
        id="work-title"
        label="Featured work"
        title="RD Invoice"
        description="My flagship build: a real tool for a real business, shipped and used every day."
      />
      <article className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col gap-6 p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={flagship.status} />
            <span className="font-mono text-xs text-muted-foreground">Full-stack web app · Solo build</span>
          </div>
          <p className="text-xl leading-relaxed text-pretty">{flagship.summary}</p>
          <ul className="flex flex-col gap-3">
            {flagship.features.map((feature) => (
              <li key={feature} className="flex gap-3 leading-relaxed text-muted-foreground">
                <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a
              href={flagship.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Try the live demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <Link
              href="/work/rd-invoice"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Read the case study
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 border-t border-border bg-background/50 p-6 md:p-10 lg:border-l lg:border-t-0">
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-sm text-primary">How it was built</h3>
            <p className="leading-relaxed text-muted-foreground text-pretty">{flagship.process}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-sm text-primary">Stack</h3>
            <ul className="flex flex-wrap gap-2">
              {flagship.stack.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid grid-cols-2 gap-4 border-t border-border pt-6">
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-muted-foreground">Automated tests</dt>
              <dd className="font-mono text-2xl font-medium">170+</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-muted-foreground">Build phases</dt>
              <dd className="font-mono text-2xl font-medium">4</dd>
            </div>
          </dl>
        </div>
      </article>
    </Section>
  )
}
