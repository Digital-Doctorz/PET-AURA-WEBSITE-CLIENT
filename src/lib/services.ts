// Central service catalogue shared by the landing page, store listing and
// individual service (product) pages. Keeping it in one place means an image
// or price can never drift between the three views.

export type FilterKey = 'all' | 'bath' | 'trim' | 'puppy'
export type ServiceCategory = Exclude<FilterKey, 'all'>

/**
 * Resolve a service photo. The images are bundled in /public/services/<id>.jpg
 * so they always load instantly (and offline) instead of relying on a CDN.
 * `w`/`h` are kept for call-site compatibility; CSS object-cover does the crop.
 */
export function pexelsUrl(id: number, _w = 1200, _h = 900): string {
  return `${import.meta.env.BASE_URL}services/${id}.jpg`
}

/** Backwards-compatible alias with a clearer name. */
export const serviceImage = pexelsUrl

export interface ServiceImages {
  /** Headline shot — the most representative image for the service. */
  main: number
  /** Secondary "in action" shot used in galleries. */
  lifestyle: number
  /** Detail / close-up shot used in galleries. */
  detail: number
}

export interface ServiceData {
  id: number
  name: string
  price: string
  duration: string
  tag: string
  category: string
  badge?: string
  filterGroup: ServiceCategory[]
  description: string
  longDescription: string
  rating: string
  reviews: string
  location: string
  inclusions: string[]
  images: ServiceImages
  accentHex: string
}

export const services: ServiceData[] = [
  {
    id: 1,
    name: 'Minor Service',
    price: '₹1,299',
    duration: '60 min',
    tag: 'Hygiene Care',
    category: 'Hygiene Care',
    filterGroup: ['bath', 'trim'],
    description:
      'Complete pet refresh with gentle bathing and light sanitary & sensitive-area trimming for everyday hygiene.',
    longDescription:
      'A thorough, gentle refresh that keeps your pet clean and comfortable between full grooms. We bathe with a mild shampoo and conditioner, dry and de-shed the coat, then carefully tidy the sanitary, under-paw and belly areas. Ideal as a regular hygiene routine for dogs of every breed and size.',
    rating: '4.9',
    reviews: '128',
    location: 'Doorstep & Studio',
    inclusions: [
      'Bathing (Shampoo + Conditioner)',
      'Towel Dry',
      'Blow Dry',
      'De-shedding',
      'Comb & Brush',
      'Ear Cleaning',
      'Eye Cleaning',
      'Nail Clipping',
      'Oral Spray',
      'Paw Wax',
      'Aroma Finish',
      'Minor Trimming',
      'Under Paws',
      'Belly Area',
      'Sanitary Trim',
      'Ear Hair Removal',
    ],
    images: { main: 19145895, lifestyle: 6131161, detail: 6816848 },
    accentHex: '#FF6B6B',
  },
  {
    id: 2,
    name: 'Spa / Quick Clean',
    price: '₹850',
    duration: '60 min',
    tag: 'Basic Grooming',
    category: 'Basic Grooming',
    badge: 'Best Value',
    filterGroup: ['bath'],
    description:
      'A soothing bath with conditioning coat care, de-shedding, and essential hygiene to keep your pet fresh.',
    longDescription:
      'A quick, calming spa session for pets who just need to feel fresh again. A warm bath with premium shampoo and conditioner, a full de-shed and brush-out, plus ear, eye and nail care leave the coat soft, shiny and beautifully scented. Perfect between full grooming appointments.',
    rating: '4.8',
    reviews: '94',
    location: 'Doorstep & Studio',
    inclusions: [
      'Bathing (Shampoo + Conditioner)',
      'Towel Dry',
      'Blow Dry',
      'De-shedding',
      'Comb & Brush',
      'Ear Cleaning',
      'Eye Cleaning',
      'Nail Clipping',
      'Oral Spray',
      'Paw Wax',
      'Aroma Finish',
    ],
    images: { main: 17802173, lifestyle: 1436139, detail: 6222967 },
    accentHex: '#2EB8AF',
  },
  {
    id: 3,
    name: 'Full Service',
    price: '₹1,599',
    duration: '60 min',
    tag: 'Complete Package',
    category: 'Complete Package',
    badge: 'Most Popular',
    filterGroup: ['bath', 'trim'],
    description:
      'Our signature head-to-tail ritual with spa bath, full-body breed styling, and complete hygiene finish.',
    longDescription:
      'Our most-loved, all-inclusive groom. Starting with a spa bath and conditioning treatment, your stylist then performs a full-body breed-appropriate trim, shaping and finishing, followed by complete hygiene care. Your pet leaves looking immaculate, feeling soft and smelling gorgeous.',
    rating: '5.0',
    reviews: '214',
    location: 'Doorstep & Studio',
    inclusions: [
      'Bathing (Shampoo + Conditioner)',
      'Towel Dry',
      'Blow Dry',
      'De-shedding',
      'Comb & Brush',
      'Ear Cleaning',
      'Eye Cleaning',
      'Nail Clipping',
      'Oral Spray',
      'Paw Wax',
      'Aroma Finish',
      'Full Grooming',
      'Full Body Trim',
      'Shaping & Styling',
    ],
    images: { main: 19145874, lifestyle: 19145876, detail: 6131580 },
    accentHex: '#E8A823',
  },
  {
    id: 4,
    name: 'Full Service without Bath',
    price: '₹1,099',
    duration: '60 min',
    tag: 'Trim Only',
    category: 'Trim Only',
    filterGroup: ['trim'],
    description:
      'Precision full-body haircut, coat shaping, and hygiene care without bathing—ideal for freshly bathed pets.',
    longDescription:
      'Everything you love about a full groom, minus the bath. A precision full-body haircut and shape-up, finished with hygiene care for ears, eyes, nails and paws. The perfect choice when your pet has already been bathed but still needs a crisp, professional trim.',
    rating: '4.7',
    reviews: '76',
    location: 'Doorstep & Studio',
    inclusions: [
      'Full Grooming',
      'Full Body Trim',
      'Shaping & Styling',
      'Nail Clipping',
      'Ear Cleaning',
      'Eye Cleaning',
      'Paw Wax',
      'Aroma Finish',
      'Sanitary Trim',
    ],
    images: { main: 6131008, lifestyle: 19145899, detail: 6816837 },
    accentHex: '#1A1A1A',
  },
  {
    id: 5,
    name: 'Baby Service',
    price: '₹899',
    duration: '60 min',
    tag: 'Gentle Care',
    category: 'Gentle Care',
    badge: 'Puppy Safe',
    filterGroup: ['bath', 'puppy'],
    description:
      'Ultra-gentle puppy & young pet session with tear-free wash, soft trim, warm dry, and calming aroma finish.',
    longDescription:
      'Specially designed for puppies and first-timers, this extra-gentle session uses tear-free products, a soft warm blow-dry and a light trim to introduce your little one to grooming in a calm, loving way. Every step is slow and reassuring so your pet builds happy grooming habits for life.',
    rating: '4.9',
    reviews: '52',
    location: 'Doorstep & Studio',
    inclusions: [
      'Bathing (Shampoo + Conditioner)',
      'Towel Dry',
      'Blow Dry',
      'Soft Trim',
      'Aroma Finish',
      'Nail Clipping',
      'Ear Cleaning',
      'Eye Cleaning',
    ],
    images: { main: 6131151, lifestyle: 20741414, detail: 8343330 },
    accentHex: '#FF6B6B',
  },
  {
    id: 6,
    name: 'Plain Trim',
    price: '₹899',
    duration: '60 min',
    tag: 'Quick Trim',
    category: 'Quick Trim',
    filterGroup: ['trim'],
    description:
      'Crisp full-body maintenance trim with warm blow-dry, brush-out, nail clip, and signature aroma finish.',
    longDescription:
      'A fast, tidy maintenance trim to keep your pet neat between full grooms. We do a crisp full-body cut, warm blow-dry and brush-out, finish with a nail clip and our signature aroma spritz—quick, comfortable and beautifully clean.',
    rating: '4.6',
    reviews: '112',
    location: 'Doorstep & Studio',
    inclusions: [
      'Full Body Trim',
      'Blow Dry',
      'Aroma Finish',
      'Comb & Brush',
      'Nail Clipping',
    ],
    images: { main: 19145899, lifestyle: 6816837, detail: 6131149 },
    accentHex: '#2EB8AF',
  },
]

export function getServiceById(id: string | number | undefined): ServiceData {
  const found = services.find((s) => String(s.id) === String(id))
  return found ?? services[0]
}
