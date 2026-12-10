import type { Metadata } from 'next'
import { SITE_URL, OG_IMAGE } from '@/lib/seo'

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Tilk – mötesanteckningar på svenska',
    template: '%s',
  },
  description: 'Tilk spelar in mötet och ger dig en färdig sammanfattning och PDF på svenska. För iPhone, Apple Watch och Mac. Prova gratis.',
  keywords: 'möten, AI, sammanfattning, transkribering, svenska, anteckningar, produktivitet, svenska företag',
  openGraph: { siteName: 'Tilk', locale: 'sv_SE', type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
  authors: [{ name: 'Soors Ventures AB' }],
  icons: {
    icon: [
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

