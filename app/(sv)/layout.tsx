import '../globals.css'
import SiteShell from '@/components/SiteShell'
import { siteMetadata } from '@/lib/site-metadata'

export const metadata = siteMetadata

export default function SvLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="sv">{children}</SiteShell>
}
