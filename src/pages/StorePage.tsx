import { Search, User, Heart, Star, ChevronLeft, ChevronRight, PawPrint, LayoutGrid, List } from 'lucide-react'
import FloatingNav from '../components/ui/floating-nav'
import { HoverFooter } from '../components/ui/hover-footer'
import { Link } from 'react-router-dom'

const services = [
  {
    id: 1,
    title: 'Minor Service',
    category: 'Grooming',
    price: '₹1,299',
    duration: '1 hr',
    description: 'Includes a full pet refresh with light trimming in sanitary and sensitive areas for hygiene.',
    image: '/products/minor-service.png',
    tag: 'Hygiene Care',
    rating: '4.9'
  },
  {
    id: 2,
    title: 'Spa / Quick Clean',
    category: 'Grooming',
    price: '₹850',
    duration: '1 hr',
    description: 'A refreshing bath with shampoo, conditioner, and basic grooming to keep your pet clean and pampered.',
    image: '/products/spa-quick-clean.png',
    tag: 'Basic Grooming',
    rating: '4.8'
  },
  {
    id: 3,
    title: 'Full Service',
    category: 'Grooming',
    price: '₹1,599',
    duration: '1 hr',
    description: 'A complete grooming package with bath, full-body trimming, styling, and hygiene care.',
    image: '/products/full-service.png',
    tag: 'Complete Package',
    rating: '5.0'
  },
  {
    id: 4,
    title: 'Full Service without Bath',
    category: 'Grooming',
    price: '₹1,099',
    duration: '1 hr',
    description: 'Complete trimming, shaping, and hygiene care without the bath, ideal for recently bathed pets.',
    image: '/products/full-service-no-bath.png',
    tag: 'Trim Only',
    rating: '4.7'
  },
  {
    id: 5,
    title: 'Baby Service',
    category: 'Grooming',
    price: '₹899',
    duration: '1 hr',
    description: 'Gentle, baby-safe grooming with a soft trim, warm blow-dry, and a calming aroma finish.',
    image: '/products/baby-service.png',
    tag: 'Gentle Care',
    rating: '4.9'
  },
  {
    id: 6,
    title: 'Plain Trim',
    category: 'Grooming',
    price: '₹899',
    duration: '1 hr',
    description: 'Quick full-body trim with blow-dry and aroma finish for a tidy and fresh appearance.',
    image: '/products/plain-trim.png',
    tag: 'Quick Trim',
    rating: '4.6'
  }
]

export default function StorePage() {
  return (
    <div className="min-h-screen bg-[#F3F4F6] font-['Inter'] text-[#1A1A1A]">
      <FloatingNav />

      <main className="pt-32 px-8 max-w-[1400px] mx-auto pb-20">
        <section className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="font-black text-xs uppercase tracking-[0.2rem] text-[#1A1A1A] mb-4 block">Our Services</span>
              <h1 className="font-black text-5xl lg:text-7xl text-[#1A1A1A] leading-tight tracking-tight uppercase">
                Professional Pet <span className="text-[#FF6B6B]">Grooming Services</span>.
              </h1>
            </div>
            <div className="flex gap-2">
              <span className="bg-[#1A1A1A] text-white px-5 py-2 rounded-2xl text-sm font-bold uppercase tracking-wider">
                {services.length} Services Available
              </span>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link to={`/service/${service.id}`} key={service.id} className="group relative flex flex-col cursor-pointer no-underline">
              <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white mb-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] group-hover:-translate-y-2 transition-all duration-500 border border-black/5">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {service.tag && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-[#1A1A1A] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {service.tag}
                    </span>
                  </div>
                )}
                <div className="absolute top-4 right-4 z-10">
                  <button className="p-3 rounded-full bg-white/80 backdrop-blur-md shadow-sm text-gray-400 hover:text-[#FF6B6B] hover:scale-110 transition-all">
                    <Heart size={18} />
                  </button>
                </div>
              </div>
              <div className="px-2 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-bold text-[10px] uppercase tracking-widest text-[#FF6B6B]">{service.category}</p>
                  <div className="flex items-center text-[#1A1A1A] bg-white px-2 py-1 rounded-lg border border-black/5 shadow-sm">
                    <Star size={12} fill="#FF6B6B" className="text-[#FF6B6B]" />
                    <span className="text-[10px] font-black ml-1">{service.rating}</span>
                  </div>
                </div>
                <h3 className="font-black text-lg text-[#1A1A1A] mb-3 leading-tight uppercase">{service.title}</h3>
                <p className="text-sm text-gray-600 font-medium mb-4">{service.description}</p>
                <div className="mt-auto pt-4 border-t border-black/5 flex justify-between items-center">
                  <span className="font-black text-2xl text-[#1A1A1A]">{service.price}</span>
                  <span className="text-sm font-medium text-gray-500">{service.duration}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <HoverFooter />
    </div>
  )
}
