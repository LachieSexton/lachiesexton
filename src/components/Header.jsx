import { site } from '../content.js'

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="logo" href="#top">
          <i aria-hidden="true"></i>
          {site.name}
        </a>
        <nav aria-label="Main">
          <a href="#services">What I do</a>
          <a href="#approach">How I work</a>
          <a href="#about">About</a>
          <a className="btn" href="#contact">Say hello</a>
        </nav>
      </div>
    </header>
  )
}
