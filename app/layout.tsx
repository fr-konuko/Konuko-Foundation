import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: { default: 'Konuko Foundation', template: '%s | Konuko Foundation' },
  description: 'Konuko Foundation expands access to education, technology and opportunity for children and local communities.',
  keywords: ['education', 'NGO', 'technology', 'community', 'Africa', 'Kenya', 'foundation'],
  openGraph: {
    title: 'Konuko Foundation',
    description: 'Expanding access to education, technology and opportunity.',
    type: 'website',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <Footer />
      </body>
    </html>
  )
}
