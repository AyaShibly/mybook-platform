import type { NextRequest } from 'next/server'
import { fail, ok, serverError } from '@/lib/api-response'
import { isValidObjectId } from '@/lib/utils'
import { deleteBlog, getBlogById, updateBlog } from '@/services/blogService'
import { requirePermission } from '@/lib/permissions'

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params
    if (!isValidObjectId(id)) return fail('Invalid blog id', 400, 'VALIDATION_ERROR')

    const blog = await getBlogById(id)
    if (!blog) return fail('Blog not found', 404, 'NOT_FOUND')

    return ok('Blog details fetched successfully', { blog })
  } catch (error) {
    return serverError(error)
  }
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_BLOG')
    if (!permissionCheck.ok) return permissionCheck.response

    const { id } = await context.params
    if (!isValidObjectId(id)) return fail('Invalid blog id', 400, 'VALIDATION_ERROR')

    const body = (await request.json()) as {
      title?: string
      slug?: string
      excerpt?: string
      content?: string
      image?: string
    }

    if (!body.title || !body.excerpt || !body.content || !body.image) {
      return fail('title, excerpt, content, image are required', 400, 'VALIDATION_ERROR')
    }

    const blog = await updateBlog(id, {
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt,
      content: body.content,
      image: body.image,
    })

    return ok('Blog updated successfully', { blog })
  } catch (error) {
    return serverError(error)
  }
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_BLOG')
    if (!permissionCheck.ok) return permissionCheck.response

    const { id } = await context.params
    if (!isValidObjectId(id)) return fail('Invalid blog id', 400, 'VALIDATION_ERROR')

    await deleteBlog(id)
    return ok('Blog deleted successfully', { id })
  } catch (error) {
    return serverError(error)
  }
}
