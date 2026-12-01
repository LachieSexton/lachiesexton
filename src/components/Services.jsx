import { services } from '../content.js'

export default function Services() {
  return (
    <section id="services" className="services-sec">
      <div className="intro">
        <h2>What I work on.</h2>
        <p>
          Day to day I design, build and look after ServiceNow for the people who rely on it.
          These are the parts of the platform I spend most of my time in.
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
