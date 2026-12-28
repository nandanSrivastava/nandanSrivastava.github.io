import { useRef, useState } from 'react'
import bill from '../assets/servebuddy-bill.webp'
import guest from '../assets/servebuddy-guest.webp'
import kitchen from '../assets/servebuddy-kitchen.webp'
import reports from '../assets/servebuddy-reports.webp'
import tables from '../assets/servebuddy-tables.webp'
import { links } from '../content'
import { useProgress } from '../lib/scroll'
import Service from './Service'

const SCREENS = [
  {
    title: 'QR code ordering system',
    text: 'Guests scan the code on their table and order from their phone, without installing an app. Waiters see the live status of every table and take orders on their own phones.',
    src: tables,
    alt: 'Table overview showing ready dishes, a guest order waiting for approval and a table asking for the bill',
    phone: { src: guest, alt: 'Guest’s phone with the order of table 1 and the status of each dish' },
  },
  {
    title: 'Kitchen display system',
    text: 'Every order becomes a ticket with its waiting time and special requests. Stations such as the tandoor and the bar can each have their own screen.',
    src: kitchen,
    alt: 'Kitchen display with tickets, waiting times and notes such as less spicy and no onion',
  },
  {
    title: 'Point-of-sale and GST billing',
    text: 'Bills are numbered without gaps and calculated with GST or VAT. They can be split between guests and paid in cash, by UPI or by card.',
    src: bill,
    alt: 'Tax invoice with CGST and SGST beside the payment form',
  },
  {
    title: 'Sales reports and inventory',
    text: 'Owners analyse sales, taxes, staff and food cost. Recipes connect the menu to the stock, so each order updates the inventory automatically.',
    src: reports,
    alt: 'Sales report with orders, guests, average bill and a chart of sales by day',
  },
]

const Shot = ({ src, alt, phone }) => (
  <>
    <img className="shot" src={src} width="1600" height="1000" loading="lazy" alt={alt} />
    {phone && <img className="shot-phone" src={phone.src} width="585" height="1200" loading="lazy" alt={phone.alt} />}
  </>
)

export default function ServeBuddy() {
  const shop = useRef(null)
  useProgress(shop)
  const [open, setOpen] = useState(0)

  return (
    <section className="serve" data-c="ServeBuddy" data-lights="warm" aria-labelledby="serve-h">
      <div className="wrap">
        <div className="title title-wide">
          <h2 id="serve-h">ServeBuddy <span className="what">Restaurant management software</span></h2>
          <div>
            <p>
              I designed and developed this multi-tenant platform for restaurants in India and Nepal.
              It connects table ordering, the kitchen, billing, inventory, staff and reports in
              one web application.
            </p>
            <div className="actions">
              <a className="btn" href={links.serve} target="_blank" rel="noreferrer">Open ServeBuddy</a>
              <a className="btn btn-line" href={links.serveDemo}>Request a demo</a>
            </div>
          </div>
        </div>

        <p className="serve-try">Try it: place an order as the guest at table 4 and follow it to the bill.</p>
        <div className="diner" ref={shop}>
          <p className="diner-sign"><span>Spice Garden</span></p>
          <div className="awning" aria-hidden="true" />
          <div className="diner-room">
            <Service />
            <div className="shutter" aria-hidden="true" />
          </div>
          <div className="diner-step" aria-hidden="true" />
        </div>

        <div className="screens">
          <ol>
            {SCREENS.map((s, i) => (
              <li key={s.title} className={i === open ? 'on' : undefined}>
                <h3><button type="button" aria-expanded={i === open} aria-controls={`serve-${i}`} onClick={() => setOpen(i)}>{s.title}</button></h3>
                <div className="fold" id={`serve-${i}`}><div><p>{s.text}</p><div className="screens-here"><Shot {...s} /></div></div></div>
              </li>
            ))}
          </ol>
          <div className="screens-view">
            {SCREENS.map((s, i) => <div key={s.title} className={i === open ? 'on' : undefined} aria-hidden={i !== open}><Shot {...s} /></div>)}
          </div>
        </div>

        <dl className="facts">
          <div><dt>Multi-tenant</dt><dd>One application for many restaurants, with strictly separated data</dd></div>
          <div><dt>5 staff roles</dt><dd>Role-based access for owners, managers, cashiers, waiters and kitchen staff</dd></div>
          <div><dt>Under 130 ms</dt><dd>95% of responses in a local load test simulating 50 restaurants at dinner time</dd></div>
          <div><dt>430+ tests</dt><dd>Automated tests for billing, permissions, stock and database failures</dd></div>
        </dl>
        <p className="tools serve-tools">Tech stack: Next.js, TypeScript, MongoDB and Tailwind CSS. Restaurant names and sales figures are sample data.</p>
      </div>
    </section>
  )
}
