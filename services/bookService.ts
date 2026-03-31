import { db } from '@/lib/db'
import { DEFAULT_PAGINATION } from '@/lib/constants'
import { sanitizeText } from '@/lib/utils'
import type { BookDetailsResult, BookInput, BookListFilters, BookListResult } from '@/types/book'

function normalizeBookInput(input: BookInput) {
  return {
    title: sanitizeText(input.title),
    description: sanitizeText(input.description),
    author: sanitizeText(input.author),
    image: sanitizeText(input.image),
    category: sanitizeText(input.category),
  }
}

export async function listBooks(filters: BookListFilters): Promise<BookListResult> {
  const page = filters.page && filters.page > 0 ? filters.page : DEFAULT_PAGINATION.PAGE
  const limit = filters.limit && filters.limit > 0 ? filters.limit : DEFAULT_PAGINATION.LIMIT
  const skip = (page - 1) * limit
  const search = filters.search?.trim()
  const category = filters.category?.trim()

  const where = {
    ...(search
      ? {
          OR: [
            { title: { contains: search, mode: 'insensitive' as const } },
            { author: { contains: search, mode: 'insensitive' as const } },
            { description: { contains: search, mode: 'insensitive' as const } },
          ],
        }
      : {}),
    ...(category ? { category: { equals: category, mode: 'insensitive' as const } } : {}),
  }

  const [items, total, categoryRows] = await Promise.all([
    db.book.findMany({
      where,
      skip,
      take: limit,
      orderBy: { title: 'asc' },
    }),
    db.book.count({ where }),
    db.book.findMany({
      select: { category: true },
      distinct: ['category'],
      orderBy: { category: 'asc' },
    }),
  ])

  return {
    items,
    categories: categoryRows.map((row) => row.category),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit) || 1,
  }
}

export async function getBookDetails(id: string): Promise<BookDetailsResult | null> {
  const book = await db.book.findUnique({
    where: { id },
  })

  if (!book) return null

  const relatedBooks = await db.book.findMany({
    where: {
      id: { not: book.id },
      category: { equals: book.category, mode: 'insensitive' },
    },
    take: 4,
    orderBy: { title: 'asc' },
  })

  return {
    book,
    relatedBooks,
  }
}

export async function createBook(input: BookInput) {
  const data = normalizeBookInput(input)

  return db.book.create({
    data,
  })
}

export async function updateBook(id: string, input: BookInput) {
  const data = normalizeBookInput(input)

  return db.book.update({
    where: { id },
    data,
  })
}

export async function deleteBook(id: string) {
  return db.book.delete({
    where: { id },
  })
}
