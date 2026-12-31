import { useCallback, useEffect, useRef, useState } from 'react'
import { links } from '../content'
import { DemoContext } from '../lib/demo'
import { products } from '../products'

const OTHER = 'a new project'
const TIMES = ['Morning, 10 to 12', 'Afternoon, 1 to 4', 'Evening, 6 to 9']
const day = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
const comingDays = () => Array.from({ length: 6 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() + i + 1)
  return day(d)
})

function Form({ first, close }) {
  const [days] = useState(comingDays)
  const [f, setF] = useState({ product: first, name: '', business: '', day: days[0], time: TIMES[0] })
  const [missing, setMissing] = useState(false)
  const [status, setStatus] = useState('')
  const name = useRef(null)
  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value })
    setStatus('')
    if (k === 'name') setMissing(false)
  }

  const other = f.product === OTHER
  const subject = other ? 'A new project' : `Demo of ${f.product}`
  const message = `Hello Nandan,\n\nI would like to ${other ? 'talk about a new project' : `see a demo of ${f.product}`}.\n\nName: ${f.name.trim()}${f.business.trim() ? `\nBusiness: ${f.business.trim()}` : ''}\nPreferred time: ${f.day}, ${f.time} (India time)\n`
  const ways = {
    mail: `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    gmail: `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(links.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    telegram: `${links.telegram}?text=${encodeURIComponent(message)}`,
  }
  const ready = () => {
    if (f.name.trim()) return true
    setMissing(true)
    name.current.focus()
    return false
  }
  const go = (e) => {
    if (!ready()) return e.preventDefault()
    setStatus('Your message is written. Press send there, and I will reply to confirm the time.')
  }
  const copy = async () => {
    if (!ready()) return
    try {
      await navigator.clipboard.writeText(message)
      setStatus(`Copied. Send it to ${links.email}`)
    } catch {
      setStatus(`Unable to copy. Please write to ${links.email}`)
    }
  }

  return (
    <form noValidate onSubmit={(e) => e.preventDefault()}>
      <div className="demo-head">
        <h2 id="demo-h">{other ? 'Book a call' : 'Book a demo'}</h2>
        <button type="button" className="demo-close" aria-label="Close" onClick={close}><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg></button>
      </div>
      <p>A video call of about 20 minutes, in English or Hindi. {other ? 'Tell me what you need, and I explain how I would build it.' : 'I show you the software and answer your questions.'}</p>
      <label>Product<select value={f.product} onChange={set('product')}>{products.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}<option value={OTHER}>A new project of my own</option></select></label>
      <div className="demo-two">
        <label>Your name<input ref={name} type="text" autoComplete="name" maxLength={60} value={f.name} onChange={set('name')} aria-invalid={missing || undefined} aria-describedby={missing ? 'demo-missing' : undefined} />{missing && <span id="demo-missing" className="demo-missing">Enter your name</span>}</label>
        <label>Business name (optional)<input type="text" autoComplete="organization" maxLength={80} value={f.business} onChange={set('business')} /></label>
      </div>
      <fieldset className="chips">
        <legend>Preferred day</legend>
        {days.map((d) => <label key={d}><input type="radio" name="day" value={d} checked={f.day === d} onChange={set('day')} /><span>{d}</span></label>)}
      </fieldset>
      <fieldset className="chips">
        <legend>Preferred time (India)</legend>
        {TIMES.map((t) => <label key={t}><input type="radio" name="time" value={t} checked={f.time === t} onChange={set('time')} /><span>{t}</span></label>)}
      </fieldset>
      <div className="demo-send" role="group" aria-label="Send your request by">
        <p role="status" className="demo-status" data-bad={status.startsWith('Unable') || undefined}>{status}</p>
        {!status && <p aria-hidden="true">Send your request by</p>}
        <a className="btn" href={ways.mail} onClick={go}>Email</a>
        <a className="btn btn-line" href={ways.gmail} target="_blank" rel="noreferrer" onClick={go}>Gmail</a>
        <a className="btn btn-line" href={ways.telegram} target="_blank" rel="noreferrer" onClick={go}>Telegram</a>
      </div>
      <button type="button" className="demo-copy" onClick={copy}>Copy the message</button>
    </form>
  )
}

/** Holds the form for booking a demo and lets every section open it */
export default function Demo({ children }) {
  const box = useRef(null)
  const [first, setFirst] = useState(null)
  const book = useCallback((product) => setFirst(product), [])
  const close = () => box.current.close()

  useEffect(() => {
    if (first && !box.current.open) box.current.showModal()
  }, [first])

  return (
    <DemoContext.Provider value={book}>
      {children}
      <dialog ref={box} className="demo" aria-labelledby="demo-h" onClose={() => setFirst(null)} onClick={(e) => e.target === box.current && close()}>
        {first && <Form first={first} close={close} />}
      </dialog>
    </DemoContext.Provider>
  )
}
