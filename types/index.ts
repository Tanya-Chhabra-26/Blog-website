// Common TypeScript types for the application

export interface User {
  id: string
  name: string
  email: string
  createdAt: Date
}

export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface PageProps {
  params: { [key: string]: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export interface BlogPost {
  id: string
  title: string
  content: string
  excerpt: string
  category: "travel" | "food" | "wellness" | "lifestyle"
  author: string
  publishedAt: Date
  updatedAt: Date
  tags: string[]
  imageUrl?: string
  readTime: number
  isPublished: boolean
}

export interface BlogFormData {
  title: string
  content: string
  excerpt: string
  category: BlogPost["category"]
  tags: string[]
  imageUrl?: string
}

export interface SearchFilters {
  query?: string
  category?: BlogPost["category"]
  tags?: string[]
}
