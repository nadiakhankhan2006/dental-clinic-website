import { useState } from 'react'
import type { FormEvent } from 'react'
import { SERVICES } from '../data/services'
import { DOCTORS } from '../data/doctors'
import Button from './Button'

export interface AppointmentFormData {
  fullName: string
  phone: string
  email: string
  serviceId: string
  doctorId: string
  date: string
  time: string
  message: string
}

interface AppointmentFormProps {
  onSubmit: (data: AppointmentFormData) => void
}

type FormErrors = Partial<Record<keyof AppointmentFormData, string>>

const EMPTY_FORM: AppointmentFormData = {
  fullName: '',
  phone: '',
  email: '',
  serviceId: '',
  doctorId: '',
  date: '',
  time: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form: AppointmentFormData): FormErrors {
  const errors: FormErrors = {}

  if (!form.fullName.trim()) errors.fullName = 'Please enter your full name.'
  if (!form.phone.trim()) errors.phone = 'Please enter a phone number.'
  if (!form.serviceId) errors.serviceId = 'Please select a service.'
  if (!form.date) errors.date = 'Please select a preferred date.'
  if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Enter a valid email address, or leave this blank.'
  }

  return errors
}

function fieldClasses(hasError: boolean) {
  return `w-full border bg-dark px-4 py-3 text-sm text-text placeholder:text-muted/70 transition-colors duration-300 ease-clinical focus:outline-none ${
    hasError
      ? 'border-red-400/70 focus:border-red-400'
      : 'border-taupe/25 focus:border-champagne'
  }`
}

const labelClasses = 'text-xs font-semibold uppercase tracking-[0.1em] text-muted'

function FieldError({ message, id }: { message?: string; id: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="text-xs text-red-400">
      {message}
    </p>
  )
}

export default function AppointmentForm({ onSubmit }: AppointmentFormProps) {
  const [form, setForm] = useState<AppointmentFormData>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [attempted, setAttempted] = useState(false)

  function update<K extends keyof AppointmentFormData>(key: K, value: AppointmentFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (attempted) {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setAttempted(true)
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      // Move focus to the first invalid field for keyboard/screen-reader users
      const firstErrorField = Object.keys(nextErrors)[0]
      document.getElementById(firstErrorField)?.focus()
      return
    }

    // No backend yet — this is mocked locally. A real integration would
    // POST `form` to an API here instead of calling onSubmit directly.
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="fullName" className={labelClasses}>
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => update('fullName', e.target.value)}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={fieldClasses(!!errors.fullName)}
          />
          <FieldError id="fullName-error" message={errors.fullName} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className={labelClasses}>
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={fieldClasses(!!errors.phone)}
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={fieldClasses(!!errors.email)}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="serviceId" className={labelClasses}>
            Service *
          </label>
          <select
            id="serviceId"
            name="serviceId"
            value={form.serviceId}
            onChange={(e) => update('serviceId', e.target.value)}
            aria-invalid={!!errors.serviceId}
            aria-describedby={errors.serviceId ? 'serviceId-error' : undefined}
            className={fieldClasses(!!errors.serviceId)}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <FieldError id="serviceId-error" message={errors.serviceId} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="doctorId" className={labelClasses}>
            Preferred Doctor
          </label>
          <select
            id="doctorId"
            name="doctorId"
            value={form.doctorId}
            onChange={(e) => update('doctorId', e.target.value)}
            className={fieldClasses(false)}
          >
            <option value="">No preference</option>
            {DOCTORS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="date" className={labelClasses}>
            Preferred Date *
          </label>
          <input
            id="date"
            name="date"
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? 'date-error' : undefined}
            className={fieldClasses(!!errors.date)}
          />
          <FieldError id="date-error" message={errors.date} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="time" className={labelClasses}>
            Preferred Time
          </label>
          <input
            id="time"
            name="time"
            type="time"
            value={form.time}
            onChange={(e) => update('time', e.target.value)}
            className={fieldClasses(false)}
          />
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor="message" className={labelClasses}>
            Additional Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            className={`${fieldClasses(false)} resize-none`}
          />
        </div>
      </div>

      {attempted && Object.keys(errors).length > 0 && (
        <p role="alert" className="text-sm text-red-400">
          Please fix the highlighted fields above before submitting.
        </p>
      )}

      <Button type="submit" variant="primary" className="self-start">
        Request Appointment
      </Button>
    </form>
  )
}
