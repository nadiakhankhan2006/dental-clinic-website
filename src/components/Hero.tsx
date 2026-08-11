import Container from './Container'
import Button from './Button'
import doctorImage from '../assets/dr-ahmed-khan.png'

const STATS = [
  { value: '12+', label: 'Years Experience' },
  { value: '500+', label: 'Patients' },
  { value: '4.9/5', label: 'Patient Rating' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-dark pt-20"
    >
      {/* Image layer — full bleed on the right on desktop, top band on mobile */}
      <div className="absolute inset-0">
        <img
          src={doctorImage}
          alt="Dr. Ahmed Khan, DDS, standing in a modern dental treatment room"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[78%_center] opacity-90 [filter:saturate(0.92)_brightness(0.97)] sm:object-[70%_center]"
        />
        {/* Colour-match wash: knits the photo into the exact palette rather than sitting on top of it */}
        <div className="absolute inset-0 bg-dark/25 mix-blend-multiply" />
        {/* Directional gradient so copy stays fully legible — no rectangular overlay */}
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="absolute inset-0 bg-hero-fade-mobile sm:hidden" />
        {/* Base vignette to seat the image in the navy world at top/bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-transparent to-dark/70" />
      </div>

      <Container className="relative z-10 py-28 sm:py-32">
        <div className="flex max-w-xl flex-col items-start gap-8">
          <span className="animate-fade-up text-eyebrow font-semibold uppercase text-champagne opacity-0 [animation-delay:0.05s]">
            Modern Dental Care
          </span>

          <h1 className="animate-fade-up text-balance font-display text-4xl font-medium leading-[1.12] text-text opacity-0 [animation-delay:0.15s] sm:text-5xl lg:text-[3.4rem]">
            Confident Smiles.{' '}
            <em className="text-champagne not-italic">Exceptional Dental Care.</em>
          </h1>

          <p className="animate-fade-up max-w-md text-balance text-base leading-relaxed text-text/75 opacity-0 [animation-delay:0.25s] sm:text-lg">
            Experienced dentists, modern treatment, and personalized care for
            you and your family.
          </p>

          <div className="animate-fade-up flex flex-col gap-4 opacity-0 [animation-delay:0.35s] xs:flex-row xs:items-center">
            <Button href="#appointment" variant="primary">
              Book an Appointment
            </Button>
            <Button href="#doctors" variant="secondary">
              Meet Our Doctors
            </Button>
          </div>

          {/* Signature divider mark, echoed from SectionHeading */}
          <div className="animate-fade-up flex items-center gap-2 opacity-0 [animation-delay:0.45s]">
            <span className="h-1 w-1 rounded-full bg-champagne" />
            <span className="h-px w-16 origin-left animate-draw-line bg-gradient-to-r from-champagne to-champagne/0 [animation-delay:0.6s]" />
          </div>

          <dl className="animate-fade-up grid grid-cols-3 gap-6 opacity-0 [animation-delay:0.5s] sm:gap-10">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-medium text-text sm:text-3xl">
                  {stat.value}
                </dd>
                <dd className="text-xs leading-snug text-muted sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
