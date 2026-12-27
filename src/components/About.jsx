import { tools } from '../content'

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <div className="wrap about-grid">
        <h2 id="about-h">One developer for the whole product</h2>
        <div className="about-text">
          <p>
            I went to school in Motihari and Bettiah, then studied computer science at
            Echelon Institute of Technology in Faridabad. In 2024 I spent four months as a
            full-stack intern at Delywizz Software Solution, building dashboards and admin
            panels.
          </p>
          <p>
            I work on every part of an app: the screens people use, the database behind
            them, and the sign-in and payments in between.
          </p>
          <dl>
            {tools.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
