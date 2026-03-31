export interface Book {
  id: string
  title: string
  description: string
  author: string
  image: string
  category: string
  relatedBookIds?: string[]
  createdAt?: Date | string
  updatedAt?: Date | string
}

export interface BookInput {
  title: string
  description: string
  author: string
  image: string
  category: string
  relatedBookIds?: string[]
}

export interface BookListFilters {
  search?: string
  category?: string
  page?: number
  limit?: number
}

export interface BookListResult {
  items: Book[]
  categories: string[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface BookDetailsResult {
  book: Book
  relatedBooks: Book[]
}
