import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import LogoTicker from './LogoTicker'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col items-center justify-end overflow-hidden pb-32" style={{ backgroundColor: '#0b1001' }}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 flex items-center justify-center"
      >
        <div
          style={{
            backgroundImage: 'url(/Hero%20background.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            width: '1400px',
            height: '100%',
            borderLeft: '0.5px solid rgba(255, 255, 255, 0.2)',
            borderRight: '0.5px solid rgba(255, 255, 255, 0.2)',
          }}
        />
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: '1400px' }}>
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif font-normal text-white mb-6 leading-[1.1] tracking-tight"
            style={{ 
              fontSize: '72px',
              fontFamily: '"Instrument Serif"'
            }}
          >
            {['Your', 'vision', 'drives', 'us,'].map((word, i) => (
              <span key={i} className={`inline-block mr-5 ${word === 'vision' ? 'italic' : ''}`} style={{ willChange: 'transform' }}>
                {word}
              </span>
            ))}
            <br />
            {['our', 'expertise', 'delivers', 'results'].map((word, i) => (
              <span key={i} className={i === 3 ? "inline-block text-brand" : "inline-block mr-5"} style={{ willChange: 'transform' }}>
                {word}
              </span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="h-4"></div>
            <p className="text-gray-200 leading-relaxed max-w-2xl mx-auto" style={{ fontSize: '16px' }}>
              Established in 2021, we are a consulting firm helping partners change the world through expert solutions in technology, media, and telecom.
            </p>
            <div className="h-8"></div>
            <div className="flex justify-center gap-4">
              <Link
                to="/about"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-gray-900 text-sm sm:text-base font-medium hover:bg-gray-100 transition-all duration-200 inline-block"
              >
                Get in touch
              </Link>
              <Link
                to="/services"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-transparent border border-white text-white text-sm sm:text-base font-medium hover:bg-white/10 transition-all duration-200 inline-block"
              >
                View use cases
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Logo Ticker at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pb-8">
        <LogoTicker />
      </div>
    </section>
  )
}
