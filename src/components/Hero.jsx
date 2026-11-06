import portrait from '../assets/portrait.jpg'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-photo">
          <img src={portrait} alt="Lachie, an independent ServiceNow consultant" width="540" height="568" />
        </div>
        <h1 id="hero-title">Hey, I’m Lachie.</h1>
        <p className="tagline">ServiceNow, set up by someone who cares how it lands.</p>
        <p className="lede">
          I’m an independent consultant. I help teams implement, fix and grow the platform so
          people actually enjoy using it.
        </p>
        <div className="actions">
          <a className="btn" href="#contact">Book a free first chat</a>
          <a className="text" href="#services">See what I do</a>
        </div>
      </div>
    </section>
  )
}
