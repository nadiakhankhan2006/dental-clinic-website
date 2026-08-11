import { useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import FAQItem from './FAQItem'
import { FAQS } from '../data/faqs'

export default function Faq() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null)

  return (
    <section id="faq" className="border-t border-taupe/15 bg-surface py-24 sm:py-32">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Good To Know" title="Frequently Asked Questions" />

        <div className="mt-10">
          {FAQS.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openId === faq.id}
              onToggle={() => setOpenId((current) => (current === faq.id ? null : faq.id))}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
