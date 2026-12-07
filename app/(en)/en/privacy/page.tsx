import LegalPage from '@/components/legal/LegalDoc'
import { PRIVACY_EN } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'privacy',
  lang: 'en',
  title: 'Privacy Policy - Tilk',
  description: 'How Tilk processes your personal data.',
})

export default function Page() {
  return <LegalPage doc={PRIVACY_EN} lang="en" />
}
