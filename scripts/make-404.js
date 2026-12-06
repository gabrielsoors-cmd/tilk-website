// Runs after `next build` (npm "postbuild"): turns the rendered /404-sida page into out/404.html
// with all <script> tags removed, so it is a plain, JS-free page that works at any URL depth.
// Cloudflare ("not_found_handling": "404-page") serves out/404.html for unknown addresses.
const fs = require('fs')
const path = require('path')
const out = path.join(__dirname, '..', 'out')
const src = path.join(out, '404-sida.html')
if (!fs.existsSync(src)) {
  console.warn('make-404: out/404-sida.html not found, leaving default 404.html')
  process.exit(0)
}
let html = fs.readFileSync(src, 'utf8')
html = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<link[^>]+rel="preload"[^>]+as="script"[^>]*>/g, '')
fs.writeFileSync(path.join(out, '404.html'), html)
fs.rmSync(src)
for (const f of ['404-sida.txt']) fs.rmSync(path.join(out, f), { force: true })
console.log('make-404: wrote out/404.html')
