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
    const update = () => {
      frame = 0
      el.style.setProperty(name, Math.min(1, Math.max(0, measure(el.getBoundingClientRect(), window.innerHeight))).toFixed(3))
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

/** The page takes on the light of whichever [data-lights] section is at the middle of the window. */
export function useLights() {
  useEffect(() => {
    const here = new Set()
    const watch = new IntersectionObserver(
      (entries) => {
        for (const e of entries) here[e.isIntersecting ? 'add' : 'delete'](e.target)
        document.documentElement.dataset.lights = [...here].at(-1)?.dataset.lights ?? 'on'
      },
      { rootMargin: '-50% 0px -49% 0px' },
    )
    document.querySelectorAll('[data-lights]').forEach((el) => el !== document.documentElement && watch.observe(el))
    return () => watch.disconnect()
  }, [])
}

/** Tells `ref` where the mouse is (--mx, -1 to 1), and each of its `strips` how near it is (--near, 0 to 1). */
export function usePointer(ref, strips) {
  useEffect(() => {
    if (still() || !window.matchMedia('(hover: hover)').matches) return
    const el = ref.current
    const all = [...el.querySelectorAll(strips)]
    let frame = 0
    let x = null
    const update = () => {
      frame = 0
      el.style.setProperty('--mx', x === null ? 0 : ((x / window.innerWidth) * 2 - 1).toFixed(3))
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
  }, [ref, strips])
}

const PATIENCE = 12000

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
      const typing = el.contains(document.activeElement) && document.activeElement.matches('input[type=text]')
      if (seen && !typing && !document.hidden && !document.documentElement.hasAttribute('data-paused') && performance.now() - used > PATIENCE) next.current()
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
