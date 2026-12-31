import { useEffect, useRef, useState } from 'react'
import { still } from '../lib/scroll'

/**
 * A frame that measures the parts of `area` marked with data-measure. It visits each once
 * after the page loads, then goes to whatever is pointed at or focused. The sizes are the real ones.
 */
export default function Inspector({ area }) {
  const frame = useRef(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    const root = area.current
    const parts = [...root.querySelectorAll('[data-measure]')]
    let at = parts[0]
    let timer = 0
    const narrow = window.matchMedia('(max-width: 860px)')

    const place = () => {
      const from = root.getBoundingClientRect()
      const box = at.getBoundingClientRect()
      const [x, y] = at.dataset.gap ? at.dataset.gap.split(' ').map(Number) : [0, 0]
      Object.assign(frame.current.style, {
        translate: `${box.left - from.left - x}px ${box.top - from.top - y}px`,
        width: `${box.width + 2 * x}px`,
        height: `${box.height + 2 * y}px`,
      })
      setLabel(`${at.dataset.measure} ${Math.round(box.width)} × ${Math.round(box.height)}`)
    }
    const go = (part) => {
      at = part
      place()
      if (narrow.matches && !still()) frame.current.animate({ opacity: [0, 1] }, 350)
    }
    const tour = (stops) => {
      if (!stops.length) return
      timer = setTimeout(() => {
        go(stops[0])
        tour(stops.slice(1))
      }, 1500)
    }
    const point = (e) => {
      const part = e.target.closest('[data-measure]')
      if (!part) return
      clearTimeout(timer)
      if (part !== at) go(part)
    }
    const leave = () => {
      clearTimeout(timer)
      go(parts[0])
    }

    const watch = new ResizeObserver(place)
    ;[root, ...parts].forEach((el) => watch.observe(el))
    root.addEventListener('pointerover', point)
    root.addEventListener('focusin', point)
    root.addEventListener('pointerleave', leave)
    if (!still()) tour([...parts.slice(1), parts[0]])
    return () => {
      clearTimeout(timer)
      watch.disconnect()
      root.removeEventListener('pointerover', point)
      root.removeEventListener('focusin', point)
      root.removeEventListener('pointerleave', leave)
    }
  }, [area])

  return (
    <div className="inspector" ref={frame} aria-hidden="true">
      <span className="measure">{label}</span>
    </div>
  )
}
