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
    title: 'Online booking system development',
    text: 'I built a mobile-friendly booking flow with an interactive seat map. Seats are locked during checkout, and the database prevents double bookings.',
    image: { src: phone, width: 640, height: 1385, alt: 'Seat map on a phone, in red for a sample cinema called Gulmohar' },
  },
  {
    title: 'Payment gateway integration',
    text: 'I integrated Razorpay with secure, verified webhooks. After payment, the system generates a branded ticket with a QR code and emails it to the customer.',
    image: { src: ticket, width: 760, height: 1255, alt: 'Ticket for a sample cinema called Suraj, with a QR code, date, time and seats' },
  },
  {
    title: 'Point-of-sale app with QR code scanner',
    text: 'I developed a web-based point-of-sale app where staff sell tickets for cash and scan QR codes at the entrance, using the phone’s camera.',
    image: { src: counter, width: 760, height: 1330, alt: 'Box office screen for issuing tickets, with a gate scanner tab' },
  },
  {
    title: 'Admin dashboard development',
    text: 'I created a dashboard for revenue, refunds, schedules and staff accounts, with role-based access control and an audit log.',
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
          <h2 id="cinema-h">Screenwala <span className="what">Online ticket booking system</span></h2>
          <div>
            <p>
              I designed and developed this white-label booking platform for cinemas. Customers book
              and pay online, staff sell and scan tickets, and administrators manage shows,
              pricing and revenue from one dashboard.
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
          <div><dt>White-label</dt><dd>One codebase, with separate branding and data for each client</dd></div>
          <div><dt>Razorpay</dt><dd>Online payments go directly to the client’s own account</dd></div>
          <div><dt>Real-time locking</dt><dd>Seats are held for 8 minutes during checkout, then released</dd></div>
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
