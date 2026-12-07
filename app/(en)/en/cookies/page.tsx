import LegalPage from '@/components/legal/LegalDoc'
import { COOKIES_EN } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'cookies',
  lang: 'en',
  title: 'Cookie policy - Tilk',
  description: 'Which cookies and storage technologies tilk.app uses, why and for how long.',
})

export default function Page() {
  return <LegalPage doc={COOKIES_EN} lang="en" />
}
