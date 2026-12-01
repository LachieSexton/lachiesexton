import { useEffect, useRef, useState } from 'react'
import Entrance from './components/Entrance.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Certifications from './components/Certifications.jsx'
import Services from './components/Services.jsx'
import Lifecycle from './components/Lifecycle.jsx'
import Approach from './components/Approach.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// Opening the site with a #something on the end of the address skips the entrance.
const skipEntrance = typeof window !== 'undefined' && window.location.hash !== ''

export default function App() {
  const [entered, setEntered] = useState(skipEntrance)
  const [gone, setGone] = useState(skipEntrance)
  const mainRef = useRef(null)

  // Stop the page scrolling behind the entrance.
  useEffect(() => {
    document.body.classList.toggle('locked', !entered)
    return () => document.body.classList.remove('locked')
  }, [entered])

  // Remove the entrance from the page once its exit animation has finished.
  useEffect(() => {
    if (!entered || gone) return
    const timer = setTimeout(() => setGone(true), 1000)
    return () => clearTimeout(timer)
  }, [entered, gone])

  function handleEnter() {
    setEntered(true)
    window.scrollTo(0, 0)
    mainRef.current?.focus({ preventScroll: true })
  }

  return (
    <>
      {!gone && <Entrance open={entered} onEnter={handleEnter} />}

      {/* inert keeps keyboard and screen reader users out of the page until they enter */}
      <div inert={!entered}>
        <Header />

        <main id="top" tabIndex={-1} ref={mainRef}>
          <Hero />
          <Certifications />
          <div className="wrap">
            <Services />
          </div>
        </main>

        <Approach />

        <div className="wrap">
          <Lifecycle />
          <About />
          <Contact />
          <Footer />
        </div>
      </div>
    </>
  )
}
