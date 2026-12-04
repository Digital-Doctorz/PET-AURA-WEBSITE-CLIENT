import { motion } from 'framer-motion'
import { ArrowRight, Star, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { pexelsUrl } from '../../lib/services'

const products = [
  {
    id: 1,
    name: 'DryBath',
    category: 'Pet Aura Essentials',
    price: '₹280.00',
    image: pexelsUrl(8498543, 700, 875),
    color: '#FF6B6B'
  },
  {
    id: 2,
    name: 'BioClin - Pet-Safe Shelter Cleaner',
    category: 'Home Hygiene',
    price: '₹215.00',
    image: pexelsUrl(19145883, 700, 875),
    color: '#4ECDC4'
  },
  {
    id: 3,
    name: 'Yummy Yummy',
    category: 'Pet Aura Treats',
    price: '₹275.00',
    image: pexelsUrl(9986352, 700, 875),
    color: '#FFE66D'
  },
  {
    id: 4,
    name: 'Sorbent',
    category: 'Pure Care',
    price: '₹270.00',
    image: pexelsUrl(7474576, 700, 875),
    color: '#1A1A1A'
  }
]

export default function CollectionSection() {
  return (
    <section id="collections" className="py-32 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end mb-16 lg:mb-20 gap-8 text-center lg:text-left">
          <div className="space-y-4 md:space-y-6 flex flex-col items-center lg:items-start">
            <span className="inline-block px-4 py-1 bg-[#1A1A1A]/5 text-[#1A1A1A]/40 font-black text-xs tracking-[4px] rounded-full uppercase">
              Curated Collections
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-[#1A1A1A] leading-[0.9] uppercase font-['Outfit'] text-center lg:text-left">
              Featured <br /> <span className="text-[var(--primary)]">Essentials.</span>
            </h2>
          </div>
          <Link to="/store" className="flex items-center gap-4 text-[#1A1A1A] font-black group">
            <span className="text-lg tracking-tight border-b-2 border-black/10 group-hover:border-[var(--primary)] transition-all">View All Products</span>
            <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-[var(--primary)] group-hover:text-white group-hover:border-transparent transition-all">
              <ArrowRight size={20} />
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <Link to={`/product/${product.id}`} className="block">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-[#F0F1EE] mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm flex flex-col justify-end p-8">
                    <button className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <ShoppingCart size={18} />
                      Add to Cart
                    </button>
                  </div>

                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-2 bg-white/90 backdrop-blur text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">
                      {product.category}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 px-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-[#1A1A1A]">{product.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-[var(--accent)] text-[var(--accent)]" />
                      <span className="text-sm font-black">4.9</span>
                    </div>
                  </div>
                  <p className="text-2xl font-black text-[var(--primary)]">{product.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
