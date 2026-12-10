import LegalPage from '@/components/legal/LegalDoc'
import { SECURITY_EN } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'security',
  lang: 'en',
  title: 'Security - Tilk',
  description: 'Report a vulnerability and read how we handle security updates.',
})

export default function Page() {
  return <LegalPage doc={SECURITY_EN} lang="en" />
}
