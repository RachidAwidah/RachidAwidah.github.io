// After npm run build, run node tools/pack.mjs [output.html].
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve, dirname, extname, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const target = resolve(process.argv[2] || resolve(root, 'preview/Rachid-Portfolio.html'))
if (!/\.html?$/i.test(target) || target === resolve(root, 'index.html')) {
  throw new Error('Provide an HTML output path different from the source index.html')
}
const types = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.pdf': 'application/pdf',
}
const cache = new Map()
const local = (ref) => !/^(?:#|\/\/|[a-z][\w+.-]*:)/i.test(ref)
function locate(ref, base = root) {
  const file = resolve(
    ref.startsWith('/') ? root : base,
    decodeURIComponent(ref.split(/[?#]/)[0].replace(/^\/+/, ''))
  )
  if (!file.startsWith(resolve(root) + sep)) throw new Error('Outside site: ' + ref)
  return file
}
function embed(ref, base = root) {
  const file = locate(ref, base)
  if (!cache.has(file)) {
    const type = types[extname(file).toLowerCase()]
    if (!type) throw new Error('Unknown asset type: ' + file)
    cache.set(file, 'data:' + type + ';base64,' + readFileSync(file).toString('base64'))
  }
  return cache.get(file)
}
function styles(ref) {
  const file = locate(ref)
  const css = readFileSync(file, 'utf8').replace(
    /url\(\s*(["']?)([^"')]+)\1\s*\)/gi,
    (all, quote, src) => (local(src) ? 'url("' + embed(src.trim(), dirname(file)) + '")' : all)
  )
  return '<style>\n' + css + '\n</style>'
}
const licenses = [
  'three.txt',
  'gsap.txt',
  'Bootstrap-Icons-LICENSE.txt',
  'Manrope-OFL.txt',
  'NotoSansArabic-OFL.txt',
  'SpaceGrotesk.txt',
  'cairo.txt',
]
  .map((file) => readFileSync(locate('assets/licenses/' + file), 'utf8'))
  .join('\n\n')
const scripts = ['<script type="text/plain" id="licenses">\n' + licenses + '\n</script>']
let html = readFileSync(locate('index.html'), 'utf8')
  .replace('id="lang" href="ar.html"', 'id="lang" href="#home"')
  .replace(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>\s*<\/script>/gi, (tag, src) => {
    if (!local(src)) throw new Error('Unexpected remote script: ' + src)
    const js = readFileSync(locate(src), 'utf8')
      .replace(
        /(?:\.\/)?assets\/(?:(?:school-data|pos-dashboard|pos-login)\.png|ingco-catalog\.svg)/g,
        (ref) => embed(ref)
      )
      .replace(/<\/script/gi, '<\\/script')
    scripts.push('<script>\n' + js + '\n</script>')
    return ''
  })
  .replace(/<link\b[^>]*>/gi, (tag) => {
    const ref = tag.match(/\bhref=["']([^"']+)["']/i)?.[1]
    if (!ref || !local(ref)) return tag
    if (/rel=["']stylesheet["']/i.test(tag)) return styles(ref)
    if (/rel=["'](?:preload|modulepreload)["']/i.test(tag)) return ''
    return tag.replace(ref, embed(ref))
  })
  .replace(/(\b(?:src|href|poster)=)(["'])([^"']+)\2/gi, (all, key, quote, ref) => {
    if (!local(ref)) return all
    return key + quote + embed(ref) + quote
  })
if (scripts.length < 2 || !/<\/body>/i.test(html))
  throw new Error('Expected the portfolio script and closing body')
// Inline defer is ignored by browsers. Execute after the DOM markup instead.
html = html.replace(/<\/body>/i, () => scripts.join('\n') + '\n</body>')
mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, html)
console.log(
  'Packed',
  cache.size,
  'unique assets into',
  target,
  '(' + Buffer.byteLength(html) + ' bytes)'
)
