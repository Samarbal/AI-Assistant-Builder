import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { LandingPage } from '../src/landing/LandingPage'
import { describe, expect, it } from 'vitest'

describe('public landing page', () => {
  it('connects primary account actions to the existing auth routes', () => {
    render(<MemoryRouter><LandingPage /></MemoryRouter>)
    expect(screen.getAllByRole('link', { name: /^Login$/ }).every(link => link.getAttribute('href') === '/login')).toBe(true)
    expect(screen.getAllByRole('link', { name: /^Get Started$/ }).every(link => link.getAttribute('href') === '/register')).toBe(true)
  })

  it('provides working in-page navigation and an accessible FAQ disclosure', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LandingPage /></MemoryRouter>)
    expect(screen.getAllByRole('link', { name: 'How it works' }).every(link => link.getAttribute('href') === '#how-it-works')).toBe(true)
    expect(screen.getByRole('link', { name: /Explore the demo/ })).toHaveAttribute('href', '#demo')
    const faq = screen.getByText('Can I test it before customers see it?')
    expect(faq.closest('details')).not.toHaveAttribute('open')
    await user.click(faq)
    expect(faq.closest('details')).toHaveAttribute('open')
  })

  it('labels the Bloom conversation as fictional sample content', () => {
    render(<MemoryRouter><LandingPage /></MemoryRouter>)
    expect(screen.getByRole('region', { name: 'Sample Bloom Support conversation' })).toBeInTheDocument()
    expect(screen.getByText(/fictional demo content/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Your customers have questions.')
  })
})
