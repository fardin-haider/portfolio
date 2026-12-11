import { automations } from '@/lib/portfolio-data'
import { Section, SectionHeading } from './primitives'
import { ProjectCard } from './project-card'

export function Automations() {
  return (
    <Section id="automations">
      <SectionHeading
        id="automations-title"
        label="RD Automation"
        title="Workflow automations"
        description="n8n and Make.com pipelines that move data between the tools small businesses already use. Each one is labelled honestly: prototypes are built and tested by me, demos were not built for a client."
      />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {automations.map((project) => (
          <li key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
