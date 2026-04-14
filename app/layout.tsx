import type { Metadata } from 'next'
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Providers from './providers'

const headingFont = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['600', '700'],
})

const bodyFont = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Book Platform',
  description: 'Discover books, read insights, and stay updated with book news.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-screen font-[var(--font-body)] text-[var(--fg)] antialiased">
        <Providers>
          <div className="relative min-h-screen">
            <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(circle_at_50%_0%,rgba(15,34,56,0.16),transparent_60%)]" />
            <Navbar />
            <main className="min-h-[calc(100vh-280px)] pb-8">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
