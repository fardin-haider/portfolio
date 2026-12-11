import { skills } from '@/lib/portfolio-data'
import { Section, SectionHeading, Tag } from './primitives'

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        id="skills-title"
        label="Toolkit"
        title="What I work with"
        description="Grouped by how I actually use them. The labels are deliberately modest; I am still early in my degree."
      />
      <dl className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
        {skills.map((skill) => (
          <div key={skill.group} className="grid gap-3 p-6 md:grid-cols-[220px_1fr] md:items-center md:gap-8">
            <dt className="flex flex-col gap-1">
              <span className="font-semibold">{skill.group}</span>
              <span className="font-mono text-xs text-primary">{skill.level}</span>
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
