import './style.css'

/* ── Atlas — shared header, footer, interactions ── */

const NAV_ITEMS = [
  { key: 'home', label: 'The shop', href: 'index.html' },
  { key: 'maps', label: 'Maps', href: 'maps.html' },
  { key: 'press', label: 'The press', href: 'press.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html' },
]

export function renderHeader(activeKey) {
  const host = document.getElementById('site-header')
  if (!host) return
  const list = NAV_ITEMS
    .map(
      (item) =>
        `<li><a href="/atlas/${item.href}" class="${item.key === activeKey ? 'active' : ''}" ${item.key === activeKey ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    )
    .join('')

  host.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="/atlas/index.html" aria-label="Atlas — home">
        <span class="brand-mark" aria-hidden="true"></span>
        <span class="brand-name">Atlas<sup>Berlin</sup></span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <ul class="nav-list" id="navList">
          ${list}
          <li class="nav-cta"><a class="btn btn-rust" href="/atlas/maps.html">The maps</a></li>
        </ul>
        <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navList" aria-label="Toggle menu">
          <span class="bar"></span><span class="bar"></span><span class="bar"></span>
        </button>
      </nav>
    </div>
  `

  const btn = host.querySelector('#menuBtn')
  const listEl = host.querySelector('#navList')
  const body = document.body

  const close = () => {
    listEl.classList.remove('open')
    btn.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    body.style.overflow = ''
  }

  btn.addEventListener('click', () => {
    const open = listEl.classList.toggle('open')
    btn.classList.toggle('open', open)
    btn.setAttribute('aria-expanded', String(open))
    body.style.overflow = open ? 'hidden' : ''
  })

  listEl.querySelectorAll('a').forEach((a) => a.addEventListener('click', close))
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && listEl.classList.contains('open')) close()
  })

  const onScroll = () => host.classList.toggle('scrolled', window.scrollY > 30)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function renderFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  host.innerHTML = `
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <a class="brand" href="/atlas/index.html" aria-label="Atlas — home">
            <span class="brand-mark" aria-hidden="true"></span>
            <span class="brand-name">Atlas<sup>Berlin</sup></span>
          </a>
          <p class="footer-tag">Maps and letterpress in Kreuzberg — antique charts, hand-drawn city maps, and a press that has dented paper since 1927.</p>
        </div>
        <div class="footer-cols">
          <div class="footer-col">
            <h4>The shop</h4>
            <ul>
              <li><a href="/atlas/index.html">Home</a></li>
              <li><a href="/atlas/maps.html">The maps</a></li>
              <li><a href="/atlas/press.html">The press</a></li>
              <li><a href="/atlas/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Find us</h4>
            <ul>
              <li><a href="/atlas/contact.html">Oranienstraße 43, Berlin</a></li>
              <li><a href="mailto:post@atlas-karten.de">post@atlas-karten.de</a></li>
              <li><a href="tel:+49306154220">+49 30 615 42 20</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Remember</h4>
            <ul>
              <li><span style="color:var(--ink-soft)">Open Tue–Sun, 11–19</span></li>
              <li><span style="color:var(--ink-soft)">The kettle is always on</span></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 Atlas Karten &amp; Druck. Find your way on paper.</span>
        <span class="bearings">Paper remembers pressure</span>
      </div>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          io.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  els.forEach((el) => io.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  const status = form.querySelector('.form-status')
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = form.querySelector('#name').value.trim()
    const email = form.querySelector('#email').value.trim()
    const message = form.querySelector('#message').value.trim()
    if (!name || !email || !message) {
      status.textContent = 'Please fill in every field — the shop reads everything.'
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'That email doesn\u2019t look quite right — check it once more.'
      return
    }
    status.textContent = `Danke, ${name}. Your letter is on the map table — expect an answer within two days.`
    form.reset()
  })
}

export function initCta() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'))
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    })
  })
}
