import { useRef } from 'react'
import dots from '../assets/portrait-dots.webp'
import plate from '../assets/portrait-plate.webp'
import { links } from '../content'

// The name and portrait are printed in two inks. They slide into register on load,
// and moving a mouse across the hero knocks the pink plate out of register again.
export default function Hero() {
  const ref = useRef(null)

  const shift = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    ref.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const settle = () => {
    ref.current.style.removeProperty('--mx')
    ref.current.style.removeProperty('--my')
  }

  return (
    <header className="hero" ref={ref} onPointerMove={shift} onPointerLeave={settle}>
      <nav className="nav wrap" aria-label="Main">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <a className="nav-end" href={links.resume} target="_blank" rel="noreferrer">Resume</a>
      </nav>

      <div className="press wrap">
        <h1 className="name" aria-label="Nandan Kumar">
          <span className="ink-pink" aria-hidden="true">Nandan</span>
          <span className="ink-blue" aria-hidden="true">Nandan</span>
        </h1>
        <div className="portrait">
          <div className="plate" style={{ '--plate': `url(${plate})` }} />
          <img src={dots} width="1000" height="1194" fetchPriority="high" alt="Nandan smiling, printed as a halftone" />
        </div>
      </div>

      <div className="intro wrap">
        <p>
          I’m a web developer from Champaran, Bihar. I build complete products,
          from the first screen to the last payment.
        </p>
        <div className="actions">
          <a className="btn btn-solid" href="#work">See my work</a>
          <a className="btn btn-line" href={links.telegram} target="_blank" rel="noreferrer">
            Message me on Telegram
          </a>
        </div>
      </div>
    </header>
  )
}
