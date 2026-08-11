import Container from './Container'
import Button from './Button'
import { SERVICES } from '../data/services'
import { CLINIC } from '../data/clinic'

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

// Placeholder until real social accounts are provided by the client.
const SOCIAL_ICONS: { label: string; path: string }[] = [
  { label: 'Instagram', path: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.2-1.8a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Z' },
  { label: 'Facebook', path: 'M14 9h2.5V6.2H14c-2 0-3.2 1.3-3.2 3.3v1.8H8.8V14h2v7h2.7v-7h2.2l.4-2.7h-2.6V9.6c0-.6.3-.6.5-.6Z' },
  { label: 'LinkedIn', path: 'M6.9 8.5H4V19h2.9V8.5ZM5.4 4a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM20 12.9c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5 1-2.9 1.6V8.5H10.4V19h2.9v-5.8c0-.6 0-1.1.3-1.5.3-.5.8-1 1.7-1 1.2 0 1.8.8 1.8 2.4V19H20v-6.1Z' },
]

export default function Footer() {
  return (
    <footer className="border-t border-taupe/15 bg-dark">
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4 lg:col-span-1">
            <a href="#home" className="font-display text-xl font-medium tracking-wide text-text">
              Easyfix <span className="text-champagne">Clinic</span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-muted">
              A premium multi-doctor dental clinic combining modern
              technique with genuinely personal care.
            </p>
            <div className="mt-2 flex gap-4">
              {SOCIAL_ICONS.map((icon) => (
                <a
                  key={icon.label}
                  href="#"
                  aria-label={`${icon.label} (link to be added)`}
                  title={`${icon.label} — link to be added`}
                  className="flex h-9 w-9 items-center justify-center border border-taupe/20 text-muted transition-colors duration-300 ease-clinical hover:border-champagne/40 hover:text-champagne"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d={icon.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-eyebrow font-semibold uppercase text-champagne">Navigate</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-300 ease-clinical hover:text-champagne"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-eyebrow font-semibold uppercase text-champagne">Services</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-muted transition-colors duration-300 ease-clinical hover:text-champagne"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <h3 className="text-eyebrow font-semibold uppercase text-champagne">Contact</h3>
            <ul className="flex flex-col gap-2 text-sm text-muted">
              {CLINIC.addressLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                <a href={CLINIC.phoneHref} className="transition-colors duration-300 ease-clinical hover:text-champagne">
                  {CLINIC.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={CLINIC.emailHref} className="transition-colors duration-300 ease-clinical hover:text-champagne">
                  {CLINIC.emailDisplay}
                </a>
              </li>
              {CLINIC.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
            <Button href="#appointment" variant="primary" className="self-start">
              Book an Appointment
            </Button>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-taupe/15 pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Easyfix Clinic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors duration-300 ease-clinical hover:text-champagne">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors duration-300 ease-clinical hover:text-champagne">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
