import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/components/home/Hero'
import ProofStats from '@/components/home/ProofStats'
import Bento from '@/components/home/Bento'
import PdfShowcase from '@/components/home/PdfShowcase'
import Steps from '@/components/home/Steps'
import ClaudeSection from '@/components/home/ClaudeSection'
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
    operatingSystem: 'iOS, watchOS, macOS',
    inLanguage: lang === 'sv' ? 'sv' : 'en',
    publisher: { '@id': `${SITE_URL}/#organization` },
    url: SITE_URL,
    description:
      lang === 'sv'
        ? 'Mötesanteckningar på svenska för iPhone och Apple Watch: spela in, få en sammanfattning och en färdig PDF.'
        : 'Meeting notes in Swedish for iPhone and Apple Watch: record, get a summary and a finished PDF.',
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'SEK' },
      { '@type': 'Offer', name: 'Pro', price: '149', priceCurrency: 'SEK' },
      { '@type': 'Offer', name: 'Enterprise', price: '499', priceCurrency: 'SEK' },
    ],
  }
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Tilk',
    legalName: 'Soors Ventures AB',
    url: SITE_URL,
    logo: `${SITE_URL}/favicon-192.png`,
    email: 'contact@tilk.app',
    sameAs: ['https://instagram.com/tilk.app', 'https://facebook.com/Tilk', 'https://threads.net/@tilk.app'],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <Navbar />
      <main>
        <Hero lang={lang} />
        <ProofStats lang={lang} />
        <Bento lang={lang} />
        <PdfShowcase lang={lang} />
        <Steps lang={lang} />
        <UseCases lang={lang} />
        <ClaudeSection lang={lang} />
        <DataTrust lang={lang} />
        <Pricing lang={lang} compact />
        <Faq lang={lang} />
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
