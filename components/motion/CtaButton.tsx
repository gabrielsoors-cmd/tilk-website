import { ArrowRight } from 'lucide-react'

/** Primary call-to-action with a periodic light sweep and a nudging arrow. */
export default function CtaButton({
  href,
  children,
  variant = 'primary',
  external = true,
  className = '',
  onClick,
}: {
  href: string
  children: React.ReactNode
  variant?: 'primary' | 'light' | 'ghost'
  external?: boolean
  className?: string
  onClick?: () => void
}) {
  const styles = {
    primary: 'bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary-dark',
    light: 'bg-white text-ink hover:bg-cream',
    ghost: 'border border-ink/15 text-ink hover:bg-white/70',
  }[variant]
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-4 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${styles} ${className}`}
    >
      {variant !== 'ghost' && (
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/25 animate-shine" />
      )}
      <span className="relative">{children}</span>
      <ArrowRight size={18} className="relative transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  )
}
