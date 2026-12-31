import { useState } from 'react'
import { useDemo } from '../lib/demo'

const Shot = ({ src, alt, tall, phone, phoneAlt }) => (
  <>
    <img className={tall ? 'shot shot-tall' : 'shot'} src={src} {...(tall ? { width: 640, height: 1120 } : { width: 1440, height: 900 })} loading="lazy" alt={alt} />
    {phone && <img className="shot-phone" src={phone} width="480" height="985" loading="lazy" alt={phoneAlt} />}
  </>
)

/** One product in two screens: what it is with a scene to try, then the real software with its facts */
export default function Project({ product, side, children }) {
  const { id, name, what, text, lights, live, screens, facts, stack } = product
  const [open, setOpen] = useState(0)
  const book = useDemo()

  return (
    <section className="project" id={id} data-c={name.replace(' ', '')} data-lights={lights} aria-labelledby={`${id}-h`}>
      <div className="wrap title">
        <h2 id={`${id}-h`}>{name} <span className="what">{what}</span></h2>
        <div>
          <p>{text}</p>
          <div className="actions">
            <button type="button" className="btn" onClick={() => book(name)} aria-label={`Book a demo of ${name}`}>Book a demo</button>
            {live && <a className="btn btn-line" href={live} target="_blank" rel="noreferrer">Open {name}</a>}
          </div>
        </div>
      </div>

      <div className="stage">{children}</div>

      <div className="wrap">
        <div className="screens" data-side={side}>
          <ol>
            {screens.map((s, i) => (
              <li key={s.title} className={i === open ? 'on' : undefined}>
                <h3><button type="button" aria-expanded={i === open} aria-controls={`${id}-${i}`} onClick={() => setOpen(i)}>{s.title}</button></h3>
                <div className="fold" id={`${id}-${i}`}><div><p>{s.text}</p><div className="screens-here"><Shot {...s} /></div></div></div>
              </li>
            ))}
          </ol>
          <div className="screens-view">
            {screens.map((s, i) => <div key={s.title} className={i === open ? 'on' : undefined} aria-hidden={i !== open}><Shot {...s} /></div>)}
          </div>
        </div>
        <dl className="facts">
          {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <p className="tools">Built with {stack}. Names and figures in the pictures are sample data.</p>
      </div>
    </section>
  )
}
