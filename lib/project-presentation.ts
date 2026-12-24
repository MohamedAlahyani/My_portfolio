import type { ProjectCaseStudy } from "@/lib/projects"

export interface ProjectMedia {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  kind: "capture" | "asset" | "cover"
}
export interface ProjectVisual {
  frames: ProjectMedia[]
  nodes: { title: string; description: string; technology: string }[]
  caption: string
  proposed?: boolean
}

const frames: Record<string, ProjectMedia[]> = {
  "ordervia": [
    { src: "/projects/ordervia-cover.png", alt: "Ordervia dashboard mockup with order metrics, recent orders and delivery workflow", caption: "Project mockup with demo data.", width: 1672, height: 941, kind: "cover" },
  ],
  "latelier-groupe": [
    { src: "/projects/atelier-public-website.webp", alt: "L'ATELIER public website preview with service universes and establishment discovery", caption: "Actual public website preview. Editorial imagery includes labeled inspiration visuals.", width: 1440, height: 2161, kind: "capture" },
    { src: "/projects/atelier-service-page.webp", alt: "L'ATELIER Femme hair-service page and establishment selection", caption: "Actual service-page preview. Inspiration photography is identified in the interface.", width: 1440, height: 1000, kind: "capture" },
  ],
  "luxurysmile": [
    { src: "/projects/luxurysmile-cover.png", alt: "LuxurySmile dental clinic website mockup in a browser frame", caption: "Project website mockup.", width: 1672, height: 941, kind: "cover" },
  ],
  "daybridge": [
    { src: "/projects/daybridge-overview.webp", alt: "Daybridge project overview using synthetic test records", caption: "Actual application capture. Names, projects and figures are synthetic test data.", width: 1440, height: 1375, kind: "capture" },
  ],
  "mizaniati": [
    { src: "/projects/mizaniati-login.webp", alt: "Mizaniati application sign-in screen with empty account fields", caption: "Actual sign-in capture. No account or operational records are shown.", width: 1918, height: 1032, kind: "capture" },
  ],
}

const visualNodes: Record<string, ProjectVisual["nodes"]> = {
  "ordervia": [
    { title: "Shopify", description: "Orders & customers", technology: "Shopify API" },
    { title: "Sync & workspace", description: "Application + background worker", technology: "Next.js" },
    { title: "Commerce data", description: "Workspace-scoped persistence", technology: "PostgreSQL" },
  ],
  "wafaebio-shop": [
    { title: "Product catalogue", description: "French & Arabic browsing", technology: "Next.js" },
    { title: "Shopping cart", description: "Browser-persisted selection", technology: "React" },
    { title: "WhatsApp", description: "Prefilled order handoff", technology: "WhatsApp" },
  ],
  "raconnect": [
    { title: "Resident workspaces", description: "Assistants & administrators", technology: "Next.js" },
    { title: "Residence API", description: "Schedules, duties & requests", technology: "Node.js" },
    { title: "Shared records", description: "Relational persistence", technology: "PostgreSQL" },
  ],
  "suricata": [
    { title: "Traffic source", description: "Isolated laboratory machine", technology: "Linux" },
    { title: "Suricata sensor", description: "Planned inspection & rules", technology: "Suricata" },
    { title: "Target & events", description: "Planned observation and analysis", technology: "Linux" },
  ],
}

export function getProjectVisual(project: ProjectCaseStudy): ProjectVisual {
  return {
    frames: frames[project.slug] ?? project.gallery.map((frame) => ({ ...frame, kind: "capture" as const })),
    nodes: visualNodes[project.slug] ?? project.architecture.nodes.map((node, index) => ({ ...node, technology: index === 0 ? "Next.js" : index === 1 ? (project.slug === "mizaniati" ? "Spring Boot" : "Next.js") : "PostgreSQL" })),
    caption: project.slug === "suricata" ? "Proposed laboratory topology" : "System overview based on the reviewed implementation",
    proposed: project.architecture.proposed,
  }
}

export const projectDisplayOrder = ["latelier-groupe", "luxurysmile", "wafaebio-shop", "ordervia", "mizaniati", "daybridge", "raconnect", "suricata"]
