import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Linkedin, X } from 'lucide-react'
import { TeamMember as TeamMemberType } from '../types'

interface TeamMemberProps {
  member: TeamMemberType
}

export default function TeamMember({ member }: TeamMemberProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer border border-gray-100"
        onClick={() => setIsExpanded(true)}
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-brand to-brand-dark rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4">
            {getInitials(member.name)}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
          <p className="text-sm text-gray-600 mb-3">{member.title}</p>
          {member.linkedIn && (
            <a
              href={member.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-brand hover:text-brand-dark"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {isExpanded && member.bio && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setIsExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-gray-600">{member.title}</p>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-gray-700 leading-relaxed">{member.bio}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
