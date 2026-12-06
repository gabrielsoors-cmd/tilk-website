import ContactPage from '@/components/home/ContactPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'contact',
  lang: 'sv',
  title: 'Kontakt – Tilk',
  description: 'Kontakta Tilk med frågor om appen, priser eller ett företagsavtal.',
})

export default function Page() {
  return <ContactPage lang="sv" />
}
