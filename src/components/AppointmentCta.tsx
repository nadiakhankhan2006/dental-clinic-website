import Container from './Container'
import Button from './Button'

export default function AppointmentCta() {
  return (
    <section className="bg-dark py-20 sm:py-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <span className="text-eyebrow font-semibold uppercase text-champagne">
          Ready For A Healthier Smile?
        </span>
        <h2 className="max-w-xl text-balance font-display text-3xl font-medium text-text sm:text-4xl">
          Take the first step toward personalized dental care.
        </h2>
        <Button href="#appointment" variant="primary">
          Book an Appointment
        </Button>
      </Container>
    </section>
  )
}
