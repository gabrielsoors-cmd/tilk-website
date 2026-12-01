import '../globals.css'
import SiteShell from '@/components/SiteShell'
import { siteMetadata } from '@/lib/site-metadata'

export const metadata = siteMetadata

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>
}
