import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import Header from './Header.jsx'
import Hero from './Hero.jsx'
import Services from './Services.jsx'
import Approach from './Approach.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'
import Certifications from './Certifications.jsx'
import { site, services, principles, certifications } from '../content.js'

describe('Header', () => {
  it('links the logo to the top and each nav item to its section', () => {
    render(<Header />)
    expect(screen.getByRole('link', { name: site.name })).toHaveAttribute('href', '#top')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#services')
    expect(within(nav).getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about')
    expect(within(nav).getByRole('link', { name: 'Get in touch' })).toHaveAttribute(
      'href',
      '#contact',
    )
  })
})

describe('Hero', () => {
  it('shows the headline, one primary button and the code card', () => {
    const { container } = render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Honest advice. Quality work.',
    )
    expect(screen.getByRole('link', { name: 'See my work' })).toHaveAttribute('href', '#services')
    expect(screen.getByRole('link', { name: /How I work/ })).toHaveAttribute('href', '#approach')
    expect(container.querySelectorAll('.btn')).toHaveLength(1)
    expect(container.querySelector('.code-card')).toBeInTheDocument()
  })
})

describe('Services', () => {
  it('renders a card for every service in content.js', () => {
    render(<Services />)
    for (const s of services) {
      expect(screen.getByRole('heading', { name: s.title })).toBeInTheDocument()
      expect(screen.getByText(s.text)).toBeInTheDocument()
    }
  })
})

describe('Approach', () => {
  it('renders every principle', () => {
    render(<Approach />)
    for (const p of principles) {
      expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument()
    }
  })
})

describe('About', () => {
  it('shows the portrait with alt text', () => {
    render(<About />)
    expect(screen.getByRole('img')).toHaveAccessibleName(/golden retriever/)
    expect(screen.getByRole('heading', { name: 'A bit about me.' })).toBeInTheDocument()
  })
})

describe('Contact', () => {
  it('offers a mailto link with the site email', () => {
    render(<Contact />)
    expect(screen.getByRole('link', { name: site.email })).toHaveAttribute(
      'href',
      `mailto:${site.email}`,
    )
  })
})

describe('Footer', () => {
  it('shows the year and name', () => {
    render(<Footer />)
    expect(screen.getByText(`© ${site.year} ${site.name}`)).toBeInTheDocument()
  })
})

describe('Certifications', () => {
  it('draws the list twice but hides the copy from screen readers', () => {
    const { container } = render(<Certifications />)
    const lists = container.querySelectorAll('.cert-list')
    expect(lists).toHaveLength(2)
    expect(lists[0]).not.toHaveAttribute('aria-hidden')
    expect(lists[1]).toHaveAttribute('aria-hidden', 'true')
    // Only the visible copy is exposed to assistive tech.
    const region = screen.getByRole('region', { name: 'ServiceNow certifications' })
    expect(within(region).getAllByRole('listitem')).toHaveLength(certifications.length)
  })
})
