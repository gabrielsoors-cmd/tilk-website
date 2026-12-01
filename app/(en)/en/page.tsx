import HomePage from '@/components/home/HomePage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: '',
  lang: 'en',
  title: 'Tilk – meeting notes in Swedish for iPhone and Apple Watch',
  description: 'Record the meeting and get a finished summary and a PDF with your own logo. Built for Swedish companies and associations. Try it free.',
})

export default function Page() {
  return <HomePage lang="en" />
}
