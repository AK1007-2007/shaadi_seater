import './globals.css'
import { UsePlugin } from '@tailwindcss/forms'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Shaadi Seating Solver',
  description: 'AI-Powered 3D Wedding Seating Intelligence Platform',
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen antialiased">
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-card/80 backdrop-blur-md shadow-sm">
          <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2 text-2xl font-bold tracking-wider">
              <span className="text-accent">Shaadi</span>
              <span className="text-foreground">Seating Solver</span>
            </a>
            <div className="hidden md:flex items-center gap-6">
              <a href="/overview" className="text-muted hover:text-foreground transition-colors">Overview</a>
              <a href="/guest-management" className="text-muted hover:text-foreground transition-colors">Guests</a>
              <a href="/relationship-manager" className="text-muted hover:text-foreground transition-colors">Relationships</a>
              <a href="/venue-designer" className="text-muted hover:text-foreground transition-colors">Venue</a>
              <a href="/seating-optimizer" className="text-muted hover:text-foreground transition-colors">Optimizer</a>
              <a href="/chaos-mode" className="text-muted hover:text-foreground transition-colors">Chaos Mode</a>
            </div>
            <div className="flex items-center gap-3">
              {/** Auth buttons would go here */ }
            </div>
          </div>
        </nav>

        <main className="mt-20 px-6 pb-8">
          {children}
        </main>
      </body>
    </html>
  )
}