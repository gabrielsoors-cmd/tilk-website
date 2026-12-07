import LegalPage from '@/components/legal/LegalDoc'
import { PRIVACY_SV } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'privacy',
  lang: 'sv',
  title: 'Integritetspolicy - Tilk',
  description: 'Så behandlar Tilk dina personuppgifter.',
})

export default function Page() {
  return <LegalPage doc={PRIVACY_SV} lang="sv" />
}
