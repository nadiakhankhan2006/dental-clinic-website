import Container from './Container'

const ITEMS = [
  'Experienced Professionals',
  'Modern Technology',
  'Personalized Care',
  'Patient-First Approach',
]

export default function TrustStrip() {
  return (
    <div className="border-y border-taupe/15 bg-surface">
      <Container>
        <ul className="grid grid-cols-2 gap-y-5 py-7 text-center sm:flex sm:items-center sm:justify-between sm:gap-6 sm:text-left">
          {ITEMS.map((item, i) => (
            <li
              key={item}
              className={`flex items-center justify-center gap-2.5 text-sm font-medium text-text/85 sm:justify-start ${
                i < ITEMS.length - 1 ? 'sm:border-r sm:border-taupe/15 sm:pr-6' : ''
              }`}
            >
              <span className="hidden h-1 w-1 shrink-0 rounded-full bg-champagne sm:inline-block" />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  )
}
