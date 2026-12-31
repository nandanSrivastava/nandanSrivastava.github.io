import { useState } from 'react'
import { links } from '../content'
import { useDemo } from '../lib/demo'

export default function Contact() {
  const [status, setStatus] = useState('')
  const book = useDemo()

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setStatus('Email address copied')
    } catch {
      setStatus('Unable to copy. Please select the address above.')
    }
  }

  return (
    <footer className="contact" data-c="Contact" id="contact" data-lights="off">
      <div className="wrap">
        <h2>Have a project in mind? Get in touch.</h2>
        <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="actions">
          <button className="btn" type="button" onClick={() => book('a new project')}>Book a call</button>
          <button className="btn btn-line" type="button" onClick={copy}>Copy email address</button>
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
