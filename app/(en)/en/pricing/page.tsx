import PricingPage from '@/components/home/PricingPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'pricing',
  lang: 'en',
  title: 'Pricing – Tilk',
  description: 'Start free and upgrade when you want. Free, Pro and Enterprise, all prices in Swedish kronor.',
})

export default function Page() {
  return <PricingPage lang="en" />
}
