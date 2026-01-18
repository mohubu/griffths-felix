export interface TeamMember {
  id: string
  name: string
  title: string
  bio?: string
  linkedIn?: string
}

export interface Service {
  id: string
  title: string
  description: string
  category: 'tmt' | 'market-research' | 'project-management' | 'statistical'
}

export interface MarketInsight {
  id: string
  title: string
  excerpt: string
  content: string
  category: 'TMT Industry' | 'Regulations' | 'Market Trends' | 'Events'
  date: Date
  image?: string
  author?: string
}

export interface JobPosting {
  id: string
  title: string
  department: string
  location: string
  description: string
  requirements: string[]
  responsibilities: string[]
  deadline?: Date
  postedDate: Date
  isActive: boolean
}
