import { useCallback, useEffect, useRef, useState } from 'react'
import { still } from '../lib/scroll'

const SCRIPT = [
  ['asha', 'Are we still on for Saturday?'],
  ['me', 'Yes. Two tickets, evening show.'],
  ['asha', 'Great, which row?'],
  ['me', 'Row E, seats 9 and 10.'],
]

function Pane({ label, name, colour, side, messages, children, ...rest }) {
  return (
    <div className="phone" {...rest}>
      <p className="phone-label">{label}</p>
      <div className="pane">
        <p className="pane-head">
          <span className="face" style={{ background: colour }} aria-hidden="true">{name[0]}</span>
          <span><strong>{name}</strong>Online</span>
        </p>
        <ul>
          {messages.map(([from, text], i) => (
            <li key={i} className={from === side ? 'mine' : undefined}>
              <span className="sr">{from === side ? 'You: ' : `${name}: `}</span>{text}
            </li>
          ))}
        </ul>
        {children}
      </div>
    </div>
  )
}

// Both ends of one conversation. What you write lands on the two screens at once.
export default function Chatter() {
  const demo = useRef(null)
  const timers = useRef([])
  const [messages, setMessages] = useState(SCRIPT.slice(0, 1))
  const [text, setText] = useState('')
  const [wrote, setWrote] = useState(false)


  const add = useCallback((message) => setMessages((all) => [...all, message].slice(-12)), [])

  useEffect(() => {
    const started = timers.current
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        watch.disconnect()
        if (still()) setMessages(SCRIPT)
        else SCRIPT.slice(1).forEach((message, i) => started.push(setTimeout(add, 700 + i * 1100, message)))
      },
      { threshold: 0.35 },
    )
    watch.observe(demo.current)
    return () => {
      watch.disconnect()
      started.forEach(clearTimeout)
    }
  }, [add])

  const send = (e) => {
    e.preventDefault()
    const message = text.trim()
    if (!message) return
    add(['me', message])
    setText('')
    if (!wrote) timers.current.push(setTimeout(add, 1200, ['asha', 'Received instantly.']))
    setWrote(true)
  }

  return (
    <section className="chatter" data-c="Chatter" aria-labelledby="chatter-h">
      <div className="wrap chatter-grid">
        <div className="title">
          <h2 id="chatter-h">Chatter <span className="what">Real-time chat application</span></h2>
          <p>
            I developed this messaging app from front end to back end: a React interface, REST APIs
            in Node.js and Express, secure user authentication, MongoDB storage, and instant
            message delivery with Socket.IO.
          </p>
          <p className="tools">Tech stack: React, Node.js, Express, Socket.IO and MongoDB.</p>
          <a className="btn" href="https://chatter-frontend-five.vercel.app" target="_blank" rel="noreferrer">Open Chatter</a>
        </div>

        <div className="demo" ref={demo}>
          <Pane label="Asha’s device" name="You" colour="#6d28d9" side="asha" messages={messages} aria-hidden="true" />
          <Pane label="Your device" name="Asha" colour="#be185d" side="me" messages={messages} role="group" aria-label="Sample conversation with Asha">
            <form onSubmit={send}>
              <input type="text" maxLength={120} autoComplete="off" aria-label="Message to Asha" placeholder="Type a message" value={text} onChange={(e) => setText(e.target.value)} />
              <button type="submit" aria-label="Send">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12l16-8-6 16-3-6.5z" /></svg>
              </button>
            </form>
          </Pane>
          <p className="demo-note">Interactive preview. Messages you send appear on both devices.</p>
        </div>
      </div>
    </section>
  )
}
