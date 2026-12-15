import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Lifecycle from './Lifecycle.jsx'
import { lifecycle } from '../content.js'

const first = lifecycle[0]
const last = lifecycle[lifecycle.length - 1]
const panel = () => screen.getByRole('tabpanel')

describe('Lifecycle', () => {
  it('starts on the first stage with one tab per stage', () => {
    render(<Lifecycle />)
    const tabs = screen.getAllByRole('tab')
    expect(tabs).toHaveLength(lifecycle.length)
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    expect(tabs[0]).toHaveAttribute('tabindex', '0')
    expect(tabs[1]).toHaveAttribute('tabindex', '-1')
    expect(panel()).toHaveAccessibleName(new RegExp(first.name))
    expect(panel()).toHaveTextContent(`Stage 1 of ${lifecycle.length}`)
    for (const point of first.how) expect(screen.getByText(point)).toBeInTheDocument()
  })

  it('switches stage when a tab is clicked', async () => {
    render(<Lifecycle />)
    await userEvent.click(screen.getByRole('tab', { name: new RegExp(lifecycle[2].name) }))
    expect(panel()).toHaveTextContent(lifecycle[2].tagline)
  })

  it('the next button walks forward and wraps round from the last stage', async () => {
    render(<Lifecycle />)
    await userEvent.click(screen.getByRole('button', { name: `Next: ${lifecycle[1].name}` }))
    expect(panel()).toHaveTextContent(lifecycle[1].tagline)

    await userEvent.click(screen.getByRole('tab', { name: new RegExp(last.name) }))
    await userEvent.click(screen.getByRole('button', { name: `Round again: ${first.name}` }))
    expect(panel()).toHaveTextContent(first.tagline)
  })

  it('supports arrow keys, Home and End and moves focus', () => {
    render(<Lifecycle />)
    const tablist = screen.getByRole('tablist')
    const tabs = screen.getAllByRole('tab')

    fireEvent.keyDown(tablist, { key: 'ArrowLeft' }) // wraps to last
    expect(tabs.at(-1)).toHaveAttribute('aria-selected', 'true')
    expect(tabs.at(-1)).toHaveFocus()

    fireEvent.keyDown(tablist, { key: 'ArrowRight' }) // wraps to first
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')

    fireEvent.keyDown(tablist, { key: 'ArrowRight' })
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true')

    fireEvent.keyDown(tablist, { key: 'ArrowLeft' })
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')

    fireEvent.keyDown(tablist, { key: 'End' })
    expect(tabs.at(-1)).toHaveAttribute('aria-selected', 'true')

    fireEvent.keyDown(tablist, { key: 'Home' })
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    expect(tabs[0]).toHaveFocus()
  })

  it('ignores other keys', () => {
    render(<Lifecycle />)
    const notPrevented = fireEvent.keyDown(screen.getByRole('tablist'), { key: 'a' })
    expect(notPrevented).toBe(true)
    expect(screen.getAllByRole('tab')[0]).toHaveAttribute('aria-selected', 'true')
  })
})
