import { useEffect, useRef, useState } from 'react'
import house from '../assets/art/house-pirates.webp'
import parrot from '../assets/art/parrot.webp'
import plateBlue from '../assets/art/plate-blue.webp'
import plateRed from '../assets/art/plate-red.webp'
import plateYellow from '../assets/art/plate-yellow.webp'
import ticket from '../assets/cinema-ticket.webp'
import guest from '../assets/servebuddy-guest.webp'
import { still } from '../lib/scroll'
import { products } from '../products'
import Key from '../scenes/Key'
import Pack from '../scenes/Pack'
import { packs } from '../scenes/packs'

/** The thing each product is remembered by */
const THINGS = {
  screenwala: <img src={ticket} width="760" height="1255" alt="" />,
  servebuddy: <img src={guest} width="585" height="1200" alt="" />,
  vedastay: <><Key no="204" /><Key no="101" /></>,
  curecounter: <>{[1, 5, 0, 3].map((i) => <Pack key={i} {...packs[i]} />)}</>,
  gymsaarthi: <>{[plateRed, plateBlue, plateYellow, plateRed, plateBlue].map((src, n) => <img key={n} style={{ '--n': n }} src={src} width="560" height="400" alt="" />)}</>,
  cluebuddy: <><img src={house} width="800" height="800" alt="" /><img className="bird" src={parrot} width="96" height="96" alt="" /></>,
  'smart-school': <span className="miniregister">{['Aarav', 'Riya', 'Kabir', 'Tanvi', 'Nisha', 'Dev'].map((n, i) => <span key={n}><i>{i + 1}</i>{n}<b>{'PPAPPP'[i]}</b></span>)}</span>,
}

const REST = 3000

/** All products side by side. One of them stands out, and it changes by itself, also under a mouse that rests */
export default function Shelf() {
  const shelf = useRef(null)
  const mouse = useRef({ x: 0, y: 0, at: -Infinity })
  const [open, setOpen] = useState(0)

  useEffect(() => {
    if (still()) return
    const el = shelf.current
    let seen = false
    const watch = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
    }, { threshold: 0.3 })
    watch.observe(el)
    const tick = setInterval(() => {
      if (seen && !document.hidden && !el.querySelector(':focus-visible') && performance.now() - mouse.current.at > REST) setOpen((n) => (n + 1) % products.length)
    }, 2800)
    return () => {
      watch.disconnect()
      clearInterval(tick)
    }
  }, [])

  // Panels that move under a resting mouse also send events, so only a changed position counts
  const point = (e, i) => {
    const last = mouse.current
    if (e.pointerType !== 'mouse' || (e.screenX === last.x && e.screenY === last.y)) return
    mouse.current = { x: e.screenX, y: e.screenY, at: performance.now() }
    setOpen(i)
  }

  return (
    <section className="shelf-section" id="work" data-c="Shelf" data-lights="stage" aria-labelledby="work-h">
      <div className="wrap">
        <h2 id="work-h">Software built for everyday business</h2>
        <ul className="products" ref={shelf}>
          {products.map((p, i) => (
            <li key={p.id} data-id={p.id} className={i === open ? 'on' : undefined} onPointerMove={(e) => point(e, i)}>
              <a href={`#${p.id}`} onFocus={() => setOpen(i)}>
                <span className="products-name">{p.name}</span>
                <span className="products-what">{p.what}</span>
                <span className="thing" aria-hidden="true">{THINGS[p.id]}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
