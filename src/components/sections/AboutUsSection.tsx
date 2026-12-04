import { motion } from 'framer-motion'
import {
  HeartHandshake,
  Home,
  Award,
  Clock,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Heart,
} from 'lucide-react'

const features = [
  {
    icon: Home,
    color: '#FF6B6B',
    title: 'Comfort of Home',
    description:
      'Stress-free grooming in a familiar environment—no travel, no cage anxiety, just a calm, happy pet.',
  },
  {
    icon: Award,
    color: '#E8A823',
    title: 'Certified Stylists',
    description:
      'Trained pet professionals who pair breed-specific styling skill with gentle, patient handling.',
  },
  {
    icon: Heart,
    color: '#2EB8AF',
    title: '1-on-1 Attention',
    description:
      'Zero crowded salons or noisy waiting pens—your companion gets dedicated care from start to finish.',
  },
  {
    icon: Clock,
    color: '#1A1A1A',
    title: 'Time-Saving Convenience',
    description:
      'Flexible scheduling across Bengaluru that works around your routine, making grooming effortless.',
  },
  {
    icon: ShieldCheck,
    color: '#2EB8AF',
    title: 'Health & Hygiene First',
    description:
      'Hypoallergenic shampoos, sanitized tools, and thorough ear, eye, and paw care for total wellness.',
  },
  {
    icon: Sparkles,
    color: '#FF6B6B',
    title: 'Care That Glows',
    description:
      'More than a trim—a soothing spa ritual that leaves coats silky, fresh, and radiantly healthy.',
  },
]

export default function AboutUsSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14 md:mb-16">
          <div className="lg:col-span-7 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 bg-[#FF6B6B]/10 text-[#FF6B6B] font-black text-[11px] tracking-[3px] rounded-full uppercase mb-5">
              About Pet Aura
            </span>
            <h2 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A1A1A] leading-[0.98] tracking-tight uppercase mb-5">
              Pampering Pets with{' '}
              <span className="text-[#FF6B6B]">Passion</span> &amp; Style
            </h2>
            <p className="text-base sm:text-lg text-[#555] leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
              At Pet Aura, grooming is more than a haircut—it&apos;s a calm spa ritual for
              your best friend. Using hypoallergenic formulas and gentle handling, our
              Bengaluru stylists help every breed look and feel extraordinary.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-[2rem] bg-[#1A1A1A] p-7 sm:p-8 text-white overflow-hidden shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF6B6B] via-[#E8A823] to-[#4ECDC4]" />
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#FF6B6B]/20 text-[#FF6B6B] flex items-center justify-center flex-shrink-0">
                  <HeartHandshake size={24} />
                </div>
                <div>
                  <h3 className="font-['Outfit'] text-xl font-black mb-1">
                    Wellbeing-First Philosophy
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed font-medium">
                    Every session puts comfort, skin health, and trust ahead of speed.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/10 text-center">
                <div>
                  <div className="font-['Outfit'] text-2xl font-black text-[#FFE66D]">100%</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/50 mt-0.5">
                    Cage-Free
                  </div>
                </div>
                <div>
                  <div className="font-['Outfit'] text-2xl font-black text-[#4ECDC4]">1-on-1</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/50 mt-0.5">
                    Dedicated Care
                  </div>
                </div>
                <div>
                  <div className="font-['Outfit'] text-2xl font-black text-[#FF6B6B]">All</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/50 mt-0.5">
                    Breeds &amp; Sizes
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Balanced 3x2 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
              className="group p-7 sm:p-8 rounded-[2rem] bg-[#F8F9FA] hover:bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-105"
                style={{
                  backgroundColor: `${feature.color}15`,
                  color: feature.color,
                }}
              >
                <feature.icon size={22} />
              </div>
              <h3 className="font-['Outfit'] text-xl font-black text-[#1A1A1A] mb-2.5">
                {feature.title}
              </h3>
              <p className="text-sm text-[#555] font-medium leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white font-black uppercase text-xs tracking-widest transition-all shadow-md no-underline"
          >
            <span>Explore Grooming Packages</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  )
}
