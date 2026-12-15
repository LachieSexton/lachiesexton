import { certifications } from '../content.js'

function CertList({ hidden = false }) {
  return (
    <ul className="cert-list" aria-hidden={hidden || undefined}>
      {certifications.map((cert) => (
        <li key={cert.code}>
          <strong>{cert.code}</strong>
          <span>{cert.name}</span>
        </li>
      ))}
    </ul>
  )
}

// A slow, endless scroll of certifications. The list is drawn twice so the loop is seamless;
// the second copy is hidden from screen readers so each certification is only read once.
export default function Certifications() {
  return (
    <section className="certs" aria-label="ServiceNow certifications">
      <div className="cert-track">
        <CertList />
        <CertList hidden />
      </div>
    </section>
  )
}
