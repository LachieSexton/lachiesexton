import { site } from '../content.js'

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="logo" href="#top">
          {site.name}
        </a>
        <nav aria-label="Main">
          <a href="#services">Work</a>
          <a href="#writing">Writing</a>
          <a href="#about">About</a>
          <a className="btn" href="#contact">
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  )
}
