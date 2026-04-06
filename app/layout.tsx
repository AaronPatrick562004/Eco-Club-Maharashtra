import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { LanguageProvider } from './context/LanguageContext'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: 'Eco-Club Tracker | Mission LiFE - Government of Maharashtra',
  description: 'Track and monitor Eco-Club (Mission LiFE) activities across schools in Maharashtra. A digital platform for environmental awareness and sustainable lifestyle practices.',
  generator: 'v0.app',
  icons: {
    icon: '/leaf.svg',  // Simplified - just use leaf.svg directly
    shortcut: '/leaf.svg',
    apple: '/leaf.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#2d6a4f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}