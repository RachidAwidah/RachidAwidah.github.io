const assert = require('node:assert/strict')
const path = require('path'),
  fs = require('fs'),
  { pathToFileURL } = require('url')
const { chromium } = require('playwright')
const url = pathToFileURL(path.resolve(process.argv[2] || 'index.html')).href
;(async () => {
  const b = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--enable-unsafe-swiftshader'],
  })
  try {
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
    ]) {
      const mobile = width < 760
      const page = await b.newPage({
        viewport: { width, height },
        offline: true,
        isMobile: mobile,
        hasTouch: mobile,
        acceptDownloads: true,
      })
      page.setDefaultTimeout(7500)
      const errs = []
      page.on('console', (m) => {
        if (m.type() === 'error') errs.push(m.text().slice(0, 200))
      })
      page.on('pageerror', (m) => errs.push(m.message))
      page.on('request', (req) => {
        if (/^https?:/.test(req.url())) errs.push('Unexpected request ' + req.url())
      })
      await page.addInitScript(() => {
        const proto = WebGL2RenderingContext.prototype
        const render = proto.drawElements
        window.edgeDraws = 0
        proto.drawElements = function (mode, ...args) {
          if (mode === this.LINES) window.edgeDraws++
          return render.call(this, mode, ...args)
        }
      })
      await page.goto(url)
      await page.waitForFunction(() => document.documentElement.dataset.scene === 'ready')
      await page.waitForTimeout(500)

      const stats = await page.evaluate(async () => {
        const initial = window.edgeDraws
        const a = performance.now()

        for (let i = 0; i < 180; i++) {
          await new Promise(requestAnimationFrame)
          if (i % 3 === 0) {
            window.dispatchEvent(
              new PointerEvent('pointermove', {
                pointerType: 'mouse',
                clientX: innerWidth * 0.7 + 140 * Math.sin(i / 15),
                clientY: innerHeight * 0.6 + 105 * Math.cos(i / 25),
              })
            )
          }
          if (i >= 30)
            scrollTo({
              top: ((i - 30) / 149) * (document.documentElement.scrollHeight - innerHeight),
              behavior: 'instant',
            })
        }
        const dt = (performance.now() - a) / 1000
        return {
          duration: dt,
          drawFPS: ((window.edgeDraws - initial) / dt).toFixed(1),
          draws: window.edgeDraws - initial,
        }
      })
      console.log(width, stats)
      assert(stats.draws > 160)
      await page.click('#motion')
      await page.waitForTimeout(240)
      const n = await page.evaluate(() => window.edgeDraws)
      await page.waitForTimeout(350)
      assert.equal(await page.evaluate(() => window.edgeDraws), n)
      await page.click('#motion')
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
      if (mobile) {
        await page.focus('#menu')
        await page.keyboard.press('Enter')
        assert(await page.evaluate(() => document.activeElement === document.querySelector('nav a')))
        await page.keyboard.press('Escape')
        assert.equal(await page.evaluate(() => document.activeElement.id), 'menu')
      }
      await page.click('.cta')
      await page.waitForFunction(() => document.documentElement.dataset.section === 'projects')
      await page.waitForTimeout(950)
      if (!mobile) {
        const el = page.locator('.card').first()
        await el.hover({ position: { x: 50, y: 110 } })
        await page.waitForTimeout(390)
        assert.match(await el.evaluate((e) => getComputedStyle(e).transform), /matrix3d/)
        await page.mouse.move(10, 10)
        await page.waitForTimeout(520)
      }
      await page.focus('.card a[data-details="ingco"]')
      await page.keyboard.press('Enter')
      await page.waitForFunction(() => location.hash === '#project/ingco')
      await page.waitForSelector('#study h1')
      await page.waitForTimeout(300)
      const studyFrames = await page.evaluate(() => window.edgeDraws)
      await page.waitForTimeout(360)
      assert.equal(
        await page.evaluate(() => window.edgeDraws),
        studyFrames,
        'Hidden scene kept rendering on study page'
      )
      await page.focus('#study [data-zoom]:visible')
      await page.keyboard.press('Enter')
      await page.waitForSelector('dialog[open]')
      await page.waitForTimeout(240)
      const dialogframes = await page.evaluate(() => window.edgeDraws)
      await page.waitForTimeout(260)
      assert.equal(await page.evaluate(() => window.edgeDraws), dialogframes)
      await page.keyboard.press('Escape')
      await page.waitForSelector('dialog', { state: 'hidden' })
      await page.waitForTimeout(240)
      assert.equal(
        await page.evaluate(() => window.edgeDraws),
        studyFrames,
        'Closing a photo resumed the hidden scene'
      )
      await page.click('#study [data-return]:visible')
      await page.waitForSelector('#study', { state: 'hidden' })
      await page.waitForFunction((draws) => window.edgeDraws > draws + 2, studyFrames)
      const downloadPromise = page.waitForEvent('download')
      await page.click('.cv')
      const download = await downloadPromise
      assert(fs.readFileSync(await download.path()).equals(fs.readFileSync('Rachid-Awidah-CV.pdf')))
      await page.evaluate(() => {
        window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }))
      })
      assert.equal(await page.getAttribute('html', 'data-scene'), 'disposed')
      await page.evaluate(() =>
        window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))
      )
      await page.waitForFunction(() => document.documentElement.dataset.scene === 'ready')
      await page.evaluate(() =>
        document
          .querySelector('#mesh')
          .getContext('webgl2')
          .getExtension('WEBGL_lose_context')
          .loseContext()
      )
      await page.waitForFunction(() => document.documentElement.dataset.scene === 'fallback')
      assert.deepEqual(errs, [])
      console.log(
        width,
        'pause, navigation, keyboard, study pause/resume, dialog, CV, disposal, restoration and context loss passed'
      )
      await page.close()
    }
  } finally {
    await b.close()
  }
})().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
