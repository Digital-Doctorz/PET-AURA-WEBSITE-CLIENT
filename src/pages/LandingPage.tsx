import ServicesSection from '../components/sections/ServicesSection'
import AboutUsSection from '../components/sections/AboutUsSection'
import TeamSection from '../components/sections/TeamSection'
import ContactSection from '../components/sections/ContactSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import FloatingNav from '../components/ui/floating-nav'
import { HoverFooter } from '../components/ui/hover-footer'
import { useEffect, useRef } from 'react'
import { ArrowRight, Phone } from 'lucide-react'

export default function LandingPage() {
  const leftEyeRef = useRef<HTMLDivElement>(null)
  const rightEyeRef = useRef<HTMLDivElement>(null)
  const leftPupilRef = useRef<HTMLDivElement>(null)
  const rightPupilRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const movePupil = (eye: HTMLElement | null, pupil: HTMLElement | null, offsetX: number, offsetY: number) => {
      if (!eye || !pupil) return
      pupil.style.transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth <= 768) return; // Skip on mobile

      const calcOffset = (eye: HTMLElement | null) => {
        if (!eye) return { x: 0, y: 0 }
        const rect = eye.getBoundingClientRect()
        const eyeX = rect.left + rect.width / 2
        const eyeY = rect.top + rect.height / 2

        const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX)
        const distance = Math.min(
          Math.hypot(e.clientX - eyeX, e.clientY - eyeY) / 15,
          rect.width / 4
        )
        return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance }
      }

      const leftOffset = calcOffset(leftEyeRef.current)
      const rightOffset = calcOffset(rightEyeRef.current)

      movePupil(leftEyeRef.current, leftPupilRef.current, leftOffset.x, leftOffset.y)
      movePupil(rightEyeRef.current, rightPupilRef.current, rightOffset.x, rightOffset.y)
    }

    const handleScroll = () => {
      if (window.innerWidth > 768) return; // Skip on desktop

      const eyeElement = leftEyeRef.current
      if (!eyeElement) return

      const maxMove = eyeElement.getBoundingClientRect().height / 3.5;
      const scrollY = window.scrollY;

      let offsetY = -(scrollY * 0.12);

      offsetY = Math.max(-maxMove, Math.min(maxMove, offsetY));

      movePupil(leftEyeRef.current, leftPupilRef.current, 0, offsetY)
      movePupil(rightEyeRef.current, rightPupilRef.current, 0, offsetY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })

    handleScroll()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#F3F4F6]">
      <FloatingNav />

      <header className="hero">
        <div className="content-lock">
          <img
            src={`${import.meta.env.BASE_URL}hero-section-pic.png`}
            alt="Pet Background"
            className="hero-img"
          />
          <div className="eyes-layer">
            <div ref={leftEyeRef} className="eye left-eye">
              <div ref={leftPupilRef} className="pupil" />
            </div>
            <div ref={rightEyeRef} className="eye right-eye">
              <div ref={rightPupilRef} className="pupil" />
            </div>
          </div>
        </div>

        <div className="hero-content">
          <span className="subtitle">Pet Aura · Bengaluru</span>
          <h1>
            Give Your Pet the <span className="text-[var(--primary)]">Royal</span> Treatment
          </h1>
          <p>
            Expert, stress-free grooming tailored for every breed and size—right at your doorstep or studio.
          </p>
          <div className="hero-buttons">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className="btn btn-primary no-underline flex items-center gap-2"
            >
              See Services
              <ArrowRight size={18} />
            </a>
            <a href="tel:+918618406311" className="btn btn-secondary no-underline">
              <Phone size={17} />
              Call Now
            </a>
          </div>
        </div>

        <div className="hero-blend" />
      </header>

      <main>
        <ServicesSection />
        <AboutUsSection />
        <TeamSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <HoverFooter />
    </div>
  )
}
