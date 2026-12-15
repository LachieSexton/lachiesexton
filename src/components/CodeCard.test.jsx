import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import CodeCard from './CodeCard.jsx'
import { snippets } from '../snippets.js'
import { reducedMotion } from '../test/setup.js'

const ROTATE_MS = 6000
const FADE_MS = 250
const fileName = (container) => container.querySelector('.code-name').textContent
const pressed = () =>
  screen.getAllByRole('button').findIndex((b) => b.getAttribute('aria-pressed') === 'true')

describe('CodeCard', () => {
  beforeEach(() => vi.useFakeTimers())

  it('shows the first snippet with a dot per snippet', () => {
    const { container } = render(<CodeCard />)
    expect(fileName(container)).toBe(snippets[0].name)
    expect(container.querySelector('.code-type')).toHaveTextContent(snippets[0].type)
    expect(screen.getAllByRole('button')).toHaveLength(snippets.length)
    expect(pressed()).toBe(0)
  })

  it('highlights comments, strings and keywords without changing the text', () => {
    const { container } = render(<CodeCard />)
    expect(container.querySelector('.tk-comment')).toHaveTextContent(
      '// Small, readable, easy to test.',
    )
    const strings = [...container.querySelectorAll('.tk-string')].map((n) => n.textContent)
    expect(strings).toContain("'sys_user_grmember'")
    const keywords = [...container.querySelectorAll('.tk-keyword')].map((n) => n.textContent)
    expect(keywords).toEqual(
      expect.arrayContaining(['function', 'var', 'return', 'if', 'while', 'new', 'true']),
    )
    expect(container.querySelector('code').textContent).toBe(snippets[0].code + '\n')
  })

  it('auto-advances, fading between snippets, and wraps round', () => {
    const { container } = render(<CodeCard />)
    act(() => vi.advanceTimersByTime(ROTATE_MS))
    expect(pressed()).toBe(1)
    expect(container.querySelector('.code-body')).toHaveClass('fading')
    expect(fileName(container)).toBe(snippets[0].name)

    act(() => vi.advanceTimersByTime(FADE_MS))
    expect(container.querySelector('.code-body')).not.toHaveClass('fading')
    expect(fileName(container)).toBe(snippets[1].name)

    for (let i = 2; i <= snippets.length; i++)
      act(() => vi.advanceTimersByTime(ROTATE_MS + FADE_MS))
    expect(pressed()).toBe(0)
    expect(fileName(container)).toBe(snippets[0].name)
  })

  it('jumps to a snippet when its dot is clicked, and ignores the current dot', () => {
    const { container } = render(<CodeCard />)
    const last = snippets.length - 1
    fireEvent.click(screen.getByRole('button', { name: `Show ${snippets[0].type}` }))
    expect(container.querySelector('.code-body')).not.toHaveClass('fading')

    fireEvent.click(screen.getByRole('button', { name: `Show ${snippets[last].type}` }))
    act(() => vi.advanceTimersByTime(FADE_MS))
    expect(fileName(container)).toBe(snippets[last].name)
  })

  it('pauses while hovered', () => {
    const { container } = render(<CodeCard />)
    const card = container.querySelector('.code-card')
    fireEvent.mouseEnter(card)
    act(() => vi.advanceTimersByTime(ROTATE_MS * 3))
    expect(pressed()).toBe(0)
    fireEvent.mouseLeave(card)
    act(() => vi.advanceTimersByTime(ROTATE_MS))
    expect(pressed()).toBe(1)
  })

  it('does not rotate when the visitor prefers reduced motion, and follows changes', () => {
    reducedMotion.matches = true
    render(<CodeCard />)
    act(() => vi.advanceTimersByTime(ROTATE_MS * 3))
    expect(pressed()).toBe(0)

    reducedMotion.matches = false
    act(() => reducedMotion.emit())
    act(() => vi.advanceTimersByTime(ROTATE_MS))
    expect(pressed()).toBe(1)
  })

  it('clears its timers when unmounted mid-fade', () => {
    const { unmount } = render(<CodeCard />)
    fireEvent.click(screen.getAllByRole('button')[1])
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
