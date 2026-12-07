import LegalPage from '@/components/legal/LegalDoc'
import { COOKIES_SV } from '@/lib/legal-content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'cookies',
  lang: 'sv',
  title: 'Cookiepolicy - Tilk',
  description: 'Vilka cookies och lagringstekniker tilk.app använder, varför och hur länge.',
})

export default function Page() {
  return <LegalPage doc={COOKIES_SV} lang="sv" />
}
