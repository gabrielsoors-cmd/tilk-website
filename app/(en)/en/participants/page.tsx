import LegalPage from '@/components/legal/LegalDoc'
import { PARTICIPANTS_EN } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'participants',
  lang: 'en',
  title: 'Information for meeting participants - Tilk',
  description: 'Information for people who take part in a meeting where Tilk is used: what happens to what is said, and your rights.',
})

export default function Page() {
  return <LegalPage doc={PARTICIPANTS_EN} lang="en" />
}
