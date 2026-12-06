import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/components/home/Hero'
import ProofStats from '@/components/home/ProofStats'
import Bento from '@/components/home/Bento'
import PdfShowcase from '@/components/home/PdfShowcase'
import Steps from '@/components/home/Steps'
import UseCases from '@/components/home/UseCases'
import DataTrust from '@/components/home/DataTrust'
import Pricing from '@/components/home/Pricing'
import Faq from '@/components/home/Faq'
import FinalCta from '@/components/home/FinalCta'
import type { Lang } from '@/lib/home-content'
import { SITE_URL } from '@/lib/seo'

export default function HomePage({ lang }: { lang: Lang }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Tilk',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'iOS',
    url: SITE_URL,
    description:
      lang === 'sv'
        ? 'Mötesanteckningar på svenska för iPhone och Apple Watch: spela in, få en sammanfattning och en färdig PDF.'
        : 'Meeting notes in Swedish for iPhone and Apple Watch: record, get a summary and a finished PDF.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'SEK' },
    author: { '@type': 'Organization', name: 'Soors Ventures AB' },
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <Hero lang={lang} />
        <ProofStats lang={lang} />
        <Bento lang={lang} />
        <PdfShowcase lang={lang} />
        <Steps lang={lang} />
        <UseCases lang={lang} />
        <DataTrust lang={lang} />
        <Pricing lang={lang} compact />
        <Faq lang={lang} />
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
