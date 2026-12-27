import { useRef, useState } from 'react'
import zestro from '../assets/zestro.webp'
import { useProgress } from '../lib/scroll'

// The same two countries and the same checks as Zestro's own sign-up
const COUNTRIES = [
  { name: 'India', tax: 'GSTIN', sample: '10ABCDE1234F1Z5', length: 15, rule: /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[\dA-Z]$/ },
  { name: 'Nepal', tax: 'VAT number', sample: '301234567', length: 9, rule: /^\d{9}$/ },
]

export default function Zestro() {
  const shop = useRef(null)
  useProgress(shop)
  const [country, setCountry] = useState(COUNTRIES[0])
  const [name, setName] = useState('')
  const [tax, setTax] = useState('')

  const state = !tax ? 'empty' : country.rule.test(tax) ? 'good' : tax.length < country.length ? 'empty' : 'bad'
  const hint = {
    good: `Valid ${country.tax} format.`,
    bad: `Invalid ${country.tax} format. Example: ${country.sample}.`,
    empty: `${country.length} ${country.name === 'India' ? 'characters' : 'digits'}, for example ${country.sample}.`,
  }[state]

  return (
    <section className="zestro" data-c="Zestro" data-lights="warm" aria-labelledby="zestro-h">
      <div className="wrap">
        <div className="title title-wide">
          <h2 id="zestro-h">Zestro <span className="what">Restaurant management website</span></h2>
          <div>
            <p>
              I built this website with Next.js for a restaurant management platform. It presents
              features and pricing, collects waitlist sign-ups, and registers restaurants in
              India and Nepal through a multi-step form.
            </p>
            <a className="btn" href="https://zestro-ten.vercel.app" target="_blank" rel="noreferrer">Visit website</a>
          </div>
        </div>

        <div className="street">
          <div className="shop" ref={shop}>
            <p className="shop-sign" aria-live="polite"><span>{name.trim() || 'Your Restaurant'}</span></p>
            <div className="awning" aria-hidden="true" />
            <div className="shop-window">
              <img src={zestro} width="1700" height="1062" loading="lazy" alt="Zestro page listing orders, tables, inventory, staff and billing" />
              <div className="shutter" aria-hidden="true" />
            </div>
            <div className="shop-step" aria-hidden="true" />
          </div>

          <form className="signup" onSubmit={(e) => e.preventDefault()}>
            <h3>Multi-step registration form</h3>
            <fieldset>
              <legend>Country</legend>
              {COUNTRIES.map((c) => (
                <label key={c.name}>
                  <input
                    type="radio"
                    name="country"
                    checked={c === country}
                    onChange={() => {
                      setCountry(c)
                      setTax('')
                    }}
                  />
                  <span>{c.name}</span>
                </label>
              ))}
            </fieldset>
            <label htmlFor="shop-name">Restaurant name</label>
            <input id="shop-name" type="text" maxLength={24} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="shop-tax">{country.tax} (optional)</label>
            <input
              id="shop-tax"
              type="text"
              maxLength={country.length}
              autoComplete="off"
              spellCheck="false"
              aria-describedby="shop-tax-hint"
              aria-invalid={state === 'bad'}
              value={tax}
              onChange={(e) => setTax(e.target.value.toUpperCase().replace(/[^\dA-Z]/g, ''))}
            />
            <p id="shop-tax-hint" className={`hint hint-${state}`} role="status">{hint}</p>
            <p className="tools">A preview of the registration form. No data is submitted.</p>
          </form>
        </div>

        <dl className="facts facts-three">
          <div><dt>4-step onboarding</dt><dd>Country, restaurant, address and owner details</dd></div>
          <div><dt>2 countries</dt><dd>Tax number format validated for India and Nepal</dd></div>
          <div><dt>3 pricing plans</dt><dd>From a free plan to a white-label edition</dd></div>
        </dl>
        <p className="tools zestro-tools">Tech stack: Next.js, MongoDB and Formik.</p>
      </div>
    </section>
  )
}
