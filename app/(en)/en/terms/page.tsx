import LegalPage from '@/components/legal/LegalDoc'
import { TERMS_EN } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'terms',
  lang: 'en',
  title: 'Terms of Service - Tilk',
  description: 'Read the terms of service for Tilk.',
})

export default function Page() {
  return <LegalPage doc={TERMS_EN} lang="en" />
}
