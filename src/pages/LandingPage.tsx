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

      // Max pixels the pupil can move vertically inside the eye
      const maxMove = eyeElement.getBoundingClientRect().height / 3.5;
      const scrollY = window.scrollY;

      // When the user scrolls down (scrollY increases), the page content moves UP.
      // If we want the dog to "watch" the content scrolling by, the eyes should roll UP.
      // E.g., offsetY becomes negative.
      let offsetY = -(scrollY * 0.12);
      
      // Clamp the movement to stay within the eyeball
      offsetY = Math.max(-maxMove, Math.min(maxMove, offsetY));
      
      movePupil(leftEyeRef.current, leftPupilRef.current, 0, offsetY)
      movePupil(rightEyeRef.current, rightPupilRef.current, 0, offsetY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    handleScroll() // Init for mobile on load
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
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
