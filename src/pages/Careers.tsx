import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, MapPin, Briefcase, Users, Shield, Globe, TrendingUp } from 'lucide-react'
import { JobPosting } from '../types'
import Button from '../components/Button'
import { getBackgroundImageUrl } from '../utils/cdn'

// Mock data - in production, this would come from CMS
const mockJobs: JobPosting[] = []

const whyJoinUs = [
  {
    title: 'Youth-Focused Culture',
    description: '70% of our staff are youth with modal age of 27 years. We value fresh perspectives and innovative thinking.',
    icon: Users,
  },
  {
    title: 'Values-Driven',
    description: 'Built on commitment, consistency, and credibility. Our leadership leads by example every day.',
    icon: Shield,
  },
  {
    title: 'Global Network',
    description: 'Multi-country exposure across our network in Botswana, Zambia, Kenya, Nigeria, UK, and USA.',
    icon: Globe,
  },
  {
    title: 'Growth Opportunities',
    description: 'Work on diverse projects across TMT, market research, and project management sectors.',
    icon: TrendingUp,
  },
]

export default function Careers() {
  const [jobs] = useState<JobPosting[]>(mockJobs)
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    linkedIn: '',
    coverLetter: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // In production, this would submit to a form service
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', linkedIn: '', coverLetter: '' })
      setTimeout(() => setSubmitStatus('idle'), 3000)
    }, 1000)
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <>
      <Helmet>
        <title>Join Our Team | Careers at Griffiths & Felix</title>
        <meta
          name="description"
          content="Join Griffiths & Felix and be part of a team that's changing the world. We're a youth-focused firm with 70% youth workforce and 43% women representation."
        />
      </Helmet>

      {/* Page Hero */}
      <section className="relative flex min-h-[60vh] w-full flex-col items-center justify-center overflow-hidden pt-20" style={{ backgroundColor: '#0b1001' }}>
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
              Join Our Team
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-gray-200 leading-relaxed max-w-2xl mx-auto mb-8"
              style={{ fontSize: '16px' }}
            >
              Be part of a team that's changing the world
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap justify-center gap-6 text-sm text-gray-300"
            >
              <span className="flex items-center">
                <Briefcase className="w-4 h-4 mr-2 text-brand" />
                70% youth workforce
              </span>
              <span className="flex items-center">
                <Briefcase className="w-4 h-4 mr-2 text-brand" />
                43% women representation
              </span>
              <span className="flex items-center">
                <Briefcase className="w-4 h-4 mr-2 text-brand" />
                Modal age 27 years
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="bg-white">
        <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: '1400px', borderLeft: '1px solid #E5E7EB', borderRight: '1px solid #E5E7EB', paddingTop: '200px', paddingBottom: '200px' }}>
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
            >Why Join Us</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyJoinUs.map((item, index) => {
              const IconComponent = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 p-6"
                >
                  {index === 0 ? (
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      width="24" 
                      height="24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="1" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="w-12 h-12 text-brand mb-4"
                      style={{ opacity: 1 }}
                    >
                      <path d="M12 13a3 3 0 1 0 0-6a3 3 0 0 0 0 6m-5.799 5.744A4 4 0 0 1 10 16h4a4 4 0 0 1 3.798 2.741"/>
                      <path d="M19.875 6.27c.7.398 1.13 1.143 1.125 1.948v7.284c0 .809-.443 1.555-1.158 1.948l-6.75 4.27a2.27 2.27 0 0 1-2.184 0l-6.75-4.27A2.23 2.23 0 0 1 3 15.502V8.217c0-.809.443-1.554 1.158-1.947l6.75-3.98a2.33 2.33 0 0 1 2.25 0l6.75 3.98z"/>
                    </svg>
                  ) : index === 1 ? (
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      width="48" 
                      height="48" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="1" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="w-12 h-12 text-brand mb-4"
                      style={{ opacity: 1 }}
                    >
                      <path d="M12 3a12 12 0 0 0 8.5 3A12 12 0 0 1 12 21A12 12 0 0 1 3.5 6A12 12 0 0 0 12 3"/>
                      <path d="m4 14l8-3l8 3"/>
                    </svg>
                  ) : index === 2 ? (
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      width="24" 
                      height="24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="1" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="w-12 h-12 text-brand mb-4"
                      style={{ opacity: 1 }}
                    >
                      <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m.6-3h16.8M3.6 15h16.8"/>
                      <path d="M11.5 3a17 17 0 0 0 0 18m1-18a17 17 0 0 1 0 18"/>
                    </svg>
                  ) : index === 3 ? (
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      width="24" 
                      height="24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="1" 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      className="w-12 h-12 text-brand mb-4"
                      style={{ opacity: 1 }}
                    >
                      <path fill="none" d="M4 19h16M4 15l4-6l4 2l4-5l4 4"/>
                    </svg>
                  ) : (
                    <IconComponent className="w-12 h-12 text-brand mb-4" />
                  )}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="w-full" style={{ paddingTop: '0px', paddingBottom: '0px', paddingLeft: '0px', paddingRight: '0px', borderWidth: '0px', borderColor: 'rgba(0, 0, 0, 0)', borderStyle: 'none', borderImage: 'none' }}>
        <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: '1400px', borderLeft: '1px solid #E5E7EB', borderRight: '1px solid #E5E7EB', backgroundColor: 'rgba(249, 250, 251, 1)', paddingTop: '100px', paddingBottom: '100px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 
              className="text-5xl font-normal text-gray-900 mb-4"
              style={{ fontFamily: '"Instrument Serif"' }}
            >Open Positions</h2>
          </motion.div>

          {jobs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 bg-brand/10 rounded-none flex items-center justify-center mx-auto mb-6">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    width="24" 
                    height="24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="w-12 h-12 text-brand"
                    style={{ opacity: 1 }}
                  >
                    <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm5-2V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-4 5v.01"/>
                    <path d="M3 13a20 20 0 0 0 18 0"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  No open positions at the moment
                </h3>
                <p className="text-gray-600 mb-6">
                  We're always looking for talented individuals. Submit your CV for future opportunities.
                </p>
                <Button
                  to="mailto:careers@griffithsfelix.com"
                  variant="primary"
                >
                  Submit Your CV
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedJob(job)}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer border border-gray-100"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                    <span className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      {job.department}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {job.location}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {formatDate(job.postedDate)}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm line-clamp-2 mb-4">{job.description}</p>
                  <Button variant="outline" className="w-full">
                    Apply Now
                  </Button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Job Detail Modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedJob.title}</h2>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-1" />
                      {selectedJob.department}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {selectedJob.location}
                    </span>
                    {selectedJob.deadline && (
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        Deadline: {formatDate(selectedJob.deadline)}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="px-6 py-6">
                <div className="prose max-w-none mb-6">
                  <p className="text-gray-700">{selectedJob.description}</p>
                </div>

                {selectedJob.responsibilities.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Responsibilities</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      {selectedJob.responsibilities.map((resp, idx) => (
                        <li key={idx}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedJob.requirements.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      {selectedJob.requirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Apply for this position</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand focus:border-brand"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand focus:border-brand"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand focus:border-brand"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          LinkedIn (optional)
                        </label>
                        <input
                          type="url"
                          value={formData.linkedIn}
                          onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand focus:border-brand"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cover Letter *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.coverLetter}
                        onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand focus:border-brand"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CV/Resume *
                      </label>
                      <input
                        type="file"
                        required
                        accept=".pdf,.doc,.docx"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-brand focus:border-brand"
                      />
                    </div>
                    {submitStatus === 'success' && (
                      <div className="p-4 bg-green-50 text-green-700 rounded-md">
                        Application submitted successfully!
                      </div>
                    )}
                    {submitStatus === 'error' && (
                      <div className="p-4 bg-red-50 text-red-700 rounded-md">
                        There was an error submitting your application. Please try again.
                      </div>
                    )}
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="w-full"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </Button>
                  </form>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
