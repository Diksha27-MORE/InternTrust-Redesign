import { useRef, useState, useEffect, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

// Clean outline icons (inline SVG — no external icon package required,
// so there is zero risk of a missing-dependency console error).
const HomeIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5.5 9.5V20a1 1 0 0 0 1 1H10a1 1 0 0 0 1-1v-4.5a1 1 0 0 1 1-1h0a1 1 0 0 1 1 1V20a1 1 0 0 0 1 1h3.5a1 1 0 0 0 1-1V9.5" />
  </svg>
)

const WorkflowIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="6" height="6" rx="1.2" />
    <rect x="15" y="15" width="6" height="6" rx="1.2" />
    <path d="M9 6h6a3 3 0 0 1 3 3v0" />
    <path d="M15 18H9a3 3 0 0 1-3-3v0" />
    <path d="M6 15V9" />
  </svg>
)

const FeaturesIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="8" height="8" rx="1.5" />
    <rect x="13" y="3" width="8" height="8" rx="1.5" />
    <rect x="3" y="13" width="8" height="8" rx="1.5" />
    <path d="M17 13v8M13 17h8" />
  </svg>
)

const AboutIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M4.5 20c1.2-3.6 4.2-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
  </svg>
)

const LoginIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 3v3" />
    <path d="M12 3a9 9 0 1 1-7.5 4" />
    <path d="M12 12v.01" />
  </svg>
)

const NAV_ITEMS = [
  { key: 'home', label: 'Home', Icon: HomeIcon, type: 'route', to: '/' },
  { key: 'how-it-works', label: 'How It Works', Icon: WorkflowIcon, type: 'hash', to: '#how-it-works' },
  { key: 'features', label: 'Features', Icon: FeaturesIcon, type: 'hash', to: '#features' },
  { key: 'about', label: 'About', Icon: AboutIcon, type: 'hash', to: '#about' },
  { key: 'login', label: 'Login', Icon: LoginIcon, type: 'route', to: '/login' },
]

function Navbar() {
  const navigate = useNavigate()
  const containerRef = useRef(null)
  const itemRefs = useRef({})
  const [spotlight, setSpotlight] = useState({ left: 0, width: 0, visible: false })

  const measure = useCallback((key) => {
    const container = containerRef.current
    const el = itemRefs.current[key]
    if (!container || !el) return
    const containerRect = container.getBoundingClientRect()
    const elRect = el.getBoundingClientRect()
    setSpotlight({
      left: elRect.left - containerRect.left,
      width: elRect.width,
      visible: true,
    })
  }, [])

  const handleEnter = (key) => measure(key)
  const handleLeave = () => setSpotlight((s) => ({ ...s, visible: false }))

  // Keep the spotlight aligned on resize (desktop <-> mobile, etc).
  useEffect(() => {
    const onResize = () => setSpotlight((s) => ({ ...s, visible: false }))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleHashNav = (e, hash) => {
    e.preventDefault()
    if (window.location.pathname !== '/') {
      navigate('/')
      // wait for the home route to mount before scrolling
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="interntrust-navbar" ref={containerRef} onMouseLeave={handleLeave}>
      <div
        className="interntrust-nav-glow"
        style={{
          transform: `translateX(${spotlight.left}px)`,
          width: spotlight.width,
          opacity: spotlight.visible ? 1 : 0,
        }}
      />
      <div
        className="interntrust-nav-indicator"
        style={{
          transform: `translateX(${spotlight.left}px)`,
          width: spotlight.width,
          opacity: spotlight.visible ? 1 : 0,
        }}
      />

      {NAV_ITEMS.map(({ key, label, Icon, type, to }) => {
        const content = (
          <>
            <Icon className="interntrust-nav-icon" />
            <span className="interntrust-nav-label">{label}</span>
          </>
        )

        const commonProps = {
          key,
          ref: (el) => { itemRefs.current[key] = el },
          className: 'interntrust-nav-item',
          onMouseEnter: () => handleEnter(key),
          'aria-label': label,
        }

        if (type === 'route') {
          return (
            <Link to={to} {...commonProps}>
              {content}
            </Link>
          )
        }

        return (
          <a href={`/${to}`} onClick={(e) => handleHashNav(e, to)} {...commonProps}>
            {content}
          </a>
        )
      })}
    </nav>
  )
}

export default Navbar