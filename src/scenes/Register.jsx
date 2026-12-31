import { useReducer, useRef } from 'react'
import { useAuto } from '../lib/scroll'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu']
const PUPILS = [
  { name: 'Aarav Prasad', past: 'PPPP' }, { name: 'Riya Khan', past: 'PPAP' }, { name: 'Kabir Singh', past: 'PPPP' },
  { name: 'Tanvi Kumari', past: 'APPP' }, { name: 'Nisha Jha', past: 'PPPP' }, { name: 'Dev Yadav', past: 'PPPL' },
]
const WORDS = { P: 'present', A: 'absent', L: 'late' }
const SCRIPT = [1, 4, 1, 3, 4, 5, 3, 5]

const work = (s, { at, quiet }) => {
  const away = s.away.includes(at) ? s.away.filter((i) => i !== at) : [...s.away, at]
  return { away, spoken: quiet ? s.spoken : `${PUPILS[at].name} is ${away.includes(at) ? 'absent' : 'present'}` }
}

/** The register of a class. Whoever is absent today gets a message for the parents */
export default function Register() {
  const box = useRef(null)
  const step = useRef(0)
  const [s, go] = useReducer(work, { away: [2], spoken: '' })
  useAuto(box, () => go({ at: SCRIPT[step.current++ % SCRIPT.length], quiet: true }), 2100)
  const last = s.away.at(-1)

  return (
    <div className="classroom" ref={box}>
      <p className="sr" role="status">{s.spoken}</p>
      <div className="register">
        <p className="register-top"><strong>Class 5 B</strong>Attendance register</p>
        <table>
          <thead><tr><th scope="col"><span className="sr">Roll number</span></th><th scope="col">Name</th>{DAYS.map((d) => <th scope="col" key={d}>{d}</th>)}<th scope="col">Today</th></tr></thead>
          <tbody>
            {PUPILS.map((p, i) => (
              <tr key={p.name}>
                <td>{i + 1}</td>
                <th scope="row">{p.name}</th>
                {[...p.past].map((m, k) => <td key={k} data-m={m}><span aria-hidden="true">{m}</span><span className="sr">{WORDS[m]}</span></td>)}
                <td><button type="button" aria-pressed={s.away.includes(i)} aria-label={`${p.name} is absent`} onClick={() => go({ at: i })}><span key={s.away.includes(i)}>{s.away.includes(i) ? 'A' : 'P'}</span></button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="register-sum"><b>{PUPILS.length - s.away.length}</b> present <b data-m="A">{s.away.length}</b> absent</p>
      </div>
      <div className="parentphone">
        <p className="parentphone-top"><strong>Messages to parents</strong>Ready to send on WhatsApp</p>
        {last === undefined
          ? <p className="parentphone-none">Everyone is present. Mark a student as absent to see the message.</p>
          : <p className="bubble" key={last}>Dear parent, <b>{PUPILS[last].name}</b> of Class 5 B is absent today. Please tell us the reason. Gyan Jyoti Public School</p>}
        {s.away.length > 1 && <p className="parentphone-more">{s.away.length - 1} more {s.away.length === 2 ? 'message is' : 'messages are'} ready</p>}
      </div>
    </div>
  )
}
