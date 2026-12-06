import HomePage from '@/components/home/HomePage'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  path: '',
  lang: 'sv',
  title: 'Tilk – mötesanteckningar på svenska för iPhone och Apple Watch',
  description: 'Spela in mötet och få en färdig sammanfattning och en PDF med er egen logga. Byggd för svenska företag och föreningar. Prova gratis.',
})

export default function Page() {
  return <HomePage lang="sv" />
}
