// 用户相关类型
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  university?: string
  major?: string
  level: 'undergraduate' | 'graduate' | 'phd' | 'postdoc' | 'faculty'
  points: number
  createdAt: string
  bio?: string
  interests?: string[]
}

// 教授相关类型
export interface Professor {
  id: string
  name: string
  title: string
  university: string
  department: string
  email?: string
  office?: string
  phone?: string
  avatar?: string
  researchAreas: string[]
  keywords: string[]
  bio?: string
  publications: Publication[]
  stats: ProfessorStats
  socialConnections: number
  lastUpdated: string
  isPinned?: boolean
}

export interface Publication {
  id: string
  title: string
  journal: string
  year: number
  citations: number
  url?: string
  abstract?: string
}

export interface ProfessorStats {
  totalPapers: number
  totalCitations: number
  hIndex: number
  recentPapers: number
}

// 搜索相关类型
export interface SearchCriteria {
  keyword?: string
  university?: string
  department?: string
  researchAreas?: string[]
  tags?: string[]
  sortBy: 'relevance' | 'citations' | 'recent' | 'alphabetical'
  page: number
  limit: number
}

export interface SearchResult {
  professors: Professor[]
  total: number
  page: number
  hasNext: boolean
}

// 连接相关类型
export interface Connection {
  id: string
  userId: string
  professorId: string
  type: 'interested' | 'connected' | 'verified'
  relationshipType?: 'student' | 'colleague' | 'collaborator' | 'other'
  status: 'pending' | 'accepted' | 'rejected'
  createdAt: string
  message?: string
}

// 咨询相关类型
export interface Consultation {
  id: string
  consultantId: string
  clientId: string
  professorId: string
  content: string
  duration: number
  points: number
  rating?: number
  review?: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  createdAt: string
  completedAt?: string
}

// 认证相关类型
export interface Verification {
  id: string
  userId: string
  professorId: string
  questions: VerificationQuestion[]
  answers: string[]
  score: number
  passed: boolean
  createdAt: string
}

export interface VerificationQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  hint?: string
}

// API响应类型
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasNext: boolean
}

// 通用类型
export interface Tag {
  id: string
  name: string
  color?: string
  category?: string
}

export interface Notification {
  id: string
  userId: string
  type: 'connection' | 'consultation' | 'verification' | 'system'
  title: string
  content: string
  read: boolean
  createdAt: string
  data?: any
}

// 表单类型
export interface LoginForm {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterForm {
  name: string
  email: string
  password: string
  confirmPassword: string
  university: string
  major: string
  level: User['level']
}

export interface ProfileForm {
  name: string
  bio: string
  university: string
  major: string
  level: User['level']
  interests: string[]
}