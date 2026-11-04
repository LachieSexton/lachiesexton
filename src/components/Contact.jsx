import { site } from '../content.js'

export default function Contact() {
  return (
    <section id="contact" style={{ paddingTop: 0 }}>
      <div className="contact">
        <h2>Let’s talk about your instance.</h2>
        <p>
          Tell me what you’re working on, even if it’s only a rough idea. The first conversation is
          free and there’s no pitch.
        </p>
        <a className="btn" href={`mailto:${site.email}`}>{site.email}</a>
      </div>
    </section>
  )
}
