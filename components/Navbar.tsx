'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import ScrollProgress from '@/components/motion/ScrollProgress'
import { APP_STORE_URL } from '@/lib/plans'

const LINKS = {
  sv: [
    { href: '/#funktioner', label: 'Funktioner' },
    { href: '/pricing', label: 'Priser' },
    { href: '/download', label: 'Tilk för dator' },
    { href: '/mcp', label: 'Tilk MCP' },
    { href: '/enterprise', label: 'Enterprise' },
    { href: '/blog', label: 'Blogg' },
    { href: '/contact', label: 'Kontakt' },
  ],
  en: [
    { href: '/#funktioner', label: 'Features' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/download', label: 'Tilk for computer' },
    { href: '/mcp', label: 'Tilk MCP' },
    { href: '/enterprise', label: 'Enterprise' },
    { href: '/contact', label: 'Contact' },
  ],
}

export default function Navbar() {
  const pathname = usePathname() || '/'
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/')
  const base = isEnglish ? '/en' : ''
  const links = LINKS[isEnglish ? 'en' : 'sv']
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const svPath = isEnglish ? pathname.replace(/^\/en/, '') || '/' : pathname
  const enPath = isEnglish ? pathname : pathname === '/' || pathname.startsWith('/blog') ? '/en' : `/en${pathname}`
  const href = (h: string) => (h.startsWith('/#') ? `${base || ''}${h}`.replace(/^\/en\/#/, '/en#') : `${base}${h}`)

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled || open ? 'border-ink/10 bg-white/85 shadow-card backdrop-blur-xl' : 'border-transparent bg-transparent'
          }`}
        >
          <Link href={base || '/'} className="flex items-center gap-2" aria-label="Tilk">
            <Image src="/images/tilk-icon.svg" alt="Tilk" width={32} height={32} className="h-8 w-8" priority />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <Link key={l.href} href={href(l.href)} className="rounded-full px-3.5 py-2 text-sm font-medium text-ink/70 transition hover:bg-primary/10 hover:text-ink">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center text-sm sm:flex">
              <Link href={svPath} className={`px-1.5 py-1 ${!isEnglish ? 'font-semibold text-primary-dark' : 'text-ink/60 hover:text-ink'}`}>SV</Link>
              <span className="text-ink/20">|</span>
              <Link href={enPath} className={`px-1.5 py-1 ${isEnglish ? 'font-semibold text-primary-dark' : 'text-ink/60 hover:text-ink'}`}>EN</Link>
            </div>
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/30 transition hover:bg-primary-dark lg:inline-flex"
            >
              {isEnglish ? 'Try for free' : 'Prova gratis'}
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
              aria-label={open ? (isEnglish ? 'Close menu' : 'Stäng meny') : isEnglish ? 'Open menu' : 'Öppna meny'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </motion.nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="mx-auto mt-2 max-w-5xl rounded-3xl border border-ink/10 bg-white/95 p-4 shadow-card backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col">
                {links.map((l, i) => (
                  <motion.div key={l.href} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                    <Link href={href(l.href)} className="block border-b border-ink/5 py-3.5 text-lg font-medium text-ink">
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="mt-4 rounded-full bg-primary py-3.5 text-center text-base font-semibold text-white">
                  {isEnglish ? 'Try for free' : 'Prova gratis'}
                </a>
                <div className="mt-4 flex justify-center gap-4 text-sm">
                  <Link href={svPath} className={!isEnglish ? 'font-semibold text-primary-dark' : 'text-ink/60'}>Svenska</Link>
                  <Link href={enPath} className={isEnglish ? 'font-semibold text-primary-dark' : 'text-ink/60'}>English</Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
