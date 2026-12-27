import { past, tools } from '../content'

export default function About() {
  return (
    <section className="about" data-c="About" id="about" aria-labelledby="about-h">
      <div className="wrap about-grid">
        <div className="about-head">
          <h2 id="about-h">Full-stack development, from interface to database</h2>
          <p>
            I work across the entire application: responsive user interfaces, REST APIs, database
            design, authentication and payment integration.
          </p>
        </div>
        <ol className="past">
          {past.map(({ when, where, what }) => (
            <li key={where}>
              <span className="when">{when}</span>
              <div>
                <h3>{where}</h3>
                <p>{what}</p>
              </div>
            </li>
          ))}
        </ol>
        <dl>
          {tools.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
