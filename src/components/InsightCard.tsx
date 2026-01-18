import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'
import { MarketInsight } from '../types'
import { Link } from 'react-router-dom'

interface InsightCardProps {
  insight: MarketInsight
  featured?: boolean
}

export default function InsightCard({ insight, featured = false }: InsightCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  if (featured) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100"
      >
        {insight.image && (
          <div className="h-64 bg-gradient-to-br from-brand to-brand-dark">
            <img
              src={insight.image}
              alt={insight.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-3">
            <span className="px-3 py-1 bg-brand/10 text-brand text-xs font-semibold rounded-full">
              {insight.category}
            </span>
            <div className="flex items-center text-gray-500 text-sm">
              <Calendar className="w-4 h-4 mr-1" />
              {formatDate(insight.date)}
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">{insight.title}</h3>
          <p className="text-gray-600 mb-4 line-clamp-3">{insight.excerpt}</p>
          <Link
            to={`/insights/${insight.id}`}
            className="inline-flex items-center text-brand font-semibold hover:text-brand-dark transition-colors"
          >
            Read More
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 cursor-pointer"
    >
      {insight.image && (
        <div className="h-48 bg-gradient-to-br from-brand to-brand-dark">
          <img
            src={insight.image}
            alt={insight.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-center space-x-2 mb-2">
          <span className="px-2 py-1 bg-brand/10 text-brand text-xs font-semibold rounded-full">
            {insight.category}
          </span>
          <div className="flex items-center text-gray-500 text-xs">
            <Calendar className="w-3 h-3 mr-1" />
            {formatDate(insight.date)}
          </div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{insight.title}</h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">{insight.excerpt}</p>
        <Link
          to={`/insights/${insight.id}`}
          className="inline-flex items-center text-brand text-sm font-semibold hover:text-brand-dark transition-colors"
        >
          Read More
          <ArrowRight className="w-3 h-3 ml-1" />
        </Link>
      </div>
    </motion.div>
  )
}
