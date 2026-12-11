import { academic, otherBuilds } from '@/lib/portfolio-data'
import { Section, SectionHeading } from './primitives'
import { ProjectCard } from './project-card'

export function AcademicWork() {
  return (
    <Section id="academic">
      <SectionHeading
        id="academic-title"
        label="Coursework & side builds"
        title="Software fundamentals"
        description="Projects from my CSE courses where I practise OOP, data structures and persistence from the ground up."
      />
      <ul className="grid gap-5 md:grid-cols-2">
        {academic.map((project) => (
          <li key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 rounded-xl border border-dashed border-border p-6 md:flex-row md:items-center md:gap-6">
        <h3 className="shrink-0 font-mono text-sm text-primary">Also built</h3>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
          {otherBuilds.map((build) => (
            <li key={build}>{build}</li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
