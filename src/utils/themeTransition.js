const STYLES = ['circle', 'wipe', 'fade']
const DPR_CAP = 1.75

let running = false

function readSettings() {
  const cs = getComputedStyle(document.documentElement)
  const style = cs.getPropertyValue('--fx-style').trim()
  const duration = parseFloat(cs.getPropertyValue('--fx-duration'))
  const blur = parseFloat(cs.getPropertyValue('--fx-blur'))
  const lowEnd = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4
  const ease = (p) => 1 - Math.pow(1 - p, 3)
  return {
    style: STYLES.includes(style) ? style : 'circle',
    duration: Number.isFinite(duration) ? Math.min(2, Math.max(0.2, duration)) : 1.1,
    blur: Number.isFinite(blur) ? Math.min(lowEnd ? 8 : 40, Math.max(0, blur)) : 8,
    ease,
  }
}

function setViewVars(x, y, radius, settings) {
  const root = document.documentElement
  root.style.setProperty('--fx-x', `${x.toFixed(1)}px`)
  root.style.setProperty('--fx-y', `${y.toFixed(1)}px`)
  root.style.setProperty('--fx-radius', `${radius.toFixed(1)}px`)
  root.style.setProperty('--fx-duration', `${settings.duration}s`)
  root.style.setProperty('--fx-blur', `${settings.blur}px`)
  root.dataset.fxVtStyle = settings.style
  root.style.setProperty(
    '--fx-mask',
    settings.style === 'circle' && settings.blur > 0
      ? `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, #000 calc(var(--fx-r) - ${settings.blur}px), transparent calc(var(--fx-r) + ${settings.blur}px))`
      : 'none'
  )
}

function clearViewVars() {
  const root = document.documentElement
  root.removeAttribute('data-fx-vt-style')
  root.style.removeProperty('--fx-mask')
  root.style.removeProperty('--fx-x')
  root.style.removeProperty('--fx-y')
  root.style.removeProperty('--fx-radius')
}

function overlayFallback(next, trigger, settings, x, y, radius, commit) {
  const clone = document.body.cloneNode(true)
  clone.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'))
  clone.querySelectorAll('[data-fx-theme-overlay]').forEach((node) => node.remove())

  const overlay = document.createElement('div')
  overlay.className = 'fx-theme-overlay'
  overlay.setAttribute('aria-hidden', 'true')
  overlay.setAttribute('inert', '')
  overlay.setAttribute('data-fx-theme-overlay', '')
  overlay.dataset.theme = next
  if (settings.style === 'fade') overlay.style.opacity = '0'
  else overlay.style.clipPath = 'circle(0px at 0px 0px)'

  const inner = document.createElement('div')
  inner.className = 'fx-theme-overlay-inner'
  inner.style.transform = `translateY(${-window.scrollY}px)`
  inner.append(clone)
  overlay.append(inner)
  document.body.append(overlay)

  commit()
  running = true
  const start = performance.now()

  const step = (now) => {
    if (document.hidden) {
      overlay.remove()
      running = false
      return
    }
    const t = Math.min(1, (now - start) / (settings.duration * 1000))
    const e = settings.ease(t)
    if (settings.style === 'circle') {
      const r = e * radius
      overlay.style.clipPath = `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`
      if (settings.blur > 0) {
        const mask = `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, #000 ${Math.max(0, r - settings.blur).toFixed(1)}px, transparent ${(r + settings.blur).toFixed(1)}px)`
        overlay.style.webkitMaskImage = mask
        overlay.style.maskImage = mask
      }
    } else if (settings.style === 'wipe') {
      overlay.style.clipPath = `polygon(0 0, ${(e * 220).toFixed(2)}% 0, 0 ${(e * 220).toFixed(2)}%)`
    } else {
      overlay.style.opacity = e.toFixed(3)
    }
    if (t < 1) {
      requestAnimationFrame(step)
    } else {
      overlay.remove()
      running = false
    }
  }
  requestAnimationFrame(step)
}

export function switchTheme(next, trigger, commit = () => {}) {
  const root = document.documentElement
  if (running || root.dataset.theme === next) return false

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || document.hidden || !trigger) {
    commit()
    return true
  }

  const settings = readSettings()
  const rect = trigger.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + settings.blur * 2

  if (typeof document.startViewTransition === 'function') {
    setViewVars(x, y, radius, settings)
    running = true
    try {
      const transition = document.startViewTransition(commit)
      transition.finished
        .catch(() => {})
        .finally(() => {
          running = false
          clearViewVars()
        })
      return true
    } catch {
      clearViewVars()
      running = false
    }
  }

  overlayFallback(next, trigger, settings, x, y, radius, commit)
  return true
}

export { DPR_CAP }
