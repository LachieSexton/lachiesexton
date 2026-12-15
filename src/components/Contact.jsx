import { site } from '../content.js'

export default function Contact() {
  return (
    <section id="contact" style={{ paddingTop: 0 }}>
      <div className="contact">
        <h2>Want to talk ServiceNow?</h2>
        <p>
          Always happy to swap notes, compare approaches or chat about the platform with other
          developers and admins. Drop me a line.
        </p>
        <a className="btn" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
    </section>
  )
}
