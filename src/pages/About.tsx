import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import TeamMember from '../components/TeamMember'
import { TeamMember as TeamMemberType } from '../types'
import { MapPin, Target, TrendingUp, Shield } from 'lucide-react'

const teamMembers: TeamMemberType[] = [
  {
    id: '1',
    name: 'Noble Katse',
    title: 'Chief Consultant',
    bio: 'Founder of Griffiths & Felix, established in March 2021. Leading the firm with a vision to facilitate partners and clients to change the world, one day at a time.',
  },
  {
    id: '2',
    name: 'Nonofo Godwin Kgaodi',
    title: 'Senior Consultant: Project Management & Technology',
    bio: 'Expert in project management with extensive experience in infrastructure rollout and technology implementation.',
  },
  {
    id: '3',
    name: 'Kesaobaka Itseng',
    title: 'Team Leader: Research & Business Development',
    bio: 'Leading research initiatives and business development strategies to drive growth and innovation.',
  },
  {
    id: '4',
    name: 'Obonye Rankaga',
    title: 'Consultant: Research & Business Development',
    bio: 'Specializing in market research and business development to support client growth objectives.',
  },
  {
    id: '5',
    name: 'Kesego Shambi',
    title: 'Consultant: Research & Business Development',
    bio: 'Focused on delivering comprehensive research solutions and strategic business development support.',
  },
  {
    id: '6',
    name: 'Disang Thato Disang',
    title: 'Consultant: Project Management & Technology',
    bio: 'Expert in project management methodologies and technology solutions implementation.',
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
      <section className="relative flex min-h-[60vh] w-full flex-col items-center justify-center overflow-hidden pt-20" style={{ backgroundColor: '#0b1001' }}>
        {/* Background Image */}
        <div className="absolute inset-0 z-0 flex items-center justify-center">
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
        
        {/* Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8" style={{ maxWidth: '1400px' }}>
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-serif font-normal text-white mb-6 leading-[1.1] tracking-tight"
              style={{ fontSize: '72px' }}
            >
              About Griffiths & Felix
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-gray-200 leading-relaxed max-w-2xl mx-auto"
              style={{ fontSize: '16px' }}
            >
              Founded in March 2021 by Noble Katse
            </motion.p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>
                Griffiths & Felix is a consulting and advisory firm founded by Noble Katse in March 2021
                with a purpose to facilitate our partners and clients to change the world, one day at a time.
              </p>
              <p>
                Griffiths is Felix's dad and Felix is Noble's dad. Griffiths & Felix is founded on inspiration
                drawn from Noble's forebears who embraced strong values of commitment, consistency and credibility
                all anchored on self-discipline and respect for people.
              </p>
              <p>
                Griffiths & Felix are domiciled in Gaborone, Botswana and belong to a network of collaborators
                in Zambia, Kenya, Nigeria, UK and USA, with intent to expand the network to South Africa.
              </p>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Presence</h2>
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
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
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
                className="bg-gray-50 p-8 rounded-lg text-center"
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
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We pride ourselves in our strong work ethic, relevant work experience and academic
              backgrounds which drive us to excel in our service delivery. Our leadership leads by
              example and lives the values of commitment, consistency and credibility, every day of
              their lives.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <TeamMember member={member} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
