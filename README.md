# 🌐 Mohamed Alahyani - Developer Portfolio

Welcome to my personal portfolio website built with **Next.js** and **Tailwind CSS**. This project showcases my skills, experiences, and selected projects. It's designed to be fast, responsive, and easy to maintain.

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Deployment:** [Vercel](https://vercel.com/)
- **Version Control:** Git & GitHub

## 🚀 Features

- ✨ Modern and clean user interface
- 📱 Fully responsive across all devices
- ⚡ Fast page loads with optimized performance
- 🧩 Easy to manage content: About Me, Projects, Skills, Experience, Contact
- 🛠️ Dynamic routing and SEO support


## Portfolio content and remaining assets

Public biography, skills, services and professional history live in `lib/portfolio-content.ts`. The eight source-reviewed case studies live in `lib/projects.ts`. Project details are rendered at `/projects/[slug]`. The dashboard uses separate local state and does not publish edits to this public content module.

- To enable CV downloads, add the current PDF to `public/` and set `cvUrl` in `lib/portfolio-content.ts` to its public path. Until then, the interface offers a CV request by email.
- Add authentic project screenshots to `public/` and the relevant case study's `gallery` array or `lib/project-presentation.ts`. Existing illustrative artwork is labeled as such and is not included as application evidence.
- For L'ATELIER GROUPE, add privacy-reviewed captures that match the actual implementation. The current source documents a booking preview and the initial Femme catalogue backend; do not describe reception or reservations as completed operational systems.
- The minor is omitted pending official confirmation of Communication Studies.

The Featured Projects section uses `components/projects-section.tsx` and `components/projects-grid.tsx`. Filters show All (8), Personal (4), Freelance (3) and Academic (1). See `docs/project-evidence.md` for evidence and asset provenance.
## Technical expertise section

`components/skills-section.tsx` provides the section heading and local Cabinet Grotesk display font. The isolated interactive component is `components/skills-explorer.tsx`; its public content lives in `lib/skills.ts`.

The explorer uses the existing Radix Tabs dependency for selected states, panel associations and keyboard navigation. Navigation is vertical on desktop and a contained horizontal strip on mobile. Skill lists use real brand marks where available, with labeled, decorative vector glyphs for concepts and protocols. No percentages or proficiency rankings are used.

Technology SVGs are served locally from `public/icons/technologies/`. Their original source URLs and verified brand colors are recorded in `sources.json`; the Simple Icons CC0 license is included as `LICENSE.txt`. Black-only brand marks use a white monochrome treatment on the dark surface. Cabinet Grotesk is the existing locally available Fontshare font, copied from the user's Atelier asset library; its source is https://www.fontshare.com/fonts/cabinet-grotesk.

Capabilities and project links reflect the reviewed portfolio sources and the user's previously supplied skill list. AI is described as an area of interest and exploration. Suricata remains identified as academic preparation. WhatsApp is presented as an integration/handoff rather than claiming an implemented Business API backend.
## Services studio

The services section is rendered by `components/services-section.tsx` and `components/services-showcase.tsx`; public copy is centralized in `lib/services.ts`. It replaces the former six-item list with Build, Connect and Support groups covering seven offerings, including API integrations.

The desktop disclosure layout packs a 12-column dense grid as 6 + 3 + 3; when every group is closed, it packs as 4 + 4 + 4. At 900px and below it becomes a vertical disclosure list. Buttons support Enter/Space, expose `aria-expanded` and control explicitly labeled content regions. Desktop pointer exploration is suspended while a control inside the disclosure group has keyboard focus.

GSAP, `@gsap/react`, ScrollTrigger and Flip provide the requested motion. Animations are scoped and cleaned up with `useGSAP`, `contextSafe` and `matchMedia`. FLIP animates disclosure layout changes through transforms. The scroll reveal emphasizes a decorative text overlay while a full-contrast text layer remains readable throughout. Scroll-driven project-card stacking runs on larger screens; reduced-motion mode disables these effects and presents a static, wrapping technology list. The continuously moving technology strip has an explicit pause/play control and pauses on hover or focus.

Project examples use the existing privacy-reviewed Daybridge and Mizaniati captures plus the clearly labeled Ordervia identity graphic. The carousel does not auto-advance and does not invent testimonials, business outcomes or deployment status. Contact actions link to the existing contact section; case-study links use existing project routes.

The 42 KB Satoshi variable font was downloaded from Fontshare's official font-download API. Source: https://www.fontshare.com/fonts/satoshi. Its bundled ITF Free Font License is stored beside the font in `public/fonts/Satoshi-LICENSE-0.txt`. Technology marks reuse the existing, locally hosted Simple Icons assets and their recorded provenance.

With the local development server running, `node .impeccable/verify-services.mjs` checks the rendered section, disclosure associations, required actions and the case-study/preview destinations. `npx tsc --noEmit` checks types independently of the Next build configuration.

## Compact project showroom

The homepage now uses a single bounded project preview beside an accessible project selector, with client work first. Category filters retain all eight projects. Mobile uses a native selector. Actual captures, website assets and architecture diagrams are labeled separately. Case studies use a split introduction, project brief, product functionality, engineering breakdown, contribution list and contact action. Implementation limitations remain available in a scope disclosure.

Presentation media and display order live in `lib/project-presentation.ts`. Real L'ATELIER public website captures and the LuxurySmile practice asset supplement the existing Daybridge and Mizaniati captures. Provenance is recorded in `docs/project-evidence.md`. Outfit is self-hosted with its OFL license. GSAP motion respects reduced-motion preferences.

To build separately from a running development server in PowerShell, set `$env:NEXT_BUILD_DIR='.next-verify'` before `npm run build`; the normal build directory remains `.next`.
