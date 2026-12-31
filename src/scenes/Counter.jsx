import { useReducer, useRef } from 'react'
import { useAuto } from '../lib/scroll'
import Pack from './Pack'
import { packs } from './packs'

const rs = (n) => `₹${n.toLocaleString('en-IN')}`
const SCRIPT = ['a0', 'a3', 'save', 'net', 'a1', 'a4', 'save', 'a2', 'a5', 'save', 'net', 'rest', 'a3', 'a0', 'a1', 'save', 'rest']
const START = { lines: [], online: true, waiting: 0, stored: 41, no: 42, step: 0, last: null, full: 0, spoken: '' }

function work(s, { do: what, quiet }) {
  const say = (next, words) => ({ ...s, ...next, spoken: quiet ? s.spoken : words })
  if (what === 'rest') return s
  if (what === 'net') {
    return s.online
      ? say({ online: false }, 'Internet disconnected. Billing continues.')
      : say({ online: true, stored: s.stored + s.waiting, waiting: 0 }, `Internet connected. ${s.waiting} bills synchronised.`)
  }
  if (what === 'save') {
    if (!s.lines.length) return s
    const total = s.lines.reduce((sum, l) => sum + packs[l.id].price * l.n, 0)
    return say({ lines: [], full: 0, no: s.no + 1, last: { no: s.no, total }, ...(s.online ? { stored: s.stored + 1 } : { waiting: s.waiting + 1 }) }, `Bill ${s.no} saved ${s.online ? 'and synchronised' : 'on this device'}`)
  }
  const id = Number(what.slice(1))
  const has = s.lines.find((l) => l.id === id)
  if (!has && s.lines.length === 4) return say({ full: s.full + 1 }, 'This bill has four medicines. Save it to start the next one.')
  const lines = has ? s.lines.map((l) => (l === has ? { ...l, n: Math.min(9, l.n + 1) } : l)) : [...s.lines, { id, n: 1 }]
  return say({ lines, last: null }, `${packs[id].name} added`)
}

/** The counter of a medical store: take packs from the shelf, save the bill, and switch the internet off meanwhile */
export default function Counter() {
  const box = useRef(null)
  const step = useRef(0)
  const [s, go] = useReducer(work, START)
  useAuto(box, () => go({ do: SCRIPT[step.current++ % SCRIPT.length], quiet: true }), 1500)
  const total = s.lines.reduce((sum, l) => sum + packs[l.id].price * l.n, 0)

  return (
    <div className="counter" ref={box}>
      <p className="sr" role="status">{s.spoken}</p>
      <ul className="shelf">
        {packs.map((p, i) => (
          <li key={p.name}><button type="button" aria-label={`Add ${p.name}, ${rs(p.price)}`} onClick={() => go({ do: `a${i}` })}><Pack {...p} /><span>{rs(p.price)}</span></button></li>
        ))}
      </ul>
      <div className="slipbox">
        <div className="billpaper">
          <p className="billpaper-top"><strong>Bill {s.no}</strong>Sanjeevani Medical Store</p>
          <ul>
            {s.lines.map((l) => <li key={l.id}><span>{packs[l.id].name}<small>Expires {packs[l.id].exp}</small></span><span>{l.n}</span><b>{rs(packs[l.id].price * l.n)}</b></li>)}
          </ul>
          {!s.lines.length && <p className="billpaper-none">{s.last ? <><b>Bill {s.last.no} saved</b>{rs(s.last.total)} received</> : 'Select a medicine on the shelf'}</p>}
          <p className="billpaper-sum">To pay<b>{rs(total)}</b></p>
        </div>
        <button key={s.full} type="button" className="do" data-nudge={s.full || undefined} disabled={!s.lines.length} onClick={() => go({ do: 'save' })}>Save the bill</button>
      </div>
      <div className="cloud" data-on={s.online || undefined}>
        <label className="cloud-switch"><input type="checkbox" role="switch" checked={s.online} onChange={() => go({ do: 'net' })} />Internet</label>
        <svg viewBox="0 0 120 80" aria-hidden="true"><path d="M34 70a24 24 0 0 1-3-47.800A32 32 0 0 1 92 30a20 20 0 0 1-2 40z" /></svg>
        <p><b>{s.online ? 'Everything is synchronised' : s.waiting ? `${s.waiting} ${s.waiting === 1 ? 'bill' : 'bills'} on this device` : 'Billing continues'}</b><span>{s.online ? `${s.stored} bills today` : 'Sent when the internet returns'}</span></p>
        <ol aria-hidden="true">{Array.from({ length: Math.min(5, s.waiting) }, (_, i) => <li key={i} />)}</ol>
      </div>
    </div>
  )
}
