import Nav from './components/Nav'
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
      <Nav />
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
