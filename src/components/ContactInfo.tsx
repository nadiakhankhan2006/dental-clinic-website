import { CLINIC } from '../data/clinic'

const iconClasses = 'h-5 w-5 shrink-0 text-champagne'

export default function ContactInfo() {
  return (
    <dl className="flex flex-col gap-7">
      <div className="flex gap-4">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className={iconClasses}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"
          />
          <circle cx="12" cy="9.5" r="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <dt className="text-sm font-medium text-text">Address</dt>
          <dd className="mt-1 text-sm leading-relaxed text-muted">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CLINIC.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 ease-clinical hover:text-champagne"
            >
              {CLINIC.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </a>
          </dd>
        </div>
      </div>

      <div className="flex gap-4">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className={iconClasses}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 5c0-.6.4-1 1-1h2.2c.5 0 .9.3 1 .8l.8 3.2c.1.4 0 .9-.4 1.2l-1.5 1.3a13 13 0 0 0 6.4 6.4l1.3-1.5c.3-.4.8-.5 1.2-.4l3.2.8c.5.1.8.5.8 1V19c0 .6-.4 1-1 1h-1C9.9 20 4 14.1 4 6V5Z"
          />
        </svg>
        <div>
          <dt className="text-sm font-medium text-text">Phone</dt>
          <dd className="mt-1 text-sm text-muted">
            <a href={CLINIC.phoneHref} className="transition-colors duration-300 ease-clinical hover:text-champagne">
              {CLINIC.phoneDisplay}
            </a>
          </dd>
        </div>
      </div>

      <div className="flex gap-4">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className={iconClasses}>
          <rect x="3" y="5" width="18" height="14" rx="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m4 6.5 8 6 8-6" />
        </svg>
        <div>
          <dt className="text-sm font-medium text-text">Email</dt>
          <dd className="mt-1 text-sm text-muted">
            <a href={CLINIC.emailHref} className="transition-colors duration-300 ease-clinical hover:text-champagne">
              {CLINIC.emailDisplay}
            </a>
          </dd>
        </div>
      </div>

      <div className="flex gap-4">
        <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className={iconClasses}>
          <circle cx="12" cy="12" r="8.5" strokeLinecap="round" strokeLinejoin="round" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5V12l3 1.8" />
        </svg>
        <div>
          <dt className="text-sm font-medium text-text">Opening Hours</dt>
          <dd className="mt-1 flex flex-col gap-0.5 text-sm text-muted">
            {CLINIC.hours.map((h) => (
              <span key={h.days}>
                {h.days}: {h.time}
              </span>
            ))}
          </dd>
        </div>
      </div>
    </dl>
  )
}
