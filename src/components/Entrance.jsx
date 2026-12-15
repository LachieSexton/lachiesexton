import { useEffect, useRef } from 'react'

export default function Entrance({ open, onEnter }) {
  const buttonRef = useRef(null)

  useEffect(() => {
    buttonRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div
      className={`entrance${open ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome"
    >
      <div className="door">
        <div className="greet">Hey, I’m Lachie.</div>
        <p className="lead">A ServiceNow developer.</p>
        <button ref={buttonRef} className="btn" type="button" onClick={onEnter}>
          Come on in
        </button>
      </div>
    </div>
  )
}
