import About from './components/About'
import Contact from './components/Contact'
import Demo from './components/Demo'
import Hero from './components/Hero'
import Nav from './components/Nav'
import Project from './components/Project'
import Shelf from './components/Shelf'
import { useLights } from './lib/scroll'
import { products } from './products'
import Auditorium from './scenes/Auditorium'
import Counter from './scenes/Counter'
import Diner from './scenes/Diner'
import House from './scenes/House'
import KeyRack from './scenes/KeyRack'
import Plates from './scenes/Plates'
import Register from './scenes/Register'

const SCENES = [Auditorium, Diner, KeyRack, Counter, Plates, House, Register]

export default function App() {
  useLights()
  return (
    <Demo>
      <a className="skip" href="#work">Skip to projects</a>
      <Nav />
      <Hero />
      <main>
        <Shelf />
        {products.map((product, i) => {
          const Scene = SCENES[i]
          return <Project key={product.id} product={product} side={i % 2 ? 'left' : 'right'}><Scene /></Project>
        })}
        <About />
      </main>
      <Contact />
    </Demo>
  )
}
