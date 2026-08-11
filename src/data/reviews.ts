export interface Review {
  id: string
  name: string
  rating: number
  text: string
  treatment?: string
}

// Placeholder review content for the prototype — not real patient reviews.
export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Sarah M.',
    rating: 5,
    text: 'From the first phone call to my last appointment, the whole team made me feel completely at ease. My implant looks and feels completely natural.',
    treatment: 'Dental Implants',
  },
  {
    id: 'rev-2',
    name: 'James O.',
    rating: 5,
    text: "I'd been putting off a root canal for months out of fear. It turned out to be far more comfortable than I expected, and the doctor explained every step.",
    treatment: 'Root Canal Treatment',
  },
  {
    id: 'rev-3',
    name: 'Layla H.',
    rating: 4,
    text: 'Clean, modern clinic and a genuinely caring team. My aligners are working well and check-ins are quick and easy to schedule.',
    treatment: 'Clear Aligners',
  },
  {
    id: 'rev-4',
    name: 'Daniel K.',
    rating: 5,
    text: 'Best cleaning I have had in years. The hygienist was thorough but gentle, and they actually explained what they were doing and why.',
    treatment: 'Scaling & Polishing',
  },
  {
    id: 'rev-5',
    name: 'Amina R.',
    rating: 5,
    text: 'My daughter was nervous about braces and the team was so patient with her. She actually looks forward to her appointments now.',
    treatment: 'Dental Braces',
  },
  {
    id: 'rev-6',
    name: 'Michael T.',
    rating: 4,
    text: 'Replaced a bridge that another clinic botched years ago. Fit is perfect and it feels like part of my mouth again.',
    treatment: 'Dental Bridges',
  },
]
