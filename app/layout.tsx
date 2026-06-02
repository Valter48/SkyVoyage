import type { Metadata, Viewport } from 'next'
import { Lato, Quattrocento } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const lato = Lato({ 
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato"
});

const quattrocento = Quattrocento({ 
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-quattrocento"
});

export const metadata: Metadata = {
  title: 'SkyVoyage - Fedezze fel a világot',
  description: 'Prémium légitársaság szolgáltatások - Foglaljon repülőjegyet a világ legszebb helyeire',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="hu" className={`${lato.variable} ${quattrocento.variable}`}>
      <body className="font-sans antialiased bg-background overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
