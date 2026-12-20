import { gsap } from 'gsap'
import { startScene } from './scene.js'
import { skills, projects } from './content.js'

const $ = (selector) => document.querySelector(selector)
const root = document.documentElement
const nav = $('#nav'),
  menu = $('#menu'),
  motion = $('#motion'),
  dialog = $('dialog')
const study = $('#study')
const sections = [...document.querySelectorAll('main>section')]
const offline = location.protocol === 'file:'
const languageLink = $('#lang')
const copy = [...document.querySelectorAll('[data-ar], [data-en]')].map((node) => [
  node, node.dataset.en ?? node.textContent, node.dataset.ar ?? node.textContent,
])
const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`
const chips = (list) => `<ul class="chips">${list.map((s) => `<li dir="ltr">${s}</li>`).join('')}</ul>`
const signal = (name) => document.dispatchEvent(new Event('mesh-' + name))
const fine = matchMedia('(hover:hover) and (pointer:fine)')
const reduce = matchMedia('(prefers-reduced-motion:reduce)')
let ar = root.lang === 'ar',
  work = [],
  expanded = 0,
  dispose
const t = (en, arabic) => (ar ? arabic : en)
try {
  if (offline && localStorage.getItem('awidah-mesh-language') === 'ar') ar = true
} catch {}

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
}
menu.onclick = () => {
  const opening = !nav.classList.contains('open')
  setMenu(opening)
  if (opening) nav.querySelector('a').focus({ preventScroll: true })
}
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) setMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menu.focus()
  }
})
$('header').addEventListener('focusout', (e) => {
  if (e.relatedTarget && !$('header').contains(e.relatedTarget)) setMenu(false)
})

let selected,
  queued = false
function scrollState() {
  queued = false
  const bottom = Math.ceil(scrollY + innerHeight) >= root.scrollHeight - 2
  const index = !study.hidden
    ? 2
    : bottom
      ? 3
      : sections.reduce(
          (i, section, j) => (section.getBoundingClientRect().top <= innerHeight * 0.41 ? j : i),
          0
        )
  $('header').classList.toggle('solid', !study.hidden || scrollY > 35)
  if (selected === index) return
  selected = index
  root.dataset.section = sections[index].id
  for (const [j, link] of [...nav.children].entries()) {
    if (index === j) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
function queueScroll() {
  if (!queued) {
    queued = true
    requestAnimationFrame(scrollState)
  }
}
addEventListener('scroll', queueScroll, { passive: true })
addEventListener('resize', queueScroll, { passive: true })

function renderSkills() {
  $('#skills').innerHTML = skills(ar)
    .map(
      ([id, title, body, list], i) => `
    <div class="skill">
      <h3><button aria-controls="group-${i}" aria-expanded="${i === expanded}">
        ${icon(id)}<span>${title}</span>${icon('plus')}
      </button></h3>
      <div id="group-${i}" class="details" aria-hidden="${i !== expanded}">
        <div><p>${body}</p>${chips(list)}</div>
      </div>
    </div>`
    )
    .join('')
}
$('#skills').onclick = (e) => {
  const button = e.target.closest('button')
  if (!button) return
  const buttons = [...document.querySelectorAll('.skill button')]
  const i = buttons.indexOf(button)
  expanded = expanded === i ? -1 : i
  root.dataset.focus = String(i)
  for (const [j, b] of buttons.entries()) {
    b.setAttribute('aria-expanded', String(j === expanded))
    $('#group-' + j).setAttribute('aria-hidden', String(j !== expanded))
  }
  signal('layout')
}

function visual(p, large = false) {
  return `<button class="visual ${p.id}" aria-haspopup="dialog" data-zoom="${p.id}" aria-label="${t('Enlarge image', 'تكبير الصورة')} · ${p.title}">
    <img src="${p.image}" loading="${large ? 'eager' : 'lazy'}" alt="${p.caption}" width="1440" height="${p.id === 'ingco' ? 830 : 940}"><span>${icon('expand')}</span>
  </button>`
}

// Public source is available only for the personal inventory application.
function sourceLink(p) {
  return p.id === 'pos' && p.repo
    ? `<a class="source" href="${p.repo}" target="_blank" rel="noopener">GitHub ${icon('out')}</a>`
    : ''
}

// A reader may reach the cards by scrolling from any section.
$('.cards').addEventListener('click', (e) => {
  if (
    e.target.closest('[data-details]') &&
    !e.ctrlKey &&
    !e.metaKey &&
    !e.shiftKey &&
    !e.altKey &&
    location.hash !== '#projects'
  )
    history.replaceState(history.state, '', '#projects')
})

function renderProjects() {
  work = projects(ar)
  gsap.killTweensOf([...document.querySelectorAll('.card')])
  $('.cards').innerHTML = work
    .map(
      (p) => `
    <article class="card">
      ${visual(p)}
      <div class="summary">
        <h3>${p.title}</h3>
        <p>${p.intro}</p>
        ${chips(p.stack)}
        <div class="links">
          <a data-details="${p.id}" href="#project/${p.id}" aria-label="${t('View details', 'تفاصيل المشروع')} · ${p.title}">${t('View details', 'تفاصيل المشروع')} ${icon('forward')}</a>
          ${sourceLink(p) || `<span>${p.kind}</span>`}
        </div>
      </div>
    </article>`
    )
    .join('')
  for (const card of document.querySelectorAll('.card')) {
    card.onpointermove = (e) => {
      if (
        !fine.matches ||
        reduce.matches ||
        motion.getAttribute('aria-pressed') === 'true' ||
        e.pointerType === 'touch'
      )
        return
      const box = card.getBoundingClientRect()
      gsap.to(card, {
        rotationY: 8 * ((e.clientX - box.left) / box.width - 0.5),
        rotationX: -7 * ((e.clientY - box.top) / box.height - 0.5),
        transformPerspective: 1100,
        duration: 0.38,
        overwrite: true,
        ease: 'power2.out',
      })
    }
    card.onpointerleave = () =>
      gsap.to(card, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.45,
        overwrite: true,
        clearProps: 'transform',
      })
  }
}
let currentId,
  currentStep = 0,
  slide = 0
function renderStudy(p) {
  document.title = p.title + ' — ' + t('Rachid Awidah', 'رشيد عويضة')
  const gallery = p.extra
    ? `<div class="slides" role="group" aria-label="${t('Screenshots', 'صور المشروع')}">
    ${[t('Dashboard', 'لوحة التقارير'), t('Sign in', 'تسجيل الدخول')].map((label, i) => `<button data-slide="${i}" aria-pressed="${slide === i}">${label}</button>`).join('')}
  </div>`
    : ''
  const shot = slide ? p.extra : p
  study.innerHTML = `
    <a class="back" data-return href="#projects">${icon('forward')}${t('All projects', 'كل المشاريع')}</a>
    <div class="studyLead">
      <div class="studyIntro">
        <p class="studyType">${p.kind}</p>
        <h1 id="studyTitle" tabindex="-1">${p.title}</h1>
        <p class="lede">${p.intro}</p>
        ${chips(p.stack)}
        ${sourceLink(p)}
      </div>
      <figure>
        ${visual({ ...p, ...shot }, true)}
        <figcaption>${shot.caption}</figcaption>
        ${gallery}
      </figure>
    </div>
    <div class="studyFacts">
      <div><h2>${t('My role', 'دوري في المشروع')}</h2><p>${p.role}</p></div>
      <div><h2>${t('Key features', 'أهمّ المواصفات')}</h2>
      <ul>${p.features.map((f) => `<li>${f}</li>`).join('')}</ul></div>
    </div>
    <div class="studyFacts">
      <div><h2>${t('The challenge', 'التحدّي')}</h2><p>${p.challenge}</p></div>
      <div><h2>${t('The solution', 'الحلّ البرمجي')}</h2><p>${p.solution}</p></div>
    </div>
    <div class="architecture">
      <h2 id="flowTitle">${t('How it works', 'كيف يعمل النظام')}</h2>
      <div role="group" aria-labelledby="flowTitle" class="flow">
        ${p.flow
          .map(
            ([symbol, label], i) => `
        ${i ? icon('forward') : ''}
        <button data-step="${i}" aria-controls="stepNote" aria-pressed="${currentStep === i}">${icon(symbol)}<bdi>${label}</bdi></button>`
          )
          .join('')}
      </div>
      <p role="status" id="stepNote">${p.flow[currentStep][2]}</p>
    </div>
    <a class="back" data-return href="#projects">${icon('forward')}${t('All projects', 'كل المشاريع')}</a>`
}
function pageTitle() {
  return t(
    'Rachid Awidah — Computer Engineer & Full-Stack Web Developer',
    'رشيد عويضة — مهندس حواسيب ومطوّر ويب متكامل'
  )
}
function route(languageChange = false) {
  const p = work.find((item) => location.hash === '#project/' + item.id)
  const previous = currentId
  currentId = p?.id
  if (!previous && !p) return
  if (dialog.open) dialog.close()
  if (previous !== currentId) {
    currentStep = 0
    slide = 0
  }
  root.classList.toggle('reading', !!p)
  study.hidden = !p
  sections.forEach((section) => {
    section.hidden = !!p
  })
  signal('dialog')
  if (p) {
    renderStudy(p)
    if (!languageChange) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      $('#studyTitle').focus({ preventScroll: true })
    }
  } else {
    study.replaceChildren()
    document.title = pageTitle()
    const target = sections.find((node) => '#' + node.id === location.hash) || $('#projects')
    const link = document.querySelector('[data-details="' + previous + '"]')
    target.scrollIntoView({ block: 'start', behavior: 'instant' })
    if (target.id === 'projects' && link) {
      link.focus({ preventScroll: true })
      if (link.getBoundingClientRect().bottom > innerHeight)
        link.closest('.card').scrollIntoView({ block: 'center', behavior: 'instant' })
    }
  }
  signal('layout')
  scrollState()
}
addEventListener('hashchange', () => route())

study.addEventListener('click', (e) => {
  const button = e.target.closest('button')
  if (!button) return
  const p = work.find((item) => item.id === currentId)
  if (button.hasAttribute('data-step')) {
    currentStep = Number(button.dataset.step)
    for (const node of study.querySelectorAll('[data-step]'))
      node.setAttribute('aria-pressed', String(node === button))
    $('#stepNote').textContent = p.flow[currentStep][2]
  } else if (button.hasAttribute('data-slide')) {
    slide = Number(button.dataset.slide)
    const shot = slide ? p.extra : p
    const img = study.querySelector('figure img')
    img.src = shot.image
    img.alt = shot.caption
    study.querySelector('figcaption').textContent = shot.caption
    for (const node of study.querySelectorAll('[data-slide]'))
      node.setAttribute('aria-pressed', String(node === button))
  }
})

$('main').addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-zoom]')
  if (!trigger) return
  const p = work.find((item) => item.id === trigger.dataset.zoom)
  const shot = trigger.closest('#study') && slide ? p.extra : p
  const image = new Image()
  image.alt = shot.caption
  image.src = shot.image
  const caption = document.createElement('p')
  caption.textContent = shot.caption
  $('#imageTitle').textContent = p.title
  $('.imageView').replaceChildren(image, caption)
  dialog.showModal()
  dialog.scrollTop = 0
  signal('dialog')
})
$('#dismiss').onclick = () => dialog.close()
dialog.addEventListener('click', (e) => {
  if (e.target !== dialog) return
  const rect = dialog.getBoundingClientRect()
  if (
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  )
    dialog.close()
})
dialog.addEventListener('close', () => {
  $('.imageView').replaceChildren()
  signal('dialog')
})

function motionLabel() {
  const paused = motion.getAttribute('aria-pressed') === 'true'
  const label = paused ? t('Play motion', 'تشغيل الحركة') : t('Pause motion', 'إيقاف الحركة')
  motion.title = label
  motion.setAttribute('aria-label', t('Pause motion', 'إيقاف الحركة'))
  motion.querySelector('use').setAttribute('href', paused ? '#play' : '#pause')
  root.classList.toggle('paused', paused)
}
new MutationObserver(motionLabel).observe(motion, {
  attributes: true,
  attributeFilter: ['aria-pressed'],
})
function localize() {
  root.lang = ar ? 'ar' : 'en'
  root.dir = ar ? 'rtl' : 'ltr'
  document.title = pageTitle()
  for (const [node, en, arabic] of copy) node.textContent = t(en, arabic)
  languageLink.lang = ar ? 'en' : 'ar'
  $('.signature').setAttribute('aria-label', t('Rachid Awidah', 'رشيد عويضة'))
  $('.mindset img').alt = t('Rachid Awidah', 'رشيد عويضة')
  nav.setAttribute('aria-label', t('Navigation', 'التنقل'))
  $('.cv').setAttribute('aria-label', t('Download résumé', 'تحميل السيرة الذاتية'))
  menu.setAttribute('aria-label', t('Navigation', 'قائمة التنقل'))
  $('#dismiss').setAttribute('aria-label', t('Close', 'إغلاق'))
  renderSkills()
  renderProjects()
  route(!!currentId)
  motionLabel()
  signal('layout')
  queueScroll()
}
languageLink.onclick = (event) => {
  // Keep the project or section when following the regular, crawlable language link.
  if (!offline) {
    languageLink.hash = currentId ? location.hash : (root.dataset.section === 'home' ? '' : root.dataset.section)
    return
  }
  event.preventDefault()
  ar = !ar
  localize()
  try {
    localStorage.setItem('awidah-mesh-language', root.lang)
  } catch {}
}
function initScene() {
  try {
    dispose = startScene($('#mesh'), motion)
  } catch (e) {
    root.dataset.scene = 'fallback'
    motion.hidden = true
    console.warn('3D preview unavailable', e)
  }
}
localize()
scrollState()
initScene()
addEventListener('pagehide', () => {
  dispose?.()
  gsap.killTweensOf([...document.querySelectorAll('.card')])
})
addEventListener('pageshow', (e) => {
  if (e.persisted) initScene()
})
