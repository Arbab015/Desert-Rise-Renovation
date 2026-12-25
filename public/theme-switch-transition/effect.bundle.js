/* theme-switch-transition — customised settings (MIT, goodhandover.co.uk/web-effects/theme-switch-transition/) */
(function () {
  'use strict'

  const DPR_CAP = 1.75
  const DEFAULTS = { style: 'circle', duration: 1.1, blur: 8 }
  const STYLES = ['circle', 'wipe', 'fade']
  const root = document.documentElement

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
  const finite = (v, fallback) => {
    const n = Number(v)
    return Number.isFinite(n) ? n : fallback
  }
  const easeOut = (p) => 1 - Math.pow(1 - p, 3)

  function normalize(input) {
    const src = input || {}
    const style = STYLES.includes(src.style) ? src.style : DEFAULTS.style
    return {
      style,
      duration: clamp(finite(src.duration, DEFAULTS.duration), 0.2, 2),
      blur: clamp(finite(src.blur, DEFAULTS.blur), 0, 40),
    }
  }

  function readVars() {
    const cs = getComputedStyle(root)
    return normalize({
      style: cs.getPropertyValue('--fx-style').trim() || DEFAULTS.style,
      duration: parseFloat(cs.getPropertyValue('--fx-duration')) || DEFAULTS.duration,
      blur: parseFloat(cs.getPropertyValue('--fx-blur')) || DEFAULTS.blur,
    })
  }

  function lowEndDevice() {
    const cores = navigator.hardwareConcurrency || 8
    const memory = navigator.deviceMemory || 8
    return cores <= 4 || memory <= 4 || window.matchMedia('(max-width: 420px)').matches
  }

  function effectiveBlur(blur) {
    return lowEndDevice() ? Math.min(blur, 8) : blur
  }

  function toggleOf(layer) {
    return layer.querySelector('[data-fx-toggle]')
  }

  function paintLayer(layer, isDark) {
    layer.classList.toggle('dark', isDark)
    const button = toggleOf(layer)
    if (button) {
      button.setAttribute('aria-checked', String(isDark))
      const glyph = button.querySelector('span')
      if (glyph) glyph.textContent = isDark ? '☾' : '☀'
    }
  }

  function create(stage, params) {
    if (!stage) return null
    const layers = Array.from(stage.querySelectorAll('[data-layer]'))
    if (layers.length < 2) return null

    let p = normalize(params || readVars())
    let active = 0
    let dark = false
    let anim = null
    let paused = false
    let reduced = false
    let fullPage = false
    let visible = true
    let pointerActive = false
    let idle = performance.now()
    let rafId = 0
    let last = performance.now()
    let fps = 60
    let fpsAt = last

    const meter = document.querySelector('[data-fx-meter]')
    const mctx = meter ? meter.getContext('2d') : null
    const fpsOut = document.querySelector('[data-fx-fps]')

    function syncVars() {
      root.style.setProperty('--fx-style', p.style)
      root.style.setProperty('--fx-duration', p.duration + 's')
      root.style.setProperty('--fx-blur', effectiveBlur(p.blur) + 'px')
    }

    function setActive(index) {
      active = index
      layers.forEach((layer, i) => {
        const on = i === active
        layer.style.zIndex = on ? '2' : '1'
        layer.classList.remove('top')
        layer.style.removeProperty('--clip')
        layer.style.removeProperty('--mask')
        layer.style.removeProperty('--opacity')
        if (on) {
          layer.removeAttribute('aria-hidden')
          layer.removeAttribute('inert')
          const tg = toggleOf(layer)
          if (tg) tg.removeAttribute('tabindex')
        } else {
          layer.setAttribute('aria-hidden', 'true')
          layer.setAttribute('inert', '')
          const tg = toggleOf(layer)
          if (tg) tg.setAttribute('tabindex', '-1')
        }
      })
    }

    function computeReveal(e, x, y) {
      const W = stage.clientWidth
      const H = stage.clientHeight
      const blur = effectiveBlur(p.blur)
      let clip = 'inset(0)'
      let mask = 'none'
      let opacity = '1'

      if (p.style === 'circle') {
        const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + blur * 2
        const r = e * R
        clip = `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`
        if (blur > 0) {
          mask = `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, #000 ${Math.max(0, r - blur).toFixed(1)}px, transparent ${(r + blur).toFixed(1)}px)`
        }
      } else if (p.style === 'wipe') {
        const reach = e * 220
        clip = `polygon(0 0, ${reach.toFixed(2)}% 0, 0 ${reach.toFixed(2)}%)`
        if (blur > 0) {
          const feather = (blur / Math.max(1, Math.hypot(W, H))) * 220
          mask = `linear-gradient(135deg, #000 ${Math.max(0, reach - feather).toFixed(2)}%, transparent ${(reach + feather).toFixed(2)}%)`
        }
      } else {
        opacity = e.toFixed(3)
      }
      return { clip, mask, opacity }
    }

    function applyFrame() {
      if (!anim) return
      const e = easeOut(Math.min(1, anim.t))
      const v = computeReveal(e, anim.x, anim.y)
      const top = anim.incoming
      top.style.setProperty('--clip', v.clip)
      top.style.setProperty('--mask', v.mask)
      top.style.setProperty('--opacity', v.opacity)
    }

    function finish() {
      if (!anim) return
      const { outgoing, targetDark } = anim
      const focusWasHere = outgoing.contains(document.activeElement)
      applyFrame()
      anim = null
      dark = targetDark
      setActive(1 - active)
      paintLayer(layers[active], dark)
      if (focusWasHere) toggleOf(layers[active])?.focus({ preventScroll: true })
      ensureLoop()
    }

    function overlayFallback(targetDark, trigger, apply) {
      const r = trigger.getBoundingClientRect()
      const x = r.left + r.width / 2
      const y = r.top + r.height / 2
      const W = window.innerWidth
      const H = window.innerHeight
      const blur = effectiveBlur(p.blur)
      const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + blur * 2

      const clone = document.body.cloneNode(true)
      clone.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'))
      clone.querySelectorAll('[data-fx-overlay-copy]').forEach((node) => node.remove())

      const overlay = document.createElement('div')
      overlay.className = 'fx-overlay-copy'
      overlay.setAttribute('aria-hidden', 'true')
      overlay.setAttribute('inert', '')
      overlay.setAttribute('data-fx-overlay-copy', '')
      overlay.dataset.theme = targetDark ? 'dark' : 'light'
      const inner = document.createElement('div')
      inner.className = 'fx-overlay-copy-inner'
      inner.style.transform = `translateY(${-window.scrollY}px)`
      inner.append(clone)
      overlay.append(inner)
      document.body.append(overlay)

      if (p.style === 'fade') overlay.style.opacity = '0'
      else overlay.style.clipPath = 'circle(0px at 0px 0px)'
      apply()

      dark = targetDark
      const start = performance.now()
      const step = (now) => {
        const t = Math.min(1, (now - start) / (p.duration * 1000))
        const e = easeOut(t)
        if (p.style === 'circle') {
          const radius = e * R
          overlay.style.clipPath = `circle(${radius.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`
          if (blur > 0) {
            const mask = `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, #000 ${Math.max(0, radius - blur).toFixed(1)}px, transparent ${(radius + blur).toFixed(1)}px)`
            overlay.style.webkitMaskImage = mask
            overlay.style.maskImage = mask
          }
        } else if (p.style === 'wipe') {
          overlay.style.clipPath = `polygon(0 0, ${(e * 220).toFixed(2)}% 0, 0 ${(e * 220).toFixed(2)}%)`
        } else {
          overlay.style.opacity = e.toFixed(3)
        }
        if (t < 1 && visible && !document.hidden) {
          requestAnimationFrame(step)
        } else {
          overlay.remove()
        }
      }
      requestAnimationFrame(step)
    }

    function runFullPage(targetDark, trigger) {
      const r = trigger.getBoundingClientRect()
      const x = r.left + r.width / 2
      const y = r.top + r.height / 2
      const blur = effectiveBlur(p.blur)
      const R = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + blur * 2

      root.style.setProperty('--fx-x', `${x.toFixed(1)}px`)
      root.style.setProperty('--fx-y', `${y.toFixed(1)}px`)
      root.style.setProperty('--fx-radius', `${R.toFixed(1)}px`)
      root.style.setProperty('--fx-duration', `${p.duration}s`)
      root.style.setProperty('--fx-blur', `${blur}px`)
      root.dataset.fxVtStyle = p.style
      root.style.setProperty(
        '--fx-mask',
        p.style === 'circle' && blur > 0
          ? `radial-gradient(circle at ${x.toFixed(1)}px ${y.toFixed(1)}px, #000 calc(var(--fx-r) - ${blur}px), transparent calc(var(--fx-r) + ${blur}px))`
          : 'none'
      )

      const apply = () => {
        root.dataset.theme = targetDark ? 'dark' : 'light'
        paintLayer(layers[active], targetDark)
      }

      dark = targetDark
      if (typeof document.startViewTransition === 'function') {
        try {
          const vt = document.startViewTransition(apply)
          vt.finished
            .catch(() => {})
            .finally(() => {
              root.removeAttribute('data-fx-vt-style')
              root.style.removeProperty('--fx-mask')
            })
        } catch {
          root.removeAttribute('data-fx-vt-style')
          root.style.removeProperty('--fx-mask')
          overlayFallback(targetDark, trigger, apply)
        }
      } else {
        overlayFallback(targetDark, trigger, apply)
      }
    }

    function toggle(trigger) {
      if (anim) return
      const tg = trigger || toggleOf(layers[active])
      if (!tg) return
      const targetDark = !dark
      if (paused || reduced) {
        if (fullPage) {
          root.dataset.theme = targetDark ? 'dark' : 'light'
          paintLayer(layers[active], targetDark)
        } else {
          paintLayer(layers[1 - active], targetDark)
          setActive(1 - active)
        }
        dark = targetDark
        return
      }
      if (fullPage) {
        runFullPage(targetDark, tg)
        return
      }
      const r = tg.getBoundingClientRect()
      const s = stage.getBoundingClientRect()
      const incoming = layers[1 - active]
      const outgoing = layers[active]
      const wasFocused = outgoing.contains(document.activeElement)
      paintLayer(incoming, targetDark)
      incoming.setAttribute('aria-hidden', 'true')
      incoming.setAttribute('inert', '')
      incoming.style.zIndex = '5'
      incoming.classList.add('top')
      if (wasFocused) {
        const incTg = toggleOf(incoming)
        if (incTg) incTg.removeAttribute('tabindex')
      }
      anim = {
        t: 0,
        x: r.left - s.left + r.width / 2,
        y: r.top - s.top + r.height / 2,
        incoming,
        outgoing,
        targetDark,
      }
      applyFrame()
      ensureLoop()
    }

    function drawMeter(dt, now) {
      if (!mctx || !meter) return
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP)
      const w = meter.clientWidth || 96
      const h = meter.clientHeight || 20
      const bw = Math.round(w * dpr)
      const bh = Math.round(h * dpr)
      if (meter.width !== bw || meter.height !== bh) {
        meter.width = bw
        meter.height = bh
      }
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      mctx.clearRect(0, 0, w, h)
      const cs = getComputedStyle(root)
      mctx.fillStyle = cs.getPropertyValue('--page-line').trim() || '#dde3ee'
      mctx.fillRect(0, h / 2 - 3, w, 6)
      mctx.fillStyle = cs.getPropertyValue('--page-gold').trim() || '#d9b04a'
      const progress = anim
        ? Math.min(1, anim.t)
        : paused || reduced
          ? 0
          : 0.18 + 0.08 * Math.sin(now / 350)
      mctx.fillRect(0, h / 2 - 3, w * progress, 6)
      if (dt > 0) fps = fps * 0.9 + (1 / dt) * 0.1
      if (now - fpsAt > 450 && fpsOut) {
        fpsOut.textContent = `${Math.round(clamp(fps, 1, 120))} fps`
        fpsAt = now
      }
    }

    function tick(now) {
      rafId = 0
      const dt = Math.min(0.064, Math.max(0.001, (now - last) / 1000))
      last = now
      if (anim) {
        anim.t += dt / p.duration
        if (anim.t >= 1) finish()
        else applyFrame()
      }
      drawMeter(dt, now)
      if (!anim && !paused && !reduced && !pointerActive && !document.hidden && now - idle > 2600) {
        idle = now
        toggle()
      }
      ensureLoop()
    }

    function ensureLoop() {
      if (rafId || !visible || document.hidden) return
      if (!anim && (paused || reduced)) return
      rafId = requestAnimationFrame(tick)
    }

    const observer =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[0].isIntersecting
              if (visible) {
                last = performance.now()
                idle = last
                ensureLoop()
              } else if (rafId) {
                cancelAnimationFrame(rafId)
                rafId = 0
              }
            },
            { threshold: 0.05 }
          )
        : null
    if (observer) observer.observe(stage)

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      } else if (!document.hidden) {
        last = performance.now()
        idle = last
        ensureLoop()
      }
    })

    stage.addEventListener('pointerdown', () => {
      pointerActive = true
      idle = performance.now()
    })
    window.addEventListener('pointerup', () => {
      pointerActive = false
      idle = performance.now()
    })
    stage.addEventListener('focusin', () => {
      pointerActive = true
    })
    stage.addEventListener('focusout', (e) => {
      if (!stage.contains(e.relatedTarget)) {
        pointerActive = false
        idle = performance.now()
      }
    })
    layers.forEach((layer) => toggleOf(layer)?.addEventListener('click', (e) => toggle(e.currentTarget)))

    syncVars()
    setActive(0)
    paintLayer(layers[0], false)
    paintLayer(layers[1], true)
    ensureLoop()

    return {
      set(next) {
        p = normalize({ ...p, ...next })
        syncVars()
        return { ...p }
      },
      getParams() {
        return { ...p }
      },
      toggle,
      frame(dt) {
        if (anim) {
          anim.t += dt / p.duration
          if (anim.t >= 1) finish()
          else applyFrame()
        }
      },
      setPaused(value) {
        paused = Boolean(value)
        idle = performance.now()
        ensureLoop()
      },
      getPaused() {
        return paused
      },
      setReduced(value) {
        reduced = Boolean(value)
        if (reduced) paused = true
        idle = performance.now()
        ensureLoop()
      },
      setFullPage(value) {
        fullPage = Boolean(value)
      },
      setVisible(value) {
        visible = Boolean(value)
        if (visible) ensureLoop()
        else if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      stat() {
        return p.style
      },
      destroy() {
        if (rafId) cancelAnimationFrame(rafId)
        if (observer) observer.disconnect()
      },
    }
  }

  window.create = create
  window.ThemeSwitchTransition = { create, DPR_CAP }

  function initShell() {
    const article = document.querySelector('[data-fx="theme-switch-transition"]')
    if (!article) return
    const stage = article.querySelector('[data-fx-stage]')
    const pauseBtn = article.querySelector('[data-fx-pause]')
    const reducedBtn = article.querySelector('[data-fx-reduced-motion]')
    const vtBtn = article.querySelector('[data-fx-vt]')
    const statusDot = article.querySelector('[data-fx-status]')
    const errorOut = article.querySelector('.fx-error')
    const copyStatus = article.querySelector('[data-fx-copy-status]')
    const hiddenStyle = article.querySelector('[data-fx-param="style"]')
    const durInput = article.querySelector('[data-fx-param="duration"]')
    const blurInput = article.querySelector('[data-fx-param="blur"]')
    const durOut = article.querySelector('[data-fx-out="duration"]')
    const blurOut = article.querySelector('[data-fx-out="blur"]')
    const choices = Array.from(article.querySelectorAll('[data-fx-choice="style"]'))
    const variations = Array.from(article.querySelectorAll('[data-fx-variation]'))
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const fx = create(stage, {
      "style": "circle",
      "duration": 1.1,
      "blur": 8
    });
    if (!fx) return

    let manualReduced = reduceQuery.matches
    fx.setReduced(manualReduced)
    fx.setPaused(manualReduced)

    function syncPause() {
      const isPaused = fx.getPaused()
      pauseBtn.textContent = isPaused ? 'Play motion' : 'Pause motion'
      pauseBtn.setAttribute('aria-pressed', String(isPaused))
      statusDot.dataset.paused = String(isPaused)
    }

    function syncControls() {
      const p = fx.getParams()
      hiddenStyle.value = p.style
      choices.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.value === p.style)))
      durInput.value = String(p.duration)
      blurInput.value = String(Math.round(p.blur))
      durOut.textContent = `${Number(p.duration.toFixed(2))} s`
      blurOut.textContent = `${Math.round(p.blur)} px`
      variations.forEach((btn) => {
        const v = JSON.parse(btn.dataset.fxVariation)
        const match = v.style === p.style && Math.abs(v.duration - p.duration) < 0.01 && Math.abs(v.blur - p.blur) < 0.5
        btn.setAttribute('aria-pressed', String(match))
      })
      syncPause()
    }

    function applyParams(next) {
      fx.set(next)
      syncControls()
    }

    choices.forEach((btn) => btn.addEventListener('click', () => applyParams({ style: btn.dataset.value })))
    durInput.addEventListener('input', () => applyParams({ duration: Number(durInput.value) }))
    blurInput.addEventListener('input', () => applyParams({ blur: Number(blurInput.value) }))

    article.querySelector('[data-fx-random]').addEventListener('click', () => {
      const style = STYLES[Math.floor(Math.random() * STYLES.length)]
      const duration = Math.round((0.2 + Math.random() * 1.8) * 20) / 20
      const blur = Math.round(Math.random() * 40)
      applyParams({ style, duration, blur })
    })

    article.querySelector('[data-fx-reset]').addEventListener('click', () => applyParams(DEFAULTS))

    variations.forEach((btn) =>
      btn.addEventListener('click', () => applyParams(JSON.parse(btn.dataset.fxVariation)))
    )

    pauseBtn.addEventListener('click', () => {
      const next = !fx.getPaused()
      if (!next) {
        manualReduced = false
        fx.setReduced(false)
        reducedBtn.setAttribute('aria-pressed', 'false')
      }
      fx.setPaused(next)
      syncPause()
    })

    reducedBtn.addEventListener('click', () => {
      manualReduced = !manualReduced
      reducedBtn.setAttribute('aria-pressed', String(manualReduced))
      fx.setReduced(manualReduced)
      fx.setPaused(manualReduced)
      syncPause()
    })

    reduceQuery.addEventListener('change', (e) => {
      manualReduced = e.matches
      reducedBtn.setAttribute('aria-pressed', String(manualReduced))
      fx.setReduced(manualReduced)
      fx.setPaused(manualReduced)
      syncPause()
    })

    vtBtn.dataset.fxVtSupported = String(typeof document.startViewTransition === 'function')
    vtBtn.addEventListener('click', () => {
      const on = vtBtn.getAttribute('aria-pressed') !== 'true'
      vtBtn.setAttribute('aria-pressed', String(on))
      fx.setFullPage(on)
      errorOut.hidden = true
      if (on && typeof document.startViewTransition !== 'function') {
        errorOut.textContent = 'document.startViewTransition is unavailable here — the full-page mode uses an overlay copy instead.'
        errorOut.hidden = false
      }
    })

    article.querySelector('[data-fx-copy-custom]').addEventListener('click', async () => {
      const p = fx.getParams()
      const text = `:root {\n  --fx-style: ${p.style};\n  --fx-duration: ${p.duration}s;\n  --fx-blur: ${Math.round(p.blur)}px;\n}\n\ncreate(stage, {\n  "style": "${p.style}",\n  "duration": ${p.duration},\n  "blur": ${Math.round(p.blur)}\n});`
      try {
        await navigator.clipboard.writeText(text)
        copyStatus.textContent = 'Settings copied to clipboard.'
      } catch {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.append(ta)
        ta.select()
        document.execCommand('copy')
        ta.remove()
        copyStatus.textContent = 'Settings copied to clipboard.'
      }
    })

    reducedBtn.setAttribute('aria-pressed', String(manualReduced))
    syncControls()
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initShell)
  else initShell()
})()
