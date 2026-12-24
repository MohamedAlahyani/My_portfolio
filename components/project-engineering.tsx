"use client"

import { useRef, type ReactNode } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function ProjectEngineering({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add("(min-width: 1100px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({ trigger: root.current, start: "top 110px", end: "bottom 450px", pin: root.current?.querySelector(".case-section-heading"), pinSpacing: false })
    })
    return () => media.revert()
  }, { scope: root })
  return <section ref={root} id="engineering" className="case-engineering case-section">{children}</section>
}
