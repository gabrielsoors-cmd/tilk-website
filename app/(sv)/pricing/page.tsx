import PricingPage from '@/components/home/PricingPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'pricing',
  lang: 'sv',
  title: 'Priser – Tilk',
  description: 'Börja gratis och uppgradera när du vill. Free, Pro och Enterprise, alla priser i kronor.',
})

export default function Page() {
  return <PricingPage lang="sv" />
}
