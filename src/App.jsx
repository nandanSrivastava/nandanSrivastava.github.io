import Hero from './components/Hero'
import Cinema from './components/Cinema'
import { Chatter, ValmikiVihar, Zestro } from './components/Posters'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Hero />
      <main>
        <Cinema />
        <ValmikiVihar />
        <Chatter />
        <Zestro />
        <About />
      </main>
      <Contact />
    </>
  )
}
