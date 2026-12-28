import Nav from './components/Nav'
import Hero from './components/Hero'
import Cinema from './components/Cinema'
import Chatter from './components/Chatter'
import ServeBuddy from './components/ServeBuddy'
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
        <ServeBuddy />
        <About />
      </main>
      <Contact />
    </>
  )
}
