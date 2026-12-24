"use client"

import { useRef, useState } from "react"
import { flushSync } from "react-dom"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Flip } from "gsap/Flip"
import { useGSAP } from "@gsap/react"
import { SkillIcon } from "@/components/skill-icon"
import { serviceGroups, serviceProof, serviceTechnologies, type ServiceGroup } from "@/lib/services"

gsap.registerPlugin(useGSAP, ScrollTrigger, Flip)

const revealCopy = "I design and develop complete applications, connect your business tools, and help you take the next step from an idea to software people can use."
const flows = {
  build: [{ logo: "react", label: "Interface" }, { logo: "nodedotjs", label: "Application" }, { logo: "postgresql", label: "Data" }],
  connect: [{ logo: "shopify", label: "Commerce" }, { logo: "", label: "APIs" }, { logo: "whatsapp", label: "Messaging" }],
  support: [{ logo: "github", label: "Source" }, { logo: "docker", label: "Environment" }, { logo: "vercel", label: "Hosting" }],
}

function ServiceDiagram({ kind }: { kind: ServiceGroup["id"] }) {
  return (
    <div className={`service-visual service-visual-${kind}`} aria-hidden="true">
      <div className="service-flow">
        {flows[kind].map((node) => <div className="service-flow-node" key={node.label}>
          {node.logo ? <Image src={`/icons/technologies/${node.logo}.svg`} alt="" width={36} height={36} className={node.logo === "github" || node.logo === "vercel" ? "service-white-mark" : undefined} /> : <SkillIcon name="integration" />}
          <span>{node.label}</span>
        </div>)}
      </div>
    </div>
  )
}

function DirectionIcon({ previous = false }: { previous?: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={previous ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} /></svg>
}

export function ServicesShowcase({ fontClassName }: { fontClassName: string }) {
  const section = useRef<HTMLElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const proof = useRef<HTMLDivElement>(null)
  const [activeGroup, setActiveGroup] = useState<ServiceGroup["id"] | null>("build")
  const [currentProject, setCurrentProject] = useState(0)
  const [marqueePaused, setMarqueePaused] = useState(false)
  const selectedProject = serviceProof[currentProject]

  const { contextSafe } = useGSAP(() => {
    const media = gsap.matchMedia()
    media.add({ wide: "(min-width: 901px)", narrow: "(max-width: 900px)", reduced: "(prefers-reduced-motion: reduce)" }, (context) => {
      if (context.conditions?.reduced) return
      const words = section.current?.querySelectorAll(".service-reveal-word")
      if (words?.length) gsap.fromTo(words, { opacity: 0.1 }, { opacity: 1, stagger: 0.06, ease: "none", scrollTrigger: { trigger: section.current?.querySelector(".service-reveal-copy"), start: "top 90%", end: "top 55%", scrub: true } })
      if (context.conditions?.wide) {
        proof.current?.querySelectorAll<HTMLElement>(".service-proof-layer").forEach((layer, index) => {
          gsap.fromTo(layer, { y: 64 + index * 22, scale: 0.94 - index * 0.02 }, {
            y: index * 14, scale: 1 - index * 0.035, ease: "none",
            scrollTrigger: { trigger: proof.current, start: "top 95%", end: "top 50%", scrub: 0.6 },
          })
        })
      }
    })
    return () => media.revert()
  }, { scope: section })

  const chooseGroup = contextSafe((id: ServiceGroup["id"] | null) => {
    if (id === activeGroup) return
    if (!deck.current || !window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)").matches) {
      setActiveGroup(id)
      return
    }
    const panels = deck.current.querySelectorAll(".service-panel")
    Flip.killFlipsOf(panels)
    const state = Flip.getState(panels)
    flushSync(() => setActiveGroup(id))
    Flip.from(state, { duration: 0.42, ease: "power3.inOut", scale: true, nested: true, onComplete: () => ScrollTrigger.refresh() })
  })

  return (
    <section id="services" className={`services-studio ${fontClassName}`} ref={section} aria-labelledby="services-heading">
      <div className="container">
        <header className="services-intro">
          <h2 id="services-heading" className="max-w-5xl"><span>Built around</span><span>your business.</span></h2>
          <p className="service-reveal-copy"><span className="service-reveal-base">{revealCopy}</span><span className="service-reveal-overlay" aria-hidden="true">{revealCopy.split(" ").map((word, index) => <span key={index}><span className="service-reveal-word">{word}</span>{" "}</span>)}</span></p>
          <div className="services-intro-actions"><Link className="services-primary-action" href="#contact">Discuss a project</Link><Link className="services-secondary-action" href="#service-examples">Explore related work</Link></div>
        </header>

        <div className="service-deck" ref={deck} data-no-open={activeGroup === null}>
          {serviceGroups.map((group) => {
            const expanded = activeGroup === group.id
            return <article className={`service-panel service-panel-${group.id}`} data-expanded={expanded} key={group.id}
              onPointerEnter={(event) => {
                if (activeGroup !== group.id && event.pointerType === "mouse" && window.matchMedia("(min-width: 901px) and (hover: hover)").matches && !deck.current?.contains(document.activeElement)) chooseGroup(group.id)
              }}>
              <h3><button type="button" className="service-panel-trigger" id={`service-${group.id}-trigger`} aria-expanded={expanded} aria-controls={`service-${group.id}-details`} onClick={() => chooseGroup(expanded ? null : group.id)}><span>{group.title}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d={expanded ? "M5 12h14" : "M5 12h14M12 5v14"} /></svg></button></h3>
              <p className="service-promise">{group.promise}</p>
              <div id={`service-${group.id}-details`} className="service-panel-details" hidden={!expanded} role="region" aria-labelledby={`service-${group.id}-trigger`}>
                <p className="service-description">{group.description}</p>
                <dl className="service-offerings">{group.offerings.map((offering) => <div key={offering.title}><dt>{offering.title}</dt><dd>{offering.description}</dd></div>)}</dl>
              </div>
              {!expanded && <ul className="service-closed-summary">{group.offerings.map((offering) => <li key={offering.title}>{offering.title}</li>)}</ul>}
              <ServiceDiagram kind={group.id} />
            </article>
          })}
        </div>

        <div className="services-toolbelt" data-paused={marqueePaused}>
          <div className="services-toolbelt-heading"><p>Tools chosen for your project.</p><button type="button" onClick={() => setMarqueePaused(!marqueePaused)}>{marqueePaused ? "Play technology strip" : "Pause technology strip"}</button></div>
          <div className="services-marquee"><div className="services-marquee-track">
            {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1 ? true : undefined} aria-label={copy === 0 ? "Technology toolkit" : undefined}>{serviceTechnologies.map((technology) => <li key={technology.name}><Image src={`/icons/technologies/${technology.logo}.svg`} alt="" width={28} height={28} className={technology.monochrome ? "service-white-mark" : undefined} /><span>{technology.name}</span></li>)}</ul>)}
          </div></div>
        </div>

        <section id="service-examples" className="services-proof" aria-labelledby="services-proof-heading">
          <div className="services-proof-copy">
            <h3 id="services-proof-heading">The work<br />behind the services.</h3>
            <p>Explore the decisions, architecture and implementation in a real project.</p>
            <div className="services-project-context" aria-live="polite" aria-atomic="true"><h4>{selectedProject.title}</h4><p>{selectedProject.description}</p><Link href={`/projects/${selectedProject.slug}`}>Read the case study</Link></div>
            <div className="services-carousel-controls" role="group" aria-label="Project examples"><button type="button" aria-label="Previous project example" onClick={() => setCurrentProject((value) => (value - 1 + serviceProof.length) % serviceProof.length)}><DirectionIcon previous /></button><span aria-live="polite">{currentProject + 1} / {serviceProof.length}</span><button type="button" aria-label="Next project example" onClick={() => setCurrentProject((value) => (value + 1) % serviceProof.length)}><DirectionIcon /></button></div>
          </div>
          <div className="service-proof-stack" ref={proof}>
            {[0, 1, 2].map((slot) => {
              const project = serviceProof[(currentProject + slot) % serviceProof.length]
              const media = <Image src={project.image} alt={slot === 0 ? `${project.title}: ${project.caption}` : ""} width={project.width} height={project.height} sizes="(max-width: 900px) calc(100vw - 64px), (max-width: 1399px) 57vw, 760px" />
              return <div key={slot} className="service-proof-layer" aria-hidden={slot > 0 ? true : undefined}><figure><>{slot === 0 ? <Link className="service-proof-image" href={`/projects/${project.slug}`} aria-label={`View ${project.title} case study`}>{media}</Link> : <div className="service-proof-image">{media}</div>}</><figcaption>{project.caption}</figcaption></figure></div>
            })}
          </div>
        </section>

        <div className="services-closing"><div><h3>What are you working on?</h3><p>Tell me about the problem, the people and the outcome you have in mind.</p></div><Link href="#contact" className="services-primary-action">Let&apos;s talk about it</Link></div>
      </div>
    </section>
  )
}
