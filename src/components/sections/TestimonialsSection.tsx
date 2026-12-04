import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Ananya Rao',
    pet: 'Coco · Golden Retriever',
    service: 'Full Service',
    location: 'JP Nagar, Bengaluru',
    initials: 'AR',
    accent: '#FF6B6B',
    text: 'Coco used to tremble at traditional salons, but the Pet Aura team made her completely relaxed right at home. Her coat came out silky soft and smelling wonderful!',
  },
  {
    id: 2,
    name: 'Rohan Mehta',
    pet: 'Milo · Shih Tzu',
    service: 'Minor Service',
    location: 'Jayanagar, Bengaluru',
    initials: 'RM',
    accent: '#2EB8AF',
    text: 'Super punctual, hygienic, and gentle around Milo’s eyes and paws. The sanitary trim and ear cleaning were spotless—worth every rupee.',
  },
  {
    id: 3,
    name: 'Priya Nair',
    pet: 'Bruno · Beagle',
    service: 'Spa / Quick Clean',
    location: 'Bannerghatta Rd, Bengaluru',
    initials: 'PN',
    accent: '#E8A823',
    text: 'The de-shedding treatment made a huge difference for Bruno. No cages, no rush, and he actually wagged his tail throughout the blow-dry!',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-[#4ECDC4]/12 text-[#2EB8AF] font-black text-[11px] tracking-[3px] rounded-full uppercase mb-5">
            Real Stories
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A1A1A] leading-[0.98] uppercase tracking-tight mb-4">
            Loved by <span className="text-[#FF6B6B]">Bengaluru</span> Pet Parents
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed font-medium">
            Calm, cage-free sessions that dogs and pet parents look forward to every month.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="p-7 sm:p-9 rounded-[2rem] bg-[#F8F9FA] border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#E8A823]">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white text-[10px] font-black uppercase tracking-wider text-[#666] border border-black/5">
                    {item.service}
                  </span>
                </div>

                <div className="relative mb-8">
                  <Quote
                    className="text-[#FF6B6B]/15 absolute -top-2 -left-1"
                    size={40}
                  />
                  <p className="text-base sm:text-[1.05rem] font-semibold text-[#1A1A1A] leading-relaxed relative z-10 pt-2">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 pt-5 border-t border-black/5">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center font-['Outfit'] font-black text-sm text-white flex-shrink-0 shadow-sm"
                  style={{ backgroundColor: item.accent }}
                >
                  {item.initials}
                </div>
                <div>
                  <p className="font-['Outfit'] font-black text-[#1A1A1A] text-base leading-tight">
                    {item.name}
                  </p>
                  <p className="text-xs font-semibold text-[#666] mt-0.5">
                    {item.pet} · {item.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
