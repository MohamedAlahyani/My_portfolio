export type SkillGlyph = "interface" | "server" | "database" | "deployment" | "network" | "integration" | "api" | "webhook" | "identity" | "key" | "model" | "automation"

export interface Technology {
  name: string
  logo?: string
  glyph?: SkillGlyph
  monochrome?: boolean
}

export interface ExpertiseDomain {
  id: string
  title: string
  subtitle: string
  glyph: SkillGlyph
  description: string
  capabilities: string[]
  technologies: Technology[]
  projects: { title: string; slug: string }[]
  note?: string
}

export const expertiseDomains: ExpertiseDomain[] = [
  {
    id: "frontend", title: "Frontend development", subtitle: "Interfaces & experiences", glyph: "interface",
    description: "Responsive interfaces with clear interactions, reusable components and a typed foundation.",
    technologies: [{ name: "React", logo: "react" }, { name: "Next.js", logo: "nextdotjs", monochrome: true }, { name: "TypeScript", logo: "typescript" }, { name: "JavaScript", logo: "javascript" }, { name: "Tailwind CSS", logo: "tailwindcss" }],
    capabilities: ["Build component-driven application interfaces.", "Translate business workflows into responsive, accessible screens.", "Handle forms, application state and frontend/API integration."],
    projects: [{ title: "Ordervia", slug: "ordervia" }, { title: "L’ATELIER GROUPE", slug: "latelier-groupe" }, { title: "Daybridge", slug: "daybridge" }],
  },
  {
    id: "backend", title: "Backend engineering", subtitle: "Business logic & APIs", glyph: "server",
    description: "Application services that connect business rules, integrations and data behind the interface.",
    technologies: [{ name: "Node.js", logo: "nodedotjs" }, { name: "Python", logo: "python" }, { name: "Java", logo: "openjdk", monochrome: true }, { name: "Spring Boot", logo: "springboot" }, { name: "REST APIs", glyph: "api" }, { name: "Webhooks", glyph: "webhook" }],
    capabilities: ["Structure API routes, domain services and validation.", "Implement authentication and role-aware application workflows.", "Connect third-party services and recoverable background jobs."],
    projects: [{ title: "Mizaniati", slug: "mizaniati" }, { title: "RACONNECT", slug: "raconnect" }, { title: "Ordervia", slug: "ordervia" }],
  },
  {
    id: "databases", title: "Databases", subtitle: "Models & persistence", glyph: "database",
    description: "Relational models and persistence layers built around the records and relationships a product needs.",
    technologies: [{ name: "PostgreSQL", logo: "postgresql" }, { name: "Prisma", logo: "prisma", monochrome: true }, { name: "Drizzle", logo: "drizzle" }, { name: "MongoDB", logo: "mongodb" }, { name: "Neon", logo: "neon" }],
    capabilities: ["Design relationships, constraints and application data models.", "Work with typed queries, transactions and database migrations.", "Keep data access behind clear server-side boundaries."],
    projects: [{ title: "Mizaniati", slug: "mizaniati" }, { title: "Daybridge", slug: "daybridge" }, { title: "LuxurySmile", slug: "luxurysmile" }],
  },
  {
    id: "cloud", title: "Cloud & DevOps", subtitle: "Delivery & environments", glyph: "deployment",
    description: "Development environments, version control and deployment tooling that support an application beyond the first build.",
    technologies: [{ name: "Vercel", logo: "vercel", monochrome: true }, { name: "Docker", logo: "docker" }, { name: "GitHub", logo: "github", monochrome: true }, { name: "Linux", logo: "linux" }, { name: "Cloudflare", logo: "cloudflare" }],
    capabilities: ["Package application services into reproducible environments.", "Manage source changes and development workflows with GitHub.", "Configure hosting, application settings and supporting infrastructure."],
    projects: [{ title: "Mizaniati", slug: "mizaniati" }, { title: "Daybridge", slug: "daybridge" }],
  },
  {
    id: "security", title: "Security & networking", subtitle: "Access & network foundations", glyph: "network",
    description: "Role-based application access, enterprise identity concepts and academic work in network security.",
    technologies: [{ name: "Suricata", glyph: "network" }, { name: "RBAC", glyph: "identity" }, { name: "LDAP", glyph: "database" }, { name: "RADIUS", glyph: "deployment" }, { name: "Kerberos", glyph: "key" }],
    capabilities: ["Apply role-based authorization to application workflows.", "Study networking and enterprise authentication protocols.", "Plan controlled IDS/IPS experiments and security-event analysis."],
    projects: [{ title: "Mizaniati", slug: "mizaniati" }, { title: "Suricata IDS/IPS", slug: "suricata" }],
    note: "Suricata is an academic project in preparation; completed laboratory results are not claimed.",
  },
  {
    id: "integrations", title: "AI & automation", subtitle: "Connected workflows", glyph: "integration",
    description: "API integrations, event-driven workflows and an interest in practical AI-powered applications.",
    technologies: [{ name: "LLMs", glyph: "model" }, { name: "Shopify API", logo: "shopify" }, { name: "WhatsApp", logo: "whatsapp" }, { name: "Webhooks", glyph: "webhook" }, { name: "Automation", glyph: "automation" }],
    capabilities: ["Connect Shopify data through APIs and verified webhooks.", "Reduce repetitive work with automated synchronization workflows.", "Build messaging handoffs and explore LLM-assisted applications."],
    projects: [{ title: "Ordervia", slug: "ordervia" }, { title: "Wafaebio Shop", slug: "wafaebio-shop" }],
  },
]

export const skillDomains = expertiseDomains.map((domain) => ({ name: domain.title, skills: domain.technologies.map((technology) => technology.name) }))
