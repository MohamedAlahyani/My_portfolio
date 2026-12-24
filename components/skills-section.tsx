import localFont from "next/font/local"
import { SkillsExplorer } from "@/components/skills-explorer"

const cabinet = localFont({
  src: "../public/fonts/CabinetGrotesk-Variable.woff2",
  variable: "--font-skills-display",
  weight: "100 900",
  display: "swap",
})

export function SkillsSection() {
  return (
    <section id="skills" className={`skills-expertise ${cabinet.variable}`} aria-labelledby="skills-heading">
      <div className="container">
        <header className="skills-heading"><h2 id="skills-heading">Technical expertise<span>.</span></h2><p>The languages, frameworks and infrastructure I use to turn requirements into working software.</p></header>
        <SkillsExplorer />
      </div>
    </section>
  )
}
