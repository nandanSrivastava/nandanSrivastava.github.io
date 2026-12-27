import Hero from './components/Hero'
import Cinema from './components/Cinema'
import Chatter from './components/Chatter'
import Zestro from './components/Zestro'
import About from './components/About'
import Contact from './components/Contact'
import { useLights } from './lib/scroll'

export default function App() {
  useLights()
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <nav className="nav" aria-label="Main">
        <div className="wrap">
          <a className="nav-name" href="#top">Nandan Kumar</a>
          <a href="#work">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <Hero />
      <main>
        <Cinema />
        <Chatter />
        <Zestro />
        <About />
      </main>
      <Contact />
    </>
  )
}
