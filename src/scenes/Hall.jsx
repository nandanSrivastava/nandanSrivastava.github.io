import { useEffect, useState } from 'react'

const ROWS = ['G', 'F', 'E', 'D', 'C']
const SEATS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
const TAKEN = new Set(['G8', 'G9', 'F11', 'F12', 'F13', 'E6', 'E7', 'D10', 'C9', 'C10', 'C11'])
const MAX = 6
const HOLD = 8 * 60
const list = new Intl.ListFormat('en', { type: 'conjunction' })

export default function Hall({ cinema }) {
  const [picked, setPicked] = useState(() => new Set(['E9', 'E10']))
  const [full, setFull] = useState(false)
  const [left, setLeft] = useState(HOLD)
  const holding = picked.size > 0

  // As in the product: seats are held for 8 minutes, then they're free again
  useEffect(() => {
    if (!holding) return
    const until = Date.now() + HOLD * 1000
    const tick = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      setLeft(seconds)
      if (seconds === 0) setPicked(new Set())
    }, 500)
    return () => {
      clearInterval(tick)
      setLeft(HOLD)
    }
  }, [holding])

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
    <div className="hall">
      <p className="hall-brand">
        <span className="hall-logo" aria-hidden="true">{[...cinema][0].toUpperCase()}</span>
        <span>{cinema}</span>
        {holding && <span className="hold" aria-hidden="true">Held for {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>}
      </p>
      <div className="hall-seats">
      <p className="hall-title" id="hall-h">Select your seats</p>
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
                  aria-label={`Row ${row}, seat ${n}${taken ? ', unavailable' : ''}`}
                  onClick={() => toggle(id)}
                >
                  {n}
                </button>
              )
            })}
          </div>
        ))}
      </div>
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
              {full && <strong>You can select up to 6 seats. Deselect one to choose another.</strong>}
            </p>
          </>
        ) : (
          <p className="ticket-none">Select a seat to add it to your ticket.</p>
        )}
      </div>
    </div>
  )
}
