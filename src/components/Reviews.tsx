import Container from './Container'
import SectionHeading from './SectionHeading'
import ReviewCard from './ReviewCard'
import { REVIEWS } from '../data/reviews'

export default function Reviews() {
  return (
    <section id="reviews" className="bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="What Our Patients Say" title="Real Experiences, Real Smiles" className="max-w-2xl" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </Container>
    </section>
  )
}
