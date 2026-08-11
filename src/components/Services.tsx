import Container from './Container'
import SectionHeading from './SectionHeading'
import ServiceCard from './ServiceCard'
import { SERVICES } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Expert Care for Every Smile"
          className="max-w-2xl"
        />
        <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-text/75 sm:text-lg">
          From routine care to advanced restorative treatment, our team
          plans every procedure around modern technique and your comfort —
          personalized, transparent, and built to last.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  )
}
