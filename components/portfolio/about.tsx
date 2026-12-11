import { about } from '@/lib/portfolio-data'
import { Section } from './primitives'

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-3">
          <p className="font-mono text-sm text-primary">About</p>
          <h2 id="about-title" className="text-3xl font-semibold tracking-tight text-balance">
            Student, builder, small-business automator.
          </h2>
        </div>
        <div className="flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-pretty">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}
