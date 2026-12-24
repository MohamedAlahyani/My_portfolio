"use client"

import * as Tabs from "@radix-ui/react-tabs"
import Link from "next/link"
import Image from "next/image"
import { useMobile } from "@/hooks/use-mobile"
import { expertiseDomains } from "@/lib/skills"
import { SkillIcon } from "@/components/skill-icon"

export function SkillsExplorer() {
  const isMobile = useMobile()

  return (
    <Tabs.Root defaultValue="frontend" orientation={isMobile ? "horizontal" : "vertical"} className="skills-explorer">
      <Tabs.List className="skills-domain-list" aria-label="Explore technical disciplines">
        {expertiseDomains.map((domain) => (
          <Tabs.Trigger key={domain.id} value={domain.id} className="skills-domain-tab">
            <SkillIcon name={domain.glyph} className="skills-domain-icon" />
            <span className="skills-domain-copy"><span className="skills-domain-title">{domain.title}</span><span className="skills-domain-subtitle">{domain.subtitle}</span></span>
            <span className="skills-active-mark" aria-hidden="true" />
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <div className="skills-workspace">
        {expertiseDomains.map((domain) => (
          <Tabs.Content key={domain.id} value={domain.id} className="skills-domain-panel">
            <div className="skills-panel-introduction"><h3>{domain.title}</h3><p>{domain.description}</p></div>
            <ul className="skills-technologies" aria-label={`${domain.title} technologies`}>
              {domain.technologies.map((technology) => (
                <li key={technology.name} className="skills-technology">
                  <span className="skills-technology-logo">
                    {technology.logo ? <Image src={`/icons/technologies/${technology.logo}.svg`} alt="" aria-hidden="true" width={44} height={44} className={technology.monochrome ? "skills-logo-monochrome" : undefined} /> : <SkillIcon name={technology.glyph ?? "integration"} />}
                  </span>
                  <span>{technology.name}</span>
                </li>
              ))}
            </ul>
            <div className="skills-practice"><h4>What I build with it</h4><ul>{domain.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul></div>
            <div className="skills-projects"><h4>Explore the work</h4><ul>{domain.projects.map((project) => <li key={project.slug}><Link href={`/projects/${project.slug}`}>{project.title}</Link></li>)}</ul></div>
            {domain.note && <p className="skills-context-note">{domain.note}</p>}
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  )
}
