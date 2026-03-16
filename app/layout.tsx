import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Solantico | Cybersecurity for modern businesses',
  description:
    'Solantico is a modern cybersecurity company focused on cloud security, identity protection, risk assessments, monitoring, and incident readiness for growing businesses.',
  metadataBase: new URL('https://www.solantico.com'),
  openGraph: {
    title: 'Solantico | Cybersecurity for modern businesses',
    description:
      'Practical cybersecurity services for modern businesses: cloud security, identity protection, managed monitoring, and incident readiness.',
    url: 'https://www.solantico.com',
    siteName: 'Solantico',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solantico | Cybersecurity for modern businesses',
    description:
      'Modern cybersecurity services for growing businesses.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
