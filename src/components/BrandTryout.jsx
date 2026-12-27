import { useState } from 'react'
import SeatPicker from './SeatPicker'

const COLOURS = [
  { name: 'Amber', main: '#ffb800', deep: '#2a1503' },
  { name: 'Blue', main: '#37c3e6', deep: '#06202e' },
  { name: 'Coral', main: '#ff7b6b', deep: '#350f0b' },
  { name: 'Green', main: '#6bd97a', deep: '#08281a' },
]

// White label, live: the visitor's own cinema name and colour on the booking screen
export default function BrandTryout() {
  const [typed, setTyped] = useState('')
  const [colour, setColour] = useState(COLOURS[1])
  const name = typed.trim() || 'Your Cinema'

  return (
    <div className="scene">
      <div className="scene-text">
        <h3>Put your cinema’s name on it</h3>
        <p>
          Your name, logo and colours go on the booking site, the tickets and the emails.
          Your customers never see mine. Try it here.
        </p>
        <div className="tryout">
          <label htmlFor="cinema-name">Your cinema’s name</label>
          <input
            id="cinema-name"
            type="text"
            maxLength={28}
            autoComplete="off"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
          />
          <fieldset>
            <legend>Your colour</legend>
            {COLOURS.map((c) => (
              <label key={c.name} className="swatch" style={{ '--c': c.main }}>
                <input type="radio" name="colour" checked={colour === c} onChange={() => setColour(c)} />
                <span>{c.name}</span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
      <SeatPicker cinema={name} style={{ '--brand': colour.main, '--brand-deep': colour.deep }} />
    </div>
  )
}
