export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title">ServiceNow, set up by someone who cares how it lands.</h1>
          <p className="lede">
            I’m Lachie, an independent ServiceNow consultant. I help teams implement, fix and grow
            the platform so people actually enjoy using it.
          </p>
          <div className="actions">
            <a className="btn" href="#contact">Book a free first chat</a>
            <a className="text" href="#services">See what I do</a>
          </div>
        </div>
        <div className="hero-arch" aria-hidden="true"></div>
      </div>
    </section>
  )
}
