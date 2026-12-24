import Image from "next/image"
import { SkillIcon } from "@/components/skill-icon"

const marks: Record<string, { logo: string; monochrome?: boolean }> = {
  "react": { logo: "react" }, "next.js": { logo: "nextdotjs", monochrome: true },
  "typescript": { logo: "typescript" }, "javascript": { logo: "javascript" },
  "tailwind css": { logo: "tailwindcss" }, "node.js": { logo: "nodedotjs" },
  "python": { logo: "python" }, "java": { logo: "openjdk", monochrome: true },
  "spring boot": { logo: "springboot" }, "postgresql": { logo: "postgresql" },
  "prisma": { logo: "prisma", monochrome: true }, "mongodb": { logo: "mongodb" },
  "neon": { logo: "neon" }, "drizzle": { logo: "drizzle" }, "drizzle orm": { logo: "drizzle" },
  "docker": { logo: "docker" }, "docker compose": { logo: "docker" },
  "vercel": { logo: "vercel", monochrome: true }, "vercel blob": { logo: "vercel", monochrome: true },
  "github": { logo: "github", monochrome: true }, "linux": { logo: "linux" },
  "cloudflare": { logo: "cloudflare" }, "shopify api": { logo: "shopify" },
  "whatsapp": { logo: "whatsapp" }, "whatsapp click-to-chat": { logo: "whatsapp" },
}

export function TechnologyMark({ name }: { name: string }) {
  const mark = marks[name.toLowerCase()]
  return mark ? <Image src={`/icons/technologies/${mark.logo}.svg`} alt="" aria-hidden="true" width={22} height={22} className={mark.monochrome ? "project-monochrome-mark" : undefined} /> : <SkillIcon name={/suricata|network|ids|linux/i.test(name) ? "network" : /auth|jwt|security/i.test(name) ? "identity" : "integration"} />
}

export function ProjectTechnologies({ names, compact = false }: { names: string[]; compact?: boolean }) {
  return <ul className={`project-technologies${compact ? " project-technologies-compact" : ""}`} aria-label="Project technologies">{names.map((name) => <li key={name}><TechnologyMark name={name} /><span>{name}</span></li>)}</ul>
}
