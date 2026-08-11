export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I book an appointment?',
    answer:
      'Use the Book Appointment button anywhere on the site to fill in your details and preferred service, doctor, date, and time. Our team will follow up to confirm the exact slot.',
  },
  {
    id: 'faq-2',
    question: 'How long does a dental consultation take?',
    answer:
      'A first consultation typically runs 30–45 minutes, giving your doctor enough time for a proper exam, any needed X-rays, and a clear conversation about your options.',
  },
  {
    id: 'faq-3',
    question: 'How often should I have a dental cleaning?',
    answer:
      'Most patients do well with a professional cleaning every six months, though some benefit from more frequent visits depending on their gum health and habits. Your doctor will recommend a schedule for you.',
  },
  {
    id: 'faq-4',
    question: 'What happens during a first dental visit?',
    answer:
      "Your first visit covers a full examination, a review of your dental history, and any X-rays needed to get a complete picture. We'll walk you through our findings and any recommended next steps before you leave.",
  },
  {
    id: 'faq-5',
    question: 'Are dental implants painful?',
    answer:
      'The implant procedure itself is done under local anesthesia, so patients typically feel pressure rather than pain. Mild soreness for a few days afterward is normal and manageable with the aftercare guidance we provide.',
  },
  {
    id: 'faq-6',
    question: 'How long does root canal treatment take?',
    answer:
      'Most root canal treatments are completed in one to two visits of roughly 60–90 minutes each, depending on the tooth and the extent of the infection.',
  },
  {
    id: 'faq-7',
    question: 'How do clear aligners work?',
    answer:
      'Clear aligners gradually shift your teeth using a series of custom, removable trays. You typically move to a new set every one to two weeks, with periodic check-ins to track progress.',
  },
  {
    id: 'faq-8',
    question: 'How long do braces typically take?',
    answer:
      'Treatment length varies by case, but most patients wear braces for 12–24 months. Your doctor will give you a personalized estimate after your initial assessment.',
  },
  {
    id: 'faq-9',
    question: 'Do you accept emergency dental appointments?',
    answer: '[Clinic information to be confirmed]',
  },
  {
    id: 'faq-10',
    question: 'How can I reschedule my appointment?',
    answer:
      'Contact us using the details in the Contact section as early as possible and our team will help you find a new time. [Clinic information to be confirmed]',
  },
]
