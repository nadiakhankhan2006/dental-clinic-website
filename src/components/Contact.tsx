import Container from './Container'
import SectionHeading from './SectionHeading'
import ContactInfo from './ContactInfo'
import Button from './Button'
import { CLINIC } from '../data/clinic'

export default function Contact() {
  return (
    <section id="contact" className="bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Get In Touch" title="Visit or Contact Us" className="max-w-2xl" />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-10">
            <ContactInfo />
            <Button href="#appointment" variant="primary" className="self-start">
              Book an Appointment
            </Button>
          </div>

          {/* Map placeholder — replace with a real embed once the clinic's
              actual location is confirmed */}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.mapQuery)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex min-h-[280px] items-center justify-center overflow-hidden border border-taupe/15 bg-surface transition-colors duration-300 ease-clinical hover:border-champagne/40 lg:min-h-full"
            aria-label={`Open map for ${CLINIC.mapQuery} (demo location)`}
          >
            <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="relative flex flex-col items-center gap-3 px-6 text-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="1.5"
                stroke="currentColor"
                className="h-8 w-8 text-champagne"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"
                />
                <circle cx="12" cy="9.5" r="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-sm font-medium text-text">Map preview — demo location</p>
              <p className="max-w-[22rem] text-xs leading-relaxed text-muted">
                This placeholder will be replaced with an embedded map once
                the clinic's real address is confirmed.
              </p>
            </div>
          </a>
        </div>
      </Container>
    </section>
  )
}
