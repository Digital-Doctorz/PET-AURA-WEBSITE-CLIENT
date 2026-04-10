import { useParams, Link } from 'react-router-dom'
import { Star, StarHalf, ShoppingBag, Heart, Share2, Leaf, WashingMachine, ArrowRight, UserCircle } from 'lucide-react'
import FloatingNav from '../components/ui/floating-nav'
import { HoverFooter } from '../components/ui/hover-footer'

const productsDatabase = {
  '1': {
    title: 'DryBath',
    brand: 'Copet Essentials',
    price: '₹280.00',
    description: 'Our DryBath formula is a revolutionary germicidal pet cleaner that deodorises and sanitises without the need for water. Perfect for quick clean-ups and maintaining coat health between full baths.',
    images: {
      main: '/products/drybath-main.png',
      lifestyle: '/products/drybath-lifestyle.png',
      label: '/products/drybath-label.png'
    },
    tag: 'New Formula',
    reviews: '128'
  },
  '2': {
    title: 'BioClin - Pet-Safe Shelter Cleaner',
    brand: 'Home Hygiene',
    price: '₹215.00',
    description: 'BIOCLIN is a powerful pet-safe shelter cleaner designed to disinfect animal shelters and enclosures. Its anti-flu germicidal formula is ideal for kennels, catteries, and all pet housing spaces, ensuring a hygienic environment for your best friends.',
    images: {
      main: '/products/bioclin-main.png',
      lifestyle: '/products/bioclin-lifestyle.png',
      label: '/products/bioclin-label.png'
    },
    tag: 'Anti-Flu Germicidal',
    reviews: '94'
  },
  '3': {
    title: 'Yummy Yummy',
    brand: 'Copet Treats',
    price: '₹275.00',
    description: 'Oven-fresh digestive biscuits crafted for easier digestion and happier tummies. These treats boost saliva production, promote dental health, and aid digestion using key ingredients like wheat flour, pumpkin, and ripe banana.',
    images: {
      main: '/products/yummyyummy-main.png',
      lifestyle: '/products/yummyyummy-lifestyle.png',
      label: '/products/yummyyummy-label.png'
    },
    tag: '🏆 Best Seller',
    reviews: '214'
  },
  '4': {
    title: 'Sorbent',
    brand: 'Pure Care',
    price: '₹270.00',
    description: 'Sorbent is a premium pet skincare solution designed to absorb excess moisture and soothe irritated skin. Ideal for pets with sensitive skin or those prone to dampness-related issues.',
    images: {
      main: '/products/sorbent-main.png',
      lifestyle: '/products/sorbent-lifestyle.png',
      label: '/products/sorbent-main.png'
    },
    tag: 'Safe for All Pets',
    reviews: '76'
  },
  '5': {
    title: 'CornGel',
    brand: 'Nature Tech',
    price: '₹400.00',
    description: 'A revolutionary corn-based gel litter that offers superior odor control and instant clumping. Eco-friendly, biodegradable, and gentle on paws.',
    images: {
      main: '/products/corngel-main.png',
      lifestyle: '/products/corngel-lifestyle.png',
      label: '/products/corngel-main.png'
    },
    tag: '✨ New',
    reviews: '52'
  },
  '6': {
    title: 'PeeOff',
    brand: 'Express Neutralizer',
    price: '₹499.00',
    description: 'Say goodbye to tough pet stains and odors with PeeOff. Our rapid-action formula neutralizes odors at the source without using harsh chemicals.',
    images: {
      main: '/products/peeoff-main.png',
      lifestyle: '/products/peeoff-lifestyle.png',
      label: '/products/peeoff-main.png'
    },
    tag: 'Odor Neutralizer',
    reviews: '112'
  },
  '7': {
    title: 'DEOPET',
    brand: 'Fragrance Care',
    price: '₹370.00',
    description: 'Infuse your pet\'s coat with a long-lasting, refreshing fragrance. DEOPET is formulated with natural extracts to keep your pets smelling fresh and floral.',
    images: {
      main: '/products/deopet-main.png',
      lifestyle: '/products/deopet-lifestyle.png',
      label: '/products/deopet-main.png'
    },
    tag: 'Luxury Fragrance',
    reviews: '88'
  }
}

export default function ProductDetailsPage() {
  const { id } = useParams()
  const product = productsDatabase[id as keyof typeof productsDatabase] || productsDatabase['1']

  return (
    <div className="min-h-screen bg-[var(--beige)] font-['Plus_Jakarta_Sans'] text-[#1A1A1A]">
      <FloatingNav />
      {/* Search Header for Store */}
      <div className="fixed top-8 right-8 z-[110] hidden lg:flex items-center gap-6">
        <button className="w-12 h-12 rounded-2xl bg-white/80 backdrop-blur-md border border-black/5 flex items-center justify-center text-[#1A1A1A] shadow-sm hover:scale-105 transition-transform">
          <UserCircle size={20} />
        </button>
      </div>

      <main className="pt-32 max-w-[1400px] mx-auto px-8 pb-20">
        {/* Product Section: Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Gallery: Organic Asymmetric Layout */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="col-span-2 relative group overflow-hidden rounded-[2.5rem] bg-white border border-black/5 aspect-[4/3] shadow-sm">
              <img
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={product.images.main}
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-black tracking-widest text-[#FF6B6B] uppercase shadow-sm">
                {product.tag}
              </div>
            </div>
            <div className="rounded-[2rem] overflow-hidden aspect-square bg-white border border-black/5 group shadow-sm">
              <img
                alt="Lifestyle use"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={product.images.lifestyle}
              />
            </div>
            <div className="rounded-[2rem] overflow-hidden aspect-square bg-white border border-black/5 group shadow-sm">
              <img
                alt="Product details"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                src={product.images.label}
              />
            </div>
          </div>

          {/* Content Area: Sticky Editorial */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-32 h-fit">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#FF6B6B] font-black mb-3 block">{product.brand}</span>
              <h1 className="text-4xl lg:text-5xl font-black text-[#1A1A1A] leading-tight mb-4 tracking-tighter uppercase">
                {product.title}
              </h1>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex text-[#FF6B6B]">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <StarHalf size={16} fill="currentColor" />
                </div>
                <span className="text-sm font-bold text-gray-500">({product.reviews} Reviews)</span>
              </div>
              <p className="text-3xl font-black text-[#1A1A1A] tracking-tighter">{product.price}</p>
            </div>

            <div className="space-y-6">
              <p className="text-gray-500 leading-relaxed text-lg font-medium">
                {product.description}
              </p>

              {/* Selection Chips */}
              <div className="space-y-3">
                <label className="text-sm font-black text-[#1A1A1A] uppercase tracking-wider">Volume</label>
                <div className="flex flex-wrap gap-2">
                  <button className="px-6 py-2 rounded-xl border-2 border-[#1A1A1A] text-[#1A1A1A] font-black uppercase text-xs tracking-wider transition-all scale-105 shadow-md">
                    200 ML
                  </button>
                  <button className="px-6 py-2 rounded-xl border border-black/10 bg-white text-gray-500 hover:text-[#1A1A1A] hover:bg-gray-50 font-black uppercase text-xs tracking-wider transition-all">
                    500 ML
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-black text-[#1A1A1A] uppercase tracking-wider">
                  Effect: <span className="text-gray-500 font-bold ml-1">Germicidal & Fresh</span>
                </label>
                <div className="flex gap-4 pt-1">
                  <button className="w-10 h-10 rounded-full bg-[#f5f1ea] ring-2 ring-[#FF6B6B] ring-offset-2 shadow-sm"></button>
                  <button className="w-10 h-10 rounded-full bg-[#e8f5e9] ring-2 ring-transparent hover:ring-black/20 transition-all shadow-sm"></button>
                </div>
              </div>
            </div>

            {/* CTA & Social */}
            <div className="flex flex-col gap-4 mt-6">
              <button className="w-full bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white py-5 rounded-2xl font-black text-xs tracking-widest uppercase transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3">
                <ShoppingBag size={20} />
                Add to Cart
              </button>
              <div className="flex items-center justify-between px-2 pt-2">
                <button className="text-gray-400 hover:text-[#FF6B6B] transition-colors flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
                  <Heart size={18} /> Save to Wishlist
                </button>
                <button className="p-2 rounded-lg hover:bg-white text-gray-400 hover:text-[#1A1A1A] transition-all">
                  <Share2 size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Details & Reviews: Layered Tabs Section */}
        <section className="mt-32">
          <div className="flex flex-col gap-12 max-w-4xl">
            {/* Tab Headers */}
            <div className="flex flex-wrap gap-6 md:gap-10 border-b border-black/5 font-black text-sm uppercase tracking-wider">
              <button className="pb-6 border-b-2 border-[#1A1A1A] text-[#1A1A1A]">Features</button>
              <button className="pb-6 text-gray-400 hover:text-[#1A1A1A] transition-colors">Reviews (128)</button>
              <button className="pb-6 text-gray-400 hover:text-[#1A1A1A] transition-colors">Shipping</button>
            </div>

            {/* Tab Content: Bento Grid Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-10 rounded-[2.5rem] bg-white border border-black/5 flex flex-col gap-4 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-[#F0F1EE] text-[#FF6B6B] flex items-center justify-center">
                  <Leaf size={24} />
                </div>
                <h3 className="font-black text-xl text-[#1A1A1A] uppercase tracking-wider">Aloe Enriched</h3>
                <p className="text-gray-500 leading-relaxed font-medium">Formulated with natural Aloe extracts to soothe the skin while keeping the coat shiny and soft without irritation.</p>
              </div>

              <div className="p-10 rounded-[2.5rem] bg-[#1A1A1A] text-white flex flex-col gap-4 shadow-lg">
                <div className="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center">
                  <WashingMachine size={24} />
                </div>
                <h3 className="font-black text-xl uppercase tracking-wider">Germicidal Formula</h3>
                <p className="text-gray-300 leading-relaxed font-medium">Our advanced formula actively kills germs and bacteria, ensuring your pet stays hygienic even between deep cleaning sessions.</p>
              </div>

              <div className="col-span-1 md:col-span-2 p-10 rounded-[2.5rem] bg-white border border-black/5 shadow-sm grid md:grid-cols-3 gap-8">
                <div>
                  <h4 className="font-black text-[#1A1A1A] mb-2 uppercase tracking-wide">No Water Needed</h4>
                  <p className="text-sm text-gray-500 font-medium">Simply spray and wipe. Ideal for pets who dislike water or for quick freshening up on the go.</p>
                </div>
                <div>
                  <h4 className="font-black text-[#1A1A1A] mb-2 uppercase tracking-wide">Deodorizing Action</h4>
                  <p className="text-sm text-gray-500 font-medium">Neutralizes odors at the source instead of just masking them with heavy perfumes.</p>
                </div>
                <div>
                  <h4 className="font-black text-[#1A1A1A] mb-2 uppercase tracking-wide">Safe for Daily Use</h4>
                  <p className="text-sm text-gray-500 font-medium">PH-balanced formula that won't strip natural oils from your pet's fur or irritate sensitive skin.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="mt-32">
          <h2 className="font-black text-3xl lg:text-5xl text-[#1A1A1A] uppercase tracking-tighter mb-16">What the Pack Says</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 rounded-[2.5rem] bg-white shadow-sm border border-black/5 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 border-2 border-white shadow-sm">
                  <img alt="Sarah Jenkins" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi5dc1Bb5vJDyxh-dzC3TWT98gxda3i-CQLG4CigIwpzlInMm9099L2ZDK-khU8IrU6MFEW8xe4CLKexEA4C-CE4fYEMundOrKMM0rVZEsB_Exp5pv0IvaAWKI-9ijQSgH9j-LRDilyeseNKU8FR2FOzGfRfwqeV3Vjduy4AH4Oy5xYRxdlBY5ABhxBlxfrZJ98FArJplOEFiZOo3KmxqcLhfwC6WZSw--CcB0hh4dkiGrGjrkfRaiUrSQmuI_nrY1M45A387iOLI4" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-black text-[#1A1A1A] uppercase tracking-wide text-sm mb-1">Sarah Jenkins</p>
                  <div className="flex text-[#FF6B6B]">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                  </div>
                </div>
              </div>
              <p className="font-medium text-gray-600 leading-relaxed">"My older golden retriever finally stopped tossing and turning at night. You can feel the quality of the foam immediately. Worth every penny!"</p>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-white shadow-sm border border-black/5 flex flex-col gap-6 transform lg:-translate-y-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 border-2 border-white shadow-sm">
                  <img alt="David Chen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEvUKXRBGLDqFgDyeapN7Z5AvAQ0waQX9M7z8IfFC3lE47jdij5K6uLsSclB0hKFQQCktiMFM2UqyDx3sWu8mTSXqzeLlCnbU1kIj-JooiV-CnQvgBTE-iSC6dOaCnLwpj0YgopaJxhmtsZ89KRLZSOOb17DiDhJ2xC0Q8_gPRl5bhEYsZeU0J08yAUnVXUe9-f4XQaye_Umn77tR5cVWGZmuICQu3ikG70IBcfPoovZy1fUiZE5qo-e0JfHyMpz7JI_jdrjV6JwSJ" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-black text-[#1A1A1A] uppercase tracking-wide text-sm mb-1">David Chen</p>
                  <div className="flex text-[#FF6B6B]">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                  </div>
                </div>
              </div>
              <p className="font-medium text-gray-600 leading-relaxed">"Elegant design that actually matches my living room furniture. Usually pet beds are an eyesore, but this is editorial quality."</p>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-white shadow-sm border border-black/5 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100 border-2 border-white shadow-sm">
                  <img alt="Maya Rodriguez" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMogclEeEfP76JsZScNzPK3yHoUm2VUSsSfNSD-oMNbq5TDTt8XU-JufPj1TNknKDn0X9HKD4wwyvWsZD250TbbocA-pF5vgm2T0wyhcTJW22ybht1T551PiXKGXEm8_ns1XDda8BaMQVUnCvlfUy8byg8sCBCmCiZVzHdX0toS-7XwQY4340bnpJaav-cgMxsDz_Lj3Z4J_jCwDbZuWJ8NOrAxvvnlx4tL1-RgKiSScnMyQGE9OZh5MOH0jHMf30TmtrYtSlJjEL9" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-black text-[#1A1A1A] uppercase tracking-wide text-sm mb-1">Maya Rodriguez</p>
                  <div className="flex text-[#FF6B6B]">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <StarHalf size={12} fill="currentColor" />
                  </div>
                </div>
              </div>
              <p className="font-medium text-gray-600 leading-relaxed">"The cover is so soft! Washing was a breeze and it didn't shrink. Shipping was surprisingly fast too. Highly recommend."</p>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-32">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
            <h2 className="font-black text-3xl lg:text-5xl text-[#1A1A1A] uppercase tracking-tighter">Complete the Sanctuary</h2>
            <Link to="/store" className="text-[#FF6B6B] font-black uppercase text-xs tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
              <ArrowRight size={16} className="rotate-180" /> Back to Store
            </Link>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-12 snap-x px-2 -mx-2 no-scrollbar">
            {[
              {
                title: 'BioClin - Pet-Safe Shelter Cleaner',
                price: '₹215.00',
                img: '/products/bioclin-main.png',
                brand: 'BioClin'
              },
              {
                title: 'Yummy Yummy',
                price: '₹275.00',
                img: '/products/yummyyummy-main.png',
                brand: 'Yummy'
              },
              {
                title: 'Sorbent',
                price: '₹270.00',
                img: '/products/sorbent-main.png',
                brand: 'Sorbent'
              },
              {
                title: 'CornGel',
                price: '₹400.00',
                img: '/products/corngel-main.png',
                brand: 'CornGel'
              }
            ].map((item, idx) => (
              <Link to={`/product/${idx + 2}`} key={idx} className="min-w-[280px] sm:min-w-[300px] w-[280px] sm:w-[300px] group cursor-pointer snap-start">
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-white mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500 border border-black/5">
                  <img
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={item.img}
                  />
                  {/* Quick View Overlay */}
                  <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white text-[#1A1A1A] px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#1A1A1A] hover:text-white">
                      Quick View
                    </button>
                  </div>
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
