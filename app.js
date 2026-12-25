const $ = (s) => document.querySelector(s),
  root = document.documentElement
const github = 'https://github.com/RevvedupSoham/'
const projects = [
  [
    'Flowdesk',
    'A shared service desk for tracking IT issues from the first report to resolution.',
    'React · TypeScript · Node.js · Supabase · Docker',
    'When a ticket is reopened, the next technician needs to see what happened before. I designed workflows for assigning, pausing and reopening tickets, with resolution notes and a timestamped activity history.',
    'I used AI coding tools to build the interface and API, configured Supabase authentication and deployed the Docker service on Render. The project passed 13 automated tests. The demo uses a shared queue, so please use sample data only.',
    'Flowdesk-ITSM',
    'https://flowdesk-itsm.onrender.com/',
    'linear-gradient(120deg,#10263b,#178987,#83dfbf)',
  ],
  [
    'EvalScribe',
    'Handwriting recognition for exam answer sheets.',
    'Python · Django · PyTorch · TrOCR',
    'My final-year project explores how teachers can review handwritten answers. A Django prototype takes a scan and extracts text from individual answer regions.',
    'I fine-tuned TrOCR with 2,158 handwriting samples and used another 240 for validation. I then compared the original and fine-tuned models on 600 held-out images. The current focus is short answers.',
    '',
    '',
    'linear-gradient(135deg,#312649,#a780f3)',
  ],
  [
    'DataMind',
    'Ask a database a question in plain English.',
    'Next.js · TypeScript · PostgreSQL · Groq · Recharts',
    'For the Cognizant NPN AI Hackathon, my team built a tool that turns natural-language questions into SQL and displays the results as charts and tables.',
    'The generated query goes through an independent validation step. Server-side permission checks limit what users can do, and privileged changes require confirmation.',
    'DATAMIND_byDATASPEAK',
    '',
    'linear-gradient(135deg,#0d224a,#237aee)',
  ],
  [
    'AuraOS',
    'Control a desktop with hand gestures.',
    'Python · OpenCV · MediaPipe · PyAutoGUI',
    'Moving a cursor, clicking and scrolling all start with the same input — a hand in front of a camera. I separated hand tracking from gesture recognition so I could adjust each interaction independently.',
    'For two-finger scrolling, I added release detection and inertia to give the user finer control over when scrolling stops.',
    'AuraOS-v1',
    '',
    'linear-gradient(140deg,#33142b,#e54d63)',
  ],
  [
    'CropConnect',
    'A relational backend for an agricultural platform.',
    'PHP · MySQL · SQL',
    'My contribution focused on the data behind a team-built web application. I designed relational tables and wrote SQL queries to retrieve and update records.',
    'I worked with frontend teammates to connect the PHP modules to the interface and pass records between the two layers.',
    'CropConnect',
    '',
    'linear-gradient(135deg,#0e352c,#72ae57)',
  ],
]
const jobs = [
  [
    'Mar – May 2026',
    'Cloud Computing Intern',
    'Corizo Edutech Pvt. Ltd.',
    'Gurugram',
    'Remote',
    'corizo.jpg',
    ['AWS EC2', 'S3', 'IAM', 'Linux'],
    [
      'I worked through guided AWS projects using EC2 for virtual servers, S3 for file storage and IAM to manage access to resources.',
      'I practised Linux fundamentals and explored how virtualisation and permissions affect cloud security.',
    ],
  ],
  [
    'Jan – Mar 2026',
    'Data Analytics Intern',
    'Algonive',
    'Bengaluru',
    'Remote',
    null,
    ['Python', 'SQL', 'Pandas', 'NumPy', 'Matplotlib', 'Streamlit'],
    [
      'I queried records with SQL and cleaned them in Python for two projects on Netflix recommendations and customer segmentation.',
      'I explored patterns with Matplotlib and built interactive Streamlit dashboards to present the trends I found.',
    ],
  ],
  [
    'Jul – Aug 2025',
    'Industrial Intern',
    'Ardent Computech Pvt. Ltd.',
    'Kolkata',
    'On-site',
    'ardent.png',
    ['Python', 'Technical documentation'],
    [
      'I worked alongside the team in Kolkata, writing Python code for a shared software project.',
      'I helped prepare technical documentation for project reviews, explaining how the application worked and how the team implemented it.',
    ],
  ],
]
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
function art(i) {
  let content = [
    `<g transform="translate(0 3)"><rect x="28" y="22" width="424" height="222" rx="10" fill="#f2f5fa"/><path fill="#102637" d="M28 34Q28 22 40 22H123V244H39Q28 244 28 233Z"/><text x="41" y="49" font-size="14" fill="white">Flowdesk</text><text x="141" y="52" font-size="16" fill="#172638">All tickets</text><rect x="371" y="34" width="65" height="22" rx="5" fill="#08766c"/><text x="381" y="48" fill="#fff" font-size="9">+ New ticket</text>${repeat(6, (j) => `<rect x="42" y="${75 + 22 * j}" width="${j % 2 ? 45 : 60}" height="6" rx="3" fill="${j ? '#557384' : '#94ffe3'}"/>`)}${repeat(3, (j) => `<rect x="${140 + j * 100}" y="72" width="93" height="48" rx="6" fill="white"/><text x="${150 + j * 100}" y="88" font-size="9" fill="#456">${['Open', 'In progress', 'Resolved'][j]}</text><text x="${150 + j * 100}" y="110" font-size="16" fill="#142b40">${[12, 7, 36][j]}</text>`)}${repeat(4, (j) => `<rect x="140" y="${130 + j * 25}" width="294" height="24" fill="white"/><text x="150" y="${146 + j * 25}" font-size="9" fill="#284152">${['Network connection', 'Reset password', 'Software access', 'Printer setup'][j]}</text><rect x="335" y="${138 + j * 25}" width="70" height="8" rx="4" fill="${['#85cdea', '#ffa576', '#63d3ad', '#63d3ad'][j]}"/>`)}</g>`,
    `<g transform="rotate(-8 240 135)"><rect x="136" y="30" width="209" height="243" rx="9" fill="#332955" opacity=".35"/><rect x="124" y="24" width="209" height="243" rx="9" fill="#fff7ef"/>${repeat(9, (j) => `<path d="M145 ${72 + j * 21}h166" stroke="#cdc5df"/>`)}<text x="145" y="57" font-size="13" fill="#573865">Exam responses</text><path d="M150 108q28-45 8-4t18-4q13-13 7 4t17-5q20 13 32-2t16-4m-82 56q24-41 12-13t26 3q24-17 28-4t36-5m-115 58q30-38 24-14t22 3q6 14 65-6" fill="none" stroke="#5b4390" stroke-width="3"/></g><rect class="scan" x="77" y="132" width="326" height="3" rx="2" fill="#bdffff"/><g fill="#271c47"><rect x="269" y="142" width="145" height="40" rx="8"/></g><text x="284" y="167" fill="#eff" font-size="15">Aa   Handwriting</text>`,
    `<rect x="58" y="56" width="364" height="169" rx="13" fill="#0e1834"/><text x="84" y="90" font-size="15" fill="#bbdcff">SELECT month, SUM(sales)</text><text x="84" y="112" font-size="15" fill="#83d4ff">FROM orders GROUP BY month</text>${repeat(12, (j) => `<rect class="bar" x="${85 + j * 26}" y="${200 - [23, 34, 20, 36, 40, 32, 50, 38, 45, 62, 47, 70][j]}" width="17" height="${[23, 34, 20, 36, 40, 32, 50, 38, 45, 62, 47, 70][j]}" rx="3" fill="#83cdff" style="animation-delay:-${j / 6}s"/>`)}`,
    `<circle cx="240" cy="135" r="107" stroke="#ffffff50" fill="none"/><circle cx="240" cy="135" r="88" stroke="#ffffff80" stroke-dasharray="2 6" fill="none"/><g stroke="#ffd5ac" stroke-width="3" fill="none"><path d="M227 227 184 163 152 130 172 124 208 148 197 58 220 55 234 134 236 31 257 33 257 133 275 55 295 60 278 145 308 96 324 104 291 190 260 230Z"/><path d="m226 226 8-92 23-1 3 97-26-96-26 14 52 82 18-85-21-12-30 94"/></g>${[
      [227, 227],
      [184, 163],
      [152, 130],
      [208, 148],
      [197, 58],
      [234, 134],
      [236, 31],
      [257, 133],
      [275, 55],
      [278, 145],
      [324, 104],
      [291, 190],
      [260, 230],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`)
      .join('')}`,
    `<circle cx="252" cy="122" r="90" fill="#ffde94"/>${repeat(12, (j) => `<path d="M-40 ${111 + j * 11} Q160 ${67 + j * 8} 535 ${260 + j * 27} L535 400H-40Z" fill="${j % 2 ? '#133d38' : '#83bb74'}"/>`)}${repeat(12, (j) => `<path d="M530 ${112 + j * 11} Q330 ${70 + j * 8} -45 ${260 + j * 27} L-45 450H535Z" fill="${j % 2 ? '#185445' : '#abc967'}"/>`)}`,
  ][i]
  return `<div class="art a${i}" aria-hidden="true"><svg class="artwork" viewBox="0 0 480 270" font-family="space"><g>${content}</g></svg></div>`
}
const dlg = $('dialog')
projects.forEach(([name, desc, stack, story, more, repo, live], i) => {
  const card = document.createElement('button')
  card.className = 'project'
  card.innerHTML =
    '<div class="lens">' +
    art(i).replace('</div>', '<span class="open">+</span></div>') +
    '</div><div class="caption"><div class="kind">' +
    [
      'Service management',
      'Handwriting recognition',
      'Natural language processing',
      'Computer vision',
      'Database design',
    ][i] +
    '</div><h3>' +
    name +
    '</h3><p>' +
    desc +
    '</p><div class="tech">' +
    stack +
    '</div><span class="read">Explore project</span></div>'
  $('#projects').append(card)
  card.onclick = () => {
    $('#detail').innerHTML =
      art(i) +
      `<article><h3 id="ptitle">${name}</h3><div class="stack">${stack}</div><p>${story}</p><p>${more}</p><div class="actions">${live ? '<a class="pill solid" href="' + live + '">Live demo</a>' : ''}${repo ? '<a class="pill" href="' + github + repo + '">View code</a>' : '<a class="pill" href="mailto:sohamdutta3762@gmail.com?subject=EvalScribe">Ask about EvalScribe</a>'}</div></article>`
    dlg.showModal()
    dlg.scrollTop = 0
    enterPanel(card)
  }
})
$('#close').onclick = () => exitPanel()
dlg.onclick = (e) => {
  if (e.target === dlg) exitPanel()
}
dlg.oncancel = (e) => {
  e.preventDefault()
  exitPanel()
}
const modeIcon = {
  Remote:
    '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',
  'On-site':
    '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
}
$('#jobs').innerHTML = jobs
  .map(
    ([date, role, org, city, mode, logo, skills, details]) =>
      `<article class="job reveal">
        <div class="job-meta">
          <span>${date}</span>
          <span class="job-mode"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">${modeIcon[mode]}</svg>${mode}</span>
        </div>
        <div class="milestone" aria-hidden="true">
          <span class="company-mark">${logo ? `<img src="${logo}" alt="" width="52" height="52" loading="lazy">` : 'A'}</span>
        </div>
        <div class="job-copy">
          <h3>${role}</h3>
          <div class="company">${org} <span>· ${city}</span></div>
          <ul>${details.map((detail) => `<li>${detail}</li>`).join('')}</ul>
          <ul class="tools" aria-label="Skills used">${skills.map((skill) => `<li>${skill}</li>`).join('')}</ul>
        </div>
      </article>`,
  )
  .join('')
const observer = new IntersectionObserver((rows) =>
  rows.forEach((r) => {
    if (r.isIntersecting) {
      r.target.classList.add('show')
      observer.unobserve(r.target)
    }
  }),
)
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
const menu = $('.burger'),
  nav = $('nav')
function toggle(on) {
  nav.classList.toggle('active', on)
  menu.setAttribute('aria-expanded', on)
}
menu.onclick = () => toggle(!nav.classList.contains('active'))
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) toggle(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toggle(false)
})
$('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('.email').textContent)
    $('#copy').textContent = 'Copied!'
  } catch {
    const r = document.createRange()
    r.selectNodeContents($('.email'))
    getSelection().removeAllRanges()
    getSelection().addRange(r)
    $('#copy').textContent = 'Email selected'
  }
  setTimeout(() => ($('#copy').textContent = 'Copy email'), 2200)
}
let paused = false,
  frame,
  active = true
const canvas = $('.land canvas'),
  ctx = canvas.getContext('2d'),
  motion = $('#motion'),
  hero = $('.hero'),
  scene = $('.scene')
function resize() {
  canvas.width = hero.clientWidth
  canvas.height = hero.clientHeight
}
resize()
window.addEventListener('resize', resize)
const sparks = Array.from({ length: 78 }, () => [
  Math.random(),
  Math.random(),
  Math.random(),
  Math.random() * 6,
])
function draw(ms) {
  if (paused || !active) return
  frame = requestAnimationFrame(draw)
  const w = canvas.width,
    h = canvas.height,
    t = ms * 0.001
  ctx.clearRect(0, 0, w, h)
  for (const [a, b, s, c] of sparks) {
    let v = (b + t * 0.018 * (s + 0.5)) % 1
    ctx.fillStyle =
      'rgba(255,168,98,' +
      0.82 * Math.sin(v * Math.PI) * (0.7 + 0.3 * Math.sin(c + t * 2)) +
      ')'
    ctx.beginPath()
    ctx.arc(
      w * a + 25 * Math.sin(c + t * 0.32),
      h * (1 - 0.62 * v),
      0.5 + s * 1.35,
      0,
      7,
    )
    ctx.fill()
  }
}
function start() {
  cancelAnimationFrame(frame)
  if (active && !paused) frame = requestAnimationFrame(draw)
}
new IntersectionObserver(([r]) => {
  active = r.isIntersecting
  start()
}).observe(hero)
hero.onpointermove = (e) => {
  if (!paused && e.pointerType === 'mouse') {
    scene.style.setProperty('--x', e.clientX / innerWidth - 0.5)
    scene.style.setProperty('--y', e.clientY / innerHeight - 0.5)
  }
}
const media = matchMedia('(prefers-reduced-motion: reduce)')
function pause(val) {
  paused = val
  root.classList.toggle('paused', val)
  motion.title = val ? 'Play motion' : 'Pause motion'
  motion.setAttribute('aria-label', motion.title)
  motion
    .querySelector('path')
    .setAttribute('d', val ? 'M6 4L20 12 6 20Z' : 'M8 5v14M16 5v14')
  const svg = $('.wanderer')
  if (val) svg.pauseAnimations()
  else svg.unpauseAnimations()
  if (val) {
    $('#role')
      .getAnimations()
      .forEach((a) => a.cancel())
    $('#role').textContent = 'Software developer'
  }
  start()
}
motion.onclick = () => pause(!paused)
pause(media.matches)
media.onchange = () => pause(media.matches)
const roles = [
  'Software developer',
  'Computer science student',
  'AI & web developer',
]
let idx = 0
setInterval(async () => {
  if (paused || !active) return
  const role = $('#role')
  try {
    await role.animate(
      [
        { opacity: 1, transform: 'none' },
        { opacity: 0, transform: 'translateY(-6px)' },
      ],
      { duration: 190, easing: 'ease-in' },
    ).finished
  } catch {
    return
  }
  if (paused) return
  idx = (idx + 1) % roles.length
  role.textContent = roles[idx]
  role.animate(
    [
      { transform: 'translateY(8px)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 420, easing: 'cubic-bezier(.2,.75,.2,1)' },
  )
}, 5000)
