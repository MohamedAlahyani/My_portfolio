export type ProjectCategory = "Personal" | "Freelance" | "Academic"

export interface ProjectCaseStudy {
  slug: string
  title: string
  category: ProjectCategory
  discipline: string
  overview: string
  context: string
  problem: string
  objectives: string[]
  solution: string
  functionalities: { title: string; description: string }[]
  stack: { layer: string; technologies: string[] }[]
  architecture: { summary: string; nodes: { title: string; description: string }[]; proposed?: boolean }
  contributions: string[]
  collaboration?: string
  scopeNote?: string
  tags: string[]
  image: string
  gallery: { src: string; alt: string; caption: string; width: number; height: number }[]
}

// Only public, source-reviewed project information belongs in this module.
// Evidence paths and the source review are kept in docs/project-evidence.md.
export const projects: ProjectCaseStudy[] = [
  {
    slug: "ordervia",
    title: "Ordervia",
    category: "Personal",
    discipline: "Commerce operations",
    overview: "A merchant workspace connecting Shopify orders, customers and store integrations for Moroccan cash-on-delivery businesses.",
    context: "Ordervia brings store information into a focused workspace for merchants operating in Morocco's cash-on-delivery market. The current implementation concentrates on reliable Shopify connections and synchronized commerce data.",
    problem: "A useful merchant workspace needs a dependable view of orders and customers. That means handling more than the initial import: credentials expire, webhooks can arrive more than once, and interrupted synchronization needs to resume safely.",
    objectives: ["Bring orders and customer records into a workspace-scoped view.", "Keep Shopify data synchronized through recoverable background work.", "Separate owner-controlled integrations from employee access."],
    solution: "A Next.js application paired with a Node.js synchronization worker. Verified Shopify events and durable PostgreSQL jobs update the merchant workspace, while the interface exposes orders, customers and connection state.",
    functionalities: [
      { title: "Merchant workspace", description: "Overview, orders, customers and integrations, with linked detail views." },
      { title: "Shopify connection lifecycle", description: "Owner-controlled OAuth connection, refresh, reconnect, disconnect and uninstall handling." },
      { title: "Automatic synchronization", description: "Initial data loading, verified webhooks and periodic reconciliation." },
      { title: "Recoverable background jobs", description: "Persisted job progress, resumable pagination and bounded retries." },
    ],
    stack: [{ layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] }, { layer: "Backend", technologies: ["Node.js", "Next.js Route Handlers"] }, { layer: "Database", technologies: ["PostgreSQL", "Prisma"] }, { layer: "Integrations", technologies: ["Shopify API", "OAuth", "Webhooks"] }],
    architecture: { summary: "The web application and worker share a repository and database. Route handlers manage workspace requests and integration callbacks. A durable PostgreSQL job queue coordinates synchronization with Shopify.", nodes: [{ title: "Merchant interface", description: "Next.js workspace and detail pages" }, { title: "Application & worker", description: "Route handlers, validation and synchronization jobs" }, { title: "Data & integration", description: "PostgreSQL, Prisma and Shopify" }] },
    contributions: ["Independently developed the merchant interface and application structure.", "Implemented Shopify connection and synchronization workflows.", "Designed workspace-scoped data relationships and durable job handling."],
    scopeNote: "The reviewed implementation uses a synthetic development store. Production authentication and provider approvals remain prerequisites for a public release. WhatsApp operations, courier workflows and billing are outside the reviewed implementation.",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Shopify API"], image: "/projects/ordervia-cover.png", gallery: [],
  },
  {
    slug: "latelier-groupe", title: "L’ATELIER GROUPE", category: "Freelance", discipline: "Beauty & wellness platform",
    overview: "A French-language beauty and wellness website with service discovery, establishment pages and a shared catalogue foundation.",
    context: "L’ATELIER GROUPE spans multiple beauty and wellness universes and establishments. The website brings these experiences into one navigable public presence while laying a foundation for managed service content.",
    problem: "Visitors need to understand which establishment and service fits their needs. The business also needs consistent service and pricing information across its public experience and future internal workflows.",
    objectives: ["Make services and establishments easier to explore.", "Keep the different brand universes coherent within one website.", "Introduce a shared catalogue with protected price editing."],
    solution: "A modular Next.js website with feature-based presentation and server-side application modules. The first Femme catalogue backend shares structured data with the public service experience, with protected pricing operations for authorized staff.",
    functionalities: [{ title: "Service discovery", description: "Femme, Homme, Clinic, Parashop and Offres sections, with detailed service journeys." }, { title: "Establishment experience", description: "Dedicated establishment pages, salon-tour content and an ambassador page." }, { title: "Reservation journey preview", description: "A six-step reservation request interface for the relevant service universes." }, { title: "Shared catalogue foundation", description: "An initial Femme catalogue backend and protected price editor." }],
    stack: [{ layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP"] }, { layer: "Backend", technologies: ["Next.js Server Actions", "Better Auth"] }, { layer: "Database", technologies: ["PostgreSQL", "Prisma"] }],
    architecture: { summary: "A layered modular monolith. App Router pages compose frontend features and shared contracts. Server-only backend modules handle catalogue access, authorization and Prisma operations, passing data to presentation through application adapters.", nodes: [{ title: "Public experience", description: "App Router and feature-based frontend" }, { title: "Application boundary", description: "Catalogue adapters, authentication and authorization" }, { title: "Shared catalogue", description: "Prisma and PostgreSQL" }] },
    contributions: ["Independently developed the public website and responsive service journeys.", "Organized the codebase into presentation, shared contracts and backend modules.", "Implemented the initial shared catalogue and protected pricing workflow."],
    scopeNote: "The reservation journey remains a preview and does not submit bookings. The back-office navigation includes placeholder modules; this case study does not present them as a completed reception or reservation-management system.",
    tags: ["Next.js", "TypeScript", "Prisma", "GSAP"], image: "/projects/latelier-groupe-cover.svg", gallery: [],
  },
  {
    slug: "mizaniati", title: "Mizaniati", category: "Personal", discipline: "Public project management",
    overview: "A full-stack platform for public project oversight, bringing project records, approvals, contracts and financial workflows together.",
    context: "Mizaniati explores the software foundations of accountable public project management. Its interface and backend separate responsibilities across project officers, financial staff, approvers, auditors and administrators.",
    problem: "Project oversight spans different people and records: project progress, approvals, contract changes and financial activity. A coherent application needs to connect these workflows while limiting each role to the operations it is allowed to perform.",
    objectives: ["Organize project, contract and progress information in a relational model.", "Support distinct administrative and operational roles.", "Separate the web interface from a maintainable REST backend."],
    solution: "A Next.js frontend connects to a Spring Boot API. Domain services organize project lifecycle, approvals, contracts and financial operations, with PostgreSQL persistence and role-based authorization at the API boundary.",
    functionalities: [{ title: "Role-based workspaces", description: "Separate responsibilities for administrators, project officers, financial staff, approvers and auditors." }, { title: "Project lifecycle", description: "Project creation, updates, status changes and progress history." }, { title: "Contracts & approvals", description: "Contract records, amendments and approval workflows." }, { title: "Financial oversight", description: "Financial services connected to project records and permissions." }],
    stack: [{ layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] }, { layer: "Backend", technologies: ["Java", "Spring Boot", "Spring Security", "REST APIs"] }, { layer: "Database", technologies: ["PostgreSQL", "Spring Data JPA", "Hibernate"] }, { layer: "Infrastructure", technologies: ["Docker", "Docker Compose"] }],
    architecture: { summary: "The frontend communicates with a Java REST API. Controllers enforce application permissions and delegate to domain services, which use repository-backed PostgreSQL persistence. Docker Compose provides a reproducible service environment.", nodes: [{ title: "Web interface", description: "Next.js and TypeScript" }, { title: "Domain API", description: "Spring Boot, authorization and business services" }, { title: "Persistence", description: "JPA / Hibernate and PostgreSQL" }] },
    contributions: ["Independently developed the frontend and Spring Boot backend.", "Structured role-based project, approval, contract and finance workflows.", "Implemented relational persistence and a containerized development setup."],
    tags: ["Next.js", "Spring Boot", "PostgreSQL", "Docker"], image: "/projects/mizaniati-cover.svg",
    gallery: [{ src: "/projects/mizaniati-login.webp", alt: "Mizaniati sign-in screen with empty account fields", caption: "The application's role-based sign-in entry point. No account or operational records are shown.", width: 1918, height: 1032 }],
  },
  {
    slug: "daybridge", title: "Daybridge", category: "Personal", discipline: "Personal operations workspace",
    overview: "A local-first workspace for freelance projects, university planning, tasks, calendars and personal finances.",
    context: "Daybridge is the project name for a local-first personal dashboard. It brings freelance, university and personal responsibilities into a single application while keeping PostgreSQL as the source of truth.",
    problem: "Work and study can become fragmented across task lists, calendars, project notes and financial records. The challenge is to connect these areas without depending on a cloud account or losing the context behind each task.",
    objectives: ["Bring freelance, university and personal planning into one workspace.", "Keep task, calendar and project records consistent.", "Support local ownership of data and portable backups."],
    solution: "One Next.js application contains the interface and API. A typed PostgreSQL data layer supports task planning, project context, finance records and transactional changes, with backup and restore workflows for local ownership.",
    functionalities: [{ title: "Task planning", description: "Daily and weekly plans, board and list views, filtering, and a completed-work archive." }, { title: "Calendar & timetable", description: "Scheduled sessions, availability, recurring classes and date-specific exceptions." }, { title: "Project workspace", description: "Project context, progress timelines, linked tasks, notes and financial information." }, { title: "Local data ownership", description: "PostgreSQL persistence, settings, and backup and restore workflows." }],
    stack: [{ layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "dnd-kit"] }, { layer: "Backend", technologies: ["Next.js Route Handlers", "Zod"] }, { layer: "Database", technologies: ["PostgreSQL", "Drizzle ORM", "SQL migrations"] }, { layer: "Infrastructure", technologies: ["Docker Compose", "Local file storage"] }],
    architecture: { summary: "Browser views call thin API routes. Server-side validation and services enforce planning rules, while a repository layer owns typed database reads and transactional writes. Runtime database access remains on the server.", nodes: [{ title: "Planning interface", description: "Tasks, calendar, projects and finances" }, { title: "Server services", description: "Route handlers, validation and domain rules" }, { title: "Local persistence", description: "PostgreSQL, Drizzle and versioned migrations" }] },
    contributions: ["Independently developed the planning interface and server-side application.", "Modeled tasks, recurring schedules, project context and financial records.", "Implemented data validation, migrations, backup workflows and isolated checks."],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"], image: "/projects/daybridge-cover.svg",
    gallery: [{ src: "/projects/daybridge-overview.webp", alt: "Daybridge overview showing projects created from synthetic test fixtures", caption: "An actual application capture using synthetic test fixtures. Names, projects and figures are demonstration data.", width: 1440, height: 1375 }],
  },
  {
    slug: "raconnect", title: "RACONNECT", category: "Personal", discipline: "University residence operations",
    overview: "A resident assistant management system for university residence schedules, duty assignments, shift swaps and administration.",
    context: "RACONNECT connects resident assistants and administrators around the daily operation of university residence halls. The repository contains a Next.js interface, Express backend and PostgreSQL data model.",
    problem: "Residence operations require coordinated schedules, building assignments, duty records and administrative approvals. Keeping these workflows separate makes it harder for assistants and administrators to share a reliable view of responsibilities.",
    objectives: ["Centralize residence-assistant schedules and operational records.", "Support assistant and administrator workflows.", "Connect the interface to a dedicated REST API and relational database."],
    solution: "A role-aware web application organizes assistant and administrative experiences. An Express API separates authentication, shifts, swaps, rounds and reporting, backed by PostgreSQL.",
    functionalities: [{ title: "Schedules & assignments", description: "Assistant duties, shifts and building assignments." }, { title: "Shift swap workflows", description: "Swap requests and administrative approval routes." }, { title: "Operational records", description: "Rounds, duty logs, reports and warning workflows." }, { title: "Administrative workspace", description: "User, building and operational management views." }],
    stack: [{ layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] }, { layer: "Backend", technologies: ["Node.js", "Express", "REST APIs", "JWT"] }, { layer: "Database", technologies: ["PostgreSQL"] }, { layer: "Integrations", technologies: ["Python scheduling (planned integration)"] }],
    architecture: { summary: "A Next.js frontend consumes an Express REST API. Controllers separate operational workflows and PostgreSQL stores relational records. The scheduling endpoint explicitly awaits a Python service integration; this case study does not present it as a working AI scheduler.", nodes: [{ title: "Assistant & admin views", description: "Next.js interface" }, { title: "Operations API", description: "Express, JWT and workflow controllers" }, { title: "Data services", description: "PostgreSQL and scheduling integration boundary" }] },
    contributions: ["Independently developed the assistant and administrative interfaces.", "Implemented backend routes for authentication and residence workflows.", "Structured the relational data model and frontend/API integration."],
    tags: ["Next.js", "Express", "PostgreSQL", "Node.js"], image: "/projects/raconnect-cover.svg", gallery: [],
  },
  {
    slug: "luxurysmile", title: "LuxurySmile", category: "Freelance", discipline: "Dental practice website & operations",
    overview: "A dental practice website with treatment pages, appointment requests, availability management and a protected administration workspace.",
    context: "LuxurySmile combines a public dental practice website with operational tools for appointment handling and website content. The reviewed source contains public treatment pages, appointment endpoints and authenticated administrative routes.",
    problem: "Patients need clear treatment information and a straightforward appointment request. The practice needs a consistent way to manage available slots, follow up on requests and maintain public-facing content.",
    objectives: ["Make treatment and practice information easy to discover.", "Connect appointment requests with available time slots.", "Provide protected appointment and content administration."],
    solution: "A Next.js application joins the public website and administrative workspace. Validated server routes and service modules handle appointment records, availability and managed content through Prisma and PostgreSQL.",
    functionalities: [{ title: "Treatment discovery", description: "Dedicated practice and treatment pages, including orthodontics, implants and veneers." }, { title: "Appointment requests", description: "Validated requests connected to slot availability and duplicate-slot protection." }, { title: "Practice administration", description: "Protected appointment lists, filters, status updates and availability management." }, { title: "Content management", description: "Administrative interfaces for gallery items and testimonials." }],
    stack: [{ layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "GSAP"] }, { layer: "Backend", technologies: ["Next.js Route Handlers", "Better Auth", "Zod"] }, { layer: "Database", technologies: ["PostgreSQL", "Prisma", "Neon"] }, { layer: "Infrastructure", technologies: ["Vercel Blob"] }],
    architecture: { summary: "Public and administrative pages share server-side service modules. Route handlers validate input and apply access controls. Prisma connects the appointment and content model to PostgreSQL, with an object-storage integration for managed media.", nodes: [{ title: "Public & admin interfaces", description: "Treatment pages, requests and operations" }, { title: "Application services", description: "Validation, authentication and slot rules" }, { title: "Persistence & media", description: "PostgreSQL, Prisma and media storage" }] },
    contributions: ["Independently developed the practice website and administration workspace.", "Implemented appointment validation, availability handling and record management.", "Connected authentication, relational storage and content-management interfaces."],
    tags: ["Next.js", "Prisma", "PostgreSQL", "Better Auth"], image: "/projects/luxurysmile-cover.png", gallery: [],
  },
  {
    slug: "wafaebio-shop", title: "Wafaebio Shop", category: "Freelance", discipline: "Multilingual e-commerce storefront",
    overview: "A cosmetics storefront with French and Arabic browsing, product discovery, a persistent cart and a WhatsApp order handoff.",
    context: "Wafaebio Shop presents a cosmetics catalogue through a localized storefront. Its reviewed implementation focuses on product browsing and a familiar WhatsApp-based ordering journey.",
    problem: "A small retail business needs to present its products clearly while supporting customers who prefer to complete an order through direct conversation rather than an online payment flow.",
    objectives: ["Present products and categories in a clear storefront.", "Support French and Arabic content.", "Carry selected products into a practical WhatsApp order request."],
    solution: "A Next.js storefront combines localized pages with a browser-persisted cart. Customers can review quantities and prepare an order message that opens WhatsApp with the selected products.",
    functionalities: [{ title: "Localized storefront", description: "French and Arabic content with product, category and brand pages." }, { title: "Product catalogue", description: "Product detail pages with descriptions, usage information and catalogue pricing." }, { title: "Persistent cart", description: "Add, remove and update quantities, with cart state stored in the browser." }, { title: "WhatsApp order handoff", description: "A prefilled order message carries selected items into a customer conversation." }],
    stack: [{ layer: "Frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"] }, { layer: "Data", technologies: ["Static product catalogue", "Browser local storage"] }, { layer: "Integrations", technologies: ["WhatsApp click-to-chat"] }],
    architecture: { summary: "Localized Next.js pages render the product catalogue. A React context coordinates cart interactions and browser storage. The order action builds a WhatsApp click-to-chat message; the reviewed code does not implement a payment gateway or a WhatsApp Business API backend.", nodes: [{ title: "Localized storefront", description: "Product, category and brand pages" }, { title: "Cart state", description: "React context and browser persistence" }, { title: "Order handoff", description: "Prefilled WhatsApp message" }] },
    contributions: ["Independently developed the storefront and localized browsing experience.", "Implemented product presentation and persistent cart interactions.", "Connected the selected cart to a WhatsApp ordering handoff."],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "WhatsApp"], image: "/projects/wafaebio-shop-cover.svg", gallery: [],
  },
  {
    slug: "suricata", title: "Suricata IDS/IPS", category: "Academic", discipline: "Network security research",
    overview: "An academic lab plan for studying intrusion detection, prevention, rule tuning and security-event analysis with Suricata.",
    context: "A collaborative project with Mouad Hassari for Fundamentals of Security in Communications at VSB–Technical University of Ostrava. The available repository is a detailed laboratory and research plan.",
    problem: "Understanding network intrusion detection requires a controlled environment where traffic, detection rules and resulting alerts can be studied together. Prevention behavior also needs to be distinguished from passive detection.",
    objectives: ["Design an isolated, authorized network-security lab.", "Study Suricata rules, alerts and IDS/IPS behavior.", "Plan repeatable experiments and a security-event analysis workflow."],
    solution: "The documented plan separates traffic generation, a Suricata inspection system and a protected target. It proposes phased work from networking foundations and passive detection to rule tuning and selected prevention experiments.",
    functionalities: [{ title: "Laboratory design", description: "A documented, isolated virtual-network topology and a phased research workflow." }, { title: "Detection experiments", description: "Planned study of custom rules, alert generation and false-positive analysis." }, { title: "IDS-to-IPS evaluation", description: "Planned comparison of detection and selected traffic-blocking behavior." }, { title: "Security-event analysis", description: "A proposed log-processing and visualization workflow for Suricata events." }],
    stack: [{ layer: "Security", technologies: ["Suricata (planned lab)", "IDS / IPS concepts", "Detection rules"] }, { layer: "Infrastructure", technologies: ["Linux", "Virtual networking"] }, { layer: "Analysis", technologies: ["EVE JSON logs (planned)", "Packet and protocol analysis"] }],
    architecture: { summary: "The planned topology separates a controlled traffic source, the Suricata sensor and a protected target. Security events would be recorded for subsequent analysis. This diagram describes the proposed lab, not a completed deployment.", proposed: true, nodes: [{ title: "Controlled traffic", description: "Isolated laboratory source" }, { title: "Suricata sensor", description: "Planned inspection and rule evaluation" }, { title: "Protected target & logs", description: "Planned observations and event analysis" }] },
    contributions: ["Collaborative project planning and documentation with Mouad Hassari.", "Defined the research objectives and phased laboratory approach.", "Preparing networking foundations for the experimental work."],
    collaboration: "In collaboration with Mouad Hassari.",
    scopeNote: "The reviewed README lists laboratory setup, Suricata installation, custom rules, IPS configuration and experiments as not yet started. No completed detection, blocking, performance or dashboard results are claimed.",
    tags: ["Suricata", "Linux", "Networking", "IDS / IPS"], image: "/projects/suricata-cover.svg", gallery: [],
  },
]
