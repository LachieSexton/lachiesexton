import { site } from '../content.js'

export default function Footer() {
  return (
    <footer>
      <span>
        © {site.year} {site.name}
      </span>
      <span>Personal site. Views are my own and not affiliated with ServiceNow</span>
    </footer>
  )
}
