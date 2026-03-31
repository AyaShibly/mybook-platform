import { db } from '@/lib/db'
import { DEFAULT_PAGINATION } from '@/lib/constants'
import { sanitizeText } from '@/lib/utils'

interface NewsFilters {
  search?: string
  page?: number
  limit?: number
}

function normalize(data: { title: string; content: string; image: string }) {
  return {
    title: sanitizeText(data.title),
    content: data.content.trim(),
    image: sanitizeText(data.image),
  }
}

export async function listNews(filters: NewsFilters) {
  const page = filters.page && filters.page > 0 ? filters.page : DEFAULT_PAGINATION.PAGE
  const limit = filters.limit && filters.limit > 0 ? filters.limit : DEFAULT_PAGINATION.LIMIT
  const skip = (page - 1) * limit
  const search = filters.search?.trim()

  const where = search
    ? {
        OR: [
          { title: { contains: search, mode: 'insensitive' as const } },
          { content: { contains: search, mode: 'insensitive' as const } },
        ],
      }
    : {}

  const [items, total] = await Promise.all([
    db.news.findMany({ where, skip, take: limit, orderBy: { id: 'desc' } }),
    db.news.count({ where }),
  ])

  return {
    items,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1,
  }
}

export async function getNewsById(id: string) {
  return db.news.findUnique({ where: { id } })
}

export async function createNews(input: { title: string; content: string; image: string }) {
  const data = normalize(input)
  return db.news.create({ data })
}

export async function updateNews(id: string, input: { title: string; content: string; image: string }) {
  const data = normalize(input)
  return db.news.update({ where: { id }, data })
}

export async function deleteNews(id: string) {
  return db.news.delete({ where: { id } })
}
