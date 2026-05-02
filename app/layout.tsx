import type { Metadata } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { LoadingScreen } from '@/components/ui/LoadingScreen'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Sikandar Subhani | Full-Stack Developer',
  description: 'Full-Stack Developer specializing in building fast, scalable web products. Based in Lahore, Pakistan. Currently at JFREAKS building apifreaks.com.',
  keywords: ['Full-Stack Developer', 'Web Developer', 'React', 'Next.js', 'TypeScript', 'Node.js', 'Lahore', 'Pakistan'],
  authors: [{ name: 'Muhammad Sikandar Subhani' }],
  creator: 'Muhammad Sikandar Subhani',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sikandar.dev',
    title: 'Sikandar Subhani | Full-Stack Developer',
    description: 'Full-Stack Developer specializing in building fast, scalable web products.',
    siteName: 'Sikandar Subhani',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sikandar Subhani | Full-Stack Developer',
    description: 'Full-Stack Developer specializing in building fast, scalable web products.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html 
      lang="en" 
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} bg-bg-base`}
    >
      <body className="font-sans antialiased">
        <LoadingScreen />
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
