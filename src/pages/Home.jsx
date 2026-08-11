import { useState, useEffect, useRef } from 'react'

import '../App.css'
import './Home.css'
import Navbar from '../components/Navbar'
import IntroAnimation from '../components/IntroAnimation'
import heroVideo from '../assets/hero.mp4'

// Module-scope flag: prevents the intro from replaying during
// client-side navigation or Vite HMR. It resets on a real refresh.
let introConsumed = false

function shouldPlayIntro() {
  if (typeof window === 'undefined') return false
  if (introConsumed) return false

  introConsumed = true

  // Only play the intro on the homepage.
  if (window.location.pathname !== '/') return false

  const nav = performance.getEntriesByType('navigation')[0]

  const type =
    nav?.type ??
    (performance.navigation?.type === 1 ? 'reload' : 'navigate')

  // Play on a real page load or browser refresh.
  // Skip back/forward navigation.
  return type === 'reload' || type === 'navigate'
}

function Home() {
  const [showIntro, setShowIntro] = useState(shouldPlayIntro)

  const heroRef = useRef(null)
  const videoRef = useRef(null)
  const glowRef = useRef(null)

  // Target = where the mouse actually is.
  // Current = the smoothed/eased position we render.
  const target = useRef({ x: 0, y: 0 })
  const current = useRef({ x: 0, y: 0 })
  const rafId = useRef(null)
  const hasMoved = useRef(false)

  useEffect(() => {
    const heroEl = heroRef.current
    if (!heroEl) return

    // Start the glow centered so it doesn't fly in from a corner.
    const rect = heroEl.getBoundingClientRect()
    target.current = { x: rect.width / 2, y: rect.height / 2 }
    current.current = { x: rect.width / 2, y: rect.height / 2 }

    const handleMouseMove = (e) => {
      const r = heroEl.getBoundingClientRect()
      target.current = {
        x: e.clientX - r.left,
        y: e.clientY - r.top,
      }
      hasMoved.current = true
    }

    const handleMouseLeave = () => {
      const r = heroEl.getBoundingClientRect()
      target.current = { x: r.width / 2, y: r.height / 2 }
    }

    const animate = () => {
      // Simple lerp easing for a smooth, slightly delayed follow.
      const ease = 0.08
      current.current.x += (target.current.x - current.current.x) * ease
      current.current.y += (target.current.y - current.current.y) * ease

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`
        glowRef.current.style.opacity = hasMoved.current ? '1' : '0'
      }

      if (videoRef.current) {
        const r = heroEl.getBoundingClientRect()
        const nx = (current.current.x / r.width - 0.5) * 2 // -1 -> 1
        const ny = (current.current.y / r.height - 0.5) * 2 // -1 -> 1
        const maxShift = 14 // px, kept subtle
        videoRef.current.style.transform = `scale(1.08) translate3d(${
          -nx * maxShift
        }px, ${-ny * maxShift}px, 0)`
      }

      rafId.current = requestAnimationFrame(animate)
    }

    rafId.current = requestAnimationFrame(animate)

    heroEl.addEventListener('mousemove', handleMouseMove)
    heroEl.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      heroEl.removeEventListener('mousemove', handleMouseMove)
      heroEl.removeEventListener('mouseleave', handleMouseLeave)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <>
      {showIntro && (
        <IntroAnimation onComplete={() => setShowIntro(false)} />
      )}

      <Navbar />

      {/* =========================
          CINEMATIC HERO
      ========================= */}
      <main id="home" className="interntrust-home" ref={heroRef}>

        {/* Background Video */}
        <video
          ref={videoRef}
          className="interntrust-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* Darkening overlay for legibility */}
        <div className="interntrust-overlay"></div>

        {/* Mouse-follow glow */}
        <div className="interntrust-cursor-glow" ref={glowRef}></div>

        {/* Centered content, overlaid on top of the video */}
        <div className="interntrust-content">

          <h1 className="interntrust-title">InternTrust</h1>

          <p className="interntrust-tagline">
            Verify Internships. Detect Fake. Build Trust.
          </p>

          <a href="#how-it-works" className="interntrust-explore">
            Explore More
            <span className="interntrust-explore-arrow">↓</span>
          </a>

        </div>

      </main>

      {/* =========================
          HOW IT WORKS
      ========================= */}
      <section id="how-it-works" className="section">

        <div className="section-heading">

          <span>HOW IT WORKS</span>

          <h2>
            Stay one step ahead of scams.
          </h2>

          <p>
            Three simple steps to check an internship before
            you decide to apply.
          </p>

        </div>

        <div className="steps">

          <div className="step-card">

            <div className="step-number">
              01
            </div>

            <h3>
              Submit
            </h3>

            <p>
              Paste the internship or job URL, email or offer
              details into InternTrust.
            </p>

          </div>

          <div className="step-card">

            <div className="step-number">
              02
            </div>

            <h3>
              Analyze
            </h3>

            <p>
              Our analysis system checks multiple risk signals
              and suspicious patterns.
            </p>

          </div>

          <div className="step-card">

            <div className="step-number">
              03
            </div>

            <h3>
              Verify
            </h3>

            <p>
              Get a clear risk score and understand whether
              the opportunity looks safe or suspicious.
            </p>

          </div>

        </div>

      </section>

      {/* =========================
          FEATURES
      ========================= */}
      <section
        id="features"
        className="section features-section"
      >

        <div className="section-heading">

          <span>PROTECTION</span>

          <h2>
            Everything you need before you apply.
          </h2>

        </div>

        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">
              ↗
            </div>

            <h3>
              URL Verification
            </h3>

            <p>
              Check suspicious job and internship links before
              opening or submitting your information.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              @
            </div>

            <h3>
              Email Analysis
            </h3>

            <p>
              Analyze recruitment emails for suspicious signals
              and unusual patterns.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              ◈
            </div>

            <h3>
              Risk Detection
            </h3>

            <p>
              Identify potential scam indicators and understand
              the overall risk level.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              ✦
            </div>

            <h3>
              Job Recommendations
            </h3>

            <p>
              Find opportunities that better match your skills
              and career interests.
            </p>

          </div>

        </div>

      </section>

      {/* =========================
          CTA
      ========================= */}
      <section id="about" className="cta-section">

        <div>

          <span>
            READY?
          </span>

          <h2>
            Don't let a fake opportunity
            <br />
            decide your future.
          </h2>

        </div>

        <button className="primary-btn large">
          Start Verification →
        </button>

      </section>

      {/* =========================
          FOOTER
      ========================= */}
      <footer>

        <div className="logo">
          <span>Intern</span>Trust
        </div>

        <p>
          Helping students make safer career decisions.
        </p>

        <span>
          © 2026 InternTrust
        </span>

      </footer>

    </>
  )
}

export default Home