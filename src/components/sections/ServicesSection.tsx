import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  PawPrint,
  Sparkles,
  Droplets,
  Scissors,
  Sparkle,
  Clock,
  Check,
  ChevronDown,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type FilterKey = 'all' | 'bath' | 'trim' | 'puppy'

interface ServiceItem {
  id: number
  name: string
  price: string
  duration: string
  tag: string
  badge?: string
  filterGroup: FilterKey[]
  description: string
  icon: typeof Droplets
  accentHex: string
  iconBgClass: string
  iconTextClass: string
  topBarClass: string
  ctaClass: string
  inclusions: string[]
}

const services: ServiceItem[] = [
  {
    id: 1,
    name: 'Minor Service',
    price: '₹1,299',
    duration: '60 min',
    tag: 'Hygiene Care',
    filterGroup: ['bath', 'trim'],
    description:
      'Complete pet refresh with gentle bathing and light sanitary & sensitive-area trimming for everyday hygiene.',
    icon: Droplets,
    accentHex: '#FF6B6B',
    iconBgClass: 'bg-gradient-to-br from-[#FF6B6B] to-[#FF8E8E]',
    iconTextClass: 'text-white',
    topBarClass: 'bg-gradient-to-r from-[#FF6B6B] to-[#FF9B85]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white',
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
  },
  {
    id: 2,
    name: 'Spa / Quick Clean',
    price: '₹850',
    duration: '60 min',
    tag: 'Basic Grooming',
    badge: 'Best Value',
    filterGroup: ['bath'],
    description:
      'A soothing bath with conditioning coat care, de-shedding, and essential hygiene to keep your pet fresh.',
    icon: Sparkles,
    accentHex: '#2EB8AF',
    iconBgClass: 'bg-gradient-to-br from-[#4ECDC4] to-[#2BB5AC]',
    iconTextClass: 'text-white',
    topBarClass: 'bg-gradient-to-r from-[#4ECDC4] to-[#2BB5AC]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#2EB8AF] text-white',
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
  },
  {
    id: 3,
    name: 'Full Service',
    price: '₹1,599',
    duration: '60 min',
    tag: 'Complete Package',
    badge: 'Most Popular',
    filterGroup: ['bath', 'trim'],
    description:
      'Our signature head-to-tail ritual with spa bath, full-body breed styling, and complete hygiene finish.',
    icon: Scissors,
    accentHex: '#E8A823',
    iconBgClass: 'bg-gradient-to-br from-[#E8A823] to-[#F5C451]',
    iconTextClass: 'text-[#1A1A1A]',
    topBarClass: 'bg-gradient-to-r from-[#E8A823] via-[#F5C451] to-[#FF6B6B]',
    ctaClass: 'bg-[#FF6B6B] hover:bg-[#e85a5a] text-white',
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
  },
  {
    id: 4,
    name: 'Full Service without Bath',
    price: '₹1,099',
    duration: '60 min',
    tag: 'Trim Only',
    filterGroup: ['trim'],
    description:
      'Precision full-body haircut, coat shaping, and hygiene care without bathing—ideal for freshly bathed pets.',
    icon: PawPrint,
    accentHex: '#1A1A1A',
    iconBgClass: 'bg-gradient-to-br from-[#1A1A1A] to-[#3B3F46]',
    iconTextClass: 'text-white',
    topBarClass: 'bg-gradient-to-r from-[#1A1A1A] to-[#4A4E57]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#333333] text-white',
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
  },
  {
    id: 5,
    name: 'Baby Service',
    price: '₹899',
    duration: '60 min',
    tag: 'Gentle Care',
    badge: 'Puppy Safe',
    filterGroup: ['bath', 'puppy'],
    description:
      'Ultra-gentle puppy & young pet session with tear-free wash, soft trim, warm dry, and calming aroma finish.',
    icon: Sparkle,
    accentHex: '#FF6B6B',
    iconBgClass: 'bg-gradient-to-br from-[#FF6B6B] to-[#FF9B85]',
    iconTextClass: 'text-white',
    topBarClass: 'bg-gradient-to-r from-[#FF6B6B] to-[#E8A823]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white',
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
  },
  {
    id: 6,
    name: 'Plain Trim',
    price: '₹899',
    duration: '60 min',
    tag: 'Quick Trim',
    filterGroup: ['trim'],
    description:
      'Crisp full-body maintenance trim with warm blow-dry, brush-out, nail clip, and signature aroma finish.',
    icon: Scissors,
    accentHex: '#2EB8AF',
    iconBgClass: 'bg-gradient-to-br from-[#4ECDC4] to-[#2BB5AC]',
    iconTextClass: 'text-white',
    topBarClass: 'bg-gradient-to-r from-[#4ECDC4] to-[#2BB5AC]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#2EB8AF] text-white',
    inclusions: [
      'Full Body Trim',
      'Blow Dry',
      'Aroma Finish',
      'Comb & Brush',
      'Nail Clipping',
    ],
  },
]

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Packages' },
  { key: 'bath', label: 'Bath & Spa' },
  { key: 'trim', label: 'Trim & Styling' },
  { key: 'puppy', label: 'Puppy Care' },
]

export default function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({})

  const filteredServices =
    activeFilter === 'all'
      ? services
      : services.filter((s) => s.filterGroup.includes(activeFilter))

  const toggleExpand = (id: number) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <section
      id="services"
      className="py-20 md:py-28 lg:py-32 bg-[#F3F4F6] overflow-hidden relative"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute top-12 left-1/4 w-80 h-80 bg-[#FF6B6B]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-80 h-80 bg-[#4ECDC4]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white rounded-full border border-black/5 shadow-sm mb-6">
            <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#FF6B6B] to-[#E8A823] flex items-center justify-center">
              <PawPrint size={13} className="text-white" />
            </span>
            <span className="text-[#1A1A1A] font-black text-[11px] tracking-[3px] uppercase">
              Royal Grooming Services
            </span>
          </div>

          <h2 className="font-['Outfit'] text-4xl sm:text-6xl lg:text-7xl font-black text-[#1A1A1A] leading-[0.95] tracking-tight uppercase mb-5">
            Pamper Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B6B] via-[#E8A823] to-[#2EB8AF]">
              Fur Baby
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#555] leading-relaxed font-medium">
            Cage-free, 1-on-1 grooming crafted for every breed and size across Bengaluru.
            Transparent pricing with zero hidden add-ons.
          </p>

          {/* Interactive Filter Tabs */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 p-1.5 bg-white/80 backdrop-blur-md rounded-2xl border border-black/5 shadow-sm">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#555] hover:text-[#1A1A1A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-[#1A1A1A] rounded-xl shadow-md"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {filteredServices.map((service, index) => {
            const isExpanded = !!expandedCards[service.id]
            const visibleInclusions = isExpanded
              ? service.inclusions
              : service.inclusions.slice(0, 6)
            const hiddenCount = service.inclusions.length - 6
            const isPopular = service.badge === 'Most Popular'

            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
                className={`group relative flex flex-col h-full rounded-[2rem] bg-white transition-all duration-300 hover:-translate-y-1.5 overflow-hidden ${
                  isPopular
                    ? 'border-2 border-[#E8A823]/70 shadow-[0_20px_50px_rgba(232,168,35,0.14)]'
                    : 'border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.09)]'
                }`}
              >
                {/* Top Accent Bar */}
                <div className={`h-1.5 w-full ${service.topBarClass}`} />

                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  {/* Top Row: Icon + Badges */}
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md ${service.iconBgClass} ${service.iconTextClass}`}
                      >
                        <service.icon size={22} />
                      </div>
                      <div>
                        <span className="inline-block text-[10px] font-black uppercase tracking-[2px] text-[#666]">
                          {service.tag}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#888] mt-0.5">
                          <Clock size={12} />
                          <span>{service.duration}</span>
                        </div>
                      </div>
                    </div>

                    {service.badge && (
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm ${
                          isPopular
                            ? 'bg-[#1A1A1A] text-[#FFE66D]'
                            : 'bg-[#F3F4F6] text-[#1A1A1A]'
                        }`}
                      >
                        {isPopular && <Star size={10} fill="currentColor" />}
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-['Outfit'] text-2xl sm:text-[1.65rem] font-black text-[#1A1A1A] leading-tight tracking-tight mb-2.5">
                    {service.name}
                  </h3>
                  <p className="text-sm text-[#666] leading-relaxed font-medium mb-6 min-h-[3.8rem]">
                    {service.description}
                  </p>

                  {/* Recessed Price Strip */}
                  <div className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#F8F9FA] border border-black/[0.04] mb-6">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-['Outfit'] text-3xl font-black text-[#1A1A1A] tracking-tight">
                        {service.price}
                      </span>
                      <span className="text-xs font-semibold text-[#888]">
                        / session
                      </span>
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#2EB8AF] bg-[#4ECDC4]/12 px-2.5 py-1 rounded-lg">
                      All Breeds
                    </span>
                  </div>

                  {/* What's Included */}
                  <div className="mb-6 flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-black text-[#1A1A1A] uppercase tracking-[2px]">
                        What&apos;s Included
                      </span>
                      <span className="text-[11px] font-bold text-[#888]">
                        {service.inclusions.length} steps
                      </span>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5">
                      {visibleInclusions.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{
                              backgroundColor: `${service.accentHex}18`,
                              color: service.accentHex,
                            }}
                          >
                            <Check size={10} strokeWidth={3} />
                          </span>
                          <span className="text-xs text-[#4B5563] font-semibold leading-snug">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {hiddenCount > 0 && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(service.id)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-[#FF6B6B] hover:text-[#1A1A1A] transition-colors"
                      >
                        <span>
                          {isExpanded
                            ? 'Show fewer'
                            : `+ ${hiddenCount} more included`}
                        </span>
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Pinned CTA Row */}
                  <div className="mt-auto pt-4 border-t border-black/[0.06] flex items-center gap-2.5">
                    <Link
                      to={`/product/${service.id}`}
                      className={`flex-1 py-3.5 px-5 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-sm flex items-center justify-center gap-2 no-underline ${service.ctaClass}`}
                    >
                      <span>Book Package</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                    <a
                      href="tel:+918618406311"
                      aria-label={`Call to book ${service.name}`}
                      title="Call +91 861 840 6311"
                      className="w-12 h-11 rounded-xl bg-[#F3F4F6] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white flex items-center justify-center transition-colors flex-shrink-0"
                    >
                      <Phone size={16} />
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 md:mt-20 relative rounded-[2.25rem] md:rounded-[3rem] bg-[#1A1A1A] p-7 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF6B6B] via-[#E8A823] to-[#4ECDC4]" />
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              background:
                'radial-gradient(circle at 85% 30%, rgba(232,168,35,0.22), transparent 55%)',
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                {['100% Cage-Free', 'Certified Stylists', 'Doorstep & Studio'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white/80 text-[10px] font-black uppercase tracking-widest"
                    >
                      <ShieldCheck size={12} className="text-[#4ECDC4]" />
                      {pill}
                    </span>
                  )
                )}
              </div>

              <h3 className="font-['Outfit'] text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-white leading-[1.05] tracking-tight">
                Ready to Give Your Pet{' '}
                <span className="text-[#FF6B6B]">The Royal Treatment?</span>
              </h3>
              <p className="text-white/65 text-sm sm:text-base leading-relaxed font-medium">
                Book an appointment today in Bengaluru and let our certified stylists
                pamper your companion with stress-free, loving care.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto flex-shrink-0">
              <a
                href="tel:+918618406311"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-black text-sm uppercase tracking-wider shadow-[0_10px_30px_rgba(255,107,107,0.4)] hover:scale-[1.02] transition-all no-underline whitespace-nowrap"
              >
                <Phone size={18} />
                <span>+91 861 840 6311</span>
              </a>
              <Link
                to="/store"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-black text-xs uppercase tracking-widest transition-all no-underline whitespace-nowrap"
              >
                <span>Compare All</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
