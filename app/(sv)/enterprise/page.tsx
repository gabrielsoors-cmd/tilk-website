import EnterprisePage from '@/components/home/EnterprisePage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'enterprise',
  lang: 'sv',
  title: 'Enterprise – Tilk',
  description: 'Tilk för organisationer: egna mallar, digitala möten, organisation och fakturering.',
})

export default function Page() {
  return <EnterprisePage lang="sv" />
}
