/* node tools/check-ux.cjs path/to/index.html — offline functional smoke tests */
'use strict'
const assert = require('node:assert/strict')
const path = require('node:path')
const { pathToFileURL } = require('node:url')
const { chromium } = require('playwright')
const file = process.argv[2]
if (!file) {
  console.error('Usage: node tools/check-ux.cjs path/to/index.html')
  process.exit(2)
}
const url = file.startsWith('file:') ? new URL(file) : pathToFileURL(path.resolve(file))
async function run(browser, mobile) {
  const device = mobile ? 'mobile' : 'desktop'
  const page = await browser.newPage({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
    offline: true,
    reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(3500)
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.on('requestfailed', (r) => {
    if (r.url().startsWith('file:')) errors.push(r.url() + ' ' + r.failure()?.errorText)
  })
  const $ = (s) => page.locator(s).first()
  const dialog = $('dialog[open]')
  let step = 'load'
  async function checkOverflow() {
    const extra = await page.evaluate(() =>
      Math.max(
        document.documentElement.scrollWidth - innerWidth,
        ...Array.from(document.querySelectorAll('dialog[open],#study:not([hidden])')).map(
          (e) => e.scrollWidth - e.clientWidth
        )
      )
    )
    assert(extra <= 1, 'horizontal overflow ' + extra + 'px')
  }
  async function toggle(loc, attr) {
    const from = await loc.getAttribute(attr)
    assert(['true', 'false'].includes(from), 'Missing ' + attr)
    await loc.click()
    assert.equal(await loc.getAttribute(attr), String(from === 'false'), attr + ' must toggle')
  }
  async function close() {
    await dialog.locator('#dismiss').click()
    await dialog.waitFor({ state: 'hidden' })
  }
  async function checkRepo(scope, id) {
    const urls = await scope.locator('a[href]').evaluateAll((anchors) =>
      anchors
        .map((a) => new URL(a.href, document.baseURI))
        .filter((u) => /(^|\.)github\.com$/i.test(u.hostname))
        .map((u) => u.href)
    )
    assert.deepEqual(
      urls,
      id === 'pos' ? ['https://github.com/RachidAwidah/pos_system'] : [],
      'Unexpected GitHub links in ' + step
    )
  }
  async function photoCheck(trigger) {
    await trigger.click()
    await dialog.waitFor()
    const photo = dialog.locator('img:visible').first()
    await photo.waitFor()
    await photo.evaluate((img) => img.decode())
    assert(await photo.evaluate((img) => img.naturalWidth > 0))
    await checkOverflow()
    await close()
  }
  async function showLanguage(lang) {
    step = 'language ' + lang
    await page.evaluate(() => window.scrollTo(0, 0))
    if ((await $('html').getAttribute('lang')) !== lang) {
      if (mobile && !(await $('#lang').isVisible())) await $('#menu').click()
      await $('#lang').click()
      await page.waitForFunction((lang) => document.documentElement.lang === lang, lang)
      if (mobile && (await $('#menu').getAttribute('aria-expanded')) === 'true')
        await $('#menu').click()
    }
    assert.equal(
      await page.evaluate(() => getComputedStyle(document.documentElement).direction),
      lang === 'ar' ? 'rtl' : 'ltr'
    )
    await checkOverflow()
  }
  try {
    await page.goto(url.href, { waitUntil: 'load', timeout: 15000 })
    assert(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches))
    step = 'mobile menu'
    if (mobile) {
      await toggle($('#menu'), 'aria-expanded')
      await toggle($('#menu'), 'aria-expanded')
    }
    step = 'motion'
    if (mobile && !(await $('#motion').isVisible())) await $('#menu').click()
    await toggle($('#motion'), 'aria-pressed')
    await toggle($('#motion'), 'aria-pressed')
    if (mobile && (await $('#menu').getAttribute('aria-expanded')) === 'true') await $('#menu').click()
    // Exercise both directions even when the initial language is English.
    if ((await $('html').getAttribute('lang')) === 'en') await showLanguage('ar')
    for (const lang of ['en', 'ar']) {
      await showLanguage(lang)
      step = 'skills ' + lang
      const skill = $('#skills .skill button[aria-expanded]')
      await toggle(skill, 'aria-expanded')
      await checkOverflow()
      await toggle(skill, 'aria-expanded')
      assert.equal(await page.locator('[data-demo]').count(), 0)
      for (const id of ['school', 'ingco', 'pos']) {
        step = lang + ' ' + id + ' card'
        const selector = 'a[data-details="' + id + '"]'
        const card = page.locator('.card').filter({ has: page.locator(selector) })
        assert.equal(await card.count(), 1)
        await checkRepo(card, id)
        const hash = '#project/' + id
        const originalDocument = await page.evaluateHandle(() => document)
        await card.locator(selector).click()
        step = lang + ' ' + id + ' details'
        await page.waitForFunction((h) => location.hash === h, hash)
        const study = $('#study')
        await study.waitFor()
        assert(await originalDocument.evaluate((d) => d === document), 'Expected same document')
        assert.equal(await $('html').getAttribute('lang'), lang)
        const title = study.locator('h1:visible')
        await title.waitFor()
        assert((await title.innerText()).trim().length > 0)
        await checkRepo(study, id)
        await checkOverflow()
        step = lang + ' ' + id + ' steps'
        const steps = study.locator('button[data-step]')
        const count = await steps.count()
        assert(count > 0, 'Missing step controls')
        for (let i = 0; i < count; i++) {
          const btn = steps.nth(i)
          await btn.click()
          assert.equal(await btn.getAttribute('aria-pressed'), 'true')
          await checkOverflow()
        }
        step = lang + ' ' + id + ' photo'
        await photoCheck(study.locator('[data-zoom]:visible').first())
        step = lang + ' ' + id + ' return'
        await study.locator('[data-return]:visible').first().click()
        await study.waitFor({ state: 'hidden' })
        await card.waitFor()
        assert(!new URL(page.url()).hash.startsWith('#project/'))
        assert(await originalDocument.evaluate((d) => d === document), 'Expected same document')
        await originalDocument.dispose()
      }
      step = 'card photo ' + lang
      if (await page.locator('.card [data-zoom]:visible').count())
        await photoCheck($('.card [data-zoom]:visible'))
    }
    step = 'pagehide'
    await page.evaluate(() =>
      window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: false }))
    )
    await page.waitForTimeout(120)
    assert.deepEqual(errors, [])
    console.log(
      device +
        ' OK: offline, reduced motion, EN/AR, skills, studies, GitHub links, steps, photo, pagehide' +
        (mobile ? ', menu' : '')
    )
  } catch (e) {
    console.error(device + ' FAILED at ' + step + ': ' + e.message, errors)
    process.exitCode = 1
  } finally {
    await page.close()
  }
}
;(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--enable-unsafe-swiftshader'],
  })
  try {
    await Promise.all([run(browser, false), run(browser, true)])
  } finally {
    await browser.close()
  }
})().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
