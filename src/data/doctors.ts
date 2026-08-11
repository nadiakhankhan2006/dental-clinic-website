import drHamna from '../assets/doctors/dr-hamna.png'
import drAsif from '../assets/doctors/dr-asif.png'
import drKhalid from '../assets/doctors/dr-khalid.png'

export interface Doctor {
  id: string
  slug: string
  name: string
  qualification: string
  rating: number
  reviewCount: number
  yearsExperience: string
  specialty: string
  image: string
  alt: string
}

// Rating, review count, and years of experience below are DEMO placeholder
// values (consistent with the rest of the prototype's demo stats) — swap
// in real figures once available.
export const DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    slug: 'dr-hamna',
    name: 'Dr. Hamna',
    qualification: 'BDS',
    rating: 4.9,
    reviewCount: 98,
    yearsExperience: '8+',
    specialty: 'General & Cosmetic Dentistry',
    image: drHamna,
    alt: 'Dr. Hamna, dentist at Easyfix Clinic, smiling in a treatment room while holding a clipboard',
  },
  {
    id: 'doc-2',
    slug: 'dr-asif',
    name: 'Dr. Asif',
    qualification: 'BDS, MDS',
    rating: 4.8,
    reviewCount: 143,
    yearsExperience: '10+',
    specialty: 'Restorative & Implant Dentistry',
    image: drAsif,
    alt: 'Dr. Asif, dentist at Easyfix Clinic, standing with arms crossed in a treatment room',
  },
  {
    id: 'doc-3',
    slug: 'dr-khalid',
    name: 'Dr. Khalid',
    qualification: 'BDS',
    rating: 4.9,
    reviewCount: 112,
    yearsExperience: '9+',
    specialty: 'Orthodontics & General Dentistry',
    image: drKhalid,
    alt: 'Dr. Khalid, dentist at Easyfix Clinic, standing in a treatment room',
  },
]
