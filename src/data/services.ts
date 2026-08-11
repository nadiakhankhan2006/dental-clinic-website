import dentalImplants from '../assets/services/dental-implants.png'
import rootCanal from '../assets/services/root-canal.png'
import dentalBridges from '../assets/services/dental-bridges.png'
import clearAligners from '../assets/services/clear-aligners.png'
import scalingPolishing from '../assets/services/scaling-polishing.png'
import dentalBraces from '../assets/services/dental-braces.png'

export interface Service {
  id: string
  slug: string
  name: string
  description: string
  image: string
  alt: string
}

export const SERVICES: Service[] = [
  {
    id: 'svc-1',
    slug: 'dental-implants',
    name: 'Dental Implants',
    description:
      'Restore missing teeth with durable, natural-looking dental implants designed for function, comfort, and confidence.',
    image: dentalImplants,
    alt: 'Cross-section illustration of a dental implant fused into the jawbone beside natural teeth',
  },
  {
    id: 'svc-2',
    slug: 'root-canal-treatment',
    name: 'Root Canal Treatment',
    description:
      'Relieve infection and protect your natural tooth with precise, comfortable root canal treatment.',
    image: rootCanal,
    alt: 'Cross-section illustration of a tooth undergoing root canal treatment',
  },
  {
    id: 'svc-3',
    slug: 'dental-bridges',
    name: 'Dental Bridges',
    description:
      'Replace missing teeth with carefully designed dental bridges that restore your smile, bite, and everyday function.',
    image: dentalBridges,
    alt: 'Close-up of a dental bridge restoration fitted between natural teeth',
  },
  {
    id: 'svc-4',
    slug: 'clear-aligners',
    name: 'Clear Aligners',
    description:
      'Straighten your teeth discreetly with clear aligners designed around your smile and lifestyle.',
    image: clearAligners,
    alt: 'Clear plastic aligner tray resting on a set of teeth',
  },
  {
    id: 'svc-5',
    slug: 'scaling-polishing',
    name: 'Scaling & Polishing',
    description:
      'Refresh your smile with professional cleaning that removes plaque, buildup, and surface stains.',
    image: scalingPolishing,
    alt: 'Dental hygienist tool polishing the surface of a tooth',
  },
  {
    id: 'svc-6',
    slug: 'dental-braces',
    name: 'Dental Braces',
    description:
      'Improve tooth alignment and bite with orthodontic braces planned around your individual dental needs.',
    image: dentalBraces,
    alt: 'Close-up of metal orthodontic braces fitted on teeth',
  },
]
