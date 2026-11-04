import { site } from '../content.js'

export default function Footer() {
  return (
    <footer>
      <span>© {site.year} {site.name}</span>
      <span>Independent ServiceNow consulting</span>
    </footer>
  )
}
