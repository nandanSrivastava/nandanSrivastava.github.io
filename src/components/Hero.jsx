import photo from '../assets/photo.png'
import { links } from '../content'

export default function Hero() {
  return (
    <header>
      <nav className="nav wrap" aria-label="Main">
        <a className="nav-name" href="#top">Nandan Kumar</a>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="intro wrap" id="top">
        <div>
          <h1>I build complete web products, from the first screen to the last payment.</h1>
          <p>I’m Nandan Kumar, a full-stack web developer from Champaran, Bihar.</p>
          <div className="actions">
            <a className="btn" href="#work">See my work</a>
            <a className="btn btn-line" href={links.resume} target="_blank" rel="noreferrer">View resume</a>
          </div>
        </div>
        <div className="portrait">
          <img src={photo} width="440" height="456" fetchPriority="high" alt="Nandan, smiling" />
        </div>
      </div>
    </header>
  )
}
