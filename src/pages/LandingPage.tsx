import WhyCopetSection from '../components/sections/WhyCopetSection'
import StorytellingSection from '../components/sections/StorytellingSection'
import CollectionSection from '../components/sections/CollectionSection'
import IngredientsSection from '../components/sections/IngredientsSection'
import WallOfLoveSection from '../components/sections/WallOfLoveSection'
import FloatingNav from '../components/ui/floating-nav'
import { HoverFooter } from '../components/ui/hover-footer'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play } from 'lucide-react'

export default function LandingPage() {
  const leftEyeRef = useRef<HTMLDivElement>(null)
  const rightEyeRef = useRef<HTMLDivElement>(null)
  const leftPupilRef = useRef<HTMLDivElement>(null)
  const rightPupilRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const movePupil = (eye: HTMLElement | null, pupil: HTMLElement | null) => {
        if (!eye || !pupil) return
        
        const rect = eye.getBoundingClientRect()
        const eyeX = rect.left + rect.width / 2
        const eyeY = rect.top + rect.height / 2
        
        const angle = Math.atan2(e.clientY - eyeY, e.clientX - eyeX)
        const distance = Math.min(
          Math.hypot(e.clientX - eyeX, e.clientY - eyeY) / 15,
          rect.width / 4
        )
        
        const x = Math.cos(angle) * distance
        const y = Math.sin(angle) * distance
        
        pupil.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
      }

      movePupil(leftEyeRef.current, leftPupilRef.current)
      movePupil(rightEyeRef.current, rightPupilRef.current)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-[var(--beige)]">
      <FloatingNav />
      
      <header className="hero">
        <div className="content-lock">
          <img 
            src="/hero-section-pic.png" 
            alt="Animal Background" 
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
          <span className="subtitle">A MORE NATURAL WAY TO NURTURE</span>
          <h1>
            YOUR JOURNEY<br />
            <span className="text-[var(--primary)]">STARTS HERE</span>
          </h1>
          <p>
            Join our sanctuary of premium organic pet supplies and a community 
            dedicated to the holistic well-being of your companions.
          </p>
          <div className="hero-buttons">
            <Link to="/store" className="btn btn-primary no-underline flex items-center gap-2">
              Shop Collection
              <ArrowRight size={20} />
            </Link>
            <button className="btn btn-secondary">
              <Play size={20} fill="currentColor" />
              Watch Story
            </button>
          </div>
        </div>
        
        <div className="hero-blend" />
      </header>


      <main>
        <WhyCopetSection />
        <StorytellingSection />
        <CollectionSection />
        <IngredientsSection />
        <WallOfLoveSection />
      </main>

      <HoverFooter />
    </div>
  )
}
