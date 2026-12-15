import { describe, it, expect } from 'vitest'
import { site, services, lifecycle, principles, certifications } from './content.js'
import { snippets } from './snippets.js'

const unique = (list, key) => new Set(list.map((x) => x[key])).size === list.length

// Components key their lists on these fields, so they must exist and be unique.
describe('content', () => {
  it('has the site details', () => {
    expect(site.name).toBeTruthy()
    expect(site.email).toMatch(/@/)
  })

  it('services, principles and certifications are complete and uniquely keyed', () => {
    for (const s of [...services, ...principles]) expect(s.title && s.text).toBeTruthy()
    expect(unique(services, 'title')).toBe(true)
    expect(unique(principles, 'title')).toBe(true)
    for (const c of certifications) expect(c.code && c.name).toBeTruthy()
    expect(unique(certifications, 'code')).toBe(true)
  })

  it('every lifecycle stage has all its fields', () => {
    expect(unique(lifecycle, 'id')).toBe(true)
    for (const stage of lifecycle) {
      for (const key of ['id', 'name', 'tagline', 'matters', 'youGet'])
        expect(stage[key]).toBeTruthy()
      expect(stage.how.length).toBeGreaterThan(0)
      expect(new Set(stage.how).size).toBe(stage.how.length)
    }
  })

  it('snippets have a unique type, a name and code', () => {
    expect(unique(snippets, 'type')).toBe(true)
    for (const s of snippets) expect(s.name && s.code).toBeTruthy()
  })
})
