import valmiki from '../assets/valmiki.webp'
import valmikiPhone from '../assets/valmiki-phone.webp'
import chatter from '../assets/chatter.webp'
import zestro from '../assets/zestro.webp'
import zestroSignup from '../assets/zestro-signup.webp'

function Lead({ children, tools, links }) {
  return (
    <div className="lead">
      <p>{children}</p>
      <div>
        <p className="tools">{tools}</p>
        <div className="actions">
          {links.map(([label, href], i) => (
            <a key={href} className={`btn ${i ? 'btn-line' : 'btn-main'}`} href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ValmikiVihar() {
  return (
    <section className="poster valmiki" aria-labelledby="valmiki-h">
      <div className="wrap">
        <h2 className="giant" id="valmiki-h">Valmiki Vihar</h2>
        <Lead tools="Next.js, Framer Motion" links={[['Visit Valmiki Vihar', 'https://valmiki-vihar.vercel.app']]}>
          The online home of a tour company at Valmiki Tiger Reserve. Travellers explore the
          forest, compare packages and prices, browse the photo gallery, and send their
          booking request straight to WhatsApp.
        </Lead>
        <div className="screens">
          <img className="desk" src={valmiki} width="1800" height="1125" loading="lazy" alt="Valmiki Vihar home page with misty forest hills" />
          <img className="phone" src={valmikiPhone} width="640" height="1262" loading="lazy" alt="Tour packages with prices on a phone" />
        </div>
      </div>
    </section>
  )
}

export function Chatter() {
  return (
    <section className="poster chatter" aria-labelledby="chatter-h">
      <div className="wrap">
        <h2 className="giant" id="chatter-h">Chatter</h2>
        <Lead
          tools="React, Node.js, Express, Socket.IO, MongoDB"
          links={[
            ['Open Chatter', 'https://chatter-frontend-five.vercel.app'],
            ['View the server code', 'https://github.com/nandanSrivastava/chatter-backend'],
          ]}
        >
          A messaging app built from both ends. Messages land the moment they’re sent, you can
          see who’s online, and I wrote everything behind it: accounts, sign-in, stored
          conversations and the live connection.
        </Lead>
      </div>
      <img className="bleed" src={chatter} width="1700" height="1062" loading="lazy" alt="Chatter with a list of people and an open conversation, using sample messages" />
    </section>
  )
}

export function Zestro() {
  return (
    <section className="poster zestro" aria-labelledby="zestro-h">
      <div className="wrap">
        <h2 className="giant" id="zestro-h">Zestro</h2>
        <Lead tools="Next.js, MongoDB, Formik" links={[['Visit Zestro', 'https://zestro-ten.vercel.app']]}>
          The launch site for a restaurant management product. It shows owners what’s coming
          and what it costs, builds the waitlist, and signs up restaurants in India and Nepal
          step by step.
        </Lead>
        <div className="screens screens-over">
          <img className="desk" src={zestro} width="1700" height="1062" loading="lazy" alt="Zestro page listing orders, tables, inventory, staff and billing" />
          <img className="over" src={zestroSignup} width="1000" height="768" loading="lazy" alt="First step of restaurant sign-up: choose India or Nepal" />
        </div>
      </div>
    </section>
  )
}
