import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/seo'

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Tilk - Anteckna med AI byggd för Svenska företag',
    template: '%s',
  },
  description: 'AI-drivna mötessammanfattningar på perfekt svenska. Var närvarande, inte upptagen med anteckningar.',
  keywords: 'möten, AI, sammanfattning, transkribering, svenska, anteckningar, produktivitet, svenska företag',
  authors: [{ name: 'Soors Ventures AB' }],
  icons: {
    icon: [
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
}

