import { useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import AppointmentForm, { type AppointmentFormData } from './AppointmentForm'
import AppointmentConfirmation from './AppointmentConfirmation'

export default function Appointment() {
  const [submitted, setSubmitted] = useState<AppointmentFormData | null>(null)

  return (
    <section id="appointment" className="border-t border-taupe/15 bg-surface py-24 sm:py-32">
      <Container className="max-w-2xl">
        <SectionHeading eyebrow="Book Appointment" title="Request Your Visit" />
        <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-text/75">
          Fill in your details and we'll reach out to confirm the exact
          time. This request isn't a confirmed booking yet — no payment or
          account needed.
        </p>

        <div className="mt-12">
          {submitted ? (
            <AppointmentConfirmation data={submitted} onReset={() => setSubmitted(null)} />
          ) : (
            <AppointmentForm onSubmit={setSubmitted} />
          )}
        </div>
      </Container>
    </section>
  )
}
