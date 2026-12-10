import LegalPage from '@/components/legal/LegalDoc'
import { PARTICIPANTS_SV } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'participants',
  lang: 'sv',
  title: 'Information för mötesdeltagare - Tilk',
  description: 'Information till dig som deltar i ett möte där Tilk används: vad som händer med det som sägs och dina rättigheter.',
})

export default function Page() {
  return <LegalPage doc={PARTICIPANTS_SV} lang="sv" />
}
