import { useRef } from 'react'
import seats from '../assets/cinema-seats.webp'
import phone from '../assets/cinema-phone.webp'
import ticket from '../assets/cinema-ticket.webp'
import counter from '../assets/cinema-counter.webp'
import admin from '../assets/cinema-admin.webp'
import { links } from '../content'
import { useActive, useProgress } from '../lib/scroll'
import BrandTryout from './BrandTryout'

const STEPS = [
  {
    title: 'Seat selection',
    text: 'Customers choose from a seat map of the actual auditorium. Selected seats are locked for 8 minutes while they complete the payment.',
    image: { src: phone, width: 640, height: 1385, alt: 'Seat map on a phone, in red for a sample cinema called Gulmohar' },
  },
  {
    title: 'Online payment and QR ticket',
    text: 'Razorpay processes the payment into the cinema’s own account, and the customer receives a QR-code ticket with the cinema’s logo.',
    image: { src: ticket, width: 760, height: 1255, alt: 'Ticket for a sample cinema called Suraj, with a QR code, date, time and seats' },
  },
  {
    title: 'Box office and gate validation',
    text: 'Staff sell tickets at the box office from the same seat map and validate every ticket at the gate with the built-in QR scanner.',
    image: { src: counter, width: 760, height: 1330, alt: 'Box office screen for issuing tickets, with a gate scanner tab' },
  },
  {
    title: 'Admin dashboard',
    text: 'Revenue, seat holds, refunds, showtimes, movies and staff accounts are managed in one place, with an audit log of administrative changes.',
    image: { src: admin, width: 1600, height: 1060, alt: 'Admin dashboard with revenue, tickets sold, seat holds and refunds, using sample data', wide: true },
  },
]

const picture = ({ wide, ...image }) => <img {...image} className={wide ? 'wide' : undefined} loading="lazy" />

export default function Cinema() {
  const hall = useRef(null)
  const steps = useRef(null)
  useProgress(hall)
  const active = useActive(steps)

  return (
    <section className="cinema" data-c="Cinema" id="work" data-lights="off" aria-labelledby="cinema-h">
      <div className="wrap">
        <div className="title title-wide">
          <h2 id="cinema-h">Screenwala</h2>
          <div>
            <p>
              A white-label ticketing platform for cinemas. Customers book seats online, staff
              sell and validate tickets at the venue, and administrators manage shows, pricing
              and revenue from a central dashboard.
            </p>
            <a className="btn" href={links.demo}>Request a demo</a>
          </div>
        </div>
      </div>

      <div className="auditorium" ref={hall}>
        <img className="glow" src={seats} width="1800" height="1125" loading="lazy" alt="" />
        <img className="big-screen" src={seats} width="1800" height="1125" loading="lazy" alt="Seat map in blue for a sample cinema called Neelkamal, with three seats selected and a total of 450 rupees" />
        <div className="chairs chairs-back" aria-hidden="true" />
        <div className="chairs" aria-hidden="true" />
      </div>

      <div className="wrap">
        <dl className="facts">
          <div><dt>Custom layouts</dt><dd>A seat map for each auditorium, with Classic and Premium pricing</dd></div>
          <div><dt>Direct payments</dt><dd>Online payments settle in the cinema’s own Razorpay account</dd></div>
          <div><dt>8-minute hold</dt><dd>Seats are reserved during checkout, then released automatically</dd></div>
          <div><dt>3 platforms</dt><dd>Web, Android and iOS from a single codebase</dd></div>
        </dl>

        <BrandTryout />

        <div className="journey">
          <ol ref={steps}>
            {STEPS.map((step, i) => (
              <li key={step.title} className={i === active ? 'on' : undefined}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                {picture(step.image)}
              </li>
            ))}
          </ol>
          <div className="journey-view">
            {STEPS.map((step, i) => (
              <div key={step.title} className={i === active ? 'on' : i < active ? 'past' : undefined}>{picture(step.image)}</div>
            ))}
          </div>
        </div>

        <p className="closing">
          <span className="tools">Tech stack: Next.js, TypeScript, Supabase, Razorpay and Capacitor. Cinema names, logos and sales figures are sample data.</span>
          <a className="btn" href={links.demo}>Request a demo</a>
        </p>
      </div>
    </section>
  )
}
