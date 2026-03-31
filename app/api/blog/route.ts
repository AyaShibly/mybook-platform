import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { safeNumber, isValidObjectId } from '@/lib/utils'
import { createBlog, listBlogs } from '@/services/blogService'
import { requirePermission } from '@/lib/permissions'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const slug = searchParams.get('slug')

    const result = await listBlogs({
      search: searchParams.get('search') ?? undefined,
      page: safeNumber(searchParams.get('page'), 1),
      limit: safeNumber(searchParams.get('limit'), 10),
      slug: slug ?? undefined,
    })

    if (slug) {
      if (!result.item) return fail('Blog not found', 404, 'NOT_FOUND')
      return ok('Blog fetched successfully', result.item)
    }

    return ok('Blogs fetched successfully', result)
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_BLOG')
    if (!permissionCheck.ok) return permissionCheck.response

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

    const blog = await createBlog({
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt,
      content: body.content,
      image: body.image,
    })

    return created('Blog created successfully', { blog })
  } catch (error) {
    return serverError(error)
  }
}
