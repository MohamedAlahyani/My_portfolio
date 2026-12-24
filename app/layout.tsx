import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mohamed Alahyani | Full-Stack Developer & Software Engineer',
  description: 'Full-stack developer building scalable web applications, business management platforms and automation solutions. Explore projects, experience and freelance services.',
  icons: {
    icon: '/favicon.svg',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head /> 
      <body>{children}</body>
    </html>
  )
}
