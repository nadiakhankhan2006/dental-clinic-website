import type { AppointmentFormData } from './AppointmentForm'
import { SERVICES } from '../data/services'
import { DOCTORS } from '../data/doctors'
import Button from './Button'

interface AppointmentConfirmationProps {
  data: AppointmentFormData
  onReset: () => void
}

export default function AppointmentConfirmation({ data, onReset }: AppointmentConfirmationProps) {
  const service = SERVICES.find((s) => s.id === data.serviceId)
  const doctor = DOCTORS.find((d) => d.id === data.doctorId)

  return (
    <div className="flex flex-col items-start gap-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-champagne/40 text-champagne">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" stroke="currentColor" className="h-6 w-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m5 12.5 4.5 4.5L19 7" />
        </svg>
      </span>

      <div>
        <h3 className="font-display text-2xl font-medium text-text sm:text-3xl">
          Appointment Request Received
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-text/75 sm:text-base">
          Thank you. Our clinic team will contact you to confirm your
          appointment.
        </p>
      </div>

      <dl className="grid w-full max-w-md grid-cols-1 gap-3 border border-taupe/15 bg-dark p-6 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-[0.08em] text-muted">Patient</dt>
          <dd className="mt-1 text-text">{data.fullName}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.08em] text-muted">Service</dt>
          <dd className="mt-1 text-text">{service?.name ?? '—'}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.08em] text-muted">Doctor</dt>
          <dd className="mt-1 text-text">{doctor?.name ?? 'No preference'}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.08em] text-muted">Date &amp; Time</dt>
          <dd className="mt-1 text-text">
            {data.date || '—'} {data.time && `· ${data.time}`}
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap gap-4">
        <Button href="#home" variant="primary">
          Back to Home
        </Button>
        <Button href="#appointment" variant="secondary" onClick={onReset}>
          Book Another
        </Button>
      </div>
    </div>
  )
}
