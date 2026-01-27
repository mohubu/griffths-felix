import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import InsightCard from '../components/InsightCard'
import { MarketInsight } from '../types'
import { getBackgroundImageUrl } from '../utils/cdn'

// Mock data - in production, this would come from CMS
const mockInsights: MarketInsight[] = []

const categories = ['All', 'TMT Industry', 'Regulations', 'Market Trends', 'Events'] as const

export default function Insights() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [insights] = useState<MarketInsight[]>(mockInsights)

  const filteredInsights =
    selectedCategory === 'All'
      ? insights
      : insights.filter((insight) => insight.category === selectedCategory)

  const featuredInsight = insights.length > 0 ? insights[0] : null
  const otherInsights = insights.slice(1)

  return (
    <>
      <Helmet>
        <title>Market Insights & Events | Griffiths & Felix</title>
        <meta
          name="description"
          content="Stay updated with the latest market insights, industry analysis, and events in technology, media, and telecom sectors from Griffiths & Felix."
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
              Market Insights & Events
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-gray-200 leading-relaxed max-w-2xl mx-auto"
              style={{ fontSize: '16px' }}
            >
              Analysis and developments in technology, media, and telecom
            </motion.p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      {insights.length > 0 && (
        <section className="py-8 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-brand text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {insights.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-12 h-12 text-brand"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  No insights available at the moment
                </h3>
                <p className="text-gray-600 mb-6">
                  Check back soon for the latest market insights, industry analysis, and event announcements.
                </p>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Featured Insight */}
              {featuredInsight && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-12"
                >
                  <InsightCard insight={featuredInsight} featured />
                </motion.div>
              )}

              {/* Insights Grid */}
              {otherInsights.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredInsights.slice(1).map((insight, index) => (
                    <motion.div
                      key={insight.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <InsightCard insight={insight} />
                    </motion.div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  )
}
