import ContactPage from '@/components/home/ContactPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'contact',
  lang: 'en',
  title: 'Contact – Tilk',
  description: 'Contact Tilk with questions about the app, pricing or a company agreement.',
})

export default function Page() {
  return <ContactPage lang="en" />
}
