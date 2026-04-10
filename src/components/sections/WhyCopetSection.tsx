import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Sparkles, Shield, Heart, CheckCircle2, AlertCircle } from 'lucide-react'

export default function WhyCopetSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Animation transforms for the 3D cards
  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-15, 5])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [15, -5])

  return (
    <section id="whycopet" className="bg-[var(--beige)] overflow-hidden relative" style={{ '--beige': '#dfd2bc' } as React.CSSProperties}>
      <div className="max-w-[1500px] mx-auto px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          
          {/* Left Narrative Column */}
          <div className="w-full lg:w-[45%] space-y-10 relative z-10 text-center lg:text-left">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1 bg-[#FF6B6B]/10 text-[#FF6B6B] font-extrabold text-xs tracking-[4px] rounded-full uppercase">
                Why Use Copet?
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-[#1A1A1A] leading-[1] tracking-tight">
                The Invisible Threat in Their <span className="text-[#FF6B6B]">Daily Routine.</span>
              </h2>
              <p className="text-lg md:text-xl text-[#666] leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                Common pet products are loaded with synthetic additives that slowly impact your companion's vitality.
              </p>
            </div>

            <div className="space-y-4">
              <div className="group bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-black/5 hover:shadow-xl transition-all duration-500">
                <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                  <div className="w-14 h-14 bg-[#FF6B6B]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Shield className="text-[#FF6B6B]" size={28} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-black text-[#1A1A1A]">Purity Protection</h3>
                    <p className="text-gray-600 font-medium leading-relaxed">
                      Every ingredient is lab-tested and certified organic.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-black/5 hover:shadow-xl transition-all duration-500">
                <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
                  <div className="w-14 h-14 bg-[#4ECDC4]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Heart className="text-[#4ECDC4]" size={28} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-black text-[#1A1A1A]">Holistic Longevity</h3>
                    <p className="text-gray-600 font-medium leading-relaxed">
                      Formulated to support the complex metabolic needs of your pets.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Comparison Column (3D Interactive) */}
          <div className="w-full lg:w-[55%] relative min-h-[500px] lg:h-[800px] flex items-center justify-center py-10 lg:py-0">
            
            {/* Background Decorative Rings */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
              <div className="w-[120%] aspect-square border-2 border-black/5 rounded-full" />
              <div className="absolute w-[80%] aspect-square border-2 border-black/5 rounded-full" />
            </div>

            {/* Comparison Cards Wrapper */}
            <div className="relative w-full flex flex-col sm:flex-row justify-center items-center gap-6 sm:gap-8 scale-90 sm:scale-100">
              
              {/* Generic Card */}
              <motion.div 
                style={{ y: typeof window !== 'undefined' && window.innerWidth > 1024 ? y1 : 0, rotate: typeof window !== 'undefined' && window.innerWidth > 1024 ? rotate1 : -5 }}
                className="w-full max-w-[260px] aspect-[1/1.5] bg-white rounded-[3rem] shadow-xl p-8 border border-black/5 relative overflow-hidden"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-gray-400 tracking-[3px] uppercase">Generic Brands</span>
                    <AlertCircle className="text-red-400" size={18} />
                  </div>
                  
                  <div className="space-y-6 py-4">
                    <div className="space-y-3 opacity-20">
                      <div className="h-2 w-full bg-gray-200 rounded-full" />
                      <div className="h-2 w-2/3 bg-gray-200 rounded-full" />
                    </div>
                    
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full bg-red-50 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-300" />
                          </div>
                          <div className="h-2 w-20 bg-gray-100 rounded-full" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Copet Pure Card */}
              <motion.div 
                style={{ y: typeof window !== 'undefined' && window.innerWidth > 1024 ? y2 : 0, rotate: typeof window !== 'undefined' && window.innerWidth > 1024 ? rotate2 : 5 }}
                className="w-full max-w-[300px] aspect-[1/1.5] bg-[#1A1A1A] rounded-[3.5rem] shadow-2xl p-10 border border-white/5 relative overflow-hidden z-20"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-[#FF6B6B]" />
                
                <div className="space-y-8">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-[#FF6B6B] tracking-[4px] uppercase">Copet Pure</span>
                    <Sparkles className="text-[#FFE66D]" size={20} />
                  </div>

                  <div className="space-y-8">
                    <div className="space-y-4">
                      <div className="h-2 w-full bg-[#FF6B6B]/20 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: '100%' }} className="h-full bg-[#FF6B6B]" />
                      </div>
                      <div className="h-2 w-3/4 bg-[#4ECDC4]/20 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: '85%' }} className="h-full bg-[#4ECDC4]" />
                      </div>
                    </div>

                    <div className="space-y-5">
                      {[
                        { text: '100% Organic', color: '#FF6B6B' },
                        { text: 'Raw Nutrition', color: '#4ECDC4' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4">
                          <CheckCircle2 size={20} style={{ color: item.color }} />
                          <span className="text-white font-bold text-base">{item.text}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <div className="bg-white/5 rounded-2xl p-4 border border-white/5 text-center">
                        <div className="text-2xl font-black text-white">99.9<span className="text-[#FF6B6B]">%</span></div>
                        <span className="text-[8px] text-white/40 uppercase tracking-widest font-black">Purity Rating</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

            </div>

            {/* Bottom Floating Label */}
            <div className="absolute bottom-4 lg:bottom-12 left-1/2 -translate-x-1/2 z-30 glass px-6 py-2 rounded-full shadow-lg border border-black/5 whitespace-nowrap hidden sm:block">
              <span className="text-[10px] font-black tracking-[3px] text-[#1A1A1A] uppercase italic">Better by design.</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
