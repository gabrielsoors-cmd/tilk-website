import LegalPage from '@/components/legal/LegalDoc'
import { SECURITY_SV } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'security',
  lang: 'sv',
  title: 'Säkerhet - Tilk',
  description: 'Rapportera en sårbarhet och läs hur vi hanterar säkerhetsuppdateringar.',
})

export default function Page() {
  return <LegalPage doc={SECURITY_SV} lang="sv" />
}
