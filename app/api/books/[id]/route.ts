import type { NextRequest } from 'next/server'
import { fail, ok, serverError } from '@/lib/api-response'
import { isValidObjectId } from '@/lib/utils'
import { deleteBook, getBookDetails, updateBook } from '@/services/bookService'
import { requirePermission } from '@/lib/permissions'
import type { BookInput } from '@/types/book'

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params

    if (!isValidObjectId(id)) {
      return fail('Invalid book id', 400, 'VALIDATION_ERROR')
    }

    const result = await getBookDetails(id)
    if (!result) {
      return fail('Book not found', 404, 'NOT_FOUND')
    }

    return ok('Book details fetched successfully', result)
  } catch (error) {
    return serverError(error)
  }
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_BOOKS')
    if (!permissionCheck.ok) return permissionCheck.response

    const { id } = await context.params
    if (!isValidObjectId(id)) {
      return fail('Invalid book id', 400, 'VALIDATION_ERROR')
    }

    const body = (await request.json()) as Partial<BookInput>
    if (!body.title || !body.description || !body.author || !body.image || !body.category) {
      return fail('title, description, author, image, category are required', 400, 'VALIDATION_ERROR')
    }

    const book = await updateBook(id, {
      title: body.title,
      description: body.description,
      author: body.author,
      image: body.image,
      category: body.category,
      relatedBookIds: body.relatedBookIds ?? [],
    })

    return ok('Book updated successfully', { book })
  } catch (error) {
    return serverError(error)
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_BOOKS')
    if (!permissionCheck.ok) return permissionCheck.response

    const { id } = await context.params
    if (!isValidObjectId(id)) {
      return fail('Invalid book id', 400, 'VALIDATION_ERROR')
    }

    await deleteBook(id)
    return ok('Book deleted successfully', { id })
  } catch (error) {
    return serverError(error)
  }
}
