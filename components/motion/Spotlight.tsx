'use client'

import { useRef } from 'react'

/** Card with a soft light that follows the pointer (desktop hover). */
export default function Spotlight({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', `${e.clientX - r.left}px`)
        el.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
      className={`group relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(120,103,180,0.16), transparent 70%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
