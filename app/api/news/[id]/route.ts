import type { NextRequest } from 'next/server'
import { fail, ok, serverError } from '@/lib/api-response'
import { isValidObjectId } from '@/lib/utils'
import { deleteNews, getNewsById, updateNews } from '@/services/newsService'
import { requirePermission } from '@/lib/permissions'

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    if (!isValidObjectId(id)) return fail('Invalid news id', 400, 'VALIDATION_ERROR')

    const news = await getNewsById(id)
    if (!news) return fail('News not found', 404, 'NOT_FOUND')

    return ok('News details fetched successfully', { news })
  } catch (error) {
    return serverError(error)
  }
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_NEWS')
    if (!permissionCheck.ok) return permissionCheck.response

    const { id } = await context.params
    if (!isValidObjectId(id)) return fail('Invalid news id', 400, 'VALIDATION_ERROR')

    const body = (await request.json()) as { title?: string; content?: string; image?: string }

    if (!body.title || !body.content || !body.image) {
      return fail('title, content, image are required', 400, 'VALIDATION_ERROR')
    }

    const news = await updateNews(id, {
      title: body.title,
      content: body.content,
      image: body.image,
    })

    return ok('News updated successfully', { news })
  } catch (error) {
    return serverError(error)
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_NEWS')
    if (!permissionCheck.ok) return permissionCheck.response

    const { id } = await context.params
    if (!isValidObjectId(id)) return fail('Invalid news id', 400, 'VALIDATION_ERROR')

    await deleteNews(id)
    return ok('News deleted successfully', { id })
  } catch (error) {
    return serverError(error)
  }
}
