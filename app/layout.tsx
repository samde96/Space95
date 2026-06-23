import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Space95 - Premium Fleet Management Platform',
  description:
    'Complete fleet management solution with real-time GPS tracking, advanced analytics, maintenance management, and enterprise security for modern organizations.',
  keywords: [
    'fleet management',
    'GPS tracking',
    'vehicle management',
    'fleet analytics',
    'logistics',
  ],
  openGraph: {
    title: 'Space95 - Premium Fleet Management Platform',
    description:
      'Streamline operations, reduce costs, and optimize your fleet with real-time tracking and advanced analytics.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0e27',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}