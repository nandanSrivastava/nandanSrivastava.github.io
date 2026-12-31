import { useReducer, useRef } from 'react'
import { useAuto } from '../lib/scroll'
import Key from './Key'

const GUESTS = [['Meera Nair', 2], ['Tomás Rivera', 1], ['Anna Keller', 3], ['Bikash Gurung', 2], ['Aiko Tanaka', 4], ['Omar Farouk', 1], ['Priya Menon', 3], ['Lucas Martin', 2]]
const nights = (n) => `${n} ${n === 1 ? 'night' : 'nights'}`
const START = {
  rooms: [
    { no: '101', is: 'free' }, { no: '102', is: 'in', guest: 'Emma Wilson', since: 1 }, { no: '103', is: 'free' }, { no: '104', is: 'dirty' },
    { no: '201', is: 'free' }, { no: '202', is: 'in', guest: 'Kenji Mori', since: 2 }, { no: '203', is: 'free' }, { no: '204', is: 'free' },
  ],
  turn: 0,
  clock: 3,
  said: '',
}

/** What touching a room does: a free key goes to the guest at the desk, a guest checks out, a used room is cleaned */
function touch(d, { at, quiet }) {
  const r = d.rooms[at]
  const [guest, stay] = GUESTS[d.turn % GUESTS.length]
  const next = r.is === 'free' ? { no: r.no, is: 'in', guest, stay, since: d.clock } : { no: r.no, is: r.is === 'in' ? 'dirty' : 'free' }
  const said = { in: `${guest} checked in, room ${r.no}`, dirty: `${r.guest} checked out. Room ${r.no} needs cleaning`, free: `Room ${r.no} is clean and free` }[next.is]
  return { rooms: d.rooms.map((x, i) => (i === at ? next : x)), turn: d.turn + (next.is === 'in' ? 1 : 0), clock: d.clock + 1, said, spoken: quiet ? d.spoken : said }
}

/** The front desk of a hotel: a rail with the keys of eight rooms */
export default function KeyRack() {
  const wall = useRef(null)
  const [d, go] = useReducer(touch, START)
  const [guest, stay] = GUESTS[d.turn % GUESTS.length]
  const count = (is) => d.rooms.filter((r) => r.is === is).length

  useAuto(wall, () => {
    // The desk works through its day: clean a room, hand over a key, let the longest guest leave
    const find = (is) => d.rooms.findIndex((r) => r.is === is)
    const longest = d.rooms.reduce((best, r, i) => (r.is === 'in' && (best < 0 || r.since < d.rooms[best].since) ? i : best), -1)
    const order = [[find('dirty'), 'dirty'], [find('free'), 'free'], [longest, 'in']]
    const pick = order[d.clock % 3][0]
    const at = pick >= 0 ? pick : order.map(([i]) => i).find((i) => i >= 0)
    go({ at, quiet: true })
  }, 2300)

  return (
    <div className="desk" ref={wall}>
      <p className="sr" role="status">{d.spoken}</p>
      <div className="desk-card">
        <div key={d.turn} className="desk-guest">
          <span>At the front desk</span>
          <strong>{guest}</strong>
          <span>{nights(stay)}. Select a free key to check in.</span>
        </div>
        <dl>
          <div><dt>{count('free')}</dt><dd>Free</dd></div>
          <div><dt>{count('in')}</dt><dd>Occupied</dd></div>
          <div><dt>{count('dirty')}</dt><dd>To clean</dd></div>
        </dl>
        <p className="desk-log" aria-hidden="true" key={d.clock}>{d.said || 'Emma Wilson checked in, room 102'}</p>
      </div>
      <ul className="rack">
        {d.rooms.map((r, at) => (
          <li key={r.no}>
            <button type="button" data-is={r.is} onClick={() => go({ at })} aria-label={`Room ${r.no}, ${{ free: 'free. Check in', in: `occupied by ${r.guest}. Check out`, dirty: 'needs cleaning. Mark as clean' }[r.is]}`}>
              <i className="hook" />
              <Key no={r.no} />
              {r.is === 'in' && <span className="ribbon"><b>{r.no}</b>{r.guest}<em>Check out</em></span>}
              {r.is === 'dirty' && <span className="tag">Needs cleaning</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
