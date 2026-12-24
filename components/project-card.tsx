import Image from "next/image"
import Link from "next/link"
import type { ProjectSummary } from "@/components/projects-grid"

export function ProjectCard({ project }: { project: ProjectSummary }) {
  const href = `/projects/${project.slug}`
  return (
    <article className="work-card">
      <Link href={href} className="work-cover" aria-label={`View ${project.title} project`}>
        <Image src={project.image} alt={`${project.title} project identity cover`} width={1600} height={1000}
          sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1399px) calc(50vw - 48px), 652px" />
      </Link>
      <div className="work-card-content">
        <div className="work-title-row">
          <h3><Link href={href}>{project.title}</Link></h3>
          <span className="work-category">{project.category}</span>
        </div>
        <p className="work-description">{project.overview}</p>
        <ul className="work-technologies" aria-label={`${project.title} technologies`}>
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <Link href={href} className="work-project-link">View Project<span className="sr-only">: {project.title}</span></Link>
      </div>
    </article>
  )
}
