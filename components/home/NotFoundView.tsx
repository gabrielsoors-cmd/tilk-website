import Image from 'next/image'

/** Custom 404. Plain server markup (no client JS needed) so it also works as a script-free static 404.html. */
export default function NotFoundView() {
  const btn = 'inline-flex items-center justify-center rounded-full px-7 py-4 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5'
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-16 text-center">
      <div aria-hidden className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
      <div aria-hidden className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl animate-blob [animation-delay:-7s]" />
      <div className="relative mx-auto max-w-xl">
        <a href="/" aria-label="Tilk" className="inline-block">
          <Image src="/images/tilk-icon.svg" alt="Tilk" width={48} height={48} className="mx-auto h-12 w-12 animate-float" />
        </a>
        <p className="mt-6 select-none font-genty text-[7rem] font-medium leading-none text-primary sm:text-[10rem]">
          4<span className="inline-block animate-float">0</span>4
        </p>
        <h1 className="mt-2 font-genty text-3xl font-medium text-ink text-balance sm:text-5xl">Det här mötet finns inte</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink/70">
          Sidan du letar efter har flyttats eller finns inte längre. Inga anteckningar gick förlorade.
        </p>
        <p className="mt-1 text-sm text-ink/60">This page does not exist. Nothing was lost.</p>
        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <a href="/" className={`${btn} bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary-dark`}>Till startsidan</a>
          <a href="/pricing" className={`${btn} border border-ink/15 text-ink hover:bg-white/70`}>Priser</a>
          <a href="/contact" className={`${btn} border border-ink/15 text-ink hover:bg-white/70`}>Kontakt</a>
        </div>
      </div>
    </main>
  )
}
