import { useEffect, useRef, useState } from 'react'
import { snippets } from '../snippets.js'

const ROTATE_MS = 6000
const FADE_MS = 250
const TOKENS = /('(?:[^'\\]|\\.)*')|\b(function|var|return|if|while|new|true|false)\b/g

// A tiny highlighter: whole-line comments, single-quoted strings and a few keywords.
function highlight(code) {
  return code.split('\n').map((line, i) => {
    const parts = []
    if (line.trimStart().startsWith('//')) {
      parts.push(
        <span key="c" className="tk-comment">
          {line}
        </span>,
      )
    } else {
      let last = 0
      for (const match of line.matchAll(TOKENS)) {
        if (match.index > last) parts.push(line.slice(last, match.index))
        parts.push(
          <span key={match.index} className={match[1] ? 'tk-string' : 'tk-keyword'}>
            {match[0]}
          </span>,
        )
        last = match.index + match[0].length
      }
      parts.push(line.slice(last))
    }
    return (
      <span key={i}>
        {parts}
        {'\n'}
      </span>
    )
  })
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function CodeCard() {
  const [shown, setShown] = useState(0) // the snippet on screen
  const [active, setActive] = useState(0) // the snippet we are moving to (drives the dots)
  const [fading, setFading] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(prefersReducedMotion)
  const swapTimer = useRef(null)

  function goTo(index) {
    if (index === active) return
    setActive(index)
    setFading(true)
    clearTimeout(swapTimer.current)
    swapTimer.current = setTimeout(() => {
      setShown(index)
      setFading(false)
    }, FADE_MS)
  }

  // Auto-advance, unless paused by hover or the visitor prefers less motion.
  useEffect(() => {
    if (paused || reduced) return
    const timer = setTimeout(() => goTo((active + 1) % snippets.length), ROTATE_MS)
    return () => clearTimeout(timer)
  }, [active, paused, reduced])

  // Follow changes to the reduced motion setting.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => () => clearTimeout(swapTimer.current), [])

  const snippet = snippets[shown]

  return (
    <div
      className="code-card"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={`code-head${fading ? ' fading' : ''}`}>
        <span className="code-name">{snippet.name}</span>
        <span className="code-type">{snippet.type}</span>
      </div>
      <pre className={`code-body${fading ? ' fading' : ''}`} aria-live="polite">
        <code>{highlight(snippet.code)}</code>
      </pre>
      <div className="code-dots">
        {snippets.map((item, index) => (
          <button
            key={item.type}
            type="button"
            className="code-dot"
            aria-label={`Show ${item.type}`}
            aria-pressed={index === active}
            onClick={() => goTo(index)}
          >
            <i></i>
          </button>
        ))}
      </div>
    </div>
  )
}
