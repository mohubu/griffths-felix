import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, LucideIcon } from 'lucide-react'

interface ServiceItem {
  title: string
  description: string
  icon?: LucideIcon
}

interface ServiceAccordionProps {
  title: string
  description?: string
  services: ServiceItem[]
  icon?: LucideIcon
  id: string
}

export default function ServiceAccordion({
  title,
  description,
  services,
  icon: Icon,
  id,
}: ServiceAccordionProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div id={id} className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors text-left"
      >
        <div className="flex items-center space-x-4">
          {Icon && (
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center">
                <Icon className="w-5 h-5 text-brand" />
              </div>
            </div>
          )}
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
            {description && (
              <p className="text-sm text-gray-600 mt-1">{description}</p>
            )}
          </div>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 py-4 border-t border-gray-100 space-y-4">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="pb-4 last:pb-0 border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-start space-x-3">
                    {service.icon && (
                      <div className="flex-shrink-0 mt-1">
                        <service.icon className="w-5 h-5 text-brand" />
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-2">{service.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
