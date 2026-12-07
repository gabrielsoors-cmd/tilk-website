// Single source for prices. Decisions: beslutslogg / gratisnivå 2026-11-30 (Free 30 min/mån, 60 min första månaden),
// Pro 149 kr, Basic 49 kr (shown small), Enterprise från 499 kr. Update here only.
export const APP_STORE_URL = 'https://apps.apple.com/se/app/tilk/id6759267312'
export const PRICES = {
  basic: '49 kr',
  pro: '149 kr',
  enterpriseFrom: '499 kr',
}

// Mac-appen: installationsfilen ligger som GitHub Release-fil (Cloudflare Pages har 25 MB-gräns per fil).
// Varje release laddas upp med det FASTA filnamnet Tilk-Mac.dmg, så att den här länken alltid pekar på senaste versionen.
export const MAC_DOWNLOAD_URL = 'https://github.com/gabrielsoors-cmd/tilk-website/releases/latest/download/Tilk-Mac.dmg'
