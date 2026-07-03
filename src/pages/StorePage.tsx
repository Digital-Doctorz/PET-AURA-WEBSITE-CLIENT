import { Search, User, Heart, Star, ChevronLeft, ChevronRight, PawPrint, LayoutGrid, List } from 'lucide-react'
import FloatingNav from '../components/ui/floating-nav'
import { HoverFooter } from '../components/ui/hover-footer'
import { Link } from 'react-router-dom'

export default function StorePage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-['Plus_Jakarta_Sans'] text-[#1A1A1A]">
      <FloatingNav />
      {/* Search Header for Store - Adds specific search functionality */}
      <div className="fixed top-8 right-8 z-[110] hidden lg:flex items-center gap-6">
        <div className="flex items-center bg-white/80 backdrop-blur-md rounded-2xl px-5 py-3 border border-black/5 shadow-sm">
          <Search size={18} className="text-gray-400" />
          <input
            className="bg-transparent border-none focus:ring-0 text-sm font-bold ml-3 w-56 text-[#1A1A1A] placeholder:text-gray-400 outline-none"
            placeholder="Search essentials..."
            type="text"
          />
        </div>
        <button className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-md border border-black/5 flex items-center justify-center text-[#1A1A1A] shadow-sm hover:scale-105 transition-transform">
          <User size={20} />
        </button>
      </div>

      <main className="pt-32 px-8 max-w-[1400px] mx-auto pb-20">
        {/* Hero Section Header */}
        <section className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="font-black text-xs uppercase tracking-[0.2rem] text-[#FF6B6B] mb-4 block">Curated Essentials</span>
              <h1 className="font-black text-5xl lg:text-7xl text-[#1A1A1A] leading-tight tracking-tight uppercase">
                Only the Best for Your <span className="text-[#FF6B6B]">Best Friend</span>.
              </h1>
            </div>
            <div className="flex gap-2">
              <span className="bg-[#1A1A1A] text-white px-5 py-2 rounded-2xl text-sm font-bold uppercase tracking-wider">
                124 Products found
              </span>
            </div>
          </div>
        </section>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 space-y-12">
            {/* Category Filter */}
            <div className="space-y-4">
              <h3 className="font-black text-lg text-[#1A1A1A] uppercase tracking-wider">Category</h3>
              <div className="flex flex-col space-y-3">
                {['Premium Nutrition', 'Organic Treats', 'Mindful Play', 'Cozy Rest', 'Grooming & Spa', 'Dental Care', 'Travel Accessories'].map((item, i) => (
                  <label key={item} className="flex items-center space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      defaultChecked={i === 1}
                      className="w-5 h-5 rounded-md border-gray-300 text-[#FF6B6B] focus:ring-[#FF6B6B] bg-white accent-[#FF6B6B]"
                    />
                    <span className="font-bold text-gray-500 group-hover:text-[#1A1A1A] transition-colors">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="space-y-4">
              <h3 className="font-black text-lg text-[#1A1A1A] uppercase tracking-wider">Price Range</h3>
              <div className="space-y-4">
                <input
                  type="range"
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FF6B6B]"
                />
                <div className="flex justify-between font-bold text-sm text-gray-500">
                  <span>$10</span>
                  <span>$500+</span>
                </div>
              </div>
            </div>

            {/* Brands */}
            <div className="space-y-4">
              <h3 className="font-black text-lg text-[#1A1A1A] uppercase tracking-wider">Brand</h3>
              <div className="flex flex-wrap gap-2">
                <button className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-[#1A1A1A] text-white transition-all scale-105 shadow-md">
                  WildRoot
                </button>
                {['Pawsome', 'GreenTail', "Nature's Own"].map(brand => (
                  <button key={brand} className="px-5 py-2 rounded-xl text-xs font-black uppercase tracking-wider bg-white border border-black/5 text-gray-500 hover:text-[#1A1A1A] hover:bg-gray-50 transition-all">
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="space-y-4">
              <h3 className="font-black text-lg text-[#1A1A1A] uppercase tracking-wider">Rating</h3>
              <div className="space-y-2">
                <button className="flex items-center space-x-2 text-gray-500 hover:text-[#1A1A1A] transition-colors">
                  <div className="flex text-[#FF6B6B]">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-wider">& Up</span>
                </button>
              </div>
            </div>

            {/* Featured Card In Sidebar */}
            <div className="relative overflow-hidden rounded-[2rem] bg-[#1A1A1A] p-8 text-white shadow-xl">
              <div className="relative z-10">
                <p className="text-xs font-black text-[#FF6B6B] uppercase tracking-[0.2rem] mb-2">Exclusive Offer</p>
                <h4 className="font-black text-2xl uppercase mb-4">Subscription Box</h4>
                <p className="text-sm text-gray-400 font-medium mb-8">Save 20% on monthly curated essentials for your pet.</p>
                <button className="bg-[#FF6B6B] text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform w-full">
                  Learn More
                </button>
              </div>
              <div className="absolute -right-8 -bottom-8 opacity-10 transform -rotate-12">
                <PawPrint size={140} />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sorting & View Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-10 pb-6 border-b border-black/5 gap-4">
              <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-xl border border-black/5">
                <span className="text-xs font-black uppercase tracking-wider text-gray-400">Sort by:</span>
                <select className="bg-transparent border-none font-bold text-sm text-[#1A1A1A] focus:ring-0 cursor-pointer outline-none">
                  <option>Newest Arrivals</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Most Popular</option>
                </select>
              </div>
              <div className="flex items-center space-x-2 bg-white p-1 rounded-xl border border-black/5">
                <button className="p-2 rounded-lg bg-[#F0F1EE] text-[#1A1A1A] shadow-sm">
                  <LayoutGrid size={18} />
                </button>
                <button className="p-2 rounded-lg text-gray-400 hover:text-[#1A1A1A] transition-colors">
                  <List size={18} />
                </button>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'DryBath', brand: 'Copet Essentials', price: '$24.99', rating: '4.9', img: '/products/drybath-main.png', tag: null },
                { title: 'BioClin - Pet-Safe Shelter Cleaner', brand: 'Home Hygiene', price: '$18.99', rating: '5.0', img: '/products/bioclin-main.png', tag: null },
                { title: 'Yummy Yummy', brand: 'Copet Treats', price: '$22.50', rating: '4.8', img: '/products/yummyyummy-main.png', tag: '🏆 Best Seller' },
                { title: 'Sorbent', brand: 'Pure Care', price: '$19.99', rating: '4.7', img: '/products/sorbent-main.png', tag: null },
                { title: 'CornGel', brand: 'Nature Tech', price: '$29.99', rating: '4.9', img: '/products/corngel-main.png', tag: '✨ New' },
                { title: 'PeeOff', brand: 'Express Neutralizer', price: '$35.00', rating: '4.6', img: '/products/peeoff-main.png', tag: null },
                { title: 'DEOPET', brand: 'Fragrance Care', price: '$25.00', rating: '4.8', img: '/products/deopet-main.png', tag: null },
                { title: 'Minty Fresh Dental Chews', brand: 'Copet Treats', price: '$15.99', rating: '4.9', img: '/products/yummyyummy-main.png', tag: '✨ New' },
                { title: 'Travel Pet Water Bottle', brand: 'Copet Essentials', price: '$21.99', rating: '4.7', img: '/products/bioclin-main.png', tag: null },
                { title: 'Soothing Oatmeal Shampoo', brand: 'Home Hygiene', price: '$19.50', rating: '4.8', img: '/products/drybath-main.png', tag: null },
              ].map((product, idx) => (
                <Link to={`/product/${idx + 1}`} key={idx} className="group relative flex flex-col cursor-pointer no-underline">
                  <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white mb-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.12)] group-hover:-translate-y-2 transition-all duration-500 border border-black/5">
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {product.tag && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="bg-[#1A1A1A] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                          {product.tag}
                        </span>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 z-10">
                      <button className="p-3 rounded-full bg-white/80 backdrop-blur-md shadow-sm text-gray-400 hover:text-[#FF6B6B] hover:scale-110 transition-all">
                        <Heart size={18} />
                      </button>
                    </div>
                    {/* Quick View Overlay */}
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="bg-white text-[#1A1A1A] px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#1A1A1A] hover:text-white">
                        Quick View
                      </button>
                    </div>
                  </div>
                  <div className="px-2 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-bold text-[10px] uppercase tracking-widest text-[#FF6B6B]">{product.brand}</p>
                      <div className="flex items-center text-[#1A1A1A] bg-white px-2 py-1 rounded-lg border border-black/5 shadow-sm">
                        <Star size={12} fill="#FF6B6B" className="text-[#FF6B6B]" />
                        <span className="text-[10px] font-black ml-1">{product.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-black text-lg text-[#1A1A1A] mb-3 leading-tight uppercase">{product.title}</h3>
                    <p className="font-black text-2xl text-[#1A1A1A] mt-auto tracking-tighter">{product.price}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-20 flex justify-center items-center space-x-2">
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-white text-gray-400 hover:bg-[#1A1A1A] hover:text-white transition-all shadow-sm border border-black/5">
                <ChevronLeft size={20} />
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#1A1A1A] text-white font-black shadow-lg">1</button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-white text-gray-500 hover:bg-gray-50 transition-all font-black shadow-sm border border-black/5">2</button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-white text-gray-500 hover:bg-gray-50 transition-all font-black shadow-sm border border-black/5">3</button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-white text-gray-400 hover:bg-[#1A1A1A] hover:text-white transition-all shadow-sm border border-black/5">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>

      <HoverFooter />
    </div>
  )
}
