import { motion } from 'framer-motion'
import { Award, Sparkles } from 'lucide-react'

const teamMembers = [
  {
    name: 'Guy Deever',
    initials: 'GD',
    role: 'Senior Groomer',
    specialty: 'Breed Styling & Stress-Free Care',
    accent: '#FF6B6B',
    bio: 'Certified pet stylist with years of experience in gentle grooming techniques for pets of all breeds and sizes.',
  },
  {
    name: 'Tom Gil',
    initials: 'TG',
    role: 'Lead Coat Specialist',
    specialty: 'De-shedding & Spa Treatments',
    accent: '#2EB8AF',
    bio: 'Experienced groomer passionate about animal comfort. Tom brings patience, precision, and genuine warmth to every session.',
  },
  {
    name: 'Shaniya Aaron',
    initials: 'SA',
    role: 'Pet Stylist',
    specialty: 'Shaping & Aroma Finishes',
    accent: '#E8A823',
    bio: 'Dedicated stylist committed to premium, gentle grooming experiences so every pet leaves looking and feeling fabulous.',
  },
  {
    name: 'Riley Noy',
    initials: 'RN',
    role: 'Puppy & Care Stylist',
    specialty: 'Gentle Handling & First Trims',
    accent: '#1A1A1A',
    bio: 'Professional groomer specializing in modern cuts and calm, reassuring handling for nervous pets and puppies.',
  },
]

export default function TeamSection() {
  return (
    <section id="team" className="py-20 md:py-28 bg-[#F3F4F6] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-white text-[#1A1A1A]/60 font-black text-[11px] tracking-[3px] rounded-full uppercase border border-black/5 shadow-sm mb-5">
            Meet Our Team
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A1A1A] leading-[0.98] uppercase tracking-tight mb-4">
            Experienced{' '}
            <span className="text-[#FF6B6B]">Paw</span> Professionals
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed font-medium">
            Our certified pet stylists combine technical skill with patient, loving
            care for every companion we meet.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06, duration: 0.4 }}
              className="group p-7 sm:p-8 rounded-[2rem] bg-white border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 text-center flex flex-col items-center"
            >
              <div
                className="w-20 h-20 rounded-3xl mb-5 flex items-center justify-center font-['Outfit'] text-2xl font-black text-white shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3"
                style={{ backgroundColor: member.accent }}
              >
                {member.initials}
              </div>

              <h3 className="font-['Outfit'] text-xl font-black text-[#1A1A1A] mb-1">
                {member.name}
              </h3>
              <p className="text-xs font-black text-[#FF6B6B] uppercase tracking-widest mb-3">
                {member.role}
              </p>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F4F6] text-[11px] font-bold text-[#4B5563] mb-4">
                <Award size={12} className="text-[#E8A823]" />
                {member.specialty}
              </span>

              <p className="text-sm text-[#666] leading-relaxed font-medium mt-auto">
                {member.bio}
              </p>

              <div className="mt-5 pt-4 w-full border-t border-black/5 flex items-center justify-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#999]">
                <Sparkles size={11} className="text-[#4ECDC4]" />
                <span>Certified Stylist</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
