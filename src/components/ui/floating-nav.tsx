import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X } from 'lucide-react'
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
    { name: 'Collections', path: '/store' },
    { name: 'Ingredients', path: '/#ingredients' },
    { name: 'Story', path: '/#story' },
    { name: 'Community', path: '/#community' }
  ]

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-full max-w-[1400px] px-8 transition-all duration-500">
      <div 
        className={`w-full h-16 md:h-20 rounded-2xl md:rounded-3xl flex items-center justify-between px-4 md:px-10 transition-all duration-500 border ${
          scrolled 
            ? 'glass shadow-2xl border-white/20' 
            : 'bg-transparent border-transparent'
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
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="Logo" className="w-8 h-8 md:w-10 md:h-10 object-contain" />
            <span className="text-sm md:text-xl font-black tracking-wider text-[#1A1A1A]">COPET</span>
          </Link>
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-3 md:gap-6">
          <Link to="/store" className="relative group flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-[#1A1A1A] text-white hover:bg-[#FF6B6B] transition-all">
            <ShoppingBag size={18} />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FF6B6B] text-white text-[8px] font-black rounded-full flex items-center justify-center border-2 border-white shadow-lg">0</span>
          </Link>
          
          <Link to="/store" className="hidden lg:flex items-center gap-3 px-8 h-12 rounded-2xl text-white font-black text-xs tracking-widest uppercase transition-all bg-[#FF6B6B] hover:scale-105 shadow-lg no-underline">
            Join The Pack
          </Link>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl bg-white border border-black/5 flex items-center justify-center text-[#1A1A1A] shadow-lg"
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
            className="absolute top-24 left-8 right-8 bg-white/95 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl border border-black/5 lg:hidden z-[110]"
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
