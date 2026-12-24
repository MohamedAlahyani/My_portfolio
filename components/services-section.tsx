import localFont from "next/font/local"
import { ServicesShowcase } from "@/components/services-showcase"

const satoshi = localFont({ src: "../public/fonts/Satoshi-Variable.woff2", variable: "--font-services", weight: "300 900", display: "swap" })

export function ServicesSection() {
  return <ServicesShowcase fontClassName={satoshi.variable} />
}
