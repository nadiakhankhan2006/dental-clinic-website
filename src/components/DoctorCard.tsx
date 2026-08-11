import type { Doctor } from '../data/doctors'
import Button from './Button'

interface DoctorCardProps {
  doctor: Doctor
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden border border-taupe/15 bg-surface transition-colors duration-300 ease-clinical hover:border-champagne/40">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={doctor.image}
          alt={doctor.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-clinical group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/0 to-dark/0" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
        <div>
          <h3 className="font-display text-xl font-medium text-text">{doctor.name}</h3>
          <p className="mt-0.5 text-sm text-muted">{doctor.qualification}</p>
        </div>

        <div className="flex items-center gap-3 text-sm text-text/80">
          <span className="inline-flex items-center gap-1">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-champagne">
              <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L10 1.5Z" />
            </svg>
            {doctor.rating.toFixed(1)}
          </span>
          <span className="text-muted">· {doctor.reviewCount} patient reviews</span>
        </div>

        <p className="text-sm text-muted">{doctor.yearsExperience} years experience</p>
        <p className="text-sm leading-relaxed text-text/75">{doctor.specialty}</p>

        <div className="mt-2 flex items-center justify-between gap-4 border-t border-taupe/15 pt-5">
          <a
            href={`#${doctor.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.08em] text-champagne transition-colors duration-300 ease-clinical hover:text-taupe"
          >
            View Profile
            <span
              aria-hidden="true"
              className="transition-transform duration-300 ease-clinical group-hover/link:translate-x-1 motion-reduce:group-hover/link:translate-x-0"
            >
              →
            </span>
          </a>

          <Button
            href="#appointment"
            variant="secondary"
            className="px-4 py-2.5 text-[0.7rem]"
            aria-label={`Book an appointment with ${doctor.name}`}
          >
            Book
          </Button>
        </div>
      </div>
    </article>
  )
}
