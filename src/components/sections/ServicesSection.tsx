import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  PawPrint,
  Clock,
  Check,
  ChevronDown,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { services, pexelsUrl, type FilterKey } from '../../lib/services'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Packages' },
  { key: 'bath', label: 'Bath & Spa' },
  { key: 'trim', label: 'Trim & Styling' },
  { key: 'puppy', label: 'Puppy Care' },
]

const CARD_STYLES: Record<
  number,
  { topBarClass: string; ctaClass: string }
> = {
  1: {
    topBarClass: 'bg-gradient-to-r from-[#FF6B6B] to-[#FF9B85]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white',
  },
  2: {
    topBarClass: 'bg-gradient-to-r from-[#4ECDC4] to-[#2BB5AC]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#2EB8AF] text-white',
  },
  3: {
    topBarClass: 'bg-gradient-to-r from-[#E8A823] via-[#F5C451] to-[#FF6B6B]',
    ctaClass: 'bg-[#FF6B6B] hover:bg-[#e85a5a] text-white',
  },
  4: {
    topBarClass: 'bg-gradient-to-r from-[#1A1A1A] to-[#4A4E57]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#333333] text-white',
  },
  5: {
    topBarClass: 'bg-gradient-to-r from-[#FF6B6B] to-[#E8A823]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white',
  },
  6: {
    topBarClass: 'bg-gradient-to-r from-[#4ECDC4] to-[#2BB5AC]',
    ctaClass: 'bg-[#1A1A1A] hover:bg-[#2EB8AF] text-white',
  },
}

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
      className="py-16 sm:py-20 md:py-28 lg:py-32 bg-[#F3F4F6] overflow-hidden relative scroll-mt-20"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute top-12 left-1/4 w-72 h-72 sm:w-80 sm:h-80 bg-[#FF6B6B]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-72 h-72 sm:w-80 sm:h-80 bg-[#4ECDC4]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-white rounded-full border border-black/5 shadow-sm mb-5 sm:mb-6">
            <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#FF6B6B] to-[#E8A823] flex items-center justify-center">
              <PawPrint size={13} className="text-white" />
            </span>
            <span className="text-[#1A1A1A] font-black text-[10px] sm:text-[11px] tracking-[2.5px] sm:tracking-[3px] uppercase">
              Royal Grooming Services
            </span>
          </div>

          <h2 className="font-['Outfit'] text-4xl sm:text-6xl lg:text-7xl font-black text-[#1A1A1A] leading-[0.95] tracking-tight uppercase mb-4 sm:mb-5">
            Pamper Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B6B] via-[#E8A823] to-[#2EB8AF]">
              Fur Baby
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-[#555] leading-relaxed font-medium px-2">
            Cage-free, 1-on-1 grooming crafted for every breed and size across Bengaluru.
            Transparent pricing with zero hidden add-ons.
          </p>

          {/* Interactive Filter Tabs */}
          <div className="mt-7 sm:mt-8 inline-flex flex-wrap justify-center gap-1.5 sm:gap-2 p-1.5 bg-white/80 backdrop-blur-md rounded-2xl border border-black/5 shadow-sm">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`relative px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-wider transition-colors ${
                    isActive ? 'text-white' : 'text-[#555] hover:text-[#1A1A1A]'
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
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {filteredServices.map((service, index) => {
            const isExpanded = !!expandedCards[service.id]
            const visibleInclusions = isExpanded
              ? service.inclusions
              : service.inclusions.slice(0, 6)
            const hiddenCount = service.inclusions.length - 6
            const isPopular = service.badge === 'Most Popular'
            const style = CARD_STYLES[service.id]

            return (
              <motion.article
                key={service.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.05, duration: 0.45 }}
                className={`group relative flex flex-col h-full rounded-[1.5rem] sm:rounded-[1.75rem] bg-white transition-all duration-300 hover:-translate-y-1.5 overflow-hidden ${
                  isPopular
                    ? 'border-2 border-[#E8A823]/70 shadow-[0_20px_50px_rgba(232,168,35,0.14)]'
                    : 'border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.09)]'
                }`}
              >
                {/* Top Accent Bar */}
                <div className={`h-1.5 w-full ${style.topBarClass}`} />

                {/* Hero Image — matched to the service */}
                <div className="relative h-52 sm:h-48 lg:h-52 w-full overflow-hidden bg-[#E9ECEF]">
                  <img
                    src={pexelsUrl(service.images.main, 800, 560)}
                    alt={`${service.name} — ${service.tag} grooming at Pet Aura`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                  {/* Tag (top-left) */}
                  <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4">
                    <span className="inline-block bg-white/95 backdrop-blur-sm text-[#1A1A1A] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                      {service.tag}
                    </span>
                  </div>

                  {/* Badge (top-right) */}
                  {service.badge && (
                    <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm ${
                          isPopular
                            ? 'bg-[#1A1A1A] text-[#FFE66D]'
                            : 'bg-[#FFE66D] text-[#1A1A1A]'
                        }`}
                      >
                        {isPopular && <Star size={10} fill="currentColor" />}
                        {service.badge}
                      </span>
                    </div>
                  )}

                  {/* Rating + duration (bottom) */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 bg-black/35 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[11px] font-bold">
                      <Clock size={12} />
                      {service.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-black/35 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[11px] font-bold">
                      <Star size={12} fill="#FFE66D" className="text-[#FFE66D]" />
                      {service.rating}
                      <span className="text-white/70 font-semibold">
                        ({service.reviews})
                      </span>
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 lg:p-7 flex flex-col flex-1">
                  {/* Title & Description */}
                  <h3 className="font-['Outfit'] text-lg sm:text-xl lg:text-[1.45rem] font-black text-[#1A1A1A] leading-tight tracking-tight mb-2">
                    {service.name}
                  </h3>
                  <p className="text-[13px] sm:text-sm text-[#666] leading-relaxed font-medium mb-5 line-clamp-3 min-h-[3.75rem]">
                    {service.description}
                  </p>

                  {/* Recessed Price Strip */}
                  <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-[#F8F9FA] border border-black/[0.04] mb-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-['Outfit'] text-2xl sm:text-[1.7rem] font-black text-[#1A1A1A] tracking-tight">
                        {service.price}
                      </span>
                      <span className="text-[11px] font-semibold text-[#888]">
                        / session
                      </span>
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-[#2EB8AF] bg-[#4ECDC4]/12 px-2.5 py-1 rounded-lg">
                      All Breeds
                    </span>
                  </div>

                  {/* What's Included */}
                  <div className="mb-5 flex-1">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[10px] sm:text-[11px] font-black text-[#1A1A1A] uppercase tracking-[1.5px]">
                        What&apos;s Included
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#888]">
                        {service.inclusions.length} steps
                      </span>
                    </div>

                    <ul className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-x-3 gap-y-2">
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
                          <span className="text-[11px] sm:text-xs text-[#4B5563] font-semibold leading-snug">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {hiddenCount > 0 && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(service.id)}
                        className="mt-3 inline-flex items-center gap-1 text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#FF6B6B] hover:text-[#1A1A1A] transition-colors"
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
                      className={`flex-1 py-3.5 px-4 rounded-xl font-black text-[11px] sm:text-xs uppercase tracking-widest transition-all duration-300 shadow-sm flex items-center justify-center gap-2 no-underline ${style.ctaClass}`}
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
                      className="w-11 h-11 rounded-xl bg-[#F3F4F6] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white flex items-center justify-center transition-colors flex-shrink-0"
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
          className="mt-12 sm:mt-14 md:mt-20 relative rounded-[1.75rem] md:rounded-[3rem] bg-[#1A1A1A] p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF6B6B] via-[#E8A823] to-[#4ECDC4]" />
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              background:
                'radial-gradient(circle at 85% 30%, rgba(232,168,35,0.22), transparent 55%)',
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-7 sm:gap-8 text-center lg:text-left">
            <div className="max-w-2xl space-y-3 sm:space-y-4">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-2.5">
                {['100% Cage-Free', 'Certified Stylists', 'Doorstep & Studio'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/10 text-white/80 text-[9px] sm:text-[10px] font-black uppercase tracking-widest"
                    >
                      <ShieldCheck size={12} className="text-[#4ECDC4]" />
                      {pill}
                    </span>
                  )
                )}
              </div>

              <h3 className="font-['Outfit'] text-2xl sm:text-4xl lg:text-[2.6rem] font-black text-white leading-[1.05] tracking-tight">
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
