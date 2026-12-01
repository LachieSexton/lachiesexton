import { skills } from '../content.js'

// A slow, endless strip of what I do. The list is drawn twice so the loop is seamless;
// the second copy is hidden from screen readers so they hear it once.
function Row({ hidden = false }) {
  return (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {skills.map((skill) => (
        <li key={skill}>
          <span>{skill}</span>
          <svg className="marquee-sun" viewBox="0 0 60 32" aria-hidden="true" focusable="false">
            <path d="M0 32 A30 30 0 0 1 60 32 Z" fill="var(--highlight)" />
            <path d="M12 32 A18 18 0 0 1 48 32 Z" fill="var(--accent)" />
          </svg>
        </li>
      ))}
    </ul>
  )
}

export default function Marquee() {
  return (
    <div className="marquee" role="region" aria-label="What I work on">
      <div className="marquee-band">
        <div className="marquee-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  )
}
