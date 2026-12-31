import { useRef, useState } from 'react'
import { useAuto, useProgress } from '../lib/scroll'
import Hall from './Hall'

const COLOURS = [
  { name: 'Blue', main: '#37c3e6', deep: '#06202e' },
  { name: 'Amber', main: '#ffb800', deep: '#2a1503' },
  { name: 'Coral', main: '#ff7b6b', deep: '#350f0b' },
  { name: 'Green', main: '#6bd97a', deep: '#08281a' },
]
const SAMPLES = ['Neelkamal Cinema', 'Suraj Talkies', 'Gulmohar Cinema', 'Hariyali Cineplex']

/** White label, live: the visitor's own cinema name and colour on the screen of a dark hall */
export default function Auditorium() {
  const hall = useRef(null)
  const [typed, setTyped] = useState(null)
  const [at, setAt] = useState(0)
  useProgress(hall)
  useAuto(hall, () => typed === null && setAt((n) => (n + 1) % COLOURS.length), 4200)
  const colour = COLOURS[at]
  const name = typed === null ? SAMPLES[at] : typed.trim() || 'Your Cinema'

  return (
    <div className="auditorium" ref={hall} style={{ '--brand': colour.main, '--brand-deep': colour.deep }}>
      <div className="brandbar">
        <label htmlFor="cinema-name">Enter a cinema name</label>
        <input id="cinema-name" type="text" maxLength={24} autoComplete="off" placeholder={SAMPLES[at]} value={typed ?? ''} onChange={(e) => setTyped(e.target.value)} />
        <fieldset>
          <legend className="sr">Brand colour</legend>
          {COLOURS.map((c, i) => (
            <label key={c.name} className="swatch" style={{ '--c': c.main }}>
              <input type="radio" name="colour" checked={at === i} onChange={() => { setAt(i); setTyped(typed ?? '') }} />
              <span className="sr">{c.name}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="big-screen"><Hall cinema={name} /></div>
      <div className="chairs chairs-back" aria-hidden="true" />
      <div className="chairs" aria-hidden="true" />
    </div>
  )
}
