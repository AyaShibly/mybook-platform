import { db } from '@/lib/db'
import { DEFAULT_PAGINATION } from '@/lib/constants'
import { sanitizeText, toSlug } from '@/lib/utils'

interface BlogFilters {
  search?: string
  page?: number
  limit?: number
  slug?: string
}

function normalize(data: { title: string; excerpt: string; content: string; image: string; slug?: string }) {
  const title = sanitizeText(data.title)
  return {
    title,
    slug: data.slug ? toSlug(data.slug) : toSlug(title),
    excerpt: sanitizeText(data.excerpt),
    content: data.content.trim(),
    image: sanitizeText(data.image),
  }
}

export async function listBlogs(filters: BlogFilters) {
  if (filters.slug) {
    const blog = await db.blog.findUnique({ where: { slug: filters.slug } })
    return { item: blog }
  }

  const page = filters.page && filters.page > 0 ? filters.page : DEFAULT_PAGINATION.PAGE
  const limit = filters.limit && filters.limit > 0 ? filters.limit : DEFAULT_PAGINATION.LIMIT
  const skip = (page - 1) * limit
  const search = filters.search?.trim()

  const where = search
    ? {
        OR: [
          { title: { contains: search, mode: 'insensitive' as const } },
          { excerpt: { contains: search, mode: 'insensitive' as const } },
        ],
      }
    : {}

  const [items, total] = await Promise.all([
    db.blog.findMany({ where, skip, take: limit, orderBy: { id: 'desc' } }),
    db.blog.count({ where }),
  ])

  return {
    items,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1,
  }
}

export async function getBlogById(id: string) {
  return db.blog.findUnique({ where: { id } })
}

export async function createBlog(input: { title: string; excerpt: string; content: string; image: string; slug?: string }) {
  const data = normalize(input)
  return db.blog.create({ data })
}

export async function updateBlog(id: string, input: { title: string; excerpt: string; content: string; image: string; slug?: string }) {
  const data = normalize(input)
  return db.blog.update({ where: { id }, data })
}

export async function deleteBlog(id: string) {
  return db.blog.delete({ where: { id } })
}
