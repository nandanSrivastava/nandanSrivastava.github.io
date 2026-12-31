import { useReducer, useRef } from 'react'
import blue from '../assets/art/plate-blue.webp'
import green from '../assets/art/plate-green.webp'
import red from '../assets/art/plate-red.webp'
import white from '../assets/art/plate-white.webp'
import yellow from '../assets/art/plate-yellow.webp'
import { useAuto } from '../lib/scroll'

/** `thick`: how thick a plate is when half of its width is 1. The pictures share one camera without perspective, so they stack exactly. */
const PLATES = { 3000: { src: red, thick: 0.27 }, 2000: { src: blue, thick: 0.24 }, 1500: { src: yellow, thick: 0.21 }, 1200: { src: green, thick: 0.18 }, 500: { src: white, thick: 0.15 } }
const LIFT = (Math.cos((33 * Math.PI) / 180) / 1.5) * 100
const MEMBERS = [
  { name: 'Pooja Yadav', plan: '3 months', due: 3000, late: 'Ended 4 days ago' },
  { name: 'Rohan Das', plan: '2 months', due: 2000, late: 'Ended yesterday' },
  { name: 'Alia Sethi', plan: '1 month', due: 1500, late: 'Ends today' },
  { name: 'Amit Nair', plan: '1 month', due: 1200, late: 'Ends tomorrow' },
  { name: 'Sneha Gupta', plan: 'Balance', due: 500, late: 'Promised for today' },
]
const rs = (n) => `₹${n.toLocaleString('en-IN')}`

const work = (s, { at, quiet }) => {
  if (at === null) return { paid: [], spoken: s.spoken }
  if (s.paid.includes(at)) return s
  return { paid: [...s.paid, at], spoken: quiet ? s.spoken : `${rs(MEMBERS[at].due)} received from ${MEMBERS[at].name}` }
}

/** The fees of a gym: each payment puts a plate on the stack */
export default function Plates() {
  const box = useRef(null)
  const [s, go] = useReducer(work, { paid: [], spoken: '' })
  const sum = s.paid.reduce((all, i) => all + MEMBERS[i].due, 0)
  const all = s.paid.length === MEMBERS.length
  useAuto(box, () => go({ at: all ? null : MEMBERS.findIndex((_, i) => !s.paid.includes(i)), quiet: true }), 1900)
  const heights = s.paid.map((_, i) => s.paid.slice(0, i).reduce((h, k) => h + PLATES[MEMBERS[k].due].thick * LIFT, 0))

  return (
    <div className="gymfloor" ref={box}>
      <p className="sr" role="status">{s.spoken}</p>
      <div className="dues">
        <p className="dues-top">Fees due today <b>{MEMBERS.length - s.paid.length}</b></p>
        <ul>
          {MEMBERS.map((m, i) => (
            <li key={m.name} data-paid={s.paid.includes(i) || undefined}>
              <span><strong>{m.name}</strong>{s.paid.includes(i) ? `${m.plan}, paid` : m.late}</span>
              <button type="button" disabled={s.paid.includes(i)} onClick={() => go({ at: i })} aria-label={`Receive ${rs(m.due)} from ${m.name}`}>{rs(m.due)}</button>
            </li>
          ))}
        </ul>
        {all && <button type="button" className="dues-again" onClick={() => go({ at: null })}>Start a new day</button>}
      </div>
      <div className="stack">
        <p><span>Collected today</span><b key={sum}>{rs(sum)}</b></p>
        <div className="stack-plates" aria-hidden="true">
          {s.paid.map((i, at) => <span key={i} style={{ '--up': `${-heights[at]}%` }}><img src={PLATES[MEMBERS[i].due].src} width="560" height="400" alt="" /></span>)}
        </div>
      </div>
    </div>
  )
}
