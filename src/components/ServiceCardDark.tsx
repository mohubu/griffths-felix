import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LucideIcon, ChevronDown } from 'lucide-react'

interface ServiceItem {
  title: string
  description: string
  icon?: LucideIcon
}

interface ServiceCardDarkProps {
  title: string
  description: string
  focus: string
  format: string
  price?: string
  services: ServiceItem[]
  whyItMatters: string
  icon?: LucideIcon
  gradientColor?: string
}

function ServiceAccordionItem({ service, index }: { service: ServiceItem; index: number }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="bg-[rgba(48,48,48,0.3)] rounded-none overflow-hidden flex flex-col"
      style={{
        borderTop: '0.5px solid rgba(255, 255, 255, 0.2)',
        borderLeft: '0.5px solid rgba(255, 255, 255, 0.2)',
        borderRight: '0.5px solid rgba(255, 255, 255, 0.2)',
        borderBottom: '0.5px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-6 flex flex-col items-start justify-start min-h-[140px] text-left w-full bg-[rgba(58,58,58,0.1)] hover:bg-[rgba(58,58,58,0.5)] transition-colors cursor-pointer"
      >
        <div className="flex items-start justify-between w-full mb-3">
          {service.icon && (
            <div>
              <service.icon 
                className="h-8 w-8" 
                style={{
                  color: 'rgb(184, 239, 67)',
                }}
              />
            </div>
          )}
          <ChevronDown
            className={`w-5 h-5 text-white/40 transition-transform duration-200 flex-shrink-0 ${
              isOpen ? 'transform rotate-180' : ''
            }`}
            style={{
              color: 'rgb(184, 239, 67)',
            }}
          />
        </div>
        <span className="text-white/60 font-medium font-sans text-sm leading-relaxed">
          {service.title}
        </span>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-0">
              <p className="text-white/60 font-sans text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function ServiceCardDark({
  title,
  description,
  focus: _focus,
  format: _format,
  price: _price,
  services,
  whyItMatters,
  icon: _Icon,
  gradientColor: _gradientColor = 'rgb(184, 239, 67)',
}: ServiceCardDarkProps) {
  return (
    <div 
      className="w-full py-16 max-w-[1400px] mx-auto"
      style={{ 
        borderTop: '0.5px solid rgba(255, 255, 255, 0.2)',
        borderLeft: '0.5px solid rgba(255, 255, 255, 0.2)',
        borderRight: '0.5px solid rgba(255, 255, 255, 0.2)',
        backgroundColor: 'rgba(11, 15, 3, 1)'
      }}
    >
      <div 
        className="w-[90%] md:w-[80%] mx-auto p-8 md:p-12 relative overflow-hidden"
        style={{
          borderTop: '0.5px solid rgba(255, 255, 255, 0.2)',
          borderLeft: '0.5px solid rgba(255, 255, 255, 0.2)',
          borderRight: '0.5px solid rgba(255, 255, 255, 0.2)',
          borderBottom: '0.5px solid rgba(255, 255, 255, 0.2)',
          color: 'rgba(76, 93, 39, 1)',
          background: 'linear-gradient(9deg, rgba(28, 28, 28, 0) 0%, rgba(0, 0, 0, 0.3) 100%)',
        }}
      >
        {/* Gradient Overlay */}
        <div
          className="hidden md:block absolute top-0 right-0 w-1/2 h-1/2 rounded-full"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(184, 239, 67, 1) 0%, rgba(184, 239, 67, 0.3) 0%, rgba(0, 0, 0, 0) 45%)',
            transform: 'translate(25%, -25%)',
            zIndex: 0,
          }}
        />

        {/* Header Section */}
        <div className="relative z-10 mb-12">
          <h2 className="text-3xl md:text-4xl font-medium font-serif text-white mb-4">
            {title.split('\n').map((line, i) => (
              <span key={i}>
                {line}
                {i < title.split('\n').length - 1 && <br />}
              </span>
            ))}
          </h2>
          <p className="text-base text-white/60 font-sans">
            {description}
          </p>
        </div>

        {/* What You'll Learn Section */}
        <div className="relative z-10 mb-12">
          <h3 className="text-2xl md:text-3xl font-medium text-white font-serif mb-4">
            Our Service Offerings
          </h3>
          <p className="text-base text-white/60 font-sans mb-8">
            Our comprehensive service offerings cover all aspects of {title.split('\n')[0].toLowerCase()}, 
            providing you with the expertise and insights needed to succeed.
          </p>
          <div className="flex flex-col gap-4">
            {services.map((service, index) => (
              <ServiceAccordionItem
                key={index}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Why It Matters Section */}
        <div className="relative z-10">
          <h3 className="text-2xl md:text-3xl font-medium text-white font-serif mb-4">
            Why It Matters
          </h3>
          <p className="text-base text-white/60 font-sans">
            {whyItMatters}
          </p>
        </div>
      </div>
    </div>
  )
}
