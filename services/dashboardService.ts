import { db } from '@/lib/db'

export async function getDashboardStats() {
  const [users, books, blogs, news, reviews, favorites, contacts, interests] = await Promise.all([
    db.user.count(),
    db.book.count(),
    db.blog.count(),
    db.news.count(),
    db.review.count(),
    db.favorite.count(),
    db.contactMessage.count(),
    db.interest.count(),
  ])

  return {
    users,
    books,
    blogs,
    news,
    reviews,
    favorites,
    contacts,
    interests,
  }
}
