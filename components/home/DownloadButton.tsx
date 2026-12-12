'use client'

import { useState } from 'react'
import { Download, FolderOpen } from 'lucide-react'
import CtaButton from '@/components/motion/CtaButton'
import type { Lang } from '@/lib/home-content'

const T = {
  sv: {
    title: 'Nedladdningen har startat',
    lead: 'Det du laddar ned är en fil, men det är hela appen. Så här gör du:',
    steps: [
      'Öppna filen Tilk-Mac.dmg. Du hittar den i webbläsaren (nedladdningsikonen uppe till höger) eller i mappen Hämtade filer.',
      'Dra Tilk till mappen Program i fönstret som öppnas.',
      'Öppna Tilk från Program. Första gången frågar macOS om du vill öppna den: välj Öppna.',
    ],
    again: 'Startade ingenting?',
    retry: 'Försök igen',
  },
  en: {
    title: 'Your download has started',
    lead: 'What you download is a single file, but it is the whole app. Here is what to do:',
    steps: [
      'Open the file Tilk-Mac.dmg. You find it in your browser (the download icon at the top right) or in your Downloads folder.',
      'Drag Tilk to the Applications folder in the window that opens.',
      'Open Tilk from Applications. The first time, macOS asks if you want to open it: choose Open.',
    ],
    again: 'Nothing happened?',
    retry: 'Try again',
  },
}

export default function DownloadButton({ href, label, lang }: { href: string; label: string; lang: Lang }) {
  const [clicked, setClicked] = useState(false)
  const t = T[lang]
  return (
    <div className="flex flex-col items-center">
      <CtaButton href={href} external={false} onClick={() => setClicked(true)}>
        <span className="inline-flex items-center gap-2">
          <Download size={20} aria-hidden />
          {label}
        </span>
      </CtaButton>
      {clicked && (
        <div role="status" aria-live="polite" className="mt-7 w-full max-w-xl rounded-[20px] border border-primary/20 bg-primary-soft p-5 text-left sm:p-6">
          <p className="flex items-center gap-2 font-semibold text-ink">
            <FolderOpen size={20} aria-hidden className="text-primary-dark" />
            {t.title}
          </p>
          <p className="mt-2 text-ink/75">{t.lead}</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-ink/80">
            {t.steps.map((s) => (<li key={s}>{s}</li>))}
          </ol>
          <p className="mt-4 text-sm text-ink/65">
            {t.again}{' '}
            <a href={href} className="font-semibold text-primary-dark underline-offset-4 hover:underline">{t.retry}</a>
          </p>
        </div>
      )}
    </div>
  )
}
