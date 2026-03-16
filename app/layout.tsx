import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'IVORA — Wedding Smile Specialists',
  description: 'Connect with local dentists for on-site express teeth whitening at your wedding venue. Radiant smiles, unforgettable moments.',
  openGraph: {
    title: 'IVORA — Wedding Smile Specialists',
    description: 'On-site teeth whitening for weddings. Book a dentist at your venue.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="bg-ivory-50 text-dark-900 font-body antialiased">
        {children}
      </body>
    </html>
  )
}
