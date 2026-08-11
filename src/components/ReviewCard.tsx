import type { Review } from '../data/reviews'

interface ReviewCardProps {
  review: Review
}

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="flex h-full flex-col gap-5 border border-taupe/15 bg-surface p-6 sm:p-7">
      <div className="flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            fill={i < review.rating ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.2"
            className="h-4 w-4 text-champagne"
          >
            <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L10 1.5Z" />
          </svg>
        ))}
        <span className="sr-only">{review.rating} out of 5 stars</span>
      </div>

      <p className="flex-1 text-sm leading-relaxed text-text/80">&ldquo;{review.text}&rdquo;</p>

      <div className="flex items-center gap-3 border-t border-taupe/15 pt-5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bronze/25 font-display text-sm font-medium text-champagne">
          {initials(review.name)}
        </span>
        <div>
          <p className="text-sm font-medium text-text">{review.name}</p>
          {review.treatment && <p className="text-xs text-muted">{review.treatment}</p>}
        </div>
      </div>
    </article>
  )
}
