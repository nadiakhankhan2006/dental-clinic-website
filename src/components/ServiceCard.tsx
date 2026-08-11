import type { Service } from '../data/services'
import Button from './Button'

interface ServiceCardProps {
  service: Service
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden border border-taupe/15 bg-surface transition-colors duration-300 ease-clinical hover:border-champagne/40">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={service.image}
          alt={service.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-clinical group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/0 to-dark/0" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
        <h3 className="font-display text-xl font-medium text-text">{service.name}</h3>
        <p className="flex-1 text-sm leading-relaxed text-muted">{service.description}</p>

        <div className="mt-2 flex items-center justify-between gap-4 border-t border-taupe/15 pt-5">
          <a
            href={`#${service.slug}`}
            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-[0.08em] text-champagne transition-colors duration-300 ease-clinical hover:text-taupe"
          >
            Learn More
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
            aria-label={`Book an appointment for ${service.name}`}
          >
            Book
          </Button>
        </div>
      </div>
    </article>
  )
}
