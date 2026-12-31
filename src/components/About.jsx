import { skills, tools } from '../content'

export default function About() {
  return (
    <section className="about" data-c="About" id="about" data-lights="on" aria-labelledby="about-h">
      <div className="wrap about-grid">
        <div className="about-head">
          <div className="about-stay">
            <h2 id="about-h">Full-stack web development, end to end</h2>
            <p>
              I’m a full-stack software engineer from Champaran, Bihar, with a B.Tech in Computer
              Science and Engineering. I take a product from the first screen to production:
              interface, API, database, payments and deployment.
            </p>
            <p>
              I pay attention to the details users notice: fast pages, clear error messages, and
              layouts that work on every screen size and with a keyboard.
            </p>
          </div>
        </div>
        <ul className="skills">
          {skills.map(({ name, what }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{what}</p>
            </li>
          ))}
        </ul>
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
