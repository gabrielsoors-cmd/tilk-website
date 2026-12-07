import DownloadPage from '@/components/home/DownloadPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'download',
  lang: 'en',
  title: 'Tilk for Mac – dictate and read your meetings on your computer',
  description: 'Download Tilk for Mac. Dictate in any app and keep your meetings available on your computer.',
})

export default function Page() {
  return <DownloadPage lang="en" />
}
