import { useRef, useState } from 'react'
import { journey } from '../content.js'

// Each step is taller than the one before, like a staircase. Values are in rem.
const HEIGHTS = [6, 8.25, 10.5, 12.75]

export default function Journey() {
  const [active, setActive] = useState(null)
  const tabRefs = useRef([])

  const last = journey.length - 1
  const stage = active === null ? null : journey[active]

  function select(index, moveFocus = false) {
    setActive(index)
    if (moveFocus) tabRefs.current[index]?.focus()
  }

  function handleKeyDown(event) {
    const from = active === null ? 0 : active
    let index = null
    if (event.key === 'ArrowRight') index = from === last ? 0 : from + 1
    if (event.key === 'ArrowLeft') index = from === 0 ? last : from - 1
    if (event.key === 'Home') index = 0
    if (event.key === 'End') index = last
    if (index !== null) {
      event.preventDefault()
      select(index, true)
    }
  }

  return (
    <section id="journey" className="journey">
      <div className="intro">
        <h2>Where are you on the journey?</h2>
        <p>
          Every ServiceNow team is somewhere between taking its first steps and flying. Pick the
          step that sounds most like you, and see how I would help from there.
        </p>
      </div>

      <div className="stairs" role="tablist" aria-label="Stage of your ServiceNow journey" onKeyDown={handleKeyDown}>
        {/* the little traveller hops to whichever step is chosen */}
        <span
          key={active}
          className={`traveller${active === null ? ' idle' : ''}`}
          aria-hidden="true"
          style={{
            left: `${((active === null ? 0 : active) + 0.5) * 25}%`,
            bottom: `${HEIGHTS[active === null ? 0 : active] + 0.4}rem`,
          }}
        >
          <i></i><i></i>
        </span>

        {journey.map((item, index) => {
          const reached = active !== null && index <= active
          return (
            <button
              key={item.id}
              ref={(el) => (tabRefs.current[index] = el)}
              id={`jy-tab-${item.id}`}
              type="button"
              role="tab"
              className={`stair s${index}${reached ? ' reached' : ''}`}
              style={{ height: `${HEIGHTS[index]}rem` }}
              aria-selected={index === active}
              aria-controls="jy-panel"
              tabIndex={index === active || (active === null && index === 0) ? 0 : -1}
              onClick={() => select(index)}
            >
              <span className="stair-num">{index + 1}</span>
              <span className="stair-name">{item.name}</span>
            </button>
          )
        })}
      </div>

      {stage ? (
        <div
          key={stage.id}
          id="jy-panel"
          className={`jy-panel s${active}`}
          role="tabpanel"
          aria-labelledby={`jy-tab-${stage.id}`}
          tabIndex={0}
        >
          <p className="lc-step">Step {active + 1} of {journey.length}</p>
          <h3>{stage.name}</h3>
          <p className="lc-tagline">{stage.line}</p>

          <div className="lc-grid">
            <div>
              <h4>You might be here if…</h4>
              <ul className="lc-how">
                {stage.signs.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>How I would help</h4>
              <ul className="lc-how">
                {stage.help.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lc-foot">
            <p className="lc-get">
              {stage.next ? (
                <><strong>Next step up:</strong> {stage.next}</>
              ) : (
                <><strong>Top of the stairs:</strong> and there is always a bit further to go.</>
              )}
            </p>
            {active < last ? (
              <button className="btn" type="button" onClick={() => select(active + 1)}>
                Climb to {journey[active + 1].name}
              </button>
            ) : (
              <a className="btn" href="#contact">Let’s talk</a>
            )}
          </div>
        </div>
      ) : (
        <p className="jy-hint" id="jy-panel">Choose a step to begin. There’s no wrong answer.</p>
      )}
    </section>
  )
}
