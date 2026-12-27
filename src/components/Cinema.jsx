import seats from '../assets/cinema-seats.webp'
import phone from '../assets/cinema-phone.webp'
import ticket from '../assets/cinema-ticket.webp'
import counter from '../assets/cinema-counter.webp'
import admin from '../assets/cinema-admin.webp'
import { links } from '../content'
import BrandTryout from './BrandTryout'

export default function Cinema() {
  return (
    <section className="poster cinema" id="work" aria-labelledby="cinema-h">
      <div className="wrap">
        <h2 className="giant" id="cinema-h">Screenwala</h2>
        <div className="lead">
          <p>
            My ticketing product for cinemas, sold under your cinema’s own name. Moviegoers
            book from their phones, your staff sell at the counter and scan tickets at the
            gate, and you manage every show from one dashboard.
          </p>
          <div>
            <p className="tools">Next.js, TypeScript, Supabase, Razorpay, Capacitor</p>
            <a className="btn btn-paper" href={links.demo}>Ask for a demo</a>
          </div>
        </div>

        <figure>
          <div className="screens">
            <img className="desk" src={seats} width="1800" height="1125" loading="lazy" alt="Seat map in blue for a sample cinema called Neelkamal, with three seats picked and a total of 450 rupees" />
            <img className="phone" src={phone} width="640" height="1385" loading="lazy" alt="The same seat map on a phone, in red for a sample cinema called Gulmohar" />
          </div>
          <figcaption>One product, two cinemas. The names, logos and sales on this page are samples.</figcaption>
        </figure>

        <dl className="facts">
          <div><dt>Your hall</dt><dd>drawn seat by seat, with your own prices</dd></div>
          <div><dt>Your money</dt><dd>online payments go straight to your Razorpay account</dd></div>
          <div><dt>8 minutes</dt><dd>to pay while the seats are held, then they go back on sale</dd></div>
          <div><dt>3 platforms</dt><dd>web, Android and iOS from one codebase</dd></div>
        </dl>

        <BrandTryout />

        <div className="scene scene-pair">
          <div className="scene-text">
            <h3>Paid online or in cash, it’s one queue at the gate</h3>
            <p>
              Online buyers pay through Razorpay and get a QR ticket with your logo on it.
              Staff sell from the same seat map at the box office, then switch to the scanner
              to let people in.
            </p>
          </div>
          <div className="pair">
            <img src={ticket} width="760" height="1255" loading="lazy" alt="Ticket for a sample cinema called Suraj, with a QR code, date, time and seats" />
            <img src={counter} width="760" height="1330" loading="lazy" alt="Box office screen for issuing tickets, with a gate scanner tab" />
          </div>
        </div>

        <div className="scene scene-wide">
          <div className="scene-text">
            <h3>Your whole cinema on one screen</h3>
            <p>
              Revenue, seats on hold, refunds, showtimes, movies and staff accounts, with a
              log of who changed what.
            </p>
            <a className="btn btn-paper" href={links.demo}>Ask for a demo</a>
          </div>
          <img className="desk" src={admin} width="1600" height="1060" loading="lazy" alt="Owner’s dashboard with revenue, tickets sold, seat holds and refunds, using sample data" />
        </div>
      </div>
    </section>
  )
}
