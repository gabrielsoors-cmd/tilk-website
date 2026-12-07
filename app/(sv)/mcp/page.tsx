import McpPage from '@/components/home/McpPage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: 'mcp',
  lang: 'sv',
  title: 'Tilk och Claude – låt Claude läsa dina möten',
  description: 'Tillägget för Claude Desktop låter dig fråga om dina möten. Mötena stannar på din dator och tillägget kan bara läsa.',
})

export default function Page() {
  return <McpPage lang="sv" />
}
