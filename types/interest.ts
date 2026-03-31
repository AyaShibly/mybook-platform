export interface Interest {
  id: string
  name: string
  email: string
  message?: string | null
  userId?: string | null
  bookId: string
  createdAt?: Date | string
}
