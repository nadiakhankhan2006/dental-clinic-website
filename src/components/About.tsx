import Container from './Container'
import aboutImage from '../assets/about-clinic-scene.png'

const FEATURES = [
  {
    title: 'Patient First',
    body: 'Your comfort, safety, and satisfaction come first.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-7 w-7">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3c-2.2 0-3.5 1.2-4.7 1.2C6 4.2 5 3.3 3.8 3.7c-1.4.5-1.9 2.4-1.6 4.3.4 2.6 1.6 4.6 2.2 7.3.4 1.9.7 4.3 2.3 4.6 1.4.3 2-1.4 2.3-2.9.2-1.1.5-1.9 1-1.9s.8.8 1 1.9c.3 1.5.9 3.2 2.3 2.9 1.6-.3 1.9-2.7 2.3-4.6.6-2.7 1.8-4.7 2.2-7.3.3-1.9-.2-3.8-1.6-4.3-1.2-.4-2.2.5-3.5.5C15.5 4.2 14.2 3 12 3Z"
        />
      </svg>
    ),
  },
  {
    title: 'Modern Technology',
    body: 'Advanced equipment for precise and painless care.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-7 w-7">
        <rect x="7" y="7" width="10" height="10" rx="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.5 5.5l2 2M16.5 16.5l2 2M18.5 5.5l-2 2M7.5 16.5l-2 2"
        />
      </svg>
    ),
  },
  {
    title: 'Experienced Team',
    body: 'Skilled professionals committed to excellence.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-7 w-7">
        <circle cx="9" cy="8" r="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.5 19c.6-3 2.7-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15.2 6.2a2.6 2.6 0 1 1 1.4 4.9M16 14.6c2.4.3 4 1.8 4.5 4.4"
        />
      </svg>
    ),
  },
  {
    title: 'Trusted Care',
    body: 'Built on honesty, transparency, and long-term relationships.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5" stroke="currentColor" className="h-7 w-7">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3.5 19 6v5.5c0 4.4-2.9 7.4-7 8.5-4.1-1.1-7-4.1-7-8.5V6l7-2.5Z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.2l2 2 4-4.2" />
      </svg>
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-dark">
      <div className="flex flex-col lg:min-h-[720px] lg:flex-row">
        {/* Text panel */}
        <div className="relative z-10 flex items-center bg-dark py-20 sm:py-24 lg:w-[46%] lg:py-0">
          <Container className="lg:mr-0 lg:ml-auto lg:pr-10 xl:pr-14">
            <span className="text-eyebrow font-semibold uppercase text-champagne">
              About Easyfix Clinic
            </span>

            <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-[1.15] text-text sm:text-4xl">
              A Modern Approach.
              <br />
              <span className="text-champagne">A Personal Touch.</span>
            </h2>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-px w-16 bg-gradient-to-r from-champagne to-champagne/0" />
              <span className="h-1 w-1 rounded-full bg-champagne" />
            </div>

            <p className="mt-6 max-w-md text-balance text-base leading-relaxed text-text/75">
              At Easyfix Clinic, we believe exceptional dental care goes
              beyond treatment — it's about understanding people, their
              concerns, and their goals.
            </p>
            <p className="mt-4 max-w-md text-balance text-base leading-relaxed text-text/75">
              We combine advanced technology, proven techniques, and a
              compassionate team to deliver dentistry that is comfortable,
              effective, and tailored just for you.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="flex flex-col gap-2.5">
                  <span className="text-champagne">{feature.icon}</span>
                  <h3 className="font-display text-base font-medium text-text">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-snug text-muted">{feature.body}</p>
                </div>
              ))}
            </div>
          </Container>
        </div>

        {/* Image */}
        <div className="relative h-[320px] sm:h-[420px] lg:h-auto lg:w-[54%]">
          <img
            src={aboutImage}
            alt="Dentist at Easyfix Clinic examining a patient in a modern treatment room"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[62%_center] [filter:saturate(0.92)_brightness(0.97)]"
          />
          <div className="absolute inset-0 bg-dark/20 mix-blend-multiply" />
          {/* Fade into the text panel — left edge on desktop, top edge on mobile */}
          <div className="absolute inset-0 hidden bg-gradient-to-r from-dark via-dark/10 to-transparent lg:block" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/5 to-transparent lg:hidden" />
        </div>
      </div>
    </section>
  )
}
