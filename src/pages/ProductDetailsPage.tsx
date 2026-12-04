import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { Star, StarHalf, ShoppingBag, Heart, Share2, Leaf, ArrowRight, UserCircle, Phone } from 'lucide-react'
import FloatingNav from '../components/ui/floating-nav'
import { HoverFooter } from '../components/ui/hover-footer'

const servicesDatabase = {
  '1': {
    title: 'Minor Service',
    category: 'Hygiene Care',
    price: '₹1,299',
    duration: '1 hr',
    location: "Customer's Place",
    description: 'Includes a full pet refresh with light trimming in sanitary and sensitive areas for hygiene.',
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
      'Ear Hair Removal'
    ],
    images: {
      main: '/products/minor-service.png',
      lifestyle: '/products/minor-service-lifestyle.png',
      label: '/products/minor-service-label.png'
    },
    tag: 'Hygiene Care',
    reviews: '128'
  },
  '2': {
    title: 'Spa / Quick Clean',
    category: 'Basic Grooming',
    price: '₹850',
    duration: '1 hr',
    location: 'Location 1',
    description: 'A refreshing bath with shampoo, conditioner, and basic grooming to keep your pet clean and pampered.',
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
      'Aroma Finish'
    ],
    images: {
      main: '/products/spa-quick-clean.png',
      lifestyle: '/products/spa-quick-clean-lifestyle.png',
      label: '/products/spa-quick-clean-label.png'
    },
    tag: 'Basic Grooming',
    reviews: '94'
  },
  '3': {
    title: 'Full Service',
    category: 'Complete Package',
    price: '₹1,599',
    duration: '1 hr',
    location: 'Location 1',
    description: 'A complete grooming package with bath, full-body trimming, styling, and hygiene care for a neat, fresh appearance.',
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
      'Shaping & Styling'
    ],
    images: {
      main: '/products/full-service.png',
      lifestyle: '/products/full-service-lifestyle.png',
      label: '/products/full-service-label.png'
    },
    tag: 'Complete Package',
    reviews: '214'
  },
  '4': {
    title: 'Full Service without Bath',
    category: 'Trim Only',
    price: '₹1,099',
    duration: '1 hr',
    location: 'Location 1',
    description: 'Complete trimming, shaping, and hygiene care without the bath, ideal for recently bathed pets.',
    inclusions: [
      'Full Grooming',
      'Full Body Trim',
      'Shaping & Styling',
      'Nail Clipping',
      'Ear Cleaning',
      'Eye Cleaning',
      'Paw Wax',
      'Aroma Finish',
      'Sanitary Trim'
    ],
    images: {
      main: '/products/full-service-no-bath.png',
      lifestyle: '/products/full-service-no-bath-lifestyle.png',
      label: '/products/full-service-no-bath-label.png'
    },
    tag: 'Trim Only',
    reviews: '76'
  },
  '5': {
    title: 'Baby Service',
    category: 'Gentle Care',
    price: '₹899',
    duration: '1 hr',
    location: 'Location 1',
    description: 'Gentle, baby-safe grooming with a soft trim, warm blow-dry, and a calming aroma finish for a clean, fresh appearance.',
    inclusions: [
      'Bathing (Shampoo + Conditioner)',
      'Towel Dry',
      'Blow Dry',
      'Soft Trim',
      'Aroma Finish',
      'Nail Clipping',
      'Ear Cleaning',
      'Eye Cleaning'
    ],
    images: {
      main: '/products/baby-service.png',
      lifestyle: '/products/baby-service-lifestyle.png',
      label: '/products/baby-service-label.png'
    },
    tag: 'Gentle Care',
    reviews: '52'
  },
  '6': {
    title: 'Plain Trim',
    category: 'Quick Trim',
    price: '₹899',
    duration: '1 hr',
    location: 'Location 1',
    description: 'Quick full-body trim with blow-dry and aroma finish for a tidy and fresh appearance.',
    inclusions: [
      'Full Body Trim',
      'Blow Dry',
      'Aroma Finish',
      'Comb & Brush',
      'Nail Clipping'
    ],
    images: {
      main: '/products/plain-trim.png',
      lifestyle: '/products/plain-trim-lifestyle.png',
      label: '/products/plain-trim-label.png'
    },
    tag: 'Quick Trim',
    reviews: '112'
  }
}

export default function ProductDetailsPage() {
  const { id } = useParams()
  const service = servicesDatabase[id as keyof typeof servicesDatabase] || servicesDatabase['1']
  const [activeTab, setActiveTab] = useState('details')

  return (
    <div className="min-h-screen bg-[#F3F4F6] font-['Inter'] text-[#1A1A1A]">
      <FloatingNav />

      <main className="pt-32 max-w-[1400px] mx-auto px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="col-span-2 relative group overflow-hidden rounded-[3rem] bg-white border border-black/5 aspect-[4/3] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] transition-shadow duration-500">
              <img
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={service.images.main}
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-black tracking-widest text-[#FF6B6B] uppercase shadow-sm">
                {service.tag}
              </div>
            </div>
            <div className="rounded-[2rem] overflow-hidden aspect-square bg-white border border-black/5 group shadow-sm">
              <img
                alt="Service in action"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={service.images.lifestyle}
              />
            </div>
            <div className="rounded-[2rem] overflow-hidden aspect-square bg-white border border-black/5 group shadow-sm">
              <img
                alt="Service details"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={service.images.label}
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-32 h-fit">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#FF6B6B] font-black mb-3 block">{service.category}</span>
              <h1 className="text-4xl lg:text-5xl font-black text-[#1A1A1A] leading-tight mb-4 tracking-tighter uppercase">
                {service.title}
              </h1>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex text-[#FF6B6B]">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <StarHalf size={16} fill="currentColor" />
                </div>
                <span className="text-sm font-bold text-gray-500">({service.reviews} Reviews)</span>
              </div>
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex items-center gap-4 text-gray-600 font-medium">
                  <Leaf size={16} fill="currentColor" />
                  <span>{service.price}</span>
                </div>
                <div className="flex items-center gap-4 text-gray-600 font-medium">
                  <ArrowRight size={16} fill="currentColor" />
                  <span>{service.duration}</span>
                </div>
                <div className="flex items-center gap-4 text-gray-600 font-medium">
                  <UserCircle size={16} fill="currentColor" />
                  <span>{service.location}</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-gray-500 leading-relaxed text-lg font-medium">
                {service.description}
              </p>

              <div className="space-y-3">
                <label className="text-sm font-black text-[#1A1A1A] uppercase tracking-wider">Service Description</label>
                <ul className="space-y-2 text-gray-600 font-medium">
                  {service.inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#FF6B6B] font-bold">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-6">
              <a href="tel:+918618406311" className="w-full bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white py-5 rounded-2xl font-black text-xs tracking-widest uppercase transition-all duration-300 shadow-[0_8px_20px_rgba(26,26,26,0.3)] hover:shadow-[0_15px_30px_rgba(255,107,107,0.4)] hover:-translate-y-1 flex items-center justify-center gap-3">
                <Phone size={20} />
                Book Now - +91 861 840 6311
              </a>
              <div className="flex items-center justify-between px-2 pt-2">
                <button className="text-gray-400 hover:text-[#FF6B6B] transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                  <Heart size={18} /> Save Service
                </button>
                <button className="p-2 rounded-lg hover:bg-white text-gray-400 hover:text-[#1A1A1A] transition-all">
                  <Share2 size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-32">
          <div className="flex flex-col gap-12 max-w-4xl">
            <div className="flex flex-wrap gap-6 md:gap-10 border-b border-black/5 font-black text-sm uppercase tracking-wider">
              <button
                onClick={() => setActiveTab('details')}
                className={`pb-6 transition-colors ${activeTab === 'details' ? 'border-b-2 border-[#1A1A1A] text-[#1A1A1A]' : 'text-gray-400 hover:text-[#1A1A1A]'}`}>Service Details</button>
              <button
                onClick={() => setActiveTab('inclusions')}
                className={`pb-6 transition-colors ${activeTab === 'inclusions' ? 'border-b-2 border-[#1A1A1A] text-[#1A1A1A]' : 'text-gray-400 hover:text-[#1A1A1A]'}`}>What's Included</button>
              <button
                onClick={() => setActiveTab('faq')}
                className={`pb-6 transition-colors ${activeTab === 'faq' ? 'border-b-2 border-[#1A1A1A] text-[#1A1A1A]' : 'text-gray-400 hover:text-[#1A1A1A]'}`}>FAQ</button>
            </div>

            {activeTab === 'details' && (
              <div className="p-10 rounded-[2.5rem] bg-white border border-black/5 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="font-black text-2xl text-[#1A1A1A] uppercase tracking-wider mb-6">About {service.title}</h3>
                <p className="text-gray-600 leading-relaxed font-medium text-lg">
                  {service.description} Book your appointment today and give your furry friend the royal treatment they deserve.
                </p>
              </div>
            )}

            {activeTab === 'inclusions' && (
              <div className="p-10 rounded-[2.5rem] bg-white border border-black/5 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="font-black text-2xl text-[#1A1A1A] uppercase tracking-wider mb-6">What's Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {service.inclusions.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-4 bg-[#F3F4F6] rounded-xl">
                      <span className="text-[#FF6B6B] font-bold">✓</span>
                      <span className="text-gray-600 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="p-10 rounded-[2.5rem] bg-white border border-black/5 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h3 className="font-black text-2xl text-[#1A1A1A] uppercase tracking-wider mb-6">Frequently Asked Questions</h3>
                <div className="flex flex-col gap-6">
                  <div className="group">
                    <h4 className="font-black text-[#1A1A1A] mb-2 uppercase tracking-wide group-hover:text-[#FF6B6B] transition-colors">How do I book an appointment?</h4>
                    <p className="text-sm text-gray-500 font-medium">You can book online through our website or call us at +91 861 840 6311.</p>
                  </div>
                  <div className="w-full h-px bg-black/5"></div>
                  <div className="group">
                    <h4 className="font-black text-[#1A1A1A] mb-2 uppercase tracking-wide group-hover:text-[#FF6B6B] transition-colors">What is your cancellation policy?</h4>
                    <p className="text-sm text-gray-500 font-medium">Free cancellation up to 24 hours before appointment. Late cancellations or no-shows may be charged.</p>
                  </div>
                  <div className="w-full h-px bg-black/5"></div>
                  <div className="group">
                    <h4 className="font-black text-[#1A1A1A] mb-2 uppercase tracking-wide group-hover:text-[#FF6B6B] transition-colors">Do you groom all pet sizes?</h4>
                    <p className="text-sm text-gray-500 font-medium">Yes, we specialize in pet grooming services for all breeds and sizes.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="mt-32">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
            <h2 className="font-black text-3xl lg:text-5xl text-[#1A1A1A] uppercase tracking-tighter">Other Services</h2>
            <Link to="/store" className="text-[#FF6B6B] font-black uppercase text-xs tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
              <ArrowRight size={16} className="rotate-180" /> Back to Services
            </Link>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-12 snap-x px-2 -mx-2 no-scrollbar">
            {Object.entries(servicesDatabase).map(([key, item], idx) => (
              <Link key={key} to={`/product/${key}`} className="min-w-[280px] sm:min-w-[300px] w-[280px] sm:w-[300px] group cursor-pointer snap-start">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white mb-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] group-hover:-translate-y-2 transition-all duration-500 border border-black/5">
                  <img
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={item.images.main}
                  />
                </div>
                <h3 className="font-black text-lg sm:text-xl text-[#1A1A1A] uppercase tracking-wide mb-1 leading-tight">{item.title}</h3>
                <p className="text-gray-500 font-black text-lg tracking-tighter">{item.price}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <HoverFooter />
    </div>
  )
}
