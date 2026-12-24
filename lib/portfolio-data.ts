import { aboutParagraphs, professionalJourney, caseStudies } from "./portfolio-content"

// Centralized data source for the portfolio
export interface AboutMeData {
  id: string
  name: string
  email: string
  location: string
  availability: string
  content: string
  image?:string
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  image_url: string | null
  demo_url: string
  repo_url: string
}

export interface Skill {
  id: string
  name: string
  level: number
}

export interface Experience {
  id: string
  title: string
  company: string
  period: string
  description: string
  start_date: string | null
  end_date: string | null
}

export interface ContactInfo {
  id: string
  email: string
  linkedin_url: string
  github_url: string
  instagram_url: string
  availability_status: string
}

export interface HeroSection {
  id: string
  headline: string
  description: string
  profile_picture_url: string
}

// Helper to generate UUIDs for new entries
function generateUUID(): string {
  return crypto.randomUUID()
}

// Portfolio data (mutable for in-memory operations)
export const portfolioData = {
  aboutMe: {
    id: "1",
    name: "Mohamed Alahyani",
    email: "mohamedalahiyani@gmail.com",
    location: "Ifrane",
    availability: "Open to opportunities",
    content: aboutParagraphs.join("\n\n"),
  } as AboutMeData,

  projects: caseStudies.map((project) => ({
    id: project.slug,
    title: project.title,
    description: project.overview,
    tags: project.tags,
    image_url: project.image ?? null,
    demo_url: "",
    repo_url: "",
  })) as Project[],

  skills: [
    { id: "1", name: "JavaScript", level: 90 },
    { id: "2", name: "TypeScript", level: 85 },
    { id: "3", name: "React", level: 95 },
    { id: "4", name: "Next.js", level: 90 },
    { id: "5", name: "Node.js", level: 80 },
    { id: "6", name: "HTML/CSS", level: 95 },
    { id: "7", name: "Tailwind CSS", level: 90 },
    { id: "8", name: "GraphQL", level: 75 },
    { id: "9", name: "PostgreSQL", level: 70 },
    { id: "10", name: "AWS", level: 65 },
    { id: "11", name: "Docker", level: 60 },
    { id: "12", name: "Git", level: 85 },
  ] as Skill[],

  experience: professionalJourney.map((entry, index) => ({
    ...entry,
    id: String(index + 1),
    start_date: null,
    end_date: null,
  })) as Experience[],

  contactInfo: {
    id: "1",
    email: "mohamedalahiyani@gmail.com",
    linkedin_url: "https://www.linkedin.com/in/mohamedalahiyani",
    github_url: "https://github.com/MohamedAlahyani",
    instagram_url: "https://www.instagram.com/cso__alhiyani/",
    availability_status: "Available for freelance work and full-time opportunities",
  } as ContactInfo,

  heroSection: {
    id: "1",
    headline: "Full-Stack Developer & Software Engineer",
    description: "Building scalable web applications, business management platforms and automation solutions.",
    profile_picture_url: "/Alahyani.png",
  } as HeroSection,
}

export { generateUUID }
