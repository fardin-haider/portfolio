import type { Project } from '@/lib/portfolio-data'
import { StatusBadge, Tag } from './primitives'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold leading-snug">{project.name}</h3>
          <p className="font-mono text-xs text-muted-foreground">{project.context}</p>
        </div>
        <StatusBadge status={project.status} />
      </div>
      <p className="leading-relaxed text-muted-foreground text-pretty">{project.description}</p>
      {project.flow && (
        <ol className="flex flex-wrap items-center gap-y-2" aria-label={`${project.name} workflow steps`}>
          {project.flow.map((step, index) => (
            <li key={step} className="flex items-center">
              <span className="rounded-md bg-secondary px-2 py-1 font-mono text-xs">{step}</span>
              {index < project.flow!.length - 1 && <span className="wire mx-1 h-0.5 w-4" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      )}
      <ul className="mt-auto flex flex-wrap gap-2 pt-1">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
    </article>
  )
}
