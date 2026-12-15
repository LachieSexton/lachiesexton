import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act, fireEvent } from '@testing-library/react'

// App reads the URL hash once, when the module loads, so each test imports it fresh.
async function renderApp(hash = '') {
  window.history.replaceState(null, '', `/${hash}`)
  vi.resetModules()
  const { default: App } = await import('./App.jsx')
  return render(<App />)
}

describe('App', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => window.history.replaceState(null, '', '/'))

  it('shows the entrance and locks the page until the visitor enters', async () => {
    const { container } = await renderApp()
    expect(screen.getByRole('dialog', { name: 'Welcome' })).toBeInTheDocument()
    expect(document.body).toHaveClass('locked')
    expect(container.querySelector('[inert]')).toBeInTheDocument()
  })

  it('unlocks the page, focuses main, then removes the entrance after its animation', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo')
    const { container } = await renderApp()
    fireEvent.click(screen.getByRole('button', { name: 'Come on in' }))

    expect(scrollTo).toHaveBeenCalledWith(0, 0)
    expect(document.body).not.toHaveClass('locked')
    expect(container.querySelector('[inert]')).toBeNull()
    expect(screen.getByRole('main')).toHaveFocus()
    expect(screen.getByRole('dialog')).toHaveClass('open')

    // Must match the 1000 ms exit animation in styles.css.
    act(() => vi.advanceTimersByTime(999))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(1))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('skips the entrance when the URL has a hash', async () => {
    await renderApp('#home')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.body).not.toHaveClass('locked')
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('removes the lock when unmounted', async () => {
    const { unmount } = await renderApp()
    expect(document.body).toHaveClass('locked')
    unmount()
    expect(document.body).not.toHaveClass('locked')
  })
})
