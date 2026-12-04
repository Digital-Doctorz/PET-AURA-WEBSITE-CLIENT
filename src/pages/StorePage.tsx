import { Heart, Star, Clock, ArrowRight, Phone } from 'lucide-react'
import FloatingNav from '../components/ui/floating-nav'
import { HoverFooter } from '../components/ui/hover-footer'
import { Link } from 'react-router-dom'
import { services, pexelsUrl } from '../lib/services'

export default function StorePage() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] font-['Inter'] text-[#1A1A1A]">
      <FloatingNav />

      <main className="pt-28 sm:pt-32 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto pb-16 sm:pb-20">
        {/* Header */}
        <section className="mb-10 sm:mb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl">
              <span className="font-black text-[11px] uppercase tracking-[0.2rem] text-[#FF6B6B] mb-3 sm:mb-4 block">
                Our Services
              </span>
              <h1 className="font-['Outfit'] font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#1A1A1A] leading-[1.02] tracking-tight uppercase">
                Professional Pet{' '}
                <span className="text-[#FF6B6B]">Grooming Services</span>.
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#555] font-medium leading-relaxed max-w-xl">
                Cage-free, one-on-one grooming for every breed and size in Bengaluru.
                Pick a package—transparent pricing, no hidden add-ons.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#1A1A1A] text-white px-4 sm:px-5 py-2 rounded-2xl text-xs sm:text-sm font-bold uppercase tracking-wider">
                {services.length} Services Available
              </span>
            </div>
          </div>
        </section>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          {services.map((service) => (
            <Link
              to={`/product/${service.id}`}
              key={service.id}
              className="group relative flex flex-col cursor-pointer no-underline rounded-[1.75rem] bg-white border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_22px_45px_rgb(0,0,0,0.11)] hover:-translate-y-1.5 transition-all duration-500 overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] sm:aspect-[4/4.4] w-full overflow-hidden bg-[#E9ECEF]">
                <img
                  src={pexelsUrl(service.images.main, 800, 1000)}
                  alt={`${service.name} — ${service.tag} grooming at Pet Aura`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                {service.tag && (
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="bg-white/95 backdrop-blur-sm text-[#1A1A1A] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
                      {service.tag}
                    </span>
                  </div>
                )}

                {service.badge && (
                  <div className="absolute top-3.5 right-3.5 z-10">
                    <span className="bg-[#FFE66D] text-[#1A1A1A] px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">
                      {service.badge}
                    </span>
                  </div>
                )}

                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 bg-black/35 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[11px] font-bold">
                    <Clock size={12} />
                    {service.duration}
                  </span>
                  <button
                    type="button"
                    aria-label={`Save ${service.name}`}
                    className="p-2.5 rounded-full bg-white/85 backdrop-blur-md shadow-sm text-gray-500 hover:text-[#FF6B6B] hover:scale-110 transition-all"
                  >
                    <Heart size={16} />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-bold text-[10px] uppercase tracking-widest text-[#FF6B6B]">
                    {service.category}
                  </p>
                  <div className="flex items-center text-[#1A1A1A] bg-[#F3F4F6] px-2 py-1 rounded-lg border border-black/5">
                    <Star size={12} fill="#FF6B6B" className="text-[#FF6B6B]" />
                    <span className="text-[10px] font-black ml-1">{service.rating}</span>
                  </div>
                </div>

                <h3 className="font-['Outfit'] font-black text-lg sm:text-xl text-[#1A1A1A] mb-2 leading-tight uppercase">
                  {service.name}
                </h3>
                <p className="text-[13px] sm:text-sm text-gray-600 font-medium mb-4 line-clamp-2 min-h-[2.5rem]">
                  {service.description}
                </p>

                <div className="mt-auto pt-4 border-t border-black/5 flex justify-between items-center">
                  <span className="font-['Outfit'] font-black text-2xl text-[#1A1A1A]">
                    {service.price}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#1A1A1A] group-hover:text-[#FF6B6B] transition-colors">
                    View
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Help banner */}
        <div className="mt-12 sm:mt-16 rounded-[1.75rem] sm:rounded-[2.5rem] bg-[#1A1A1A] p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="font-['Outfit'] text-2xl sm:text-3xl font-black text-white leading-tight">
              Not sure which package fits your pet?
            </h3>
            <p className="text-white/60 text-sm mt-2 font-medium">
              Talk to our stylists and we&apos;ll recommend the perfect groom.
            </p>
          </div>
          <a
            href="tel:+918618406311"
            className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-black text-sm uppercase tracking-wider shadow-[0_10px_30px_rgba(255,107,107,0.4)] hover:scale-[1.02] transition-all no-underline whitespace-nowrap"
          >
            <Phone size={18} />
            +91 861 840 6311
          </a>
        </div>
      </main>

      <HoverFooter />
    </div>
  )
}
