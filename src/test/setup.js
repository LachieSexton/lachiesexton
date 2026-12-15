import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

// jsdom has no matchMedia. Tests can flip `reducedMotion.matches` and call `reducedMotion.emit()`.
const listeners = new Set()
export const reducedMotion = {
  matches: false,
  emit() {
    listeners.forEach((fn) => fn())
  },
}

window.matchMedia = (query) => ({
  get matches() {
    return query.includes('reduce') && reducedMotion.matches
  },
  media: query,
  addEventListener: (_type, fn) => listeners.add(fn),
  removeEventListener: (_type, fn) => listeners.delete(fn),
})

window.scrollTo = () => {}

afterEach(() => {
  cleanup()
  reducedMotion.matches = false
  listeners.clear()
  vi.useRealTimers()
})
