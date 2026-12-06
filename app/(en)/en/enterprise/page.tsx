import EnterprisePage from '@/components/home/EnterprisePage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'enterprise',
  lang: 'en',
  title: 'Enterprise – Tilk',
  description: 'Tilk for organisations: custom templates, digital meetings, organisation and invoicing.',
})

export default function Page() {
  return <EnterprisePage lang="en" />
}
