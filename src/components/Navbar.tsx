import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  
  // Pages with hero sections
  const pagesWithHero = ['/', '/about', '/services', '/careers', '/insights']
  const hasHero = pagesWithHero.includes(location.pathname)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/insights', label: 'Market Insights' },
    { path: '/careers', label: 'Careers' },
  ]

  const isActive = (path: string) => location.pathname === path

  const isOnHero = hasHero && !scrolled
  
  return (
    <>
      <style>{`
        @media (max-width: 767px) {
          .mobile-menu-btn {
            display: flex !important;
            visibility: visible !important;
            opacity: 1 !important;
            position: relative !important;
          }
          .navbar-container {
            max-width: 100% !important;
            width: 100% !important;
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
        }
        @media (min-width: 768px) {
          .mobile-menu-btn {
            display: none !important;
          }
          .navbar-container {
            max-width: 1400px;
            margin: 0 auto;
          }
        }
      `}</style>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isOnHero
            ? 'bg-transparent' 
            : scrolled 
              ? 'bg-white border-b border-gray-200' 
              : 'bg-white/95 backdrop-blur-sm border-b border-gray-200'
        }`}
      >
      <div className="navbar-container w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 w-full gap-2 md:gap-4 min-w-0">
          {/* Logo */}
          <Link to="/" className="flex items-center min-w-0 flex-1 md:flex-none">
            <span className={`text-xl md:text-2xl font-serif lowercase transition-colors font-medium truncate ${
              isOnHero ? 'text-white' : 'text-gray-900'
            }`}>
              griffiths & felix
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 flex-shrink-0 gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors relative ${
                  isActive(link.path)
                    ? isOnHero ? 'text-white' : 'text-brand'
                    : isOnHero 
                      ? 'text-gray-200 hover:text-white' 
                      : 'text-gray-700 hover:text-brand'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                      isOnHero ? 'bg-white' : 'bg-brand'
                    }`}
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            <Link
              to="/#contact"
              className={`ml-4 px-6 py-2 text-sm font-medium transition-colors ${
                isOnHero
                  ? 'bg-white text-gray-900 hover:bg-gray-100'
                  : 'bg-brand text-white hover:bg-brand-dark'
              }`}
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button - Always visible on mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="mobile-menu-btn flex items-center justify-center p-2.5 rounded-md focus:outline-none transition-all relative z-[60] flex-shrink-0"
            style={{
              backgroundColor: isOnHero ? 'rgba(0, 0, 0, 0.5)' : 'rgba(243, 244, 246, 1)',
              color: isOnHero ? '#ffffff' : '#374151',
              minWidth: '44px',
              minHeight: '44px',
            }}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-200"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-3 rounded-md text-base font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-brand bg-brand/10'
                      : 'text-gray-700 hover:text-brand hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/#contact"
                className="block px-4 py-3 bg-brand text-white rounded-md text-base font-medium text-center hover:bg-brand-dark transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </>
  )
}
