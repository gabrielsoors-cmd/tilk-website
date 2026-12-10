import DownloadPage from '@/components/home/DownloadPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'download',
  lang: 'sv',
  title: 'Tilk för Mac – diktera och läs dina möten på datorn',
  description: 'Ladda ned Tilk för Mac. Diktera i vilket program som helst och ha dina möten tillgängliga på datorn.',
})

export default function Page() {
  return <DownloadPage lang="sv" />
}
