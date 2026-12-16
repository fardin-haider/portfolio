import { academic, otherBuilds } from '@/lib/portfolio-data'
import { Section, SectionHeading } from './primitives'
import { ProjectCard } from './project-card'

export function AcademicWork() {
  const featured = academic.filter(({ name }) => ['FederalRegistryFX', 'C CRUD Database'].includes(name))
  const otherCoursework = academic.filter((project) => !featured.includes(project))

  return (
    <Section id="academic">
      <SectionHeading
        id="academic-title"
        label="Coursework & side builds"
        title="Software fundamentals"
        description="Projects from my CSE courses where I practise OOP, data structures and persistence from the ground up."
      />
      <ul className="grid gap-5 md:grid-cols-2">
        {featured.map((project) => (
          <li key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <details className="group rounded-xl border border-border">
        <summary className="cursor-pointer list-none rounded-xl px-5 py-4 font-medium transition-colors hover:bg-secondary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
          More coursework & side builds <span className="font-mono text-sm text-muted-foreground">({otherCoursework.length + otherBuilds.length})</span>
        </summary>
        <div className="flex flex-col gap-6 border-t border-border p-5">
          <ul className="grid gap-5 md:grid-cols-2">
            {otherCoursework.map((project) => (
              <li key={project.name}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <h3 className="shrink-0 font-mono text-sm text-primary">Also built</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
              {otherBuilds.map((build) => (
                <li key={build}>{build}</li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </Section>
  )
}
