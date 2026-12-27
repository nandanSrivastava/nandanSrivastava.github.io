import app from '../App.jsx?raw'
import hero from './Hero.jsx?raw'
import scroll from '../lib/scroll.js?raw'

// The real source of this page. It can't go out of date, because it's imported.
const FILES = [scroll, hero, scroll.slice(scroll.indexOf('/** The page takes')) + app]

const TOKENS = /(\/\*[\s\S]*?\*\/|\/\/.*|\{\/\*[\s\S]*?\*\/\})|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|\b(import|from|export|default|function|const|let|return|if|for|of|new|true|false|null)\b/g
const KINDS = ['', 'c-note', 'c-text', 'c-word']

function colour(code) {
  const out = []
  let at = 0
  for (const m of code.matchAll(TOKENS)) {
    const kind = [1, 2, 3].find((k) => m[k])
    out.push(code.slice(at, m.index), <span key={m.index} className={KINDS[kind]}>{m[0]}</span>)
    at = m.index + m[0].length
  }
  return [...out, code.slice(at)]
}

const COLUMNS = FILES.map(colour)

export default function Source() {
  return (
    <div className="source" aria-hidden="true">
      <div className="source-tilt">
        {COLUMNS.map((code, i) => <pre key={i}>{code}</pre>)}
      </div>
    </div>
  )
}
