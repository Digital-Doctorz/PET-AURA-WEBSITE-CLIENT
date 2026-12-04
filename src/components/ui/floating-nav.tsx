import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarCheck, Menu, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function FloatingNav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle hash scrolling after navigation
  useEffect(() => {
    if (location.hash) {
      // Small delay to let the page render sections first
      const timer = setTimeout(() => {
        const id = location.hash.replace('#', '')
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [location])

  const handleNavClick = useCallback((e: React.MouseEvent, path: string) => {
    // Check if it's a hash link on the same page
    if (path.startsWith('/#')) {
      const hash = path.substring(1) // get "#section"
      const sectionId = hash.replace('#', '')

      if (location.pathname === '/') {
        // Already on the landing page — just scroll
        e.preventDefault()
        const el = document.getElementById(sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      } else {
        // Navigate to landing page, then scroll via the useEffect above
        e.preventDefault()
        navigate('/' + hash)
      }
    }
    // For non-hash paths like "/store", let Link handle normally
  }, [location.pathname, navigate])

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Services', path: '/#services' },
    { name: 'Contact us', path: '/#contact' }
  ]

  return (
    <nav className="fixed top-4 md:top-7 left-1/2 -translate-x-1/2 z-[100] w-full max-w-[1400px] px-4 md:px-8 transition-all duration-500">
      <div
        className={`w-full h-14 md:h-20 rounded-2xl md:rounded-3xl flex items-center justify-between px-4 md:px-10 transition-all duration-500 border ${scrolled
          ? 'glass shadow-2xl border-white/20'
          : 'bg-white/60 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-white/40 md:border-transparent shadow-sm md:shadow-none'
          }`}
      >
        {/* Left Side Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={(e) => handleNavClick(e, item.path)}
              className="text-xs font-black tracking-widest uppercase transition-all duration-300 hover:text-[#FF6B6B] text-[#1A1A1A]"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Center Logo */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Pet Aura Home">
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Pet Aura Emblem" className="w-9 h-9 md:w-11 md:h-11 object-contain" />
            <img src={`${import.meta.env.BASE_URL}pet-aura-wordmark.png`} alt="Pet Aura" className="h-5 md:h-7 w-auto object-contain" />
          </Link>
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-2.5 md:gap-4">
          <Link
            to="/store"
            aria-label="View grooming packages"
            className="lg:hidden relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#FF6B6B] text-white shadow-md hover:bg-[#ff5252] transition-all"
          >
            <CalendarCheck size={18} />
          </Link>

          <Link to="/store" className="hidden lg:flex items-center gap-2.5 px-7 h-12 rounded-2xl text-white font-black text-xs tracking-widest uppercase transition-all bg-[#FF6B6B] hover:bg-[#ff5252] hover:scale-105 shadow-lg no-underline">
            <CalendarCheck size={16} />
            Book Appointment
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center text-[#1A1A1A] shadow-sm"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-black/5 lg:hidden z-[110]"
          >
            <div className="flex flex-col gap-8 text-center">
              {[...navItems, { name: 'Join The Pack', path: '/store' }].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={(e) => {
                    handleNavClick(e, item.path)
                    setMobileMenuOpen(false)
                  }}
                  className="text-2xl font-black text-[#1A1A1A] tracking-tight hover:text-[#FF6B6B] transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
