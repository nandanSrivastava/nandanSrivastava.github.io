import { useState } from 'react'

const ROWS = ['G', 'F', 'E', 'D', 'C']
const SEATS = [6, 7, 8, 9, 10, 11, 12, 13]
const TAKEN = new Set(['G8', 'G9', 'F11', 'F12', 'F13', 'E6', 'E7', 'D10', 'C9', 'C10', 'C11'])
const MAX = 6
const list = new Intl.ListFormat('en', { type: 'conjunction' })

export default function SeatPicker({ cinema, style }) {
  const [picked, setPicked] = useState(() => new Set(['E9', 'E10']))
  const [full, setFull] = useState(false)

  const toggle = (id) => {
    const next = new Set(picked)
    if (!next.delete(id)) {
      if (next.size === MAX) return setFull(true)
      next.add(id)
    }
    setFull(false)
    setPicked(next)
  }

  const lines = ROWS.map((row) => [row, SEATS.filter((n) => picked.has(row + n))]).filter(([, s]) => s.length)

  return (
    <div className="hall" style={style}>
      <p className="hall-brand">
        <span className="hall-logo" aria-hidden="true">{[...cinema][0].toUpperCase()}</span>
        <span>{cinema}</span>
      </p>
      <p className="hall-title" id="hall-h">Pick your seats</p>
      <div className="screen" aria-hidden="true" />
      <div className="seats" role="group" aria-labelledby="hall-h">
        {ROWS.map((row) => (
          <div className="row" key={row}>
            <span aria-hidden="true">{row}</span>
            {SEATS.map((n) => {
              const id = row + n
              const taken = TAKEN.has(id)
              return (
                <button
                  key={id}
                  type="button"
                  className="seat"
                  disabled={taken}
                  aria-pressed={taken ? undefined : picked.has(id)}
                  aria-label={`Row ${row}, seat ${n}${taken ? ', taken' : ''}`}
                  onClick={() => toggle(id)}
                >
                  {n}
                </button>
              )
            })}
          </div>
        ))}
      </div>

      <div className="ticket" role="status">
        {lines.length ? (
          <>
            <p className="ticket-count">{picked.size === 1 ? '1 seat' : `${picked.size} seats`}</p>
            <p>
              <span className="ticket-cinema">{cinema}</span>
              {lines.map(([row, s]) => (
                <span key={row}>Row {row}, {s.length === 1 ? 'seat' : 'seats'} {list.format(s.map(String))}</span>
              ))}
              {full && <strong>Six seats is the most here. Remove one to change your pick.</strong>}
            </p>
          </>
        ) : (
          <p>Pick a seat and it shows up on your ticket.</p>
        )}
      </div>
    </div>
  )
}
