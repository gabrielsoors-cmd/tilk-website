import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Pricing from '@/components/home/Pricing'
import Faq from '@/components/home/Faq'
import FinalCta from '@/components/home/FinalCta'
import type { Lang } from '@/lib/home-content'

export default function PricingPage({ lang }: { lang: Lang }) {
  return (
    <>
      <Navbar />
      <main className="pt-20 sm:pt-24">
        <Pricing lang={lang} />
        <Faq lang={lang} />
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
