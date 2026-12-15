import CodeCard from './CodeCard.jsx'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-text">
          <p className="eyebrow">ServiceNow developer · Melbourne</p>
          <h1 id="hero-title">Honest advice. Quality work.</h1>
          <p className="lede">
            I’ll tell you what’s realistic, then deliver it properly. No overpromising, no
            shortcuts, just ServiceNow work that’s built to last.
          </p>
          <div className="actions">
            <a className="btn btn-lg" href="#services">
              See my work
            </a>
            <a className="text" href="#approach">
              How I work →
            </a>
          </div>
          <p className="creds">6 ServiceNow certifications · ITSM, GRC &amp; Security</p>
        </div>
        <div className="hero-code">
          <CodeCard />
        </div>
      </div>
    </section>
  )
}
