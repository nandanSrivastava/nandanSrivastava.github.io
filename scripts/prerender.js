// Writes the page's content into dist/index.html, so search engines and link previews can read it without running JavaScript.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const built = new URL('../dist/', import.meta.url)
const server = new URL('../dist-ssr/', import.meta.url)
const { render } = await import(new URL('server.js', server))

const font = readdirSync(new URL('assets/', built)).find((name) => /^anek-latin-latin-wdth-.*\.woff2$/.test(name))
if (!font) throw new Error('The main font is missing from dist/assets')

const page = new URL('index.html', built)
const empty = readFileSync(page, 'utf8')
const full = empty
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
  .replace('</title>', `</title>\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`)
if (!full.includes('<h1')) throw new Error('The page was built without its content')

writeFileSync(page, full)
rmSync(server, { recursive: true })
