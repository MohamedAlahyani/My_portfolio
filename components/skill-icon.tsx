import type { SkillGlyph } from "@/lib/skills"

const paths: Record<SkillGlyph, React.ReactNode> = {
  interface: <><rect x="3" y="4" width="26" height="24" rx="4" /><path d="M3 11h26M10 11v17M7 8h.01M11 8h.01" /></>,
  server: <><rect x="4" y="4" width="24" height="10" rx="3" /><rect x="4" y="18" width="24" height="10" rx="3" /><path d="M9 9h.01M9 23h.01M15 9h8M15 23h8" /></>,
  database: <><ellipse cx="16" cy="7" rx="11" ry="4" /><path d="M5 7v18c0 2.2 4.9 4 11 4s11-1.8 11-4V7M5 16c0 2.2 4.9 4 11 4s11-1.8 11-4" /></>,
  deployment: <><path d="M16 20V4m-6 6 6-6 6 6M5 20v5a3 3 0 0 0 3 3h16a3 3 0 0 0 3-3v-5M9 20v3h14v-3" /></>,
  network: <><rect x="12" y="3" width="8" height="7" rx="2" /><rect x="3" y="23" width="8" height="6" rx="2" /><rect x="21" y="23" width="8" height="6" rx="2" /><path d="M16 10v7M7 23v-6h18v6" /></>,
  integration: <><rect x="3" y="4" width="9" height="9" rx="3" /><rect x="20" y="19" width="9" height="9" rx="3" /><path d="M12 8h7a5 5 0 0 1 5 5v6M20 24h-7a5 5 0 0 1-5-5v-6" /></>,
  api: <><path d="m11 7-8 9 8 9M21 7l8 9-8 9M18 5l-4 22" /></>,
  webhook: <><circle cx="16" cy="7" r="4" /><circle cx="6" cy="24" r="4" /><circle cx="26" cy="24" r="4" /><path d="m14 11-6 9m2 4h12m2-4-6-9" /></>,
  identity: <><circle cx="13" cy="10" r="5" /><path d="M3 28v-3a10 10 0 0 1 17-7M22 23l3 3 5-6" /></>,
  key: <><circle cx="11" cy="11" r="7" /><path d="m16 16 13 13m-4-4 3-3m-7-1 3-3M8 8h.01" /></>,
  model: <><circle cx="16" cy="16" r="5" /><path d="M16 3v8m0 10v8M3 16h8m10 0h8M7 7l5 5m8 8 5 5M7 25l5-5m8-8 5-5" /></>,
  automation: <><path d="M22 5a12 12 0 0 1 5 17M10 27A12 12 0 0 1 5 10M23 3l-1 6 6-1M9 29l1-6-6 1m13-14-6 8h5l-1 6 6-8h-5z" /></>,
}

export function SkillIcon({ name, className }: { name: SkillGlyph; className?: string }) {
  return <svg className={className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>
}
