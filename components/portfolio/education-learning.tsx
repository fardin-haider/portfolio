import { education, learning } from '@/lib/portfolio-data'
import { Section, SectionHeading, Tag } from './primitives'

export function EducationLearning() {
  return (
    <Section id="education">
      <SectionHeading id="education-title" label="Education & learning" title="Where I'm growing" />
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <article className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 md:p-8">
          <div className="flex flex-col gap-1">
            <h3 className="text-xl font-semibold">{education.school}</h3>
            <p className="text-muted-foreground">{education.degree}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-sm text-primary">Relevant coursework</h4>
            <ul className="flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <li key={course}>
                  <Tag>{course}</Tag>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-auto border-t border-border pt-4 font-mono text-sm text-muted-foreground">{education.prior}</p>
        </article>
        <div className="flex flex-col gap-5">
          {learning.map((item) => (
            <article key={item.title} className="flex flex-col gap-2 rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="leading-relaxed text-muted-foreground text-pretty">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
