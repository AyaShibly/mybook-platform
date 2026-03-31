import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { safeNumber } from '@/lib/utils'
import { createBook, listBooks } from '@/services/bookService'
import { requirePermission } from '@/lib/permissions'
import type { BookInput } from '@/types/book'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams

    const result = await listBooks({
      search: searchParams.get('search') ?? undefined,
      category: searchParams.get('category') ?? undefined,
      page: safeNumber(searchParams.get('page'), 1),
      limit: safeNumber(searchParams.get('limit'), 10),
    })

    return ok('Books fetched successfully', result, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    })
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_BOOKS')
    if (!permissionCheck.ok) return permissionCheck.response

    const body = (await request.json()) as Partial<BookInput>

    if (!body.title || !body.description || !body.author || !body.image || !body.category) {
      return fail('title, description, author, image, category are required', 400, 'VALIDATION_ERROR')
    }

    const book = await createBook({
      title: body.title,
      description: body.description,
      author: body.author,
      image: body.image,
      category: body.category,
      relatedBookIds: body.relatedBookIds ?? [],
    })

    return created('Book created successfully', { book })
  } catch (error) {
    return serverError(error)
  }
}
