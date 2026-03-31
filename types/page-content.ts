export type StaticPageKey = 'home' | 'about' | 'services'

export interface PageContent {
  id: string
  page: StaticPageKey
  title: string
  content: string
  updatedAt?: Date | string
}
