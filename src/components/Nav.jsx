import { useEffect, useRef, useState } from 'react'
import { links } from '../content'

const PLACES = [
  ['work', 'Projects'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

/** Marks the section on screen with the same frame the hero uses. Pointing at a link moves the frame there. */
export default function Nav() {
  const nav = useRef(null)
  const frame = useRef(null)
  const [here, setHere] = useState(null)
  const [aimed, setAimed] = useState(null)
  const shown = aimed ?? here

  useEffect(() => {
    let ask = 0
    const update = () => {
      ask = 0
      const { scrollHeight, clientHeight, scrollTop } = document.documentElement
      const page = scrollHeight - clientHeight
      nav.current.style.setProperty('--read', page > 0 ? (scrollTop / page).toFixed(4) : 0)
      const passed = PLACES.filter(([id]) => document.getElementById(id).getBoundingClientRect().top <= clientHeight * 0.4)
      setHere(page - scrollTop < 4 ? 'contact' : (passed.at(-1)?.[0] ?? null))
    }
    const later = () => {
      ask ||= requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', later, { passive: true })
    window.addEventListener('resize', later)
    return () => {
      cancelAnimationFrame(ask)
      window.removeEventListener('scroll', later)
      window.removeEventListener('resize', later)
    }
  }, [])

  useEffect(() => {
    if (!shown) return
    const link = nav.current.querySelector(`[href="#${shown}"]`)
    const place = () => {
      frame.current.style.translate = `${link.offsetLeft}px 0`
      frame.current.style.width = `${link.offsetWidth}px`
    }
    const watch = new ResizeObserver(place)
    watch.observe(link)
    watch.observe(nav.current)
    return () => watch.disconnect()
  }, [shown])

  return (
    <nav className="nav" aria-label="Main" ref={nav}>
      <div className="wrap">
        <a className="nav-name" href="#top">Nandan Kumar</a>
        <div className="nav-places" onPointerLeave={() => setAimed(null)} onBlur={() => setAimed(null)}>
          {PLACES.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={here === id ? 'location' : undefined}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setAimed(id)}
              onFocus={(e) => e.target.matches(':focus-visible') && setAimed(id)}
            >
              {label}
            </a>
          ))}
          <span className={shown ? 'nav-frame on' : 'nav-frame'} ref={frame} aria-hidden="true" />
        </div>
        <a className="nav-resume" href={links.resume} target="_blank" rel="noreferrer">Resume</a>
      </div>
    </nav>
  )
}
