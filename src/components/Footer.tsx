import { Link } from 'react-router-dom'
import { Facebook, Linkedin, Twitter } from 'lucide-react'
import { getBackgroundImageUrl } from '../utils/cdn'

export default function Footer() {
  return (
    <footer className="relative flex min-h-[60vh] w-full flex-col items-center justify-center overflow-hidden" style={{ backgroundColor: '#0b1001' }}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div
          style={{
            backgroundImage: 'url(https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501016/Hero_background_umzqw2.png)',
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
      
      {/* Footer Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: '1400px', paddingTop: '100px', paddingBottom: '48px' }}>
        {/* CTA Section */}
        <div className="mb-16">
          <p className="text-sm font-semibold text-white/80 uppercase tracking-wider mb-4">GET STARTED</p>
          <h2 className="text-4xl md:text-4xl lg:text-5xl font-serif font-medium text-white leading-tight mb-6">
            Changing the world,<br />one day at a time.
          </h2>
          <p className="text-gray-200 leading-relaxed max-w-2xl mb-8" style={{ fontSize: '16px' }}>
            Griffiths & Felix delivers expert consulting solutions that drive transformation across technology, media, and telecommunications sectors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/about"
              className="px-8 py-4 bg-white text-gray-900 text-base font-medium hover:bg-gray-100 transition-all duration-200 inline-block text-center"
            >
              Get in touch
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 bg-transparent border border-white text-white text-base font-medium hover:bg-white/10 transition-all duration-200 inline-block"
            >
              About us
            </Link>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="pt-12 mb-12">
          <div className="flex flex-col md:flex-row items-center w-full gap-4">
            {/* Pages Title on Left */}
            <h4 className="text-white font-semibold whitespace-nowrap">Pages</h4>
            
            {/* Horizontal Line */}
            <div className="hidden md:block h-px bg-white/20 flex-1"></div>
            
            {/* Page Links on Right */}
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-gray-300 hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-gray-300 hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col items-center gap-4">
              <h3 className="text-white font-medium font-serif" style={{ fontSize: '32px' }}>griffiths & felix</h3>
              <p className="text-sm text-gray-300">
                {new Date().getFullYear()}. All Rights Reserved
              </p>
            </div>
            <div className="flex space-x-6">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
