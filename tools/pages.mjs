import { readFileSync, writeFileSync } from 'node:fs'
import { projects, skills } from '../src/content.js'

const root = new URL('../', import.meta.url)
const template = readFileSync(new URL('src/portfolio.html.in', root), 'utf8')
const home = 'https://rachidawidah.github.io/'
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const sameAs = [...new Set([...template.matchAll(/href="(https:\/\/[^"]+)"/g)].map((m) => m[1]))]

for (const lang of ['en', 'ar']) {
  const ar = lang === 'ar'
  const url = ar ? home + 'ar.html' : home
  const name = ar ? 'رشيد عويضة' : 'Rachid Awidah'
  const jobTitle = ar ? 'مهندس حواسيب ومطوّر ويب متكامل' : 'Computer Engineer & Full-Stack Web Developer'
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url, inLanguage: lang,
    mainEntity: {
      '@type': 'Person',
      '@id': home + '#rachid-awidah',
      name, alternateName: ar ? 'Rachid Awidah' : 'رشيد عويضة',
      jobTitle, url: home, image: home + 'profile.jpg', sameAs,
    },
  }
  const fields = {
    lang, name, url, home, dir: ar ? 'rtl' : 'ltr',
    navigation: ar ? 'التنقل' : 'Navigation',
    otherPage: ar ? './' : 'ar.html',
    otherLang: ar ? 'en' : 'ar',
    title: escape(name + ' — ' + jobTitle),
    description: ar
      ? 'رشيد عويضة، مهندس حواسيب ومطوّر ويب متكامل. تعرّف على مشاريعي في تحليل جودة المدارس وتطوير خدمات INGCO سوريا وإدارة المخزون ونقاط البيع.'
      : 'Rachid Awidah, computer engineer and full-stack web developer. Explore my work on school analytics, the INGCO Syria API and an inventory and point-of-sale system.',
    profile: JSON.stringify(profile, null, 2),
    // Useful, visible content even if the interactive cards never load.
    skills: skills(ar).map(([, title, body, stack]) =>
      `          <div class="skill"><h3>${escape(title)}</h3><p>${escape(body)}</p><p dir="ltr">${escape(stack.join(' · '))}</p></div>`
    ).join('\n'),
    projects: projects(ar).map((p) =>
      `        <article class="card"><div class="summary"><h3>${escape(p.title)}</h3><p>${escape(p.intro)}</p></div></article>`
    ).join('\n'),
  }
  let html = template.replace(/{{(\w+)}}/g, (_, key) => {
    if (!Object.hasOwn(fields, key)) throw new Error('Missing field ' + key)
    return fields[key]
  })
  // The template uses data-ar on plain text nodes. Retain the reverse translation for offline use.
  if (ar) {
    html = html.replace(/data-ar="([^"]*)"([^>]*)>([^<]*)</g,
      (_, arabic, attributes, english) => `data-en="${english.replaceAll('"', '&quot;')}"${attributes}>${arabic}<`)
    if (html.includes('data-ar=')) throw new Error('Untranslated Arabic element')
  }
  writeFileSync(new URL(ar ? 'ar.html' : 'index.html', root), html)
}
