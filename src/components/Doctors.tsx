import Container from './Container'
import SectionHeading from './SectionHeading'
import DoctorCard from './DoctorCard'
import { DOCTORS } from '../data/doctors'

export default function Doctors() {
  return (
    <section id="doctors" className="border-t border-taupe/15 bg-surface py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Our Team" title="Meet Our Doctors" className="max-w-2xl" />
        <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-text/75 sm:text-lg">
          A multi-doctor team with the training and technology to handle
          everything from routine checkups to advanced restorative care.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {DOCTORS.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </Container>
    </section>
  )
}
