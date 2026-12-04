import { useState } from 'react'
import { Mail, Phone, MapPin, CheckCircle2, Send } from 'lucide-react'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  })

  const contactInfo = [
    {
      icon: <MapPin size={20} className="text-[#FF6B6B]" />,
      label: 'Studio Address',
      text: 'HM World City Rd, Royal LakeFront Phase-3 North, JP Nagar 9th Phase, J. P. Nagar, Bengaluru, Kothnur, Karnataka 560108',
    },
    {
      icon: <Mail size={20} className="text-[#2EB8AF]" />,
      label: 'Email Us',
      text: 'contact@petaura.care',
      href: 'mailto:contact@petaura.care',
    },
    {
      icon: <Phone size={20} className="text-[#E8A823]" />,
      label: 'Call for Bookings',
      text: '+91 861 840 6311',
      href: 'tel:+918618406311',
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setFormState({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    })
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F3F4F6] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <span className="inline-block px-4 py-1.5 bg-white text-[#1A1A1A]/60 font-black text-[11px] tracking-[3px] rounded-full uppercase border border-black/5 shadow-sm mb-5">
            Contact Us
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A1A1A] leading-[0.98] uppercase tracking-tight mb-4">
            Get in <span className="text-[#FF6B6B]">Touch</span>
          </h2>
          <p className="text-base sm:text-lg text-[#555] leading-relaxed font-medium">
            Your pet&apos;s well-being is our priority. Reach out to schedule a
            home or studio grooming session in Bengaluru.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 p-6 rounded-[1.75rem] bg-white border border-black/5 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#F3F4F6] flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#1A1A1A] uppercase tracking-widest mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm sm:text-base text-[#555] font-semibold hover:text-[#FF6B6B] transition-colors break-words no-underline"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <p className="text-sm text-[#555] font-medium leading-relaxed">
                        {item.text}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-[1.75rem] bg-[#1A1A1A] text-white">
              <p className="text-[11px] font-black uppercase tracking-[2px] text-[#FFE66D] mb-1.5">
                Grooming Hours
              </p>
              <p className="font-['Outfit'] text-lg font-bold">
                Monday – Sunday · 9:00 AM – 8:00 PM
              </p>
              <p className="text-xs text-white/60 mt-1 font-medium">
                Same-week doorstep slots available across South Bengaluru.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-9 rounded-[2rem] bg-white border border-black/5 shadow-sm">
            {submitted ? (
              <div className="h-full min-h-[360px] flex flex-col items-center justify-center text-center py-8 px-4">
                <div className="w-16 h-16 rounded-3xl bg-[#4ECDC4]/15 text-[#2EB8AF] flex items-center justify-center mb-5">
                  <CheckCircle2 size={34} />
                </div>
                <h3 className="font-['Outfit'] text-2xl sm:text-3xl font-black text-[#1A1A1A] mb-2">
                  Message Received!
                </h3>
                <p className="text-sm sm:text-base text-[#666] max-w-md font-medium mb-6">
                  Thank you for reaching out to Pet Aura. Our grooming coordinator
                  will contact you shortly—or call us directly at +91 861 840 6311.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-xl bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white font-black text-xs uppercase tracking-widest transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-[#1A1A1A] uppercase tracking-wider block">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ananya"
                      value={formState.firstName}
                      onChange={(e) =>
                        setFormState({ ...formState, firstName: e.target.value })
                      }
                      className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-[#F8F9FA] focus:bg-white focus:outline-none focus:border-[#FF6B6B] transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-[#1A1A1A] uppercase tracking-wider block">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rao"
                      value={formState.lastName}
                      onChange={(e) =>
                        setFormState({ ...formState, lastName: e.target.value })
                      }
                      className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-[#F8F9FA] focus:bg-white focus:outline-none focus:border-[#FF6B6B] transition-all text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-[#1A1A1A] uppercase tracking-wider block">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-[#F8F9FA] focus:bg-white focus:outline-none focus:border-[#FF6B6B] transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-[#1A1A1A] uppercase tracking-wider block">
                      Phone
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-[#F8F9FA] focus:bg-white focus:outline-none focus:border-[#FF6B6B] transition-all text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-[#1A1A1A] uppercase tracking-wider block">
                    Pet Breed &amp; Service Request
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us your pet's breed, age, and preferred grooming package..."
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-[#F8F9FA] focus:bg-white focus:outline-none focus:border-[#FF6B6B] transition-all text-sm font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1A1A1A] hover:bg-[#FF6B6B] text-white py-4 rounded-xl font-black uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <Send size={15} />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
