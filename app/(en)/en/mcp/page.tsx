import McpPage from '@/components/home/McpPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'mcp',
  lang: 'en',
  title: 'Tilk and Claude – let Claude read your meetings',
  description: 'The extension for Claude Desktop lets you ask about your meetings. The meetings stay on your computer and the extension is read-only.',
})

export default function Page() {
  return <McpPage lang="en" />
}
