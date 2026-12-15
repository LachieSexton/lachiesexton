import { useRef, useState } from 'react'
import { lifecycle } from '../content.js'

export default function Lifecycle() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef([])

  const last = lifecycle.length - 1
  const stage = lifecycle[active]
  const nextIndex = active === last ? 0 : active + 1
  const nextStage = lifecycle[nextIndex]

  function select(index, moveFocus = false) {
    setActive(index)
    if (moveFocus) tabRefs.current[index]?.focus()
  }

  // Arrow keys, Home and End move between stages, as people expect from tabs.
  function handleKeyDown(event) {
    let index = null
    if (event.key === 'ArrowRight') index = active === last ? 0 : active + 1
    if (event.key === 'ArrowLeft') index = active === 0 ? last : active - 1
    if (event.key === 'Home') index = 0
    if (event.key === 'End') index = last
    if (index !== null) {
      event.preventDefault()
      select(index, true)
    }
  }

  return (
    <section id="lifecycle" className="lifecycle">
      <div className="intro">
        <h2>How I deliver a change.</h2>
        <p>
          Most ServiceNow problems don’t come from one bad decision. They come from a stage somebody
          skipped. Every change I work on goes through all six. Pick one to see why it matters and
          what I do.
        </p>
      </div>

      <div
        className="phases"
        role="tablist"
        aria-label="Stages of the software lifecycle"
        onKeyDown={handleKeyDown}
      >
        {lifecycle.map((item, index) => (
          <button
            key={item.id}
            ref={(el) => (tabRefs.current[index] = el)}
            id={`lc-tab-${item.id}`}
            className="phase"
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls="lc-panel"
            tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)}
          >
            <span className="phase-num">{index + 1}</span>
            <span className="phase-name">{item.name}</span>
          </button>
        ))}
      </div>

      <div
        key={stage.id}
        id="lc-panel"
        className="lc-panel"
        role="tabpanel"
        aria-labelledby={`lc-tab-${stage.id}`}
        tabIndex={0}
      >
        <div className="lc-grid">
          <div>
            <p className="lc-step">
              Stage {active + 1} of {lifecycle.length}
            </p>
            <h3>{stage.name}</h3>
            <p className="lc-tagline">{stage.tagline}</p>
            <h4>Why it matters</h4>
            <p>{stage.matters}</p>
          </div>
          <div>
            <h4>How I do it</h4>
            <ul className="lc-how">
              {stage.how.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lc-foot">
          <p className="lc-get">
            <strong>What it leaves behind:</strong> {stage.youGet}
          </p>
          <button className="btn" type="button" onClick={() => select(nextIndex)}>
            {active === last ? `Round again: ${nextStage.name}` : `Next: ${nextStage.name}`}
          </button>
        </div>
      </div>
    </section>
  )
}
