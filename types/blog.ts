export interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  createdAt?: Date | string
  updatedAt?: Date | string
}
