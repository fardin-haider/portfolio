import { automations } from '@/lib/portfolio-data'
import { Section, SectionHeading } from './primitives'
import { ProjectCard } from './project-card'

export function Automations() {
  const featured = automations.filter(({ name }) => ['AI Newsletter Pipeline', 'Facebook Comment-to-DM'].includes(name))
  const experiments = automations.filter((project) => !featured.includes(project))

  return (
    <Section id="automations">
      <SectionHeading
        id="automations-title"
        label="Selected work"
        title="Workflow automation"
        description="Practical n8n and Make.com workflows for small-business tasks. I distinguish shipped work and verified builds from prototypes and demos."
      />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <li key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <details className="group rounded-xl border border-border">
        <summary className="cursor-pointer list-none rounded-xl px-5 py-4 font-medium transition-colors hover:bg-secondary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
          More workflow experiments <span className="font-mono text-sm text-muted-foreground">({experiments.length})</span>
        </summary>
        <ul className="grid gap-5 border-t border-border p-5 md:grid-cols-2 lg:grid-cols-3">
          {experiments.map((project) => (
            <li key={project.name}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </details>
    </Section>
  )
}
