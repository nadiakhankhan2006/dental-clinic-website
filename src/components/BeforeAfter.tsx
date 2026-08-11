import Container from './Container'
import SectionHeading from './SectionHeading'
import BeforeAfterSlider from './BeforeAfterSlider'
import Button from './Button'
import { RESULTS } from '../data/results'

export default function BeforeAfter() {
  return (
    <section id="before-after" className="border-t border-taupe/15 bg-surface py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Real Patient Results"
          title="Results That Speak for Themselves"
          className="max-w-2xl"
        />
        <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-text/75 sm:text-lg">
          Explore selected patient results through interactive
          before-and-after comparisons.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {RESULTS.map((result) => (
            <div key={result.id} className="border border-taupe/15 bg-dark">
              <BeforeAfterSlider
                beforeImage={result.beforeImage}
                afterImage={result.afterImage}
              />
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-6 text-center">
          <h3 className="font-display text-2xl font-medium text-text sm:text-3xl">
            Ready to Start Your Smile Journey?
          </h3>
          <Button href="#appointment" variant="primary">
            Book an Appointment
          </Button>
        </div>
      </Container>
    </section>
  )
}
