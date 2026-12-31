import { Fragment, useRef, useState } from 'react'
import photo from '../assets/photo-cut.webp'
import { links } from '../content'
import { usePointer, useScrolledPast } from '../lib/scroll'
import Inspector from './Inspector'
import Source from './Source'

const headline = 'Software engineer building full-stack web applications.'.split(' ')

export default function Hero() {
  const hero = useRef(null)
  const area = useRef(null)
  const [inspect, setInspect] = useState(false)
  useScrolledPast(hero)
  usePointer(hero, '.guides i')

  const toggle = (e) => {
    setInspect(e.target.checked)
    document.documentElement.toggleAttribute('data-inspect', e.target.checked)
  }

  return (
    <header className="hero" id="top" data-lights="stage" data-c="Hero" ref={hero}>
      {inspect && <Source />}
      <div className="wrap guides" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
      </div>

      <div className="wrap hero-grid" ref={area}>
        <div className="hero-text">
          <h1 data-measure="h1" data-gap="14 10">
            {headline.map((word, i) => <Fragment key={word}><span style={{ '--i': i }}>{word}</span> </Fragment>)}
          </h1>
          <p data-measure="p" data-gap="14 8">
            I’m Nandan Kumar. I design, develop and deploy complete products with Next.js and
            React: booking, billing and management software for hotels, restaurants, cinemas,
            gyms, medical stores and schools.
          </p>
          <div className="actions">
            <a className="btn" href="#work" data-measure="a" data-gap="6 6">View projects</a>
            <a className="btn btn-line" data-measure="a" data-gap="6 6" href={links.resume} target="_blank" rel="noreferrer">View resume</a>
          </div>
          <label className="switch">
            <input type="checkbox" role="switch" checked={inspect} onChange={toggle} />
            Inspect layout and source code
          </label>
        </div>
        <div className="portrait">
          <div className="photo" data-measure="img">
            <img src={photo} width="440" height="456" {...{ fetchpriority: 'high' }} alt="Nandan Kumar, full-stack software engineer" />
          </div>
        </div>
        <Inspector area={area} />
      </div>
    </header>
  )
}
