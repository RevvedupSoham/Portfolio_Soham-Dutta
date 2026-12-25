const all = (s) => [...document.querySelectorAll(s)]
const cap = (n) => Math.min(1, Math.max(0, n))
const ease = (n) => {
  n = cap(n)
  return n * n * (3 - 2 * n)
}
const titleObserver = new IntersectionObserver(
  (items) =>
    items.forEach((item) => {
      if (item.isIntersecting) {
        item.target.classList.add('ready')
        titleObserver.unobserve(item.target)
      }
    }),
  { rootMargin: '0px 0px -7% 0px' },
)
all('h1,h2').forEach((h) => {
  const label = h.innerText.trim()
  h.setAttribute('aria-label', label.replace(/\s+/g, ' '))
  let j = 0
  h.innerHTML = label
    .split(/(\s+)/)
    .map((w) =>
      w.includes('\n')
        ? '<br>'
        : w === ' '
          ? w
          : '<b class="word" aria-hidden="true">' +
            [...w]
              .map(
                (c) =>
                  '<i class="glyph' +
                  (c === '.' ? ' dot' : '') +
                  '">' +
                  c +
                  '</i>',
              )
              .join('') +
            '</b>',
    )
    .join('')
  h.querySelectorAll('.glyph').forEach((g) =>
    g.style.setProperty('--delay', j++ * 42 + 70 + 'ms'),
  )
  if (h.tagName === 'H2') titleObserver.observe(h)
})
all('nav a').forEach((a) => {
  const v = a.textContent
  a.setAttribute('aria-label', v)
  a.innerHTML =
    '<span class="navtext"><i data-copy="' + v + '">' + v + '</i></span>'
})
const journey = $('.journey'),
  timeButton = $('#time'),
  cards = all('.project'),
  horizon = $('.horizon')
let night = false,
  scheduled = false
cards.forEach((c, i) => c.style.setProperty('--offset', (i - 2) * 10 + 'px'))
// Ease only the artwork. Native scroll, focus and anchor navigation stay untouched.
let previous = 0
const values = new WeakMap()
function updateMotion(now = performance.now()) {
  scheduled = false
  const dt = Math.max(1, Math.min(34, now - previous))
  const snap = !previous || paused
  previous = now
  const height = innerHeight,
    depth = paused
      ? 0
      : ease(
          -journey.getBoundingClientRect().top /
            Math.max(1, journey.offsetHeight - hero.offsetHeight * 0.25),
        )
  const bounds = cards.map((c) => ({
    top: c.offsetTop - scrollY,
    height: c.offsetHeight,
    sticky: getComputedStyle(c).position === 'sticky',
  }))
  const rise = paused
    ? 0
    : cap(horizon.parentElement.getBoundingClientRect().top / height)
  function smooth(el, key, target, ms = 72, scale = 1, unit = '') {
    if (!values.has(el)) values.set(el, {})
    const state = values.get(el),
      old = state[key]
    if (old === target) return
    let value =
      snap || old === undefined
        ? target
        : target + (old - target) * Math.exp(-dt / ms)
    if (Math.abs(value - target) < 0.0004) value = target
    else schedule()
    state[key] = value
    el.style.setProperty(key, value * scale + unit)
  }
  smooth(hero, '--depth', depth)
  const current = values.get(hero)['--depth']
  hero.querySelectorAll('header,.intro,.herofoot').forEach((el) => {
    if (el.inert !== current > 0.34) el.inert = current > 0.34
  })
  hero.style.setProperty('--fade', ease((current - 0.68) / 0.32))
  smooth(hero, '--dusk', night ? 1 : ease((depth - 0.04) / 0.63), 155)
  cards.forEach((card, i) => {
    const b = bounds[i],
      next = bounds[i + 1]
    smooth(
      card,
      '--stacked',
      !paused && next && b.sticky
        ? ease(1 - (next.top - b.top) / Math.max(1, b.height))
        : 0,
    )
    smooth(card, '--enter', paused ? 0 : ease((b.top / height - 0.54) / 0.57))
  })
  smooth(horizon, '--rise', rise, 90, 20, '%')
}
function schedule() {
  if (!scheduled) {
    scheduled = true
    requestAnimationFrame(updateMotion)
  }
}
window.addEventListener('scroll', schedule, { passive: true })
window.addEventListener('resize', schedule)
motion.addEventListener('click', schedule)
media.addEventListener('change', schedule)
timeButton.onclick = () => {
  night = !night
  root.classList.toggle('night', night)
  timeButton.title = night ? 'Switch to sunset' : 'Switch to night'
  timeButton.setAttribute('aria-label', timeButton.title)
  timeButton.querySelector('svg').innerHTML = night
    ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>'
    : '<path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z"/>'
  if (!paused)
    timeButton.animate(
      [
        { rotate: '-135deg', scale: 0.5 },
        { rotate: '0deg', scale: 1 },
      ],
      { duration: 520, easing: 'ease-out' },
    )
  schedule()
}
all('.hero .pill,.project').forEach((el) => {
  let isCard = el.classList.contains('project')
  const move = (x, y) => {
    if (isCard) {
      el.style.setProperty('--panX', x * 32 + 'px')
      el.style.setProperty('--panY', y * 28 + 'px')
    } else el.style.translate = x * 14 + 'px ' + y * 10 + 'px'
  }
  el.onpointermove = (e) => {
    if (paused || e.pointerType !== 'mouse') return
    let r = el.getBoundingClientRect()
    move(
      (e.clientX - r.left) / r.width - 0.5,
      (e.clientY - r.top) / r.height - 0.5,
    )
  }
  el.onpointerleave = () => move(0, 0)
})
let panelOrigin,
  closing = false
function enterPanel(card) {
  dlg.classList.remove('closing')
  panelOrigin = null
  if (paused) return
  const from = card.querySelector('.art').getBoundingClientRect(),
    to = dlg.getBoundingClientRect()
  panelOrigin =
    'translate(' +
    (from.left + from.width / 2 - to.left - to.width / 2) +
    'px,' +
    (from.top + from.height / 2 - to.top - to.height / 2) +
    'px) scale(.48)'
  dlg.animate(
    [
      { transform: panelOrigin, opacity: 0, borderRadius: '80px' },
      { transform: 'none', opacity: 1, borderRadius: '20px' },
    ],
    { duration: 570, easing: 'cubic-bezier(.17,.8,.18,1)' },
  )
  dlg.querySelector('article').animate(
    [
      { transform: 'translateY(28px)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 390, delay: 150, fill: 'backwards' },
  )
}
function exitPanel() {
  if (closing) return
  if (paused || !panelOrigin) return dlg.close()
  closing = true
  const { transform, opacity } = getComputedStyle(dlg)
  dlg.getAnimations().forEach((a) => a.cancel())
  dlg.classList.add('closing')
  dlg.animate(
    [
      { transform, opacity },
      { transform: panelOrigin, opacity: 0, borderRadius: '80px' },
    ],
    { duration: 330, easing: 'cubic-bezier(.42,0,.32,1)' },
  ).onfinish = () => {
    dlg.close()
    closing = false
  }
}
const globe = $('#orbit'),
  pen = globe.getContext('2d')
globe.width = 900
globe.height = 562
let targetLongitude = 0,
  longitude = 0,
  globeFrame,
  visible = false,
  stamp = 0
function renderGlobe(ms) {
  if (!visible) return
  if (!paused) globeFrame = requestAnimationFrame(renderGlobe)
  longitude +=
    (targetLongitude - longitude) *
    (1 - Math.exp(-Math.min(40, ms - stamp) / 115))
  stamp = ms
  const angle = paused ? 0 : ms * 0.00018 + longitude
  pen.clearRect(0, 0, 900, 562)
  pen.save()
  pen.translate(450, 280)
  pen.rotate(-0.3)
  const hot = night ? '135,197,255' : '255,128,89'
  const halo = pen.createRadialGradient(0, 0, 20, 0, 0, 280)
  halo.addColorStop(0, 'rgba(' + hot + ',.02)')
  halo.addColorStop(0.7, 'rgba(' + hot + ',.15)')
  halo.addColorStop(1, 'transparent')
  pen.fillStyle = halo
  pen.fillRect(-300, -300, 600, 600)
  for (let i = -21; i <= 21; i++) {
    let phi = (i * Math.PI) / 44,
      cos = Math.cos(phi),
      n = Math.round(88 * cos)
    for (let j = 0; j < n; j++) {
      let lon = (j * Math.PI * 2) / n + angle,
        z = Math.cos(lon) * cos
      if (z < 0) continue
      let x = Math.sin(lon) * cos,
        y = Math.sin(phi)
      pen.fillStyle = 'rgb(' + hot + ')'
      pen.globalAlpha = 0.22 + z * 0.68
      pen.beginPath()
      pen.arc(210 * x, 210 * y, 1.4 + z * 1.7, 0, 7)
      pen.fill()
    }
  }
  pen.globalAlpha = 1
  for (let j = 0; j < 2; j++) {
    pen.save()
    pen.rotate(0.15 - j * 0.47)
    pen.strokeStyle = 'rgba(' + hot + ',.52)'
    pen.lineWidth = 1.8
    pen.beginPath()
    pen.ellipse(0, 0, 395 - j * 55, 78 + j * 25, 0, 0, 7)
    pen.stroke()
    pen.fillStyle = '#fff7de'
    pen.beginPath()
    pen.arc(
      (395 - j * 55) * Math.cos(angle * 3 + j * 2),
      (78 + j * 25) * Math.sin(angle * 3 + j * 2),
      7,
      0,
      7,
    )
    pen.fill()
    pen.restore()
  }
  pen.restore()
}
globe.onpointermove = (e) => {
  if (!paused) targetLongitude = (e.offsetX / globe.clientWidth - 0.5) * 2
}
globe.onpointerleave = () => {
  targetLongitude = 0
}
function globeStart() {
  cancelAnimationFrame(globeFrame)
  stamp = -50
  globeFrame = requestAnimationFrame(renderGlobe)
}
new IntersectionObserver(([r]) => {
  visible = r.isIntersecting
  globeStart()
}).observe(globe)
motion.addEventListener('click', globeStart)
media.addEventListener('change', globeStart)
updateMotion()
