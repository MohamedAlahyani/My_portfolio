"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { TechnologyMark } from "@/components/project-technologies"
import type { ProjectVisual } from "@/lib/project-presentation"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function ProjectDiagram({ visual }: { visual: ProjectVisual }) {
  return <figure className="project-system-diagram" aria-label={visual.caption}>
    <ol>{visual.nodes.map((node) => <li key={node.title}><span className="project-system-mark"><TechnologyMark name={node.technology} /></span><strong>{node.title}</strong><span>{node.description}</span></li>)}</ol>
    <figcaption>{visual.caption}</figcaption>
  </figure>
}

export function ProjectPreview({ visual, slug, priority = false, compact = false }: { visual: ProjectVisual; slug: string; priority?: boolean; compact?: boolean }) {
  const [frameIndex, setFrameIndex] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const frame = visual.frames[frameIndex % Math.max(1, visual.frames.length)]

  useGSAP(() => {
    if (!frame) return
    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      root.current?.querySelectorAll<HTMLElement>(".project-preview-plane").forEach((plane, index) => {
        gsap.fromTo(plane, { y: 18 + index * 10, scale: .98 - index * .02 }, { y: index * 8, scale: 1 - index * .025, duration: .45, ease: "power2.out", scrollTrigger: { trigger: root.current, start: "top 95%", once: true } })
      })
    })
    return () => media.revert()
  }, { scope: root, dependencies: [frameIndex, slug], revertOnUpdate: true })

  return <div ref={root} data-project={slug} className={`project-preview${compact ? " project-preview-compact" : ""}`}>
    {frame ? <>
      <div className={`project-preview-stage${frame.kind === "asset" ? " project-preview-stage-asset" : ""}`}>
        <div className="project-preview-plane"><Image src={frame.src} alt={frame.alt} width={frame.width} height={frame.height} priority={priority} sizes={compact ? "(max-width: 760px) calc(100vw - 64px), (max-width: 1399px) 57vw, 760px" : "(max-width: 900px) calc(100vw - 48px), 650px"} /></div>
        {visual.frames.length > 1 && <div className="project-preview-plane project-preview-back" aria-hidden="true"><Image src={visual.frames[(frameIndex + 1) % visual.frames.length].src} alt="" width={1440} height={1000} sizes="650px" /></div>}
      </div>
      <div className="project-preview-caption"><span>{frame.kind === "capture" ? "Application capture" : frame.kind === "cover" ? "Project mockup" : "Website visual asset"}</span>{visual.frames.length > 1 && <div role="group" aria-label="Choose project capture"><button type="button" aria-label="Previous capture" onClick={() => setFrameIndex((value) => (value - 1 + visual.frames.length) % visual.frames.length)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m14 7-5 5 5 5" /></svg></button><span aria-live="polite">{frameIndex + 1} / {visual.frames.length}</span><button type="button" aria-label="Next capture" onClick={() => setFrameIndex((value) => (value + 1) % visual.frames.length)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m10 7 5 5-5 5" /></svg></button></div>}</div>
    </> : <div className="project-preview-diagram"><ProjectDiagram visual={visual} /></div>}
  </div>
}
