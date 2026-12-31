import { useEffect, useRef } from 'react'

export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function useFrame(ref, name, measure, atRest) {
  useEffect(() => {
    const el = ref.current
    if (still()) {
      el.style.setProperty(name, atRest)
      return
    }
    let frame = 0
    let last = ''
    const update = () => {
      frame = 0
      const now = Math.min(1, Math.max(0, measure(el.getBoundingClientRect(), window.innerHeight))).toFixed(3)
      if (now !== last) el.style.setProperty(name, (last = now))
    }
    const ask = () => {
      frame ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', ask, { passive: true })
    window.addEventListener('resize', ask)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', ask)
      window.removeEventListener('resize', ask)
    }
  }, [ref, name, measure, atRest])
}

const arrival = (box, height) => {
  const to = Math.max(0.1, (1 - box.height / height) / 2)
  return (1 - box.top / height) / (1 - to)
}
const departure = (box) => -box.top / box.height

/** Sets --p on the element: 0 when its top enters the window, 1 once it stands in the middle. */
export const useProgress = (ref) => useFrame(ref, '--p', arrival, 1)

/** Sets --s on the element: 0 at the top of the page, 1 once it has scrolled out of sight. */
export const useScrolledPast = (ref) => useFrame(ref, '--s', departure, 0)

/** The menu bar takes on the light of the [data-lights] section behind it. */
export function useLights() {
  useEffect(() => {
    const sections = [...document.querySelectorAll('body [data-lights]')]
    const BAR = 76
    const here = new Set()
    let watch
    const start = () => {
      watch?.disconnect()
      here.clear()
      watch = new IntersectionObserver((entries) => {
        for (const e of entries) here[e.isIntersecting ? 'add' : 'delete'](e.target)
        document.documentElement.dataset.lights = sections.findLast((s) => here.has(s))?.dataset.lights ?? 'on'
      }, { rootMargin: `0px 0px ${BAR - window.innerHeight}px` })
      sections.forEach((s) => watch.observe(s))
    }
    start()
    window.addEventListener('resize', start)
    return () => {
      watch.disconnect()
      window.removeEventListener('resize', start)
    }
  }, [])
}

/** While the mouse is over `ref`: tells its `picture` where it is (--mx, -1 to 1), and each of its `strips` how near it is (--near, 0 to 1). */
export function usePointer(ref, picture, strips) {
  useEffect(() => {
    if (still() || !window.matchMedia('(hover: hover)').matches) return
    const el = ref.current
    const shown = el.querySelector(picture)
    const all = [...el.querySelectorAll(strips)]
    let frame = 0
    let x = null
    const update = () => {
      frame = 0
      shown.style.setProperty('--mx', x === null ? 0 : ((x / window.innerWidth) * 2 - 1).toFixed(3))
      const boxes = all.map((strip) => strip.getBoundingClientRect())
      boxes.forEach((box, i) => {
        const away = x === null ? Infinity : Math.abs(x - box.left - box.width / 2)
        all[i].style.setProperty('--near', Math.max(0, 1 - away / 260).toFixed(2))
      })
    }
    const ask = (next) => {
      x = next
      frame ||= requestAnimationFrame(update)
    }
    const move = (e) => ask(e.clientX)
    const leave = () => ask(null)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [ref, picture, strips])
}

const PATIENCE = 6000

/**
 * Lets a scene play by itself: calls `step` every `every` ms while the scene is on screen.
 * It waits while somebody uses the scene, and goes on when they have left it alone.
 */
export function useAuto(ref, step, every) {
  const next = useRef(step)
  useEffect(() => {
    next.current = step
  })
  useEffect(() => {
    if (still()) return
    const el = ref.current
    let seen = false
    let used = -Infinity
    const use = () => {
      used = performance.now()
    }
    const watch = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
    }, { rootMargin: '-20% 0px' })
    watch.observe(el)
    const tick = setInterval(() => {
      if (seen && !document.hidden && performance.now() - used > PATIENCE) next.current()
    }, every)
    const events = ['pointerdown', 'keydown', 'input']
    events.forEach((name) => el.addEventListener(name, use))
    return () => {
      watch.disconnect()
      clearInterval(tick)
      events.forEach((name) => el.removeEventListener(name, use))
    }
  }, [ref, every])
}
