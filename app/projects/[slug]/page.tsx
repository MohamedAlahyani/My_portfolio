import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, Check, Plus } from "lucide-react"
import { projects } from "@/lib/projects"
import { projectFont } from "@/lib/project-font"
import { getProjectVisual } from "@/lib/project-presentation"
import { ProjectPreview, ProjectDiagram } from "@/components/project-preview"
import { ProjectTechnologies } from "@/components/project-technologies"
import { ProjectEngineering } from "@/components/project-engineering"

type Props = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) return { title: "Project not found", robots: { index: false, follow: false } }
  return { title: `${project.title} | Mohamed Alahyani`, description: project.overview, openGraph: { title: `${project.title} | Mohamed Alahyani`, description: project.overview, type: "article" } }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  if (!project) notFound()
  const visual = getProjectVisual(project)
  const related = projects.filter((item) => item.slug !== slug).sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category)).slice(0, 2)
  return <main className={`case-study ${projectFont.variable}`}>
    <a href="#case-content" className="case-skip">Skip to case study</a>
    <nav className="case-top-nav" aria-label="Project navigation"><div className="project-container"><Link href="/#projects"><ArrowLeft size={17} aria-hidden="true" /> All projects</Link><Link href="/" className="case-signature">Mohamed Alahyani<span>Independent software engineer</span></Link><Link href="/#contact">Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></Link></div></nav>
    <div className="project-container">
      <header className="case-hero">
        <div className="case-hero-copy"><span className="project-eyebrow">{project.category} project / {project.discipline}</span><h1>{project.title}</h1><p>{project.overview}</p>
          <dl className="case-hero-meta"><div><dt>My role</dt><dd>{project.collaboration ? "Academic collaborator" : "Independent developer"}</dd></div><div><dt>Focus</dt><dd>{project.discipline}</dd></div></dl>
          <a className="work-project-link" href="#case-content">Inside the project <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
        <ProjectPreview visual={visual} slug={slug} priority />
      </header>
      <div className="case-anchor-nav"><span>Behind the build</span><nav aria-label="Case study contents"><a href="#case-content">The brief</a><a href="#product">The product</a><a href="#engineering">Engineering</a><a href="#contributions">My contribution</a></nav></div>
      <article id="case-content">
        <section className="case-brief case-section"><div className="case-section-heading"><span className="project-eyebrow">01 / The brief</span><h2>A problem worth <br />solving.</h2><p>{project.context}</p></div><div className="case-brief-body"><div><h3>The challenge</h3><p>{project.problem}</p></div><div><h3>The approach</h3><p>{project.solution}</p></div><ul className="case-objectives">{project.objectives.map((item) => <li key={item}><Check size={16} aria-hidden="true" /><span>{item}</span></li>)}</ul></div></section>
        {project.scopeNote && <details className="case-scope" open={project.slug === "suricata"}><summary>Implementation scope & current status <Plus size={18} aria-hidden="true" /></summary><p>{project.scopeNote}</p></details>}
        <section id="product" className="case-section case-product"><div className="case-section-heading"><span className="project-eyebrow">02 / The product</span><h2>{project.architecture.proposed ? "The planned experience." : "What the product brings together."}</h2></div><dl className="case-features">{project.functionalities.map((feature, index) => <div key={feature.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><dt>{feature.title}</dt><dd>{feature.description}</dd></div>)}</dl>
          {visual.frames.filter((frame) => frame.kind === "capture").length > 0 && <div className="case-product-gallery">{visual.frames.filter((frame) => frame.kind === "capture").map((frame) => <figure key={frame.src}><a href={frame.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size: ${frame.alt}`}><Image src={frame.src} alt={frame.alt} width={frame.width} height={frame.height} sizes="(max-width: 760px) calc(100vw - 40px), 650px" /><span>View full capture <ArrowUpRight size={16} aria-hidden="true" /></span></a><figcaption>{frame.caption}</figcaption></figure>)}</div>}
        </section>
        <ProjectEngineering><div className="case-section-heading"><span className="project-eyebrow">03 / Engineering</span><h2>Under the <br />surface.</h2><p>{project.architecture.summary}</p></div><div className="case-engineering-body"><ProjectDiagram visual={visual} /><dl className="case-stack">{project.stack.map((group) => <div key={group.layer}><dt>{group.layer}</dt><dd><ProjectTechnologies names={group.technologies} /></dd></div>)}</dl></div></ProjectEngineering>
        <section id="contributions" className="case-section case-contributions"><div className="case-section-heading"><span className="project-eyebrow">04 / My contribution</span><h2>From the brief <br />to the build.</h2><p>{project.collaboration || "Independently designed and developed, from the initial requirements to the implementation."}</p></div><ul>{project.contributions.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></li>)}</ul></section>
      </article>
      <section className="case-close" aria-labelledby="case-contact-heading"><div><span className="project-eyebrow">Your next project</span><h2 id="case-contact-heading">What are you <br />looking to build?</h2><Link className="work-project-link" href="/#contact">Let’s work together <ArrowUpRight size={19} aria-hidden="true" /></Link></div><div className="case-related"><span className="project-eyebrow">More work to explore</span>{related.map((item) => <Link key={item.slug} href={`/projects/${item.slug}`}><span><small>{item.category}</small>{item.title}</span><ArrowUpRight size={22} aria-hidden="true" /></Link>)}</div></section>
      <footer className="case-footer"><span>Mohamed Alahyani · Full-stack development</span><Link href="/#projects">Back to selected work &#8593;</Link></footer>
    </div>
  </main>
}
