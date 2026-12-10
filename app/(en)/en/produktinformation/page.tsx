import LegalPage from '@/components/legal/LegalDoc'
import { PRODINFO_EN } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'produktinformation',
  lang: 'en',
  title: 'Product information - Tilk',
  description: 'Manufacturer, security contact, intended use and support period for Tilk.',
})

export default function Page() {
  return <LegalPage doc={PRODINFO_EN} lang="en" />
}
