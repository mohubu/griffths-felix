import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Target, TrendingUp, Shield } from 'lucide-react'
import { TextGenerateEffect } from '../components/ui/text-generate-effect'
import { getBackgroundImageUrl } from '../utils/cdn'

interface TeamMemberData {
  id: string
  name: string
  title: string
  bio: string
  image: string
  linkedIn?: string
  slug: string
}

const teamMembers: TeamMemberData[] = [
  {
    id: '1',
    name: 'Noble Katse',
    title: 'Chief Consultant',
    bio: 'Founder of Griffiths & Felix, established in March 2021. Leading the firm with a vision to facilitate partners and clients to change the world, one day at a time.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces',
    slug: 'noble-katse',
  },
  {
    id: '2',
    name: 'Nonofo Godwin Kgaodi',
    title: 'Snr Consultant',
    bio: 'Expert in project management with extensive experience in infrastructure rollout and technology implementation.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=faces',
    slug: 'nonofo-kgaodi',
  },
  {
    id: '3',
    name: 'Kesaobaka Itseng',
    title: 'Team Leader',
    bio: 'Leading research initiatives and business development strategies to drive growth and innovation.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=faces',
    slug: 'kesaobaka-itseng',
  },
  {
    id: '4',
    name: 'Obonye Rankaga',
    title: 'Consultant',
    bio: 'Specializing in market research and business development to support client growth objectives.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=faces',
    slug: 'obonye-rankaga',
  },
  {
    id: '5',
    name: 'Kesego Shambi',
    title: 'Consultant',
    bio: 'Supporting Research & Business Development efforts with expertise in data analysis and market insights.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=faces',
    slug: 'kesego-shambi',
  },
  {
    id: '6',
    name: 'Disang Thato Disang',
    title: 'Consultant',
    bio: 'Expert in project management methodologies and technology solutions implementation.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces',
    slug: 'disang-disang',
  },
]

const values = [
  {
    icon: Target,
    title: 'Commitment',
    description: 'Our leadership leads by example and lives the values of commitment, consistency and credibility, every day of their lives.',
  },
  {
    icon: TrendingUp,
    title: 'Consistency',
    description: 'Excellence in every interaction, maintaining high standards across all our service delivery.',
  },
  {
    icon: Shield,
    title: 'Credibility',
    description: 'Built on trust and expertise, anchored on self-discipline and respect for people.',
  },
]

function TeamSection({ teamMembers }: { teamMembers: TeamMemberData[] }) {
  const [activeIndex, setActiveIndex] = useState(4) // Start with Kesego Shambi (index 4)
  const [progressWidth, setProgressWidth] = useState(0)

  const activeMember = teamMembers[activeIndex]

  useEffect(() => {
    // Reset and animate progress bar
    setProgressWidth(0)
    const timer = setTimeout(() => {
      setProgressWidth(100)
    }, 50)
    return () => clearTimeout(timer)
  }, [activeIndex])

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % teamMembers.length)
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length)
  }

  const handleMemberClick = (index: number) => {
    setActiveIndex(index)
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 
          className="text-5xl font-normal text-gray-900 mb-4"
          style={{ fontFamily: '"Instrument Serif"' }}
        >Our Team</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          We pride ourselves in our strong work ethic, relevant work experience and academic
          backgrounds which drive us to excel in our service delivery. Our leadership leads by
          example and lives the values of commitment, consistency and credibility, every day of
          their lives.
        </p>
      </motion.div>

      <div 
        className="team-layout border-t border-b border-dotted border-gray-300" 
        data-cursor-element-id="cursor-el-1" 
        style={{ width: '100%', paddingLeft: '32px', paddingRight: '32px', marginTop: '24px', marginBottom: '24px', paddingTop: '32px', paddingBottom: '32px' }}
      >
          {/* Left: Featured Profile Card */}
          <div className="team-featured-card pt-8 pr-8 pl-8">
            <div className="team-featured-content" key={activeMember.id}>
              <div className="team-featured-header flex items-start gap-6 mb-6">
                <div className="team-featured-photo flex-shrink-0">
                  <img
                    src={activeMember.image}
                    alt={activeMember.name}
                    loading="lazy"
                    className="w-24 h-24 rounded-full object-cover"
                  />
                </div>
                <div className="team-featured-name-role flex-1">
                  <h3 className="team-featured-name text-2xl font-semibold text-gray-900 mb-1">
                    {activeMember.name}
                  </h3>
                  <p className="team-featured-role text-gray-600">{activeMember.title}</p>
                </div>
              </div>
              <div className="team-featured-bio-section">
                <p className="team-featured-bio text-gray-700 leading-relaxed">
                  {activeMember.bio}
                </p>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="team-nav-arrows flex items-center justify-between mt-8 pt-8">
              {activeMember.linkedIn ? (
                <a
                  href={activeMember.linkedIn}
                  className="team-featured-linkedin text-gray-600 hover:text-brand transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${activeMember.name} LinkedIn`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                  </svg>
                </a>
              ) : (
                <div></div>
              )}
              <div className="team-nav-buttons flex gap-2">
                <button
                  className="team-nav-btn team-nav-prev p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-900"
                  onClick={handlePrev}
                  aria-label="Previous team member"
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </button>
                <button
                  className="team-nav-btn team-nav-next p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-600 hover:text-gray-900"
                  onClick={handleNext}
                  aria-label="Next team member"
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Team Grid */}
          <div className="team-grid-wrapper">
            <div role="list" className="team-tab-col-list">
              {teamMembers.map((member, index) => {
                const isActive = index === activeIndex
                return (
                  <div
                    key={member.id}
                    role="listitem"
                    className={`team-tab-item ${isActive ? 'active' : ''}`}
                    data-index={index}
                    onClick={() => handleMemberClick(index)}
                  >
                    <div className="item-tab">
                      <div className="team-tab-content">
                        <div className="team-tab-img-wrp">
                          <img
                            src={member.image}
                            alt={member.name}
                            loading="lazy"
                            className="image-100"
                          />
                        </div>
                        <div className="team-tab-name-wrp">
                          <div
                            className="team-tab-name"
                            style={isActive ? { color: 'rgb(0, 0, 0)' } : {}}
                          >
                            {member.name}
                          </div>
                          <div className="team-tab-role">{member.title}</div>
                        </div>
                      </div>
                      <div className="team-tab-line-wrp">
                        <div className="progress-bg-line"></div>
                        <div
                          className="progress-line"
                          style={{
                            width: isActive ? `${progressWidth}%` : '0%',
                            transition: isActive
                              ? 'width 10000ms linear'
                              : 'none',
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="team-join-link mt-8">
              <Link
                to="/careers"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white rounded-none hover:bg-brand-dark transition-colors font-medium"
              >
                <div>Join our team</div>
                <div className="w-4 h-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="100%"
                    height="100%"
                    viewBox="0 0 8 8"
                    fill="none"
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden="true"
                    role="img"
                  >
                    <path
                      opacity="0.7"
                      d="M7.5 1C7.5 0.723857 7.27614 0.5 7 0.5L2.5 0.5C2.22386 0.5 2 0.723857 2 1C2 1.27614 2.22386 1.5 2.5 1.5H6.5V5.5C6.5 5.77614 6.72386 6 7 6C7.27614 6 7.5 5.77614 7.5 5.5L7.5 1ZM1.35355 7.35355L7.35355 1.35355L6.64645 0.646446L0.646447 6.64645L1.35355 7.35355Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </div>
    </>
  )
}

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Griffiths & Felix</title>
        <meta
          name="description"
          content="Learn about Griffiths & Felix, a consulting firm founded in March 2021 by Noble Katse, based in Gaborone, Botswana. Our team of experts is committed to changing the world, one day at a time."
        />
      </Helmet>

      {/* Page Hero */}
      <section 
        className="relative flex min-h-[70vh] w-full flex-col items-center justify-center overflow-hidden pt-20" 
        style={{ 
          backgroundImage: 'url(https://res.cloudinary.com/dfbhe27z4/image/upload/v1769500874/About_hero_jltpa8.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end min-h-[60vh] py-20">
            {/* Left Side - Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <h1 
                className="font-serif font-normal text-white leading-[1.1] tracking-tight mb-0"
                style={{
                  fontFamily: '"Instrument Serif"',
                  fontSize: '72px',
                }}
              >
                <span className="block mb-2">
                  Who we are and
                </span>
                <span className="block">
                  what we stand for
                </span>
              </h1>
            </motion.div>

            {/* Right Side - Content Box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-right ml-auto"
            >
              <div className="flex items-center justify-end space-x-3 mb-6">
                <div className="w-3 h-3 bg-white"></div>
                <span className="text-white text-sm font-semibold uppercase tracking-wider">
                  About
                </span>
              </div>
              <p className="text-gray-300 leading-relaxed text-base md:text-lg max-w-md ml-auto">
                Griffiths & Felix exists to help teams spend less time on repetitive work and more time on what actually moves the business forward. Founded in March 2021, we facilitate our partners and clients to change the world, one day at a time.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white">
        <div 
          className="mx-auto px-4 sm:px-6 lg:px-8"
          style={{ 
            maxWidth: '1400px',
            paddingTop: '200px',
            paddingBottom: '200px',
            borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
            borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ outline: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}
          >
            {/* Pre-Heading */}
            <div 
              style={{ 
                outline: 'none', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'flex-start', 
                flexShrink: 0,
                marginBottom: '24px'
              }}
            >
              <p style={{ textAlign: 'left', fontSize: '14px', fontWeight: 500, color: '#6b7280', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Our Story
              </p>
            </div>
            
            {/* Text */}
            <div 
              style={{ 
                outline: 'none', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'flex-start', 
                flexShrink: 0 
              }}
            >
              <div style={{ fontSize: '28px', lineHeight: '1.2', fontWeight: 400 }}>
                <TextGenerateEffect
                  words={`Griffiths & Felix is a consulting and advisory firm founded by Noble Katse in March 2021 with a purpose to facilitate our partners and clients to change the world, one day at a time. Griffiths is Felix's dad and Felix is Noble's dad. Griffiths & Felix is founded on inspiration drawn from Noble's forebears who embraced strong values of commitment, consistency and credibility all anchored on self-discipline and respect for people.`}
                  className="font-sans font-normal text-gray-900"
                  filter={true}
                  duration={0.2}
                />
                <div style={{ marginTop: '24px' }}>
                  <TextGenerateEffect
                    words={`Griffiths & Felix are domiciled in Gaborone, Botswana and belong to a network of collaborators in Zambia, Kenya, Nigeria, UK and USA, with intent to expand the network to South Africa.`}
                    className="font-sans font-normal text-gray-900"
                    filter={true}
                    duration={0.2}
                    startDelay={4.2}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location & Network */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 
              className="text-gray-900 mb-4"
              style={{
                fontFamily: '"Instrument Serif"',
                fontSize: '48px',
                fontWeight: 400
              }}
            >Our Presence</h2>
            <div className="flex items-center justify-center space-x-2 text-gray-600 mb-8">
              <MapPin className="w-5 h-5 text-brand" />
              <p className="text-lg">Gaborone, Botswana</p>
            </div>
            <p className="text-gray-700 max-w-2xl mx-auto">
              We operate from our headquarters in Gaborone, Botswana, with a network of collaborators
              across 6 countries: Botswana, Zambia, Kenya, Nigeria, UK, and USA. We are actively
              working to expand our network to South Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white" style={{ paddingTop: '0px', paddingBottom: '0px' }}>
        <div 
          className="mx-auto px-4 sm:px-6 lg:px-8"
          style={{ 
            maxWidth: '1400px',
            borderLeft: '0.5px solid rgba(0, 0, 0, 0.1)',
            borderRight: '0.5px solid rgba(0, 0, 0, 0.1)',
            height: 'fit-content',
            paddingTop: '100px',
            paddingBottom: '100px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 
              className="text-gray-900 mb-4"
              style={{
                fontFamily: '"Instrument Serif"',
                fontSize: '48px',
                fontWeight: 400
              }}
            >Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our values guide everything we do and shape how we work with our clients and partners.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-none text-center"
              >
                <value.icon className="w-12 h-12 text-brand mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="section-team">
        <div className="padding-global">
          <div className="container-large">
            <div className="padding-section-team">
              <div className="team_component">
                <TeamSection teamMembers={teamMembers} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
