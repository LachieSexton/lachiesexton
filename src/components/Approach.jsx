import { principles } from '../content.js'

export default function Approach() {
  return (
    <section className="band" id="approach">
      <div className="wrap">
        <div className="intro">
          <h2>How I work</h2>
          <p>
            Software only helps if people use it. These are the habits I bring to every piece of
            work, and to the team around it.
          </p>
        </div>
        <div className="principles">
          {principles.map((item) => (
            <div key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
