let running = false

function originFrom(trigger) {
  const rect = trigger.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  return { x, y, radius }
}

function setViewVars({ x, y, radius }) {
  const root = document.documentElement
  root.style.setProperty('--fx-x', `${x}px`)
  root.style.setProperty('--fx-y', `${y}px`)
  root.style.setProperty('--fx-radius', `${radius}px`)
  root.dataset.fxVtStyle = 'bloom'
}

function clearViewVars() {
  const root = document.documentElement
  root.removeAttribute('data-fx-vt-style')
  root.style.removeProperty('--fx-x')
  root.style.removeProperty('--fx-y')
  root.style.removeProperty('--fx-radius')
}

export function switchTheme(next, trigger, commit = () => {}) {
  const root = document.documentElement
  if (running || root.dataset.theme === next) return false

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || document.hidden || !trigger || typeof document.startViewTransition !== 'function') {
    commit()
    return true
  }

  const origin = originFrom(trigger)
  setViewVars(origin)
  running = true
  try {
    const transition = document.startViewTransition(commit)
    transition.finished.catch(() => {}).finally(() => {
      running = false
      clearViewVars()
    })
  } catch {
    clearViewVars()
    running = false
    commit()
  }
  return true
}
