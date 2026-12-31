import { useRef, useState } from 'react'
import bear from '../assets/art/bear.webp'
import cat from '../assets/art/cat.webp'
import detective from '../assets/art/house-detective.webp'
import dinos from '../assets/art/house-dinos.webp'
import pirates from '../assets/art/house-pirates.webp'
import space from '../assets/art/house-space.webp'
import us from '../assets/art/house-us.webp'
import dino from '../assets/art/dino.webp'
import parrot from '../assets/art/parrot.webp'
import robot from '../assets/art/robot.webp'
import { useAuto } from '../lib/scroll'

const WORLDS = [
  { id: 'pirates', name: 'Pirates', house: pirates, guide: parrot },
  { id: 'space', name: 'Space', house: space, guide: robot },
  { id: 'dinos', name: 'Dinosaurs', house: dinos, guide: dino },
  { id: 'detective', name: 'Detective', house: detective, guide: cat },
  { id: 'us', name: 'Our story', house: us, guide: bear },
]
/** Where things stand in the pictures, in hundredths: left, top, width, height */
const SPOTS = [
  ['fridge', 'the fridge', 27, 60.5, 7, 12], ['table', 'the kitchen table', 36.5, 68, 9.5, 7], ['books', 'the bookshelf', 49, 61, 7, 11.5], ['sofa', 'the sofa', 58.6, 65, 9.9, 7.5], ['lamp', 'the lamp', 69.5, 62, 5, 11.5],
  ['bed', 'the bed', 26, 50, 14.5, 8], ['tub', 'the bathtub', 53.5, 50.5, 11, 7.5], ['mirror', 'the mirror', 64.8, 43, 6.6, 6.8], ['box', 'the boxes', 34.5, 35, 6.5, 6.7], ['chest', 'the treasure chest', 48, 33.5, 9, 8.5],
]
const CLUES = [
  ['fridge', 'I am cold inside, and I hum all night. Open my door, and I switch on a light.'],
  ['tub', 'Fill me with water and climb right in. I wash off the mud from your toes to your chin.'],
  ['chest', 'The last piece is found! Now look high up, where the family keeps what it seldom needs.'],
]

/** The game itself: a riddle, and the house in which its answer stands */
export default function House() {
  const box = useRef(null)
  const [world, setWorld] = useState(0)
  const [seen, setSeen] = useState([0])
  const [at, setAt] = useState(0)
  const [note, setNote] = useState('')
  const [tries, setTries] = useState(0)
  const w = WORLDS[world]
  const won = at === CLUES.length
  const go = (i) => {
    setWorld(i)
    // The picture after this one is fetched already, so the change is smooth
    setSeen((all) => [...new Set([...all, i, (i + 1) % WORLDS.length])])
  }
  useAuto(box, () => go((world + 1) % WORLDS.length), 4500)

  const tap = ([id, name]) => {
    if (won) return
    if (id === CLUES[at][0]) {
      setAt(at + 1)
      setTries(0)
      setNote(at < 2 ? `Yes, ${name}! ${at + 1} of 2 pieces found.` : '')
    } else {
      setTries(tries + 1)
      setNote(`That is ${name}. Read the riddle once more.`)
    }
  }

  return (
    <div className="playhouse" data-world={w.id} ref={box}>
      {WORLDS.map((x) => <span key={x.id} className="playsky" data-world={x.id} data-on={x === w || undefined} aria-hidden="true" />)}
      <div className="playpicture">
        {WORLDS.map((x, i) => seen.includes(i) && <img key={x.id} src={x.house} data-on={x === w || undefined} width="800" height="800" loading="lazy" alt={x === w ? `Doll’s house in the world “${x.name}”` : ''} />)}
        {SPOTS.map((s) => <button key={s[0]} type="button" disabled={won} data-hint={(tries > 1 && !won && s[0] === CLUES[at][0]) || undefined} aria-label={s[1]} onClick={() => tap(s)} style={{ left: `${s[2]}%`, top: `${s[3]}%`, width: `${s[4]}%`, height: `${s[5]}%` }} />)}
      </div>
      <div className="playtalk">
        <div className="playclue">
          <img src={w.guide} width="96" height="96" loading="lazy" alt="" />
          <div aria-live="polite">
            {won ? <p><b>You found the treasure!</b>This is how a hunt feels, with your own rooms and your child’s name.</p> : <p><b>{CLUES[at][1]}</b>{note || 'Tap the answer in the house.'}</p>}
          </div>
        </div>
        {won && <button type="button" className="playagain" onClick={() => { setAt(0); setNote('') }}>Play again</button>}
        <fieldset>
          <legend className="sr">Story world</legend>
          {WORLDS.map((x, i) => <label key={x.id}><input type="radio" name="world" checked={i === world} onChange={() => go(i)} /><span>{x.name}</span></label>)}
        </fieldset>
      </div>
    </div>
  )
}
