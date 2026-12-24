# Project evidence review

The public project index now reads `lib/projects.ts`. Project cards receive only the summary fields they need. The former demonstration projects have been removed from the public content source.

Categories and authorship were confirmed by Mohamed in this conversation: four Personal projects (Ordervia, Mizaniati, RACONNECT, Daybridge), three Freelance projects (L'ATELIER GROUPE, LuxurySmile, Wafaebio Shop), and one Academic project (Suricata). Development was independent except for Suricata, a collaboration with Mouad Hassari.

## Reviewed local sources

Project locations below are relative to the user's `OneDrive/Bureau` source library. These paths are development documentation, not public case-study content.

| Project | Source evidence | Publication boundary |
| --- | --- | --- |
| Ordervia | `SaSS Projects/Ordervia/ordervia/README.md`, `src/app` workspace pages and Shopify route handlers | Synthetic development-store implementation. No production launch, real authentication, courier, WhatsApp operations or billing claim. |
| Mizaniati | `SaSS Projects/Mizaniati/Readme.md`, frontend package, Java project controllers and domain service structure | Application architecture and observed workflows; no government deployment, production adoption or performance claim. |
| RACONNECT | `SaSS Projects/RACONNECT/README.md`, backend package and routes, `src/controllers/aiController.js`, frontend routes | AI scheduling endpoint awaits Python integration. No working AI scheduler or evaluated scheduling result is claimed. |
| Daybridge | `SaSS Projects/Daybridge/README.md`, package, typed database schema and browser-test fixture setup | Local-first application. Gallery image comes from isolated seeded test data, not a real client's workspace. |
| L'ATELIER GROUPE | `Freelance_Projects/Atelier/website/README.md`, application structure and catalogue integration documentation | Public frontend and first Femme catalogue backend. Booking remains a request preview. No completed operational reception/reservation system claim. |
| LuxurySmile | `Freelance_Projects/Boostbiz_Agency/website/luxury_smile/package.json`, appointment API and service, Prisma schema, database adapter, media-storage service and application routes | Observed website, appointment and administrative functionality. No patient records, appointment screenshots or client results are published. |
| Wafaebio Shop | `Freelance_Projects/Boostbiz_Agency/website/waffaebio/waffaebio/README.md`, package, localized pages, cart context and cart page | Browser-persisted cart and WhatsApp click-to-chat. No online payment gateway, backend inventory or WhatsApp Business API implementation claim. |
| Suricata IDS/IPS | `cyber_project/suricata-threat-detection-lab/README.md`, especially Current Status, Team and Course | A documented academic plan and proposed topology. The source lists setup and experiments as not yet started. No completed IDS/IPS experiment, custom-rule or dashboard result is claimed. |

## Assets

- Eight SVG covers are authored typographic project identity graphics. They are explicitly not application screenshots; they contain no fabricated product UI or operational data.
- `public/projects/mizaniati-login.webp`: existing source capture from `Mizaniati/Dashboard_pic/Screenshot 2026-05-15 235247.png`, inspected before use. Account fields are empty. WebP conversion only. 1918 x 1032 pixels.
- `public/projects/daybridge-overview.webp`: actual source capture from `Daybridge/test-results/overview.png`. The browser-test script creates an isolated database and loads seed fixtures before capture. The public caption explicitly identifies demonstration names and figures. 1440 x 1375 pixels.
- Additional screenshots remain unpublished until supplied or reviewed for private information. No stock illustrations are used for these projects.

The full-page concept selection is separate from this correction to the existing project's section. This change wires and updates the actual running project index and its detail routes; it does not claim that the broader visual redesign has been approved or applied.

## Compact showcase redesign (December 2026)

The home page uses a keyboard-accessible project selector and a single bounded preview. Freelance projects appear first. On mobile a native select replaces the desktop tab list. All eight case studies retain their source-reviewed scope and authorship.

New public assets reviewed and converted to WebP:
- `atelier-public-website.webp`: actual public website capture from Atelier's `.cache/visual-review/reference-final-1440.png`; 1440 ? 2161. No customer records. The website itself labels inspiration imagery.
- `atelier-service-page.webp`: actual public Femme hair-service capture from `.cache/hero-redesign-femme-coiffure-1440.png`; 1440 ? 1000. No customer records; inspiration imagery remains visibly labeled.
- `luxurysmile-practice-asset.webp`: existing public practice photograph from LuxurySmile's `public/images/cabinet-dentaire-tanger-987.webp`; 987 ? 1024. It is labeled a website visual asset, never an application screenshot.

Projects without reviewed captures use implementation-based architecture diagrams. Suricata's topology remains explicitly proposed. No generated interfaces or claimed client metrics are added. The new project typography uses a self-hosted Outfit variable font with its OFL license in `public/fonts/Outfit-OFL.txt`.
