import LegalPage from '@/components/legal/LegalDoc'
import { PRODINFO_SV } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'produktinformation',
  lang: 'sv',
  title: 'Produktinformation - Tilk',
  description: 'Tillverkare, säkerhetskontakt, avsedd användning och supportperiod för Tilk.',
})

export default function Page() {
  return <LegalPage doc={PRODINFO_SV} lang="sv" />
}
