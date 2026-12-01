import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Reveal from '@/components/motion/Reveal'
import Spotlight from '@/components/motion/Spotlight'
import FinalCta from '@/components/home/FinalCta'
import { buildMetadata } from '@/lib/seo'
import { getAllPostsMeta } from '@/lib/blog'

export const metadata = buildMetadata({
  path: 'blog',
  lang: 'sv',
  title: 'Blogg – Tilk',
  description: 'Research och analyser om AI-mötesanteckningar, produktivitet och svenskt arbetsliv, alltid med källhänvisningar.',
})

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('sv-SE', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogIndexPage() {
  const posts = getAllPostsMeta()
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-4 pb-10 pt-28 text-center sm:px-6 sm:pb-14 sm:pt-36">
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
          <div className="relative mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-dark">Blogg</p>
            <h1 className="mt-3 font-genty text-4xl font-medium text-ink text-balance sm:text-6xl">Research och analyser</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/70 sm:text-xl">
              Djupdykningar i möteskultur, AI och produktivitet, alltid med källhänvisningar.
            </p>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 sm:pb-28">
          <div className="mx-auto max-w-3xl space-y-5">
            {posts.length === 0 ? (
              <p className="text-center text-ink/60">Inga artiklar publicerade än. Kom tillbaka snart.</p>
            ) : (
              posts.map((post, i) => (
                <Reveal key={post.slug} delay={Math.min(i, 4) * 0.06}>
                  <Link href={`/blog/${post.slug}`} className="block">
                    <Spotlight className="rounded-[24px] border border-ink/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:p-8">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        {post.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary-dark">{tag}</span>
                        ))}
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="font-genty text-2xl font-medium text-ink sm:text-3xl">{post.title}</h2>
                        <ArrowUpRight className="mt-1 shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                      <p className="mt-2 text-base leading-relaxed text-ink/70">{post.description}</p>
                      <p className="mt-4 text-sm text-ink/50">{formatDate(post.date)}</p>
                    </Spotlight>
                  </Link>
                </Reveal>
              ))
            )}
          </div>
        </section>
        <FinalCta lang="sv" />
      </main>
      <Footer lang="sv" />
    </>
  )
}
