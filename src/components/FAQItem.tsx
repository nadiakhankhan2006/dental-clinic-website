import { useId } from 'react'
import type { FaqItem } from '../data/faqs'

interface FAQItemProps {
  faq: FaqItem
  isOpen: boolean
  onToggle: () => void
}

export default function FAQItem({ faq, isOpen, onToggle }: FAQItemProps) {
  const panelId = useId()
  const buttonId = useId()

  return (
    <div className="border-b border-taupe/15">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-text transition-colors duration-300 ease-clinical hover:text-champagne sm:text-lg"
        >
          {faq.question}
          <span
            aria-hidden="true"
            className={`shrink-0 text-xl font-light text-champagne transition-transform duration-300 ease-clinical ${
              isOpen ? 'rotate-45' : ''
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-clinical ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0">
          <p className="pb-6 pr-8 text-sm leading-relaxed text-text/70 sm:text-base">{faq.answer}</p>
        </div>
      </div>
    </div>
  )
}
