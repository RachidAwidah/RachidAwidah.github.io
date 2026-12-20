import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const home = 'https://rachidawidah.github.io/'
const urls = { en: home, ar: home + 'ar.html' }
const names = { en: 'Rachid Awidah', ar: 'رشيد عويضة' }

for (const lang of ['en', 'ar']) {
  test(`${lang} identifies Rachid and links both languages without JavaScript`, () => {
    const other = lang === 'ar' ? 'en' : 'ar'
    const html = read(lang === 'ar' ? 'ar.html' : 'index.html')
    assert.doesNotMatch(html, /<meta\b[^>]*\bnoindex\b/i)
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ''
    assert.equal(heading.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), names[lang])

    const links = html.match(/<link\b[^>]*>/g)
    const canonical = links.filter((tag) => tag.includes('rel="canonical"'))
    assert.equal(canonical.length, 1)
    assert.ok(canonical[0].includes(`href="${urls[lang]}"`))
    for (const [locale, url] of Object.entries({ ...urls, 'x-default': home })) {
      const link = links.find((tag) => tag.includes(`hreflang="${locale}"`))
      assert.ok(link?.includes('rel="alternate"') && link.includes(`href="${url}"`), locale)
    }
    const toggle = html.match(/<a\b[^>]*\bid="lang"[^>]*>/)?.[0]
    const href = toggle?.match(/href="([^"]+)"/)?.[1]
    assert.ok(href, 'Language switch needs a crawlable link')
    assert.equal(new URL(href, urls[lang]).href, urls[other])

    const data = html.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)
    assert.ok(data, 'Missing JSON-LD profile')
    const profile = JSON.parse(data[1])
    assert.equal(profile['@type'], 'ProfilePage')
    const person = profile.mainEntity
    assert.equal(person['@type'], 'Person')
    assert.equal(person.name, names[lang])
    assert.ok([person.alternateName].flat().includes(names[other]))
  })
}

test('robots.txt points to the sitemap containing both canonical URLs', () => {
  const robots = read('robots.txt')
  assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/im)
  assert.ok(robots.includes('Sitemap: ' + home + 'sitemap.xml'))
  const locations = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(locations.sort(), Object.values(urls).sort())
})
