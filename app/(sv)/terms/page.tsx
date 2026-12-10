import LegalPage from '@/components/legal/LegalDoc'
import { TERMS_SV } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'terms',
  lang: 'sv',
  title: 'Användarvillkor - Tilk',
  description: 'Läs våra användarvillkor för Tilk.',
})

export default function Page() {
  return <LegalPage doc={TERMS_SV} lang="sv" />
}
