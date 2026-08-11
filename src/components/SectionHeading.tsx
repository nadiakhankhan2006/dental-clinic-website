interface SectionHeadingProps {
  eyebrow: string
  title: string
  align?: 'left' | 'center'
  className?: string
}

/**
 * Standard section header: small tracked-out eyebrow label, a serif title,
 * and the site's signature hairline-with-mark divider.
 */
export default function SectionHeading({
  eyebrow,
  title,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-4 ${alignment} ${className}`}>
      <span className="text-eyebrow font-sans font-semibold uppercase text-champagne">
        {eyebrow}
      </span>
      <h2 className="text-balance text-3xl font-medium text-text sm:text-4xl">{title}</h2>
      <div className="flex items-center gap-2">
        <span className="h-1 w-1 rounded-full bg-champagne" />
        <span className="h-px w-16 bg-gradient-to-r from-champagne to-champagne/0" />
      </div>
    </div>
  )
}
