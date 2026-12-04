import { useParams, Link } from 'react-router-dom'
import {
  Star,
  StarHalf,
  Heart,
  Share2,
  Clock,
  MapPin,
  Check,
  ArrowRight,
  Phone,
  ShieldCheck,
  Sparkles,
  PawPrint,
} from 'lucide-react'
import FloatingNav from '../components/ui/floating-nav'
import { HoverFooter } from '../components/ui/hover-footer'
import { services, getServiceById, pexelsUrl } from '../lib/services'

export default function ProductDetailsPage() {
  const { id } = useParams()
  const service = getServiceById(id)

  const otherServices = services.filter((s) => s.id !== service.id)

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-['Inter'] text-[#1A1A1A]">
      <FloatingNav />

      <main className="pt-24 sm:pt-28 lg:pt-32 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#9AA0A6] mb-5 sm:mb-7">
          <Link to="/" className="hover:text-[#FF6B6B] transition-colors no-underline text-[#9AA0A6]">
            Home
          </Link>
          <span>/</span>
          <Link to="/store" className="hover:text-[#FF6B6B] transition-colors no-underline text-[#9AA0A6]">
            Services
          </Link>
          <span>/</span>
          <span className="text-[#1A1A1A] truncate">{service.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16">
          {/* Images */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem] bg-white border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.05)] aspect-[4/3] group">
              <img
                src={pexelsUrl(service.images.main, 1200, 900)}
                alt={`${service.name} — ${service.tag} grooming at Pet Aura`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] sm:text-xs font-black tracking-widest text-[#FF6B6B] uppercase shadow-sm">
                {service.tag}
              </div>
              {service.badge && (
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-[#FFE66D] text-[#1A1A1A] px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider shadow-sm">
                  {service.badge}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4">
              <div className="relative rounded-[1.25rem] sm:rounded-[1.75rem] overflow-hidden aspect-square bg-white border border-black/5 shadow-sm group">
                <img
                  src={pexelsUrl(service.images.lifestyle, 800, 800)}
                  alt={`${service.name} in progress at Pet Aura`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative rounded-[1.25rem] sm:rounded-[1.75rem] overflow-hidden aspect-square bg-white border border-black/5 shadow-sm group">
                <img
                  src={pexelsUrl(service.images.detail, 800, 800)}
                  alt={`${service.name} finishing touches`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-7 lg:sticky lg:top-28 h-fit">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#FF6B6B] font-black mb-2.5 block">
                {service.category}
              </span>
              <h1 className="font-['Outfit'] text-3xl sm:text-4xl lg:text-[2.9rem] font-black text-[#1A1A1A] leading-[1.03] mb-3.5 tracking-tight uppercase">
                {service.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex text-[#FF6B6B]">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <StarHalf size={16} fill="currentColor" />
                </div>
                <span className="text-sm font-bold text-gray-500">
                  {service.rating} ({service.reviews} reviews)
                </span>
              </div>

              <p className="text-[15px] sm:text-base text-[#555] leading-relaxed font-medium">
                {service.description}
              </p>
            </div>

            {/* Price + key facts */}
            <div className="rounded-2xl sm:rounded-3xl bg-white border border-black/5 shadow-sm p-5 sm:p-6">
              <div className="flex items-end justify-between mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-['Outfit'] text-4xl font-black text-[#1A1A1A] tracking-tight">
                    {service.price}
                  </span>
                  <span className="text-sm font-semibold text-[#888]">/ session</span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#2EB8AF] bg-[#4ECDC4]/12 px-2.5 py-1 rounded-lg">
                  All Breeds
                </span>
              </div>

              <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2.5 text-sm text-gray-600 font-semibold bg-[#F8F9FA] rounded-xl px-3.5 py-2.5">
                  <Clock size={16} className="text-[#FF6B6B] flex-shrink-0" />
                  {service.duration}
                </div>
                <div className="flex items-center gap-2.5 text-sm text-gray-600 font-semibold bg-[#F8F9FA] rounded-xl px-3.5 py-2.5">
                  <MapPin size={16} className="text-[#FF6B6B] flex-shrink-0" />
                  {service.location}
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-3">
              <a
                href="tel:+918618406311"
                className="w-full bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white py-4 min-h-[56px] rounded-2xl font-black text-xs tracking-widest uppercase transition-all duration-300 shadow-[0_8px_20px_rgba(26,26,26,0.3)] hover:shadow-[0_15px_30px_rgba(255,107,107,0.4)] hover:-translate-y-0.5 flex items-center justify-center gap-3 no-underline"
              >
                <Phone size={18} />
                Book Now — +91 861 840 6311
              </a>
              <div className="flex items-center justify-between px-1">
                <button className="text-gray-400 hover:text-[#FF6B6B] transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                  <Heart size={17} /> Save Service
                </button>
                <button className="p-2 rounded-lg hover:bg-white text-gray-400 hover:text-[#1A1A1A] transition-all">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Trust chips */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: ShieldCheck, label: 'Cage-Free' },
                { icon: Sparkles, label: 'Certified Stylists' },
                { icon: PawPrint, label: '1-on-1 Care' },
              ].map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/5 text-[10px] font-black uppercase tracking-wider text-[#555]"
                >
                  <Icon size={13} className="text-[#2EB8AF]" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Everything included — all service details */}
        <section className="mt-14 sm:mt-20 lg:mt-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#FF6B6B] font-black mb-2 block">
                Full Breakdown
              </span>
              <h2 className="font-['Outfit'] text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-none">
                Everything Included
              </h2>
            </div>
            <span className="text-sm font-bold text-[#888]">
              {service.inclusions.length} care steps in this package
            </span>
          </div>

          <div className="rounded-[1.75rem] sm:rounded-[2.25rem] bg-white border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] p-5 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
              {service.inclusions.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F8F9FA] border border-black/[0.03]"
                >
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: `${service.accentHex}18`,
                      color: service.accentHex,
                    }}
                  >
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span className="text-[13px] sm:text-sm text-[#444] font-semibold leading-snug">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500 font-medium text-center sm:text-left">
                Every session uses pet-safe, premium products and finishes with our signature aroma spritz.
              </p>
              <a
                href="tel:+918618406311"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-black text-xs uppercase tracking-widest transition-all no-underline whitespace-nowrap shadow-[0_10px_25px_rgba(255,107,107,0.35)]"
              >
                <Phone size={15} />
                Book This Package
              </a>
            </div>
          </div>
        </section>

        {/* About the experience */}
        <section className="mt-12 sm:mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
            <div className="lg:col-span-2 rounded-[1.75rem] sm:rounded-[2.25rem] bg-white border border-black/5 shadow-sm p-6 sm:p-9">
              <h3 className="font-['Outfit'] font-black text-xl sm:text-2xl uppercase tracking-wide mb-3.5">
                The {service.name} Experience
              </h3>
              <p className="text-[15px] leading-relaxed text-gray-600 font-medium">
                {service.longDescription}
              </p>
            </div>
            <div className="rounded-[1.75rem] sm:rounded-[2.25rem] bg-[#1A1A1A] text-white p-6 sm:p-8 flex flex-col justify-center gap-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF6B6B] via-[#E8A823] to-[#4ECDC4]" />
              <Sparkles size={26} className="text-[#FFE66D]" />
              <p className="text-white/80 text-sm font-medium leading-relaxed">
                Why pet parents love it: stress-free handling, spotless results and a
                team that treats your pet like family.
              </p>
              <div className="flex items-center gap-1 text-[#FFE66D]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
                <span className="ml-2 text-white text-sm font-bold">{service.rating}/5</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12 sm:mt-16">
          <h2 className="font-['Outfit'] text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-tighter mb-6">
            Good to Know
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                q: 'How do I book an appointment?',
                a: 'Book online through our website or call us at +91 861 840 6311. We confirm slot availability right away.',
              },
              {
                q: 'What is your cancellation policy?',
                a: 'Free cancellation up to 24 hours before your appointment. Late cancellations or no-shows may be charged.',
              },
              {
                q: 'Do you groom all pet sizes?',
                a: 'Yes — we specialise in grooming for all breeds and sizes, from tiny puppies to large dogs.',
              },
            ].map((item) => (
              <div
                key={item.q}
                className="group rounded-2xl bg-white border border-black/5 shadow-sm p-5 sm:p-6"
              >
                <h4 className="font-black text-sm text-[#1A1A1A] mb-2 uppercase tracking-wide group-hover:text-[#FF6B6B] transition-colors">
                  {item.q}
                </h4>
                <p className="text-[13px] text-gray-500 font-medium leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Other services */}
        <section className="mt-14 sm:mt-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-7 sm:mb-9 gap-3">
            <h2 className="font-['Outfit'] font-black text-2xl sm:text-3xl lg:text-4xl text-[#1A1A1A] uppercase tracking-tighter">
              Other Services
            </h2>
            <Link
              to="/store"
              className="text-[#FF6B6B] font-black uppercase text-[11px] tracking-widest flex items-center gap-2 hover:gap-3 transition-all no-underline"
            >
              <ArrowRight size={15} className="rotate-180" /> Back to Services
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="group cursor-pointer no-underline"
              >
                <div className="relative aspect-[4/5] rounded-[1.25rem] sm:rounded-[2rem] overflow-hidden bg-white mb-3 sm:mb-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] group-hover:-translate-y-1.5 transition-all duration-500 border border-black/5">
                  <img
                    alt={`${item.name} — ${item.tag}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    src={pexelsUrl(item.images.main, 600, 750)}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/95 backdrop-blur-sm text-[#1A1A1A] px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm">
                      {item.tag}
                    </span>
                  </div>
                </div>
                <h3 className="font-black text-sm sm:text-lg text-[#1A1A1A] uppercase tracking-wide mb-0.5 leading-tight">
                  {item.name}
                </h3>
                <p className="text-gray-500 font-black text-sm sm:text-lg tracking-tighter">
                  {item.price}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <HoverFooter />
    </div>
  )
}
