import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import Image from 'next/image'
import { profile } from '@/lib/portfolio-data'
import { InvoiceShowcase } from './invoice-showcase'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24 lg:grid-cols-[1.2fr_1fr]">
        <div className="flex min-w-0 flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex items-center gap-4">
            <Image
              src="/images/fardin-haider.webp"
              alt="Portrait of Fardin Haider"
              width={112}
              height={112}
              priority
              className="size-20 shrink-0 rounded-full border-2 border-primary/40 object-cover object-[center_24%] shadow-lg shadow-primary/10 md:size-24"
            />
            <div className="flex min-w-0 flex-col gap-2 font-mono text-xs text-muted-foreground sm:text-sm">
              <span className="font-sans text-base font-medium text-foreground">{profile.name}</span>
              <span>{profile.role}</span>
              <span className="flex items-center gap-1">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <h1 id="hero-title" className="text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
              {profile.headline}
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">{profile.intro}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              See selected work
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={profile.links.rdInvoice}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary"
            >
              Try the invoice demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="/work/rd-invoice"
              className="inline-flex items-center gap-2 rounded-lg px-2 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Read the case study
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
        <InvoiceShowcase />
      </div>
    </section>
  )
}
