export interface ServiceOffering { title: string; description: string }
export interface ServiceGroup {
  id: "build" | "connect" | "support"
  title: string
  promise: string
  description: string
  offerings: ServiceOffering[]
}

export const serviceGroups: ServiceGroup[] = [
  {
    id: "build", title: "Build", promise: "Software shaped around your business.",
    description: "From a customer-facing product to the internal tools your team relies on.",
    offerings: [
      { title: "Custom web applications", description: "Full-stack applications designed around your requirements and everyday workflows." },
      { title: "CRM & ERP solutions", description: "Management platforms, dashboards and internal tools that connect your operations." },
      { title: "E-commerce development", description: "Storefronts, product experiences and order workflows built around how you sell." },
    ],
  },
  {
    id: "connect", title: "Connect", promise: "Less repetition. More connected work.",
    description: "Bring the tools, data and workflows you already use into a more useful system.",
    offerings: [
      { title: "Business automation", description: "Automated workflows that reduce repetitive manual steps and keep information moving." },
      { title: "API & third-party integrations", description: "Connect commerce, messaging and business tools through APIs, webhooks and practical handoffs." },
      { title: "AI-powered applications", description: "Explore intelligent assistants and AI integrations for a defined business use case." },
    ],
  },
  {
    id: "support", title: "Support", promise: "Support for the life of your application.",
    description: "Keep the application useful as your business and technical needs evolve.",
    offerings: [
      { title: "Deployment & maintenance", description: "Hosting, application configuration, performance optimization, security improvements and ongoing support." },
    ],
  },
]

export const serviceProof = [
  { title: "Daybridge", slug: "daybridge", category: "Personal operations workspace", image: "/projects/daybridge-overview.webp", width: 1440, height: 1375,
    description: "Tasks, schedules, project context and financial records brought into one local-first application.",
    caption: "Actual application capture with synthetic test data." },
  { title: "Mizaniati", slug: "mizaniati", category: "Public project management", image: "/projects/mizaniati-login.webp", width: 1918, height: 1032,
    description: "A Next.js and Spring Boot application connecting project records, approvals, contracts and financial workflows.",
    caption: "Actual sign-in capture. No account or operational records shown." },
  { title: "Ordervia", slug: "ordervia", category: "Commerce integrations", image: "/projects/ordervia-cover.svg", width: 1600, height: 1000,
    description: "A merchant workspace with Shopify connectivity, synchronized commerce data and recoverable background jobs.",
    caption: "Project identity graphic. The case study documents the implementation scope." },
]

export const serviceTechnologies = [
  { name: "React", logo: "react" }, { name: "Next.js", logo: "nextdotjs", monochrome: true },
  { name: "TypeScript", logo: "typescript" }, { name: "Node.js", logo: "nodedotjs" },
  { name: "Python", logo: "python" }, { name: "PostgreSQL", logo: "postgresql" },
  { name: "Docker", logo: "docker" }, { name: "Shopify", logo: "shopify" },
]

export const services = serviceGroups.flatMap((group) => group.offerings)
