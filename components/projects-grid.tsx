"use client"

import { useState } from "react"
import * as Tabs from "@radix-ui/react-tabs"
import Link from "next/link"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import { ProjectPreview } from "@/components/project-preview"
import { ProjectTechnologies } from "@/components/project-technologies"
import type { ProjectCaseStudy, ProjectCategory } from "@/lib/projects"
import type { ProjectVisual } from "@/lib/project-presentation"

export type ProjectSummary = Pick<ProjectCaseStudy, "slug" | "title" | "category" | "discipline" | "overview" | "tags" | "image"> & { visual: ProjectVisual }
const filters = ["All", "Freelance", "Personal", "Academic"] as const

export function ProjectsGrid({ projects }: { projects: ProjectSummary[] }) {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All")
  const [selected, setSelected] = useState(projects[0].slug)
  const visible = projects.filter((project) => filter === "All" || project.category === filter)
  const active = visible.find((project) => project.slug === selected) ?? visible[0]
  return <>
    <div className="work-toolbar">
      <div className="work-filters" role="group" aria-label="Filter projects by category">{filters.map((item) => <button key={item} type="button" className="work-filter" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}<span>{item === "All" ? projects.length : projects.filter((project) => project.category === item).length}</span></button>)}</div>
      <span className="work-result-count" role="status">{visible.length} projects to explore</span>
    </div>
    <Tabs.Root className="work-showroom" value={active.slug} onValueChange={setSelected} orientation="vertical">
      <div className="work-directory">
        <p className="work-directory-label">Choose a project <span aria-hidden="true">&#8600;</span></p>
        <Tabs.List className="work-project-list" aria-label="Project selection">{visible.map((project, index) => <Tabs.Trigger className="work-project-row" value={project.slug} key={project.slug}>
          <span className="work-row-number">{String(index + 1).padStart(2, "0")}</span><span className="work-row-copy"><strong>{project.title}</strong><span>{project.discipline}</span></span><ChevronRight size={17} aria-hidden="true" />
        </Tabs.Trigger>)}</Tabs.List>
        <label className="work-mobile-select">Project<select value={active.slug} onChange={(event) => setSelected(event.target.value)}>{visible.map((project) => <option value={project.slug} key={project.slug}>{project.title}</option>)}</select></label>
        <p className="work-directory-note">Freelance platforms, personal products<br />and academic exploration.</p>
      </div>
      {visible.map((project) => <Tabs.Content className="work-selected" value={project.slug} key={project.slug}>
        <div className="work-preview-label"><span>{project.category} project</span><span>{project.visual.frames.length ? "Selected visual" : "Engineering overview"}</span></div>
        <ProjectPreview visual={project.visual} slug={project.slug} compact />
        <div className="work-selected-info"><div><h3>{project.title}</h3><p>{project.overview}</p></div><Link className="work-project-link" href={`/projects/${project.slug}`}>Explore project <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <ProjectTechnologies names={project.tags.slice(0, 5)} compact />
      </Tabs.Content>)}
    </Tabs.Root>
  </>
}
