export interface Review {
  id: string
  rating: number
  comment: string
  userId: string
  bookId: string
  user?: {
    id: string
    name: string
  }
  book?: {
    id: string
    title: string
    image?: string
    author?: string
    category?: string
  }
  createdAt?: Date | string
  updatedAt?: Date | string
}
