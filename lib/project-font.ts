import localFont from "next/font/local"

export const projectFont = localFont({
  src: "../public/fonts/Outfit-Variable.woff2",
  variable: "--font-projects",
  weight: "100 900",
  display: "swap",
})
