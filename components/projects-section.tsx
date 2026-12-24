import { projects } from "@/lib/projects"
import { ProjectsGrid } from "@/components/projects-grid"
import { getProjectVisual, projectDisplayOrder } from "@/lib/project-presentation"
import { projectFont } from "@/lib/project-font"

export function ProjectsSection() {
  const summaries = [...projects].sort((a, b) => projectDisplayOrder.indexOf(a.slug) - projectDisplayOrder.indexOf(b.slug)).map((project) => ({ slug: project.slug, title: project.title, category: project.category, discipline: project.discipline, overview: project.overview, tags: project.tags, image: project.image, visual: getProjectVisual(project) }))
  return <section id="projects" className={`portfolio-work ${projectFont.variable}`} aria-labelledby="projects-heading">
    <div className="container">
      <div className="work-heading">
        <div><span className="project-eyebrow">Selected work / 01—08</span><h2 id="projects-heading">Built around real needs.</h2></div>
        <p>From a business brief to a working product. Explore the interfaces, integrations and engineering behind my work.</p>
      </div>
      <ProjectsGrid projects={summaries} />
    </div>
  </section>
}
