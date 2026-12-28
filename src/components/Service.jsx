import { Fragment, useRef, useState } from 'react'
import { still } from '../lib/scroll'

// The dishes, taxes and rounding work as in ServeBuddy itself. Prices are whole rupees here.
const COUNTRIES = {
  IN: {
    name: 'India, GST',
    sign: '₹',
    dishes: [['Masala dosa', 120], ['Paneer tikka', 260], ['Veg biryani', 240], ['Masala chai', 40]],
    taxes: [['CGST 2.5%', 0.025], ['SGST 2.5%', 0.025]],
    pay: 'Confirm UPI payment',
  },
  NP: {
    name: 'Nepal, VAT',
    sign: 'Rs ',
    dishes: [['Chicken momo', 180], ['Dal bhat', 320], ['Veg chowmein', 160], ['Masala chai', 50]],
    taxes: [['VAT 13%', 0.13]],
    pay: 'Confirm wallet payment',
  },
}
const FIRST = [1, 0, 0, 2]
const STAGES = ['Ordered', 'Preparing', 'Ready', 'Paid']
/** Which lamp is lit, by stage: whoever has to act next stands in the light */
const LIT = ['guest', 'kitchen', 'kitchen', 'counter', 'guest']
const NEWS = [
  '',
  'Order sent. A new ticket is on the kitchen screen.',
  'The kitchen is preparing the order.',
  'The order is ready and the bill has been generated.',
  'Payment confirmed. The table is free again.',
]

const Lamp = ({ on }) => <span className={`lamp${on ? ' lamp-on' : ''}`} aria-hidden="true" />

/** One order on its way through the restaurant: the guest's phone, the kitchen screen and the bill */
export default function Service() {
  const [country, setCountry] = useState('IN')
  const [counts, setCounts] = useState(FIRST)
  const [stage, setStage] = useState(0)
  const kitchen = useRef(null)
  const counter = useRef(null)
  const guest = useRef(null)

  const { sign, dishes, taxes, pay } = COUNTRIES[country]
  const picked = dishes.map(([name, price], i) => ({ name, price, n: counts[i] })).filter((d) => d.n)
  const items = picked.reduce((sum, d) => sum + d.n, 0)
  const net = picked.reduce((sum, d) => sum + d.n * d.price, 0)
  const tax = taxes.map(([name, rate]) => [name, Math.round(net * rate * 100) / 100])
  const exact = tax.reduce((sum, [, t]) => sum + t, net)
  const total = Math.round(exact)
  const rs = (n) => `${sign}${n.toLocaleString('en-IN', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 })}`
  const lit = LIT[stage]

  const go = (next) => {
    setStage(next)
    const at = { guest, kitchen, counter }[LIT[next]].current
    requestAnimationFrame(() => {
      // The button just used is gone, so people on a keyboard continue at the next one
      at.querySelector('.do')?.focus({ preventScroll: true })
      // On a phone the three stations stand below each other
      if (window.matchMedia('(max-width: 860px)').matches) at.scrollIntoView({ block: 'center', behavior: still() ? 'auto' : 'smooth' })
    })
  }
  const start = (to = country) => {
    setCountry(to)
    setCounts(FIRST)
    setStage(0)
  }
  const add = (i, by) => setCounts((all) => all.map((n, k) => (k === i ? Math.min(9, Math.max(0, n + by)) : n)))

  return (
    <div className="service">
      <p className="sr" role="status">{NEWS[stage]}</p>

      <div className={`station${lit === 'guest' ? ' station-lit' : ''}`} ref={guest}>
        <Lamp on={lit === 'guest'} />
        <h3>Guest’s phone</h3>
        <div className="handset">
          <p className="handset-top"><strong>Spice Garden</strong>Table 4</p>
          {stage === 0 ? (
            <ul className="dishes">
              {dishes.map(([name, price], i) => (
                <li key={name}>
                  <span><strong>{name}</strong>{rs(price)}</span>
                  <button type="button" onClick={() => add(i, -1)} disabled={!counts[i]} aria-label={`Remove one ${name}`}>−</button>
                  <output aria-label={`Quantity of ${name}`}>{counts[i]}</output>
                  <button type="button" onClick={() => add(i, 1)} disabled={counts[i] > 8} aria-label={`Add one ${name}`}>+</button>
                </li>
              ))}
            </ul>
          ) : (
            <ol className="track">
              {STAGES.map((name, i) => (
                <li key={name} className={i < stage ? 'done' : undefined} aria-current={i === stage - 1 ? 'step' : undefined}>{name}</li>
              ))}
            </ol>
          )}
          {stage === 0 && <button type="button" className="do" disabled={!items} onClick={() => go(1)}>{items ? `Place order, ${rs(net)}` : 'Select a dish'}</button>}
          {stage > 0 && stage < 4 && <p className="handset-note">{items} {items === 1 ? 'item' : 'items'}, {rs(net)} before tax</p>}
          {stage === 4 && <button type="button" className="do" onClick={() => { start(); go(0) }}>Start a new order</button>}
        </div>
      </div>

      <div className={`station${lit === 'kitchen' ? ' station-lit' : ''}`} ref={kitchen}>
        <Lamp on={lit === 'kitchen'} />
        <h3>Kitchen display</h3>
        <div className="rail">
          <div className="slip slip-old" aria-hidden="true">
            <p className="slip-top"><b>41</b>Table 2<span>9 min</span></p>
            <p>2 × Butter naan</p>
          </div>
          {stage > 0 ? (
            <div className={`slip slip-new${stage > 2 ? ' slip-ready' : ''}`}>
              <p className="slip-top"><b>42</b>Table 4<span>{['', 'New', 'Preparing', 'Ready', 'Served'][stage]}</span></p>
              <ul>{picked.map((d) => <li key={d.name}><b>{d.n} ×</b> {d.name}</li>)}</ul>
              {stage === 1 && <button type="button" className="do" onClick={() => go(2)}>Start preparing</button>}
              {stage === 2 && <button type="button" className="do do-green" onClick={() => go(3)}>Mark as ready</button>}
            </div>
          ) : (
            <p className="waiting">The order from table 4 appears here as a ticket.</p>
          )}
        </div>
      </div>

      <div className={`station${lit === 'counter' ? ' station-lit' : ''}`} ref={counter}>
        <Lamp on={lit === 'counter'} />
        <h3>Billing counter</h3>
        <div className="printer" aria-hidden="true" />
        <div className={`paper${stage > 2 ? ' paper-out' : ''}`}>
          <div>
            {stage > 2 && (
              <div className="bill">
                <p className="bill-top"><strong>Spice Garden</strong>Tax invoice, table 4</p>
                <dl>
                  {picked.map((d) => <Fragment key={d.name}><dt>{d.n} × {d.name}</dt><dd>{rs(d.n * d.price)}</dd></Fragment>)}
                </dl>
                <dl>
                  {tax.map(([name, t]) => <Fragment key={name}><dt>{name}</dt><dd>{rs(t)}</dd></Fragment>)}
                  {total !== exact && <><dt>Rounding</dt><dd>{(total - exact).toFixed(2)}</dd></>}
                </dl>
                <dl className="bill-sum"><dt>Total</dt><dd>{rs(total)}</dd></dl>
                {stage === 3 ? <button type="button" className="do" onClick={() => go(4)}>{pay}</button> : <p className="stamp">Paid</p>}
              </div>
            )}
          </div>
        </div>
        {stage < 3 && <p className="waiting">The bill prints here with the tax calculated.</p>}
      </div>

      <fieldset className="regions">
        <legend className="sr">Country and tax</legend>
        {Object.entries(COUNTRIES).map(([id, c]) => (
          <label key={id}>
            <input type="radio" name="region" checked={id === country} onChange={() => start(id)} />
            <span>{c.name}</span>
          </label>
        ))}
      </fieldset>
    </div>
  )
}
