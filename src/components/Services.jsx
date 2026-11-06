import { services } from '../content.js'

export default function Services() {
  return (
    <section id="services" className="services-sec">
      <div className="intro">
        <h2>Hands-on help, from first workshop to go-live.</h2>
        <p>
          You work directly with the person doing the build. No hand-offs, no junior team learning
          on your instance.
        </p>
      </div>
      <div className="services">
        {services.map((service) => (
          <div className="service" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
