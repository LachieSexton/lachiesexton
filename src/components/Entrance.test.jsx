import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Entrance from './Entrance.jsx'

describe('Entrance', () => {
  it('is a modal dialog that focuses the enter button', () => {
    render(<Entrance open={false} onEnter={() => {}} />)
    const dialog = screen.getByRole('dialog', { name: 'Welcome' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(dialog).not.toHaveClass('open')
    expect(screen.getByRole('button', { name: 'Come on in' })).toHaveFocus()
  })

  it('calls onEnter when the button is pressed', async () => {
    const onEnter = vi.fn()
    render(<Entrance open={false} onEnter={onEnter} />)
    await userEvent.click(screen.getByRole('button', { name: 'Come on in' }))
    expect(onEnter).toHaveBeenCalledOnce()
  })

  it('adds the open class when open', () => {
    render(<Entrance open onEnter={() => {}} />)
    expect(screen.getByRole('dialog')).toHaveClass('entrance', 'open')
  })
})
