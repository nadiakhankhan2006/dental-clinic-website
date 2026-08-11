import { useEffect, useState } from 'react'
import Container from './Container'
import Button from './Button'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Before & After', href: '#before-after' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-clinical ${
        scrolled || menuOpen
          ? 'bg-dark/95 backdrop-blur-sm border-b border-taupe/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <Container className="flex h-20 items-center justify-between">
        <a
          href="#home"
          className="font-display text-xl font-medium tracking-wide text-text"
          onClick={() => setMenuOpen(false)}
        >
          Easyfix <span className="text-champagne">Clinic</span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-text/85 transition-colors duration-300 ease-clinical hover:text-champagne"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-champagne transition-all duration-300 ease-clinical group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#appointment" variant="primary">
            Book Appointment
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 top-0 h-px w-6 bg-text transition-all duration-300 ease-clinical ${
                menuOpen ? 'top-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-px w-6 bg-text transition-opacity duration-200 ease-clinical ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-px w-6 bg-text transition-all duration-300 ease-clinical ${
                menuOpen ? 'top-[7px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </Container>

      {/* Mobile nav panel */}
      <nav
        id="mobile-nav"
        aria-label="Mobile primary"
        className={`grid overflow-hidden bg-dark transition-[grid-template-rows] duration-300 ease-clinical lg:hidden ${
          menuOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0">
          <Container className="flex flex-col gap-1 pb-8 pt-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-taupe/10 py-3.5 text-base font-medium text-text/90 transition-colors duration-200 ease-clinical hover:text-champagne"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button href="#appointment" variant="primary" className="mt-5 w-full">
              Book Appointment
            </Button>
          </Container>
        </div>
      </nav>
    </header>
  )
}
