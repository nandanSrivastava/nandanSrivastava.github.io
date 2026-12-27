import { useState } from 'react'
import { links } from '../content'

export default function Contact() {
  const [status, setStatus] = useState('')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setStatus('Email copied')
    } catch {
      setStatus('Couldn’t copy. Select the address above instead.')
    }
  }

  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Have something to build? Write to me.</h2>
        <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="actions">
          <button className="btn btn-paper" type="button" onClick={copy}>Copy email</button>
          <span role="status">{status}</span>
        </div>
        <ul className="social">
          <li><a href={links.telegram} target="_blank" rel="noreferrer">Telegram</a></li>
          <li><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={links.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={links.resume} target="_blank" rel="noreferrer">Resume</a></li>
        </ul>
      </div>
    </footer>
  )
}
