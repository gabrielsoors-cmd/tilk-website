import type { Metadata } from 'next'
import NotFoundView from '@/components/home/NotFoundView'

// Source for out/404.html (see scripts/make-404.js). Not linked anywhere and not indexed.
export const metadata: Metadata = {
  title: 'Sidan finns inte – Tilk',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <NotFoundView />
}
