import { useEffect, useRef, useState, lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import Button from '../components/Button'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { animateCounter } from '../utils/counter'
import { getImageUrl } from '../utils/cdn'

// Lazy load heavy components
const WorldMap = lazy(() => import('../components/ui/world-map'))
const BackgroundBoxesDemo = lazy(() => import('../components/ui/background-boxes-demo'))
import {
  BarChart3,
  Users,
  Briefcase,
  TrendingUp,
  X,
  Plus,
} from 'lucide-react'

// Industries Accordion Component
function IndustriesAccordion() {
  const [openIndustry, setOpenIndustry] = useState<string>('technology')

  const industries = [
    {
      id: 'technology',
      name: 'Technology',
      description: 'Expert consulting for software development, digital transformation, and IT infrastructure. We help technology companies scale their operations and optimize their systems.'
    },
    {
      id: 'media',
      name: 'Media & Entertainment',
      description: 'Strategic advisory for content distribution, audience analytics, and digital media platforms. From traditional broadcasting to streaming services, we drive media innovation.'
    },
    {
      id: 'telecom',
      name: 'Telecommunications',
      description: 'Regulatory compliance, network optimization, and market research for telecom operators. Our deep industry expertise helps you navigate complex regulatory environments and optimize service delivery.'
    },
    {
      id: 'government',
      name: 'Government & Public Sector',
      description: 'Policy analysis, program evaluation, and strategic planning for government agencies. We support public sector transformation and evidence-based decision making.'
    },
  ]

  // Image/Visual content for each industry
  const industryVisuals: Record<string, { bg: string; icon: string }> = {
    technology: { bg: 'from-blue-500 to-cyan-500', icon: '💻' },
    media: { bg: 'from-purple-500 to-pink-500', icon: '🎬' },
    telecom: { bg: 'from-green-500 to-emerald-500', icon: '📡' },
    government: { bg: 'from-indigo-500 to-blue-600', icon: '🏛️' },
  }

  return (
    <>
      {/* Left Side - Dynamic Visual */}
      <div className="relative h-[600px] order-2 lg:order-1">
        <motion.div
          key={openIndustry}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className={`w-full h-full bg-gradient-to-br ${industryVisuals[openIndustry]?.bg || 'from-gray-400 to-gray-600'} flex items-center justify-center`}>
            <div className="text-center">
              <div className="text-9xl mb-6">{industryVisuals[openIndustry]?.icon}</div>
              <h3 className="text-4xl font-serif font-semibold text-white">
                {industries.find(i => i.id === openIndustry)?.name}
              </h3>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Side - Accordion */}
      <div className="order-1 lg:order-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <span className="w-3 h-3 bg-brand"></span>
            <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
              Industries
            </span>
          </div>
          <h2 
            className="heading-style-h3 text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-gray-900 leading-tight mb-12"
            style={{ fontSize: '36px' }}
          >
            Built for the real world.<br />Across every industry.
          </h2>

          {/* Accordion */}
          <div className="space-y-0">
            {industries.map((industry) => {
              const isOpen = openIndustry === industry.id
              return (
                <motion.div
                  key={industry.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="border-b border-gray-200"
                >
                  <button
                    onClick={() => setOpenIndustry(isOpen ? '' : industry.id)}
                    className="w-full py-6 flex items-center justify-between text-left hover:opacity-80 transition-opacity"
                  >
                    <h4 className="text-xl font-semibold text-gray-900">{industry.name}</h4>
                    <div className="flex-shrink-0 ml-4">
                      {isOpen ? (
                        <X className="w-6 h-6 text-gray-900 transition-transform duration-300" />
                      ) : (
                        <Plus className="w-6 h-6 text-gray-900 transition-transform duration-300" />
                      )}
                    </div>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? 'auto' : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-600 pb-6 pr-12">
                      {industry.description}
                    </p>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </>
  )
}

export default function Home() {
  const statsRef = useRef<HTMLDivElement>(null)
  const { ref: servicesRef } = useScrollAnimation()

  useEffect(() => {
    if (statsRef.current) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            const statElements = statsRef.current?.querySelectorAll('[data-counter]')
            statElements?.forEach((el) => {
              const target = parseInt(el.getAttribute('data-target') || '0')
              const suffix = el.getAttribute('data-suffix') || ''
              animateCounter(el as HTMLElement, target, 2000, suffix)
            })
          }
        },
        { threshold: 0.5 }
      )

      observer.observe(statsRef.current)

      return () => observer.disconnect()
    }
  }, [])

  // Preload hover images
  useEffect(() => {
    const hoverImageUrl = 'https://res.cloudinary.com/dfbhe27z4/image/upload/v1769503431/Research_and_advisory_hover_hltjhy.png'
    const img = new Image()
    img.src = hoverImageUrl
  }, [])

  const stats = [
    { value: 70, suffix: '%', label: 'Youth Workforce', sublabel: 'Modal age 27 years' },
    { value: 43, suffix: '%', label: 'Women Representation' },
    { value: 5, suffix: '+', label: 'Years of Experience' },
    { value: 15, suffix: '+', label: 'Short-term Projects', sublabel: 'Completed' },
  ]

  const services = [
    {
      icon: BarChart3,
      title: 'Research & Advisory in TMT Industry',
      description: 'Comprehensive research and strategic advisory services for technology, media, and telecom sectors.',
    },
    {
      icon: Users,
      title: 'Market Research Services',
      description: 'Consumer surveys, focus groups, benchmarking, and market segmentation to drive business decisions.',
    },
    {
      icon: Briefcase,
      title: 'Project Management',
      description: 'PPADB recognized project management with Prince2 methodology for infrastructure and development projects.',
    },
    {
      icon: TrendingUp,
      title: 'Specialised Statistical Services',
      description: 'Forecasting, sampling design, and queuing systems optimization for efficient operations.',
    },
  ]

  return (
    <>
      <Helmet>
        <title>Griffiths & Felix | Consulting & Advisory Services | Botswana</title>
        <meta
          name="description"
          content="Griffiths & Felix is a consulting and advisory firm facilitating partners and clients to change the world, one day at a time. Specializing in TMT, market research, and project management."
        />
      </Helmet>

      <Hero />

      {/* Vision Section */}
      <section className="vision_component bg-white flex justify-center">
        <div className="px-4 sm:px-6 lg:px-8" style={{ 
          maxWidth: '1400px', 
          width: '100%',
          borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
          borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
          paddingTop: '200px',
          paddingBottom: '200px',
        }}>
          {/* Top Row */}
          <div className="w-layout-grid vision-top-col grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Right: Tag */}
            <div className="vision_content-right flex items-start justify-start">
              <div className="tag-line-wrp flex items-center space-x-3">
                <span className="tag-square w-3 h-3 bg-brand"></span>
                <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
                  Vision
                </span>
              </div>
            </div>
            {/* Left: Heading */}
            <div className="vision_content-left">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="heading-style-h3 text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-gray-900 leading-tight"
              >
                Empowering Businesses with Expert Solutions
              </motion.h2>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="w-layout-grid vision-bot-2col grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Vision Text */}
            <div 
              className="vision_content-left p-4 text-center h-full flex items-center justify-center"
              style={{ border: '0.5px solid rgb(209, 213, 219)' }}
            >
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="vision-text text-[14px] md:text-xl text-gray-700 leading-relaxed"
              >
                At Griffiths & Felix, we help businesses and organizations navigate complex challenges
                with precision, expertise, and innovation. With a team of seasoned professionals, we
                specialize in research, project management, and advisory services tailored to your needs.
              </motion.p>
            </div>

            {/* Right: Image Placeholder */}
            <div className="vision_image-right">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="vision-image-placeholder relative"
              >
                <div className="aspect-video bg-gradient-to-br from-brand/20 to-brand/10 flex items-center justify-center overflow-hidden">
                  <img 
                    src={getImageUrl('Company vision image.png')}
                    alt="Company Vision"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-gray-50 bg-grid-pattern relative" style={{
        maxWidth: '1400px',
        margin: '0 auto',
        borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
        borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
        '--background': '#f9fafb',
        '--color': 'rgba(0, 0, 0, 0.2)',
        '--color-dark': 'rgba(255, 255, 255, 0.2)',
      } as React.CSSProperties}>
        {/* Top Border */}
        <div 
          style={{
            '--height': '1px',
            '--width': '5px',
            '--fade-stop': '90%',
            '--offset': '200px',
            maxWidth: '1400px',
            left: '50%',
            transform: 'translateX(-50%)',
          } as React.CSSProperties}
          className="absolute h-[var(--height)] w-full bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 dark:bg-[linear-gradient(to_right,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)] top-0"
        />
        <div 
          className="px-4 sm:px-6 lg:px-8 relative" 
          style={{ 
            maxWidth: '1400px', 
            margin: '0 auto',
          } as React.CSSProperties}
        >
          {/* Header Section */}
          <div className="mb-12" style={{ width: '100%' }}>
            {/* Tag */}
            <div className="mb-6">
              <div className="tag-line-wrp flex items-center space-x-3" style={{ marginBottom: '48px' }}>
                <span className="tag-square w-3 h-3 bg-brand"></span>
                <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
                  Our track record
                </span>
              </div>
            </div>
            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-style-h3 text-4xl md:text-4xl lg:text-5xl font-serif font-medium text-gray-900 leading-tight mb-4"
            >
              Trusted by thousands of creators worldwide
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-base text-gray-600 leading-relaxed"
            >
              Our commitment to excellence is reflected in the numbers that define our impact and the diverse talent that drives our success.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" style={{ marginTop: '100px' }}>
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center sm:text-left border-b border-[rgb(227,228,229)] sm:border-b-0 sm:border-l pb-8 sm:pb-0 sm:pl-12"
              >
                <div className="text-4xl md:text-5xl font-bold text-brand mb-2 text-center sm:text-left">
                  <span data-counter data-target={stat.value} data-suffix={stat.suffix} style={{ fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif', fontWeight: 500 }}>
                    0{stat.suffix}
                  </span>
                </div>
                <div className="text-lg font-medium text-gray-400 mb-1 text-center sm:text-left">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
        {/* Bottom Border */}
        <div 
          style={{
            '--height': '1px',
            '--width': '5px',
            '--fade-stop': '90%',
            '--offset': '200px',
            maxWidth: '1400px',
            left: '50%',
            transform: 'translateX(-50%)',
          } as React.CSSProperties}
          className="absolute h-[var(--height)] w-full bg-[linear-gradient(to_right,var(--color),var(--color)_50%,transparent_0,transparent)] [background-size:var(--width)_var(--height)] [mask:linear-gradient(to_left,var(--background)_var(--fade-stop),transparent),_linear-gradient(to_right,var(--background)_var(--fade-stop),transparent),_linear-gradient(black,black)] [mask-composite:exclude] z-30 dark:bg-[linear-gradient(to_right,var(--color-dark),var(--color-dark)_50%,transparent_0,transparent)] bottom-0"
        />
      </section>

      {/* Services Preview */}
      <section 
        ref={servicesRef} 
        className="bg-white relative"
        style={{
          fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
          fontWeight: 300,
          backgroundColor: 'unset',
          background: 'unset',
        }}
      >
        <div 
          className="px-4 sm:px-6 lg:px-8 relative" 
          style={{ 
            maxWidth: '1400px', 
            margin: '0 auto',
            paddingTop: '200px',
            paddingBottom: '200px',
            borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
            borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
            '--background': '#ffffff',
            '--color': 'rgba(0, 0, 0, 0.2)',
            '--color-dark': 'rgba(255, 255, 255, 0.2)',
          } as React.CSSProperties}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <div className="tag-line-wrp flex items-center justify-center space-x-3 mb-12">
              <span className="tag-square w-3 h-3 bg-brand"></span>
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
                Services
              </span>
            </div>
            <h2 className="heading-style-h3 text-4xl md:text-5xl lg:text-6xl xl:text-5xl font-serif font-medium text-gray-900 leading-tight mb-12">What We Do To Help Your Business Succeed</h2>
          </motion.div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-10 auto-rows-[400px]" style={{ height: 'fit-content' }}>
            {/* First card - spans 4 columns */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="md:col-span-4 md:row-span-1"
            >
              <div className="relative bg-white cursor-pointer h-full overflow-hidden bento-card-hover">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent" />
                
                {/* Content - Horizontal Layout */}
                <div 
                  className="relative h-full flex flex-col items-start justify-start px-8 gap-8" 
                  style={{ 
                    height: '400px', 
                    paddingTop: '32px', 
                    paddingBottom: '32px',
                    borderWidth: '0px',
                    borderColor: 'rgba(0, 0, 0, 0)',
                    borderStyle: 'none',
                    borderImage: 'none',
                    backgroundColor: '#f9fafb',
                  }}
                >
                  {/* Text Content - Left Side */}
                  <div className="flex-1 flex flex-col" style={{ height: '100%', justifyContent: 'flex-end', alignItems: 'flex-start' }}>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{services[0].title}</h3>
                    <p className="text-gray-600 text-base" style={{ fontSize: '14px' }}>{services[0].description}</p>
                  </div>
                  
                  {/* Image/Icon Space - Right Side */}
                  <div className="flex-shrink-0 relative" style={{ width: '100%', height: '100%', backgroundColor: '#f9fafb' }}>
                    <img 
                      src="https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501092/Research_and_advisory_rest_j88aaw.png"
                      alt="Research & Advisory in TMT Industry"
                      className="object-cover bento-image-rest"
                      style={{ width: '100%', height: '100%', borderRadius: '0px', position: 'absolute', top: 0, left: 0, transition: 'opacity 0.3s ease-in-out' }}
                    />
                    <img 
                      src="https://res.cloudinary.com/dfbhe27z4/image/upload/v1769503431/Research_and_advisory_hover_hltjhy.png"
                      alt="Research & Advisory in TMT Industry"
                      className="object-cover bento-image-hover"
                      style={{ width: '100%', height: '100%', borderRadius: '0px', position: 'absolute', top: 0, left: 0, opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                      loading="eager"
                      onError={(e) => {
                        console.error('Hover image failed to load');
                        // If hover image fails, prevent hiding the rest image
                        const hoverImg = e.target as HTMLImageElement;
                        hoverImg.style.display = 'none';
                        const restImg = hoverImg.previousElementSibling as HTMLImageElement;
                        if (restImg && restImg.classList.contains('bento-image-rest')) {
                          restImg.style.opacity = '1';
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Second card - spans 2 columns */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 md:row-span-1"
            >
              <div className="relative bg-white cursor-pointer h-full overflow-hidden bento-card-hover">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent" />
                
                {/* Content */}
                <div 
                  className="relative h-full flex flex-col p-8"
                  style={{
                    borderWidth: '0px',
                    borderColor: 'rgba(0, 0, 0, 0)',
                    borderStyle: 'none',
                    borderImage: 'none',
                    backgroundColor: '#f9fafb',
                  }}
                >
                  {/* Image Space */}
                  <div className="flex-1 flex items-center justify-center mb-6 relative">
                    <img 
                      src="https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501074/Market_research_rest_onsgaa.png"
                      alt="Market Research Services"
                      className="object-cover bento-image-rest"
                      style={{ width: '100%', height: '100%', maxHeight: '200px', borderRadius: '0px', position: 'absolute', top: 0, left: 0, transition: 'opacity 0.3s ease-in-out' }}
                      loading="lazy"
                    />
                    <img 
                      src="https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501115/Market_research_hover_g3yupa.png"
                      alt="Market Research Services"
                      className="object-cover bento-image-hover"
                      style={{ width: '100%', height: '100%', maxHeight: '200px', borderRadius: '0px', position: 'absolute', top: 0, left: 0, opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                      loading="eager"
                      onError={(e) => {
                        console.error('Hover image failed to load');
                        // If hover image fails, prevent hiding the rest image
                        const hoverImg = e.target as HTMLImageElement;
                        hoverImg.style.display = 'none';
                        const restImg = hoverImg.previousElementSibling as HTMLImageElement;
                        if (restImg && restImg.classList.contains('bento-image-rest')) {
                          restImg.style.opacity = '1';
                        }
                      }}
                    />
                  </div>
                  
                  {/* Text Content */}
                  <div className="text-left">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{services[1].title}</h3>
                    <p className="text-gray-600 text-sm">{services[1].description}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Third card - spans 2 columns */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-2 md:row-span-1"
            >
              <div className="relative bg-white cursor-pointer h-full overflow-hidden bento-card-hover">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-transparent" />
                
                {/* Content */}
                <div 
                  className="relative h-full flex flex-col px-6 py-8"
                  style={{
                    borderWidth: '0px',
                    borderColor: 'rgba(0, 0, 0, 0)',
                    borderStyle: 'none',
                    borderImage: 'none',
                    backgroundColor: '#f9fafb',
                  }}
                >
                  {/* Image Space */}
                  <div className="flex-1 flex items-center justify-center mb-6 relative">
                    <img 
                      src="https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501078/Project_management_rest_wndc0k.png"
                      alt="Project Management"
                      className="object-cover bento-image-rest"
                      style={{ width: '100%', height: '100%', maxHeight: '200px', borderRadius: '0px', position: 'absolute', top: 0, left: 0, transition: 'opacity 0.3s ease-in-out' }}
                      loading="lazy"
                    />
                    <img 
                      src="https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501090/Project_management_hover_ftnt14.png"
                      alt="Project Management"
                      className="object-cover bento-image-hover"
                      style={{ width: '100%', height: '100%', maxHeight: '200px', borderRadius: '0px', position: 'absolute', top: 0, left: 0, opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                      loading="eager"
                      onError={(e) => {
                        console.error('Hover image failed to load');
                        // If hover image fails, prevent hiding the rest image
                        const hoverImg = e.target as HTMLImageElement;
                        hoverImg.style.display = 'none';
                        const restImg = hoverImg.previousElementSibling as HTMLImageElement;
                        if (restImg && restImg.classList.contains('bento-image-rest')) {
                          restImg.style.opacity = '1';
                        }
                      }}
                    />
                  </div>
                  
                  {/* Text Content */}
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{ textAlign: 'left' }}>{services[2].title}</h3>
                    <p className="text-gray-600 text-sm" style={{ textAlign: 'left' }}>{services[2].description}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Fourth card - spans 4 columns */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-4 md:row-span-1"
            >
              <div className="relative bg-white cursor-pointer h-full overflow-hidden bento-card-hover">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-transparent" />
                
                {/* Content - Horizontal Layout */}
                <div 
                  className="relative h-full flex flex-col items-start justify-start p-8 gap-8"
                  style={{
                    borderWidth: '0px',
                    borderColor: 'rgba(0, 0, 0, 0)',
                    borderStyle: 'none',
                    borderImage: 'none',
                    backgroundColor: '#f9fafb',
                  }}
                >
                  {/* Text Content - Left Side */}
                  <div className="flex-1 flex flex-col justify-end items-start h-full">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">{services[3].title}</h3>
                    <p className="text-gray-600 text-base">{services[3].description}</p>
                  </div>
                  
                  {/* Image Space - Right Side */}
                  <div className="flex-shrink-0 relative" style={{ width: '100%', height: '100%' }}>
                    <img 
                      src="https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501087/Statistics_rest_b74tlu.png"
                      alt="Specialised Statistical Services"
                      className="object-cover bento-image-rest"
                      style={{ width: '100%', height: '100%', borderRadius: '0px', transition: 'opacity 0.3s ease-in-out' }}
                      loading="lazy"
                    />
                    <img 
                      src="https://res.cloudinary.com/dfbhe27z4/image/upload/v1769501088/Statistics_hover_yfnmjo.png"
                      alt="Specialised Statistical Services"
                      className="object-cover bento-image-hover"
                      style={{ width: '100%', height: '100%', borderRadius: '0px', position: 'absolute', top: 0, left: 0, opacity: 0, transition: 'opacity 0.3s ease-in-out' }}
                      loading="eager"
                      onError={(e) => {
                        console.error('Hover image failed to load');
                        const hoverImg = e.target as HTMLImageElement;
                        hoverImg.style.display = 'none';
                        const restImg = hoverImg.previousElementSibling as HTMLImageElement;
                        if (restImg && restImg.classList.contains('bento-image-rest')) {
                          restImg.style.opacity = '1';
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Recent Activity Section */}
      <section className="bg-white">
        <div 
          className="px-4 sm:px-6 lg:px-8 relative" 
          style={{ 
            maxWidth: '1400px', 
            margin: '0 auto',
            paddingTop: '200px',
            paddingBottom: '200px',
            borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
            borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
          } as React.CSSProperties}
        >
          {/* Header Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <span className="w-3 h-3 bg-brand"></span>
                <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
                  Recent Activity
                </span>
              </div>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-style-h3 text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-gray-900 leading-tight mb-4"
            >
              Latest Updates & Insights
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-base text-gray-600 leading-relaxed"
            >
              Stay informed with our latest projects, insights, and industry developments.
            </motion.p>
          </div>

          {/* Activity Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {/* Placeholder activity items - replace with actual data */}
            {[1, 2, 3].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 p-6 border border-gray-200 hover:border-brand/30 transition-colors"
              >
                <div className="text-sm text-gray-500 mb-2">Recent Update</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Activity Title</h3>
                <p className="text-gray-600 text-sm">Brief description of the recent activity or update.</p>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center">
            <Button to="/insights" variant="primary">
              View All
            </Button>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="bg-white">
        <div className="px-4 sm:px-6 lg:px-8" style={{ 
          maxWidth: '1400px', 
          margin: '0 auto',
          borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
          borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
          paddingTop: '200px',
          paddingBottom: '200px',
        }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-6 bg-gray-50">
            <IndustriesAccordion />
          </div>
        </div>
      </section>

      {/* Global Network Section */}
      <section className="bg-white">
        <div 
          className="max-w-[1400px] w-full mx-auto px-4 md:px-8 lg:px-0 pt-20 md:pt-32 lg:pt-[200px] pb-20 md:pb-32 lg:pb-[200px]"
          style={{ 
            borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
            borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
          }}
        >
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="heading-style-h3 text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-gray-900 leading-tight mb-12"
              style={{
                paddingBottom: '24px',
                fontFamily: '"Instrument Serif"',
                fontSize: '36px',
                lineHeight: '120%'
              }}
            >
              We collaborate across 6 countries:<br />
              Botswana, Zambia, Kenya, Nigeria, UK, USA
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-5xl mx-auto px-4 md:px-0 w-full"
          >
            <Suspense fallback={<div className="h-[400px] flex items-center justify-center"><div className="text-gray-400">Loading map...</div></div>}>
              <WorldMap
                dots={[
                  {
                    start: { lat: -24.6282, lng: 25.9231 }, // Botswana (Gaborone)
                    end: { lat: -15.4167, lng: 28.2833 }, // Zambia (Lusaka)
                  },
                  {
                    start: { lat: -24.6282, lng: 25.9231 }, // Botswana (Gaborone)
                    end: { lat: -1.2921, lng: 36.8219 }, // Kenya (Nairobi)
                  },
                  {
                    start: { lat: -1.2921, lng: 36.8219 }, // Kenya (Nairobi)
                    end: { lat: 9.0765, lng: 7.3986 }, // Nigeria (Abuja)
                  },
                  {
                    start: { lat: 9.0765, lng: 7.3986 }, // Nigeria (Abuja)
                    end: { lat: 51.5074, lng: -0.1278 }, // UK (London)
                  },
                  {
                    start: { lat: 51.5074, lng: -0.1278 }, // UK (London)
                    end: { lat: 38.9072, lng: -77.0369 }, // USA (Washington DC)
                  },
                  {
                    start: { lat: -24.6282, lng: 25.9231 }, // Botswana (Gaborone)
                    end: { lat: 51.5074, lng: -0.1278 }, // UK (London)
                  },
                ]}
              />
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* Background Boxes Section */}
      <section className="bg-white">
        <div style={{
          maxWidth: '1400px',
          width: '100%',
          margin: '0 auto',
          borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
          borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
          paddingLeft: '0px',
          paddingRight: '0px',
          paddingBottom: '200px',
        }}>
          <Suspense fallback={<div className="h-[200px] flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>}>
            <BackgroundBoxesDemo />
          </Suspense>
        </div>
      </section>
    </>
  )
}
