import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { Contact } from '@/components/portfolio/contact'
import { SiteHeader } from '@/components/portfolio/site-header'
import { flagship } from '@/lib/portfolio-data'

export const metadata: Metadata = {
  title: 'RD Invoice Case Study | Fardin Haider',
  description:
    'How I built RD Invoice, a full-stack invoicing app now used daily by RD Store, including its features, stack and development process.',
}

export default function RDInvoiceCaseStudy() {
  return (
    <>
      <SiteHeader />
      <main>
        <article className="mx-auto flex max-w-4xl flex-col gap-12 px-5 py-12 md:gap-16 md:px-8 md:py-20">
          <Link
            href="/#work"
            className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to selected work
          </Link>

          <header className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3 font-mono text-sm text-muted-foreground">
              <span className="rounded-full border border-primary bg-primary px-2.5 py-0.5 text-primary-foreground">
                {flagship.status}
              </span>
              <span>Full-stack web app · Solo build</span>
            </div>
            <div className="flex flex-col gap-4">
              <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">RD Invoice</h1>
              <p className="max-w-3xl text-xl leading-relaxed text-muted-foreground text-pretty">
                An invoicing and sales-tracking app for RD Store, replacing Invoice Ninja and spreadsheet-based
                bookkeeping. It is live and used daily.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={flagship.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Try the guest demo
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </header>

          <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10">
            <Image
              src="/images/rd-invoice-dashboard.png"
              alt="RD Invoice dashboard with sales, payment and monthly revenue summaries"
              width={1440}
              height={900}
              priority
              className="h-auto w-full"
            />
            <figcaption className="border-t border-border px-4 py-3 font-mono text-xs text-muted-foreground">
              Product dashboard · Guest demo available without sign-up
            </figcaption>
          </figure>

          <section aria-labelledby="problem-title" className="grid gap-4 border-t border-border pt-8 md:grid-cols-[1fr_2fr]">
            <h2 id="problem-title" className="text-2xl font-semibold tracking-tight">
              The problem
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              RD Store had outgrown spreadsheets and Invoice Ninja for tracking sales and costs. I built a focused
              system around the store&apos;s invoicing, payments and local payment methods instead of adapting a
              generic workflow.
            </p>
          </section>

          <section aria-labelledby="solution-title" className="grid gap-4 border-t border-border pt-8 md:grid-cols-[1fr_2fr]">
            <h2 id="solution-title" className="text-2xl font-semibold tracking-tight">
              What it does
            </h2>
            <ul className="flex flex-col gap-4">
              {flagship.features.map((feature) => (
                <li key={feature} className="flex gap-3 leading-relaxed text-muted-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="process-title" className="grid gap-4 border-t border-border pt-8 md:grid-cols-[1fr_2fr]">
            <h2 id="process-title" className="text-2xl font-semibold tracking-tight">
              My role & process
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">{flagship.process}</p>
          </section>

          <section aria-labelledby="stack-title" className="grid gap-4 border-t border-border pt-8 md:grid-cols-[1fr_2fr]">
            <h2 id="stack-title" className="text-2xl font-semibold tracking-tight">
              Stack & verification
            </h2>
            <div className="flex flex-col gap-6">
              <ul className="flex flex-wrap gap-2">
                {flagship.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <dl className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-border bg-card p-5">
                  <dt className="text-sm text-muted-foreground">Automated tests</dt>
                  <dd className="mt-1 font-mono text-3xl font-medium">170+</dd>
                </div>
                <div className="rounded-xl border border-border bg-card p-5">
                  <dt className="text-sm text-muted-foreground">Planned build phases</dt>
                  <dd className="mt-1 font-mono text-3xl font-medium">4</dd>
                </div>
              </dl>
            </div>
          </section>

          <p className="border-t border-border pt-8 leading-relaxed text-muted-foreground">
            The app is in daily use at RD Store. The demo is separate from the store&apos;s working data and does not
            require an account.
          </p>
        </article>
      </main>
      <Contact />
    </>
  )
}
