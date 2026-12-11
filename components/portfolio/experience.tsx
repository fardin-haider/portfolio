import { experience, ventures } from '@/lib/portfolio-data'
import { Section, SectionHeading } from './primitives'

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading id="experience-title" label="Experience" title="Ventures, roles & community" />
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <h3 className="font-mono text-sm text-muted-foreground">RD Group</h3>
          <ul className="flex flex-col gap-4">
            {ventures.map((venture) => (
              <li key={venture.name} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
                <h4 className="font-semibold">{venture.name}</h4>
                <p className="leading-relaxed text-muted-foreground text-pretty">{venture.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-5">
          <h3 className="font-mono text-sm text-muted-foreground">Timeline</h3>
          <ol className="flex flex-col border-l border-border">
            {experience.map((item) => (
              <li key={item.role + item.org} className="relative flex flex-col gap-1 pb-8 pl-6 last:pb-0">
                <span
                  className="absolute -left-1.5 top-1.5 size-3 rounded-full border-2 border-primary bg-background"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs text-primary">{item.period}</span>
                <h4 className="font-semibold">{item.role}</h4>
                <p className="text-sm text-foreground/80">{item.org}</p>
                <p className="leading-relaxed text-muted-foreground text-pretty">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
